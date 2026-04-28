from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .api import auth_router, course_router, onboarding_router, progress_router, topic_router
from .config import get_settings
from .models import Base, engine


settings = get_settings()
app = FastAPI(title=settings.app_name)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_origin],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup() -> None:
    if settings.auto_create_tables:
        Base.metadata.create_all(bind=engine)


@app.get("/")
def healthcheck() -> dict[str, str]:
    return {"status": "SkillTree API running"}


app.include_router(auth_router, prefix="/api")
app.include_router(onboarding_router, prefix="/api")
app.include_router(course_router, prefix="/api")
app.include_router(topic_router, prefix="/api")
app.include_router(progress_router, prefix="/api")

# TODO: Add WebSocket support for live quiz rooms
