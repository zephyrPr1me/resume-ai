import pytest
from pydantic import BaseModel, ValidationError

from backend.app.schemas import (
    AnalysisResult,
    JobMatchResult,
    ProfileImprovementResult,
)


def _assert_strict_object_schemas(schema: dict) -> None:
    if isinstance(schema, dict):
        if schema.get("type") == "object":
            properties = schema.get("properties", {})
            assert schema.get("additionalProperties") is False
            assert set(schema.get("required", [])) == set(properties)
        for value in schema.values():
            _assert_strict_object_schemas(value)
    elif isinstance(schema, list):
        for value in schema:
            _assert_strict_object_schemas(value)


@pytest.mark.parametrize(
    "model",
    [AnalysisResult, JobMatchResult, ProfileImprovementResult],
)
def test_structured_output_schemas_require_all_fields_and_forbid_extras(
    model: type[BaseModel],
) -> None:
    _assert_strict_object_schemas(model.model_json_schema())


def test_analysis_result_rejects_missing_and_extra_fields() -> None:
    with pytest.raises(ValidationError):
        AnalysisResult.model_validate({"score": 80})

    with pytest.raises(ValidationError):
        AnalysisResult.model_validate(
            {
                "score": 80,
                "extractedSkills": [],
                "strongPoints": [],
                "gapsAndWeaknesses": [],
                "atsChecklist": [],
                "unexpected": True,
            }
        )
