"""
Top-level API router. Mounted at settings.API_PREFIX (default "/api") in main.py.

Each feature's routes live in their own module under api/routes/ and are
included here. This keeps main.py free of route definitions entirely.
"""
from fastapi import APIRouter

from app.api.routes import auth

api_router = APIRouter()

api_router.include_router(auth.router)

# The following are implemented in later phases (AI integration + streaming):
# from app.api.routes import resume, ats, cover_letter, interview, skills, chat, history
# api_router.include_router(resume.router)
# api_router.include_router(ats.router)
# api_router.include_router(cover_letter.router)
# api_router.include_router(interview.router)
# api_router.include_router(skills.router)
# api_router.include_router(chat.router)
# api_router.include_router(history.router)
