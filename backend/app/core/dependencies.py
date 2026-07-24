"""
Shared FastAPI dependencies.

- get_db: yields an async DB session (re-exported for convenience)
- get_current_user: resolves + validates the JWT bearer token, loads the user
- RateLimiter: a minimal in-memory sliding-window limiter for AI endpoints
"""
import time
from collections import defaultdict

from fastapi import Depends, Request
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.core.exceptions import RateLimitExceededError, UnauthorizedError
from app.core.security import decode_access_token
from app.db.session import get_db_session
from app.models.user import User
from app.repositories.user_repository import UserRepository

oauth2_scheme = OAuth2PasswordBearer(tokenUrl=f"{settings.API_PREFIX}/auth/login", auto_error=False)


async def get_db(session: AsyncSession = Depends(get_db_session)) -> AsyncSession:
    return session


async def get_current_user(
    token: str | None = Depends(oauth2_scheme),
    db: AsyncSession = Depends(get_db),
) -> User:
    if token is None:
        raise UnauthorizedError("Authentication token is missing.")

    payload = decode_access_token(token)
    if payload is None:
        raise UnauthorizedError("Invalid or expired token.")

    user_repo = UserRepository(db)
    user = await user_repo.get_by_id(payload.sub)
    if user is None or not user.is_active:
        raise UnauthorizedError("User not found or inactive.")

    return user


class RateLimiter:
    """
    Minimal in-memory sliding-window rate limiter, keyed per user per route.

    Suitable for a single-instance deployment (App Runner with 1 task).
    If the app scales to multiple instances, replace the in-memory store
    with Redis — the interface below would stay identical.
    """

    def __init__(self, max_calls: int = settings.AI_RATE_LIMIT_PER_MINUTE, window_seconds: int = 60):
        self.max_calls = max_calls
        self.window_seconds = window_seconds
        self._calls: dict[str, list[float]] = defaultdict(list)

    async def __call__(self, request: Request, user: User = Depends(get_current_user)) -> None:
        key = f"{user.id}:{request.url.path}"
        now = time.monotonic()
        window_start = now - self.window_seconds

        self._calls[key] = [t for t in self._calls[key] if t > window_start]

        if len(self._calls[key]) >= self.max_calls:
            raise RateLimitExceededError(
                f"Rate limit exceeded: max {self.max_calls} requests per {self.window_seconds}s."
            )

        self._calls[key].append(now)


ai_rate_limiter = RateLimiter()
