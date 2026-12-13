'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { ClipboardList, Compass, X } from 'lucide-react';
import ResumeUploadAndPaste from '../ResumeUploadAndPaste';
import { SAMPLE_RESUMES_UI } from '../../../data/sample-resumes';
import { MAX_JOB_CHARS } from '../../constants';
import type { ResumeAnalysis, JobMatchResult } from '../../types';

const ResumeAnalysisView = dynamic(() => import('../ResumeAnalysisView'), {
  loading: () => <div className="animate-pulse h-64 bg-card rounded-3xl" />,
});

const JobMatcherView = dynamic(() => import('../JobMatcherView'), {
  loading: () => <div className="animate-pulse h-64 bg-card rounded-3xl" />,
});

type AnalysisMode = 'audit' | 'matching';

interface AnalysisTabProps {
  resumeText: string;
  setResumeText: (text: string) => void;
  jobText: string;
  setJobText: (text: string) => void;
  isAnalyzing: boolean;
  handleAnalyzeResume: () => void;
  isMatching: boolean;
  handleMatchJob: () => void;
  cancelMatch: () => void;
  matchResult: JobMatchResult | null;
  analysisResult: ResumeAnalysis | null;
  loadSampleJob: () => void;
}

const MODES = [
  { id: 'audit', label: 'Resume Audit', icon: ClipboardList },
  { id: 'matching', label: 'Job Matching', icon: Compass },
] as const;

export default function AnalysisTab({
  resumeText,
  setResumeText,
  jobText,
  setJobText,
  isAnalyzing,
  handleAnalyzeResume,
  isMatching,
  handleMatchJob,
  cancelMatch,
  matchResult,
  analysisResult,
  loadSampleJob,
}: AnalysisTabProps) {
  const [mode, setMode] = useState<AnalysisMode>('audit');

  const canAnalyze = !isAnalyzing && resumeText.trim().length > 0;
  const canMatch = !isMatching && resumeText.trim().length > 0 && jobText.trim().length > 0;

  return (
    <div
      id="panel-analysis"
      role="tabpanel"
      aria-labelledby="tab-analysis"
      className="space-y-6 animate-fade-in"
    >
      {/* Mode toggle */}
      <div
        className="flex items-center p-0.5 rounded-xl bg-muted-card border border-border/50 w-max"
        role="group"
        aria-label="Analysis Mode"
      >
        {MODES.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            id={`toggle-mode-${id}-btn`}
            onClick={() => setMode(id)}
            aria-pressed={mode === id}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
              mode === id
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* Shared resume input */}
      <ResumeUploadAndPaste
        resumeText={resumeText}
        setResumeText={setResumeText}
        isAnalyzing={false}
        onAnalyze={() => {}}
        samples={SAMPLE_RESUMES_UI}
        minimal
      />

      {/* Job input — only for matching mode */}
      {mode === 'matching' && (
        <div id="matching-job-input-block">
          <label className="block text-sm font-medium mb-2">Job Description</label>
          <div className="relative">
            <textarea
              value={jobText}
              onChange={(e) => setJobText(e.target.value)}
              placeholder="Paste the job description..."
              maxLength={MAX_JOB_CHARS}
              className="w-full h-40 p-3 rounded-2xl border border-border bg-muted-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 resize-none transition-all duration-300"
              aria-label="Job Description"
            />
            <button
              onClick={loadSampleJob}
              className="absolute bottom-2 right-2 text-xs bg-card-hover px-3 py-1 rounded-lg border border-border hover:border-primary/50 text-foreground transition-all duration-300 cursor-pointer"
              aria-label="Load Sample Job Description"
            >
              Sample
            </button>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {jobText.length} / {MAX_JOB_CHARS} characters
          </p>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex gap-3">
        {mode === 'audit' ? (
          <button
            onClick={handleAnalyzeResume}
            disabled={!canAnalyze}
            className={`flex-1 py-3.5 rounded-3xl font-bold text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
              !canAnalyze
                ? 'bg-card-hover/50 text-muted-foreground cursor-not-allowed border border-border'
                : 'bg-primary text-primary-foreground hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98]'
            }`}
            aria-label="Start Resume Analysis"
          >
            {isAnalyzing ? 'Analyzing...' : 'Start Analysis'}
          </button>
        ) : (
          <>
            <button
              onClick={handleMatchJob}
              disabled={!canMatch}
              className={`flex-1 py-3.5 rounded-3xl font-bold text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                !canMatch
                  ? 'bg-card-hover/50 text-muted-foreground cursor-not-allowed border border-border'
                  : 'bg-primary text-primary-foreground hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98]'
              }`}
              aria-label="Match Resume with Job"
            >
              {isMatching ? 'Matching...' : 'Match Resume with Job'}
            </button>
            {isMatching && (
              <button
                onClick={cancelMatch}
                className="px-4 py-3 rounded-3xl border border-accent-rose-border/30 text-accent-rose bg-accent-rose-bg/30 hover:bg-accent-rose-bg hover:border-accent-rose-border transition-all flex items-center gap-2 cursor-pointer"
                aria-label="Cancel Matching"
              >
                <X size={18} />
                Cancel
              </button>
            )}
          </>
        )}
      </div>

      {/* Results */}
      {mode === 'audit' && analysisResult && (
        <ResumeAnalysisView analysis={analysisResult} />
      )}
      {mode === 'matching' && matchResult && <JobMatcherView match={matchResult} />}
    </div>
  );
}