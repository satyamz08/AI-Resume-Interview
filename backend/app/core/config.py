"""
Centralized application configuration.

All environment-dependent values are loaded here via pydantic-settings.
No other module should call os.environ / os.getenv directly — always
import `settings` from this module. This keeps configuration a single
source of truth and makes testing (overriding settings) trivial.
"""
from functools import lru_cache
from typing import List

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    # --- App ---
    APP_NAME: str = "AI Resume & Interview Coach"
    ENVIRONMENT: str = "development"  # development | production
    DEBUG: bool = True
    API_PREFIX: str = "/api"

    # --- Security / JWT ---
    JWT_SECRET_KEY: str
    JWT_ALGORITHM: str = "HS256"
    JWT_ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24  # 24 hours

    # --- CORS ---
    CORS_ORIGINS: List[str] = ["http://localhost:5173", "http://localhost:8000"]

    # --- Database ---
    DATABASE_URL: str = "sqlite+aiosqlite:///./app.db"

    # --- Gemini AI ---
    GEMINI_API_KEY: str
    GEMINI_MODEL: str = "gemini-2.5-flash"

    # --- File Upload ---
    MAX_UPLOAD_SIZE_MB: int = 5
    ALLOWED_UPLOAD_EXTENSIONS: List[str] = [".pdf", ".docx"]
    ALLOWED_UPLOAD_MIME_TYPES: List[str] = [
        "application/pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ]

    # --- Rate Limiting ---
    AI_RATE_LIMIT_PER_MINUTE: int = 10

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="ignore",
    )


@lru_cache
def get_settings() -> Settings:
    """
    Cached settings accessor. Using lru_cache means the .env file is
    parsed only once per process, and the same Settings instance is
    reused everywhere (including inside FastAPI dependencies).
    """
    return Settings()


settings = get_settings()
