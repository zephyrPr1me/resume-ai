from io import BytesIO

import pymupdf
import pytest
from app.text_extractor import get_stream_extractor
from docx import Document


@pytest.mark.parametrize(
    ("filename", "content", "expected"),
    [
        ("resume.TXT", b"Resume text", "Resume text"),
        ("resume.md", b"# Resume\nPython", "# Resume\nPython"),
        (
            "resume.html",
            b"<h1>Resume</h1><p>Python &amp; SQL</p>",
            "Resume\nPython & SQL",
        ),
    ],
)
def test_text_extractor_reads_text_formats(
    filename: str,
    content: bytes,
    expected: str,
) -> None:
    extractor = get_stream_extractor(BytesIO(content), filename)

    assert extractor.extract() == expected


def test_pdf_extractor_reads_page_text() -> None:
    document = pymupdf.open()
    page = document.new_page()
    page.insert_text((72, 72), "Resume PDF")
    content = document.tobytes()
    document.close()

    extractor = get_stream_extractor(BytesIO(content), "resume.pdf")

    assert extractor.extract().strip() == "Resume PDF"


def test_docx_extractor_reads_paragraphs() -> None:
    document = Document()
    document.add_paragraph("First paragraph")
    document.add_paragraph("Second paragraph")
    content = BytesIO()
    document.save(content)

    extractor = get_stream_extractor(BytesIO(content.getvalue()), "resume.docx")

    assert extractor.extract() == "First paragraph\nSecond paragraph"


def test_text_extractor_rejects_unsupported_format() -> None:
    with pytest.raises(ValueError, match="Unsupported format: .csv"):
        get_stream_extractor(BytesIO(b"data"), "resume.csv")
