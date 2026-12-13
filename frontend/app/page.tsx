'use client';

import dynamic from 'next/dynamic';
import { AlertCircle, ClipboardList, TrendingUp, FileText } from 'lucide-react';
import { useState, useEffect, useRef, useCallback } from 'react';
import Header from './components/Header';
import ModelSelector from './components/ModelSelector';
import AnalysisTab from './components/tabs/AnalysisTab';
import { SAMPLE_JOB } from '../data/sample-jobs';
import { MAX_JOB_CHARS } from './constants';
import type {
  AnalysisApiResponse,
  ResumeAnalysis,
  JobMatchResult,
  ProfileImprovementResult,
} from './types';

const ProfileOptimizerView = dynamic(
  () => import('./components/ProfileOptimizerView'),
  { loading: () => <div className="animate-pulse h-64 bg-card rounded-3xl" /> },
);

const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/+$/, '');
const MAX_RESUME_CHARS = 15000;

const TAB_IDS = ['analysis', 'optimization'] as const;
type TabId = (typeof TAB_IDS)[number];

interface AnalyzeResults {
  analysisData: ResumeAnalysis | null;
  optimizationData: ProfileImprovementResult | null;
  failures: string[];
}

async function getApiFailure(
  result: PromiseSettledResult<Response>,
  operation: string,
): Promise<string | null> {
  if (result.status === 'rejected') {
    const reason = result.reason;
    return `${operation} request failed: ${reason instanceof Error ? reason.message : String(reason)}`;
  }

  const { value: response } = result;
  if (response.ok) return null;

  let detail = '';
  if (response.headers.get('content-type')?.includes('application/json')) {
    const payload: unknown = await response.json();
    if (
      typeof payload === 'object' &&
      payload !== null &&
      'detail' in payload &&
      typeof payload.detail === 'string'
    ) {
      detail = payload.detail;
    }
  }

  const status = `HTTP ${response.status}${response.statusText ? ` ${response.statusText}` : ''}`;
  return `${operation} failed (${status})${detail ? `: ${detail}` : ''}`;
}

async function collectAnalyzeResults(
  analysisResult: PromiseSettledResult<Response>,
  optimizationResult: PromiseSettledResult<Response>,
): Promise<AnalyzeResults> {
  const failures = (
    await Promise.all([
      getApiFailure(analysisResult, 'Resume analysis'),
      getApiFailure(optimizationResult, 'Profile recommendations'),
    ])
  ).filter((failure): failure is string => failure !== null);

  let analysisData: ResumeAnalysis | null = null;
  let optimizationData: ProfileImprovementResult | null = null;

  if (analysisResult.status === 'fulfilled' && analysisResult.value.ok) {
    const response: AnalysisApiResponse = await analysisResult.value.json();
    analysisData = response.analysis;
  }

  if (optimizationResult.status === 'fulfilled' && optimizationResult.value.ok) {
    optimizationData = await optimizationResult.value.json();
  }

  return { analysisData, optimizationData, failures };
}

function validateText(text: string, maxLength: number, fieldName: string): string | null {
  if (!text.trim()) return `${fieldName} cannot be empty`;
  if (text.length > maxLength) return `${fieldName} is too long. Maximum ${maxLength} characters`;
  return null;
}

export default function HomePage() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [themeReady, setThemeReady] = useState(false);
  const [resumeText, setResumeText] = useState('');
  const [jobText, setJobText] = useState('');
  const [activeTab, setActiveTab] = useState<TabId>('analysis');
  const [selectedModel, setSelectedModel] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isMatching, setIsMatching] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<ResumeAnalysis | null>(null);
  const [matchResult, setMatchResult] = useState<JobMatchResult | null>(null);
  const [optimizationResult, setOptimizationResult] = useState<ProfileImprovementResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const analyzeAbortController = useRef<AbortController | null>(null);
  const matchAbortController = useRef<AbortController | null>(null);

  // ── Theme ──────────────────────────────────────────────────────────────
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    setIsDarkMode(saved === null ? true : saved === 'dark');
    setThemeReady(true);
  }, []);

  useEffect(() => {
    if (!themeReady) return;
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode, themeReady]);

  // ── Cleanup on unmount ─────────────────────────────────────────────────
  useEffect(
    () => () => {
      analyzeAbortController.current?.abort();
      matchAbortController.current?.abort();
    },
    [],
  );

  const toggleTheme = useCallback(() => setIsDarkMode((v) => !v), []);

  // ── Analyze resume + generate recommendations ──────────────────────────
  const handleAnalyzeResume = useCallback(async () => {
    const resumeError = validateText(resumeText, MAX_RESUME_CHARS, 'Resume');
    if (resumeError) {
      setErrorMessage(resumeError);
      return;
    }

    analyzeAbortController.current?.abort();
    analyzeAbortController.current = new AbortController();
    const { signal } = analyzeAbortController.current;

    setIsAnalyzing(true);
    setErrorMessage(null);

    try {
      const analysisUrl = new URL(`${API_URL}/api/v1/analyze-resume-text/`);
      if (selectedModel) analysisUrl.searchParams.set('model', selectedModel);

      const recommendationsUrl = new URL(`${API_URL}/api/v1/generate-profile-recommendations/`);
      if (selectedModel) recommendationsUrl.searchParams.set('model', selectedModel);

      const [analysisRes, optRes] = await Promise.allSettled([
        fetch(analysisUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ resumeText }),
          signal,
        }),
        fetch(recommendationsUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ resumeText }),
          signal,
        }),
      ]);
      if (signal.aborted) return;

      const { analysisData, optimizationData, failures } = await collectAnalyzeResults(
        analysisRes,
        optRes,
      );

      if (!analysisData && !optimizationData) {
        setErrorMessage(failures.join('; ') || 'The API returned no analysis results.');
        return;
      }

      if (failures.length > 0) setErrorMessage(failures.join('; '));
      if (analysisData) setAnalysisResult(analysisData);
      if (optimizationData) setOptimizationResult(optimizationData);
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return;
      const message = error instanceof Error ? error.message : 'An error occurred while contacting the API';
      console.error('Analyze API error:', error);
      setErrorMessage(message);
    } finally {
      setIsAnalyzing(false);
      analyzeAbortController.current = null;
    }
  }, [resumeText, selectedModel]);

  // ── Match job ──────────────────────────────────────────────────────────
  const handleMatchJob = useCallback(async () => {
    const resumeError = validateText(resumeText, MAX_RESUME_CHARS, 'Resume');
    const jobError = validateText(jobText, MAX_JOB_CHARS, 'Job description');
    if (resumeError || jobError) {
      setErrorMessage(resumeError ?? jobError);
      return;
    }

    matchAbortController.current?.abort();
    matchAbortController.current = new AbortController();

    setIsMatching(true);
    setErrorMessage(null);

    try {
      const matchUrl = new URL(`${API_URL}/api/v1/match-job/`);
      if (selectedModel) matchUrl.searchParams.set('model', selectedModel);

      const response = await fetch(matchUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText, jobText }),
        signal: matchAbortController.current.signal,
      });

      if (!response.ok) {
        const failure = await getApiFailure({ status: 'fulfilled', value: response }, 'Job matching');
        throw new Error(failure ?? `Job matching failed (HTTP ${response.status})`);
      }
      setMatchResult(await response.json());
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return;
      const message = error instanceof Error ? error.message : 'An error occurred while matching the resume';
      console.error('Match API error:', error);
      setErrorMessage(message);
    } finally {
      setIsMatching(false);
      matchAbortController.current = null;
    }
  }, [resumeText, jobText, selectedModel]);

  const cancelMatch = useCallback(() => {
    if (!matchAbortController.current) return;
    matchAbortController.current.abort();
    setIsMatching(false);
    setErrorMessage('Matching was canceled');
  }, []);

  const loadSampleJob = useCallback(() => setJobText(SAMPLE_JOB), []);

  const handleTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    let newIndex: number;
    if (e.key === 'ArrowRight') newIndex = (index + 1) % TAB_IDS.length;
    else if (e.key === 'ArrowLeft') newIndex = (index - 1 + TAB_IDS.length) % TAB_IDS.length;
    else return;

    e.preventDefault();
    const newTab = TAB_IDS[newIndex];
    setActiveTab(newTab);
    document.getElementById(`tab-${newTab}`)?.focus();
  };

  return (
    <div className="w-full min-h-screen bg-background text-foreground transition-colors duration-300 relative overflow-hidden flex flex-col">
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-accent-emerald-bg/30 rounded-full blur-3xl -z-10 pointer-events-none" />

      <Header isDarkMode={isDarkMode} toggleTheme={toggleTheme} />

      <main className="flex-grow max-w-[1285px] w-full mx-auto px-8 py-6 z-10">
        <div className="mb-6 animate-fade-in" style={{ animationDelay: '0.05s' }}>
          <ModelSelector
            selectedModel={selectedModel}
            onModelChange={setSelectedModel}
            errorMessage={errorMessage}
            setErrorMessage={setErrorMessage}
          />
        </div>

        <div
          className="flex gap-1.5 p-1 mb-6 rounded-xl bg-card border border-border max-w-max"
          role="tablist"
          aria-label="Resume analysis sections"
        >
          {[
            { id: 'analysis', label: 'Analysis', icon: ClipboardList },
            { id: 'optimization', label: 'Optimization', icon: TrendingUp },
          ].map((tab, index) => (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              onClick={() => setActiveTab(tab.id as TabId)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              tabIndex={activeTab === tab.id ? 0 : -1}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground font-semibold shadow-md shadow-primary/10'
                  : 'text-muted-foreground hover:text-foreground hover:bg-card-hover'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'analysis' && (
          <AnalysisTab
            resumeText={resumeText}
            setResumeText={setResumeText}
            jobText={jobText}
            setJobText={setJobText}
            isAnalyzing={isAnalyzing}
            handleAnalyzeResume={handleAnalyzeResume}
            isMatching={isMatching}
            handleMatchJob={handleMatchJob}
            cancelMatch={cancelMatch}
            matchResult={matchResult}
            analysisResult={analysisResult}
            loadSampleJob={loadSampleJob}
          />
        )}

        {activeTab === 'optimization' && (
          <div
            id="panel-optimization"
            role="tabpanel"
            aria-labelledby="tab-optimization"
            className="space-y-6"
          >
            <div className="bg-card rounded-3xl p-6 border border-border shadow-sm">
              <h3 className="text-lg font-semibold mb-2 flex items-center gap-2 text-foreground">
                <TrendingUp size={20} className="text-primary" />
                Profile Optimization
              </h3>
                <p className="text-muted-foreground mb-4">
                  Upload a resume on the &quot;Analysis&quot; tab to get personalized recommendations.
              </p>
              {optimizationResult ? (
                <ProfileOptimizerView optimization={optimizationResult} />
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <FileText size={48} className="mx-auto mb-3 opacity-30" />
                  <p>Upload a resume on the Analysis tab to get personalized optimization recommendations.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {errorMessage && (
          <div
            className="mt-6 bg-accent-rose-bg border border-accent-rose-border rounded-2xl p-4 flex items-start gap-3 animate-fade-in"
            role="alert"
            aria-live="assertive"
          >
            <AlertCircle size={20} className="text-accent-rose flex-shrink-0 mt-0.5" />
            <p className="text-foreground text-sm">{errorMessage}</p>
          </div>
        )}
      </main>
    </div>
  );
}