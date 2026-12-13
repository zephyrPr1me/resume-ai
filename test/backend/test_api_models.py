from urllib.parse import quote

import pytest
from app.api.v1 import router as api_router
from app.main import app
from app.schemas import AnalysisResult, JobMatchResult, ProfileImprovementResult
from fastapi.testclient import TestClient

DEFAULT_MODEL = "google/gemma-4-31b-it:free"


@pytest.mark.parametrize("model", [None, "", "   "])
def test_analyze_resume_text_uses_default_for_unselected_model(
    monkeypatch: pytest.MonkeyPatch,
    model: str | None,
) -> None:
    called_models: list[str] = []

    async def fake_analysis(resume_text: str, job_description: str, model: str):
        called_models.append(model)
        return AnalysisResult(
            score=90,
            extractedSkills=[],
            strongPoints=[],
            gapsAndWeaknesses=[],
            atsChecklist=[],
        )

    monkeypatch.setattr(api_router, "call_openrouter_api", fake_analysis)
    url = "/api/v1/analyze-resume-text/"
    if model is not None:
        url += f"?model={quote(model)}"

    response = TestClient(app).post(url, json={"resumeText": "resume"})

    assert response.status_code == 200
    assert called_models == [DEFAULT_MODEL]


@pytest.mark.parametrize("model", [None, "", "   "])
def test_profile_recommendations_uses_default_for_unselected_model(
    monkeypatch: pytest.MonkeyPatch,
    model: str | None,
) -> None:
    called_models: list[str] = []

    async def fake_optimization(resume_text: str, model: str):
        called_models.append(model)
        return ProfileImprovementResult(
            atsOptimizedSummary="",
            improvedBulletPoints=[],
            learningPath=[],
        )

    monkeypatch.setattr(api_router, "call_optimization_api", fake_optimization)
    url = "/api/v1/generate-profile-recommendations/"
    if model is not None:
        url += f"?model={quote(model)}"

    response = TestClient(app).post(url, json={"resumeText": "resume"})

    assert response.status_code == 200
    assert called_models == [DEFAULT_MODEL]


@pytest.mark.parametrize("model", [None, "", "   "])
def test_match_job_uses_default_for_unselected_model(
    monkeypatch: pytest.MonkeyPatch,
    model: str | None,
) -> None:
    called_models: list[str] = []

    async def fake_match(resume_text: str, job_text: str, model: str):
        called_models.append(model)
        return JobMatchResult(
            matchScore=80,
            matchedSkills=[],
            missingSkills=[],
            recommendations="",
        )

    monkeypatch.setattr(api_router, "call_match_api", fake_match)
    url = "/api/v1/match-job/"
    if model is not None:
        url += f"?model={quote(model)}"

    response = TestClient(app).post(
        url,
        json={"resumeText": "resume", "jobText": "job description"},
    )

    assert response.status_code == 200
    assert called_models == [DEFAULT_MODEL]
