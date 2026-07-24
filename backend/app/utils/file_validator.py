"""
Upload validation: extension, MIME type (sniffed from content, not
trusted from the client), and size limit. Raises FileValidationError
on any failure so callers can bubble a clean 400 to the client.
"""
from pathlib import Path

from fastapi import UploadFile

from app.core.config import settings
from app.core.exceptions import FileValidationError

# Magic-byte signatures used to sniff real file type, since a client-supplied
# filename/content-type header can be spoofed.
_PDF_SIGNATURE = b"%PDF-"
_DOCX_SIGNATURE = b"PK\x03\x04"  # DOCX is a zip archive


async def validate_resume_file(file: UploadFile) -> bytes:
    """
    Validates extension, declared content-type, actual file size, and
    file signature. Returns the raw file bytes if valid.
    """
    filename = file.filename or ""
    extension = Path(filename).suffix.lower()

    if extension not in settings.ALLOWED_UPLOAD_EXTENSIONS:
        raise FileValidationError(
            f"Unsupported file extension '{extension}'. Allowed: {settings.ALLOWED_UPLOAD_EXTENSIONS}"
        )

    if file.content_type not in settings.ALLOWED_UPLOAD_MIME_TYPES:
        raise FileValidationError(f"Unsupported content type '{file.content_type}'.")

    contents = await file.read()
    await file.seek(0)

    size_mb = len(contents) / (1024 * 1024)
    if size_mb > settings.MAX_UPLOAD_SIZE_MB:
        raise FileValidationError(
            f"File too large ({size_mb:.2f}MB). Max allowed is {settings.MAX_UPLOAD_SIZE_MB}MB."
        )

    if extension == ".pdf" and not contents.startswith(_PDF_SIGNATURE):
        raise FileValidationError("File does not appear to be a valid PDF.")
    if extension == ".docx" and not contents.startswith(_DOCX_SIGNATURE):
        raise FileValidationError("File does not appear to be a valid DOCX.")

    return contents
