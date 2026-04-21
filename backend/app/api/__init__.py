from .auth import router as auth_router
from .course import router as course_router
from .onboarding import router as onboarding_router
from .progress import router as progress_router
from .topic import router as topic_router

__all__ = [
    "auth_router",
    "course_router",
    "onboarding_router",
    "progress_router",
    "topic_router",
]
