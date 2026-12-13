import json

import pytest
from app.ai.utils import extract_and_repair_json


@pytest.mark.parametrize(
    ("response", "expected"),
    [
        ('{"score": 90}', {"score": 90}),
        ('Result:\n```json\n{"score": 90}\n```\nDone', {"score": 90}),
        ("{score: 90,}", {"score": 90}),
        ('\ufeff\u200b{"score": 90}', {"score": 90}),
    ],
)
def test_extract_and_repair_json_returns_parsable_object(
    response: str,
    expected: dict[str, int],
) -> None:
    result = extract_and_repair_json(response)

    assert json.loads(result) == expected


def test_extract_and_repair_json_preserves_unrepairable_response() -> None:
    response = "not valid JSON"

    assert extract_and_repair_json(response) == response
