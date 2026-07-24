"""
Domain-specific exceptions and their FastAPI exception handlers.

Services raise these instead of HTTPException directly, keeping the
service layer framework-agnostic (it doesn't know about HTTP status
codes). Routers/handlers translate domain exceptions into HTTP
responses in one centralized place.
"""
from fastapi import FastAPI, Request, status
from fastapi.responses import JSONResponse


class AppError(Exception):
    """Base class for all domain-level application errors."""

    status_code: int = status.HTTP_400_BAD_REQUEST
    detail: str = "An unexpected error occurred."

    def __init__(self, detail: str | None = None):
        self.detail = detail or self.detail
        super().__init__(self.detail)


class NotFoundError(AppError):
    status_code = status.HTTP_404_NOT_FOUND
    detail = "Resource not found."


class UnauthorizedError(AppError):
    status_code = status.HTTP_401_UNAUTHORIZED
    detail = "Invalid credentials."


class ForbiddenError(AppError):
    status_code = status.HTTP_403_FORBIDDEN
    detail = "You do not have permission to perform this action."


class ConflictError(AppError):
    status_code = status.HTTP_409_CONFLICT
    detail = "Resource already exists."


class ValidationAppError(AppError):
    status_code = status.HTTP_422_UNPROCESSABLE_ENTITY
    detail = "Invalid input."


class FileValidationError(AppError):
    status_code = status.HTTP_400_BAD_REQUEST
    detail = "Uploaded file failed validation."


class AIProviderError(AppError):
    status_code = status.HTTP_502_BAD_GATEWAY
    detail = "The AI provider failed to generate a response."


class RateLimitExceededError(AppError):
    status_code = status.HTTP_429_TOO_MANY_REQUESTS
    detail = "Too many requests. Please try again shortly."


def register_exception_handlers(app: FastAPI) -> None:
    """Attach a single, consistent JSON error shape for all AppError subclasses."""

    @app.exception_handler(AppError)
    async def app_error_handler(request: Request, exc: AppError) -> JSONResponse:
        return JSONResponse(
            status_code=exc.status_code,
            content={"error": exc.__class__.__name__, "detail": exc.detail},
        )

    @app.exception_handler(Exception)
    async def unhandled_exception_handler(request: Request, exc: Exception) -> JSONResponse:
        return JSONResponse(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            content={"error": "InternalServerError", "detail": "An unexpected error occurred."},
        )
