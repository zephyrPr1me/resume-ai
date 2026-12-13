import json

import pytest
from app.ai import service
from app.schemas import AnalysisResult

ANALYSIS_RESPONSE = {
    "score": 85,
    "extractedSkills": ["Python"],
    "strongPoints": ["Clear experience"],
    "gapsAndWeaknesses": [],
    "atsChecklist": [],
}


@pytest.mark.asyncio
async def test_analyze_resume_uses_selected_model_and_validates_response(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    calls: list[tuple[str, str]] = []

    async def fake_call_llm(prompt: str, model: str) -> str:
        calls.append((prompt, model))
        return json.dumps(ANALYSIS_RESPONSE)

    monkeypatch.setattr(service, "call_llm", fake_call_llm)

    result = await service.analyze_resume(
        "Resume text",
        "Job description",
        model="test/provider-model",
    )

    assert isinstance(result, AnalysisResult)
    assert result.score == 85
    assert calls[0][1] == "test/provider-model"
    assert "Resume text" in calls[0][0]
    assert "Job description" in calls[0][0]


@pytest.mark.parametrize(
    ("response", "message"),
    [
        (None, "Empty response from AI service"),
        ("not valid JSON", "Failed to parse and validate AI response"),
    ],
)
@pytest.mark.asyncio
async def test_execute_ai_request_rejects_empty_or_invalid_response(
    monkeypatch: pytest.MonkeyPatch,
    response: str | None,
    message: str,
) -> None:
    async def fake_call_llm(prompt: str, model: str) -> str | None:
        return response

    monkeypatch.setattr(service, "call_llm", fake_call_llm)

    with pytest.raises(ValueError, match=message):
        await service._execute_ai_request("prompt", AnalysisResult)


@pytest.mark.asyncio
async def test_execute_ai_request_translates_timeout(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    async def fake_call_llm(prompt: str, model: str) -> str:
        raise TimeoutError

    monkeypatch.setattr(service, "call_llm", fake_call_llm)

    with pytest.raises(ValueError, match="request timed out"):
        await service._execute_ai_request("prompt", AnalysisResult)
