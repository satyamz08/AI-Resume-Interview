"""
Extracts plain text from uploaded resume files (PDF via PyMuPDF, DOCX
via python-docx). Kept separate from validation so each utility has a
single responsibility.
"""
import io

import fitz  # PyMuPDF
from docx import Document

from app.core.exceptions import FileValidationError


def extract_text_from_pdf(file_bytes: bytes) -> str:
    try:
        with fitz.open(stream=file_bytes, filetype="pdf") as doc:
            return "\n".join(page.get_text() for page in doc).strip()
    except Exception as exc:
        raise FileValidationError(f"Failed to parse PDF: {exc}") from exc


def extract_text_from_docx(file_bytes: bytes) -> str:
    try:
        document = Document(io.BytesIO(file_bytes))
        return "\n".join(p.text for p in document.paragraphs).strip()
    except Exception as exc:
        raise FileValidationError(f"Failed to parse DOCX: {exc}") from exc


def extract_resume_text(file_bytes: bytes, extension: str) -> str:
    extension = extension.lower()
    if extension == ".pdf":
        text = extract_text_from_pdf(file_bytes)
    elif extension == ".docx":
        text = extract_text_from_docx(file_bytes)
    else:
        raise FileValidationError(f"Unsupported extension for parsing: {extension}")

    if not text:
        raise FileValidationError("Could not extract any text from the uploaded file.")

    return text
