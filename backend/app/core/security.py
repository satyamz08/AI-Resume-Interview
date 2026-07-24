"""
Security primitives: password hashing and JWT token lifecycle.

Kept isolated from business logic so auth mechanics can be audited,
swapped, or hardened (e.g. adding refresh tokens) without touching
routes or services.
"""
from datetime import datetime, timedelta, timezone
from typing import Any, Optional

from jose import JWTError, jwt
from passlib.context import CryptContext

from app.core.config import settings

_pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def hash_password(plain_password: str) -> str:
    """Hash a plaintext password using bcrypt."""
    return _pwd_context.hash(plain_password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify a plaintext password against its bcrypt hash."""
    return _pwd_context.verify(plain_password, hashed_password)


def create_access_token(subject: str, extra_claims: Optional[dict[str, Any]] = None) -> str:
    """
    Create a signed JWT access token.

    `subject` is typically the user's id (as a string). Additional
    non-sensitive claims (e.g. email) can be embedded via extra_claims.
    """
    expire = datetime.now(timezone.utc) + timedelta(
        minutes=settings.JWT_ACCESS_TOKEN_EXPIRE_MINUTES
    )
    payload: dict[str, Any] = {"sub": subject, "exp": expire}
    if extra_claims:
        payload.update(extra_claims)

    return jwt.encode(payload, settings.JWT_SECRET_KEY, algorithm=settings.JWT_ALGORITHM)


class TokenPayload:
    """Lightweight container for decoded token data."""

    def __init__(self, sub: str, exp: int):
        self.sub = sub
        self.exp = exp


def decode_access_token(token: str) -> Optional[TokenPayload]:
    """
    Decode and validate a JWT. Returns None if the token is invalid,
    malformed, or expired — callers translate that into a 401.
    """
    try:
        payload = jwt.decode(
            token, settings.JWT_SECRET_KEY, algorithms=[settings.JWT_ALGORITHM]
        )
        sub = payload.get("sub")
        exp = payload.get("exp")
        if sub is None or exp is None:
            return None
        return TokenPayload(sub=sub, exp=exp)
    except JWTError:
        return None
