import os
from functools import lru_cache

from dotenv import load_dotenv


load_dotenv()


class Settings:
    app_name: str = os.getenv("APP_NAME", "SkillTree API")
    database_url: str = os.getenv(
        "DATABASE_URL",
        "postgresql+psycopg://skilltree:skilltree@localhost:5432/skilltree",
    )
    jwt_secret: str = os.getenv("JWT_SECRET", "skilltree-dev-secret")
    frontend_origin: str = os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")
    auto_create_tables: bool = os.getenv("AUTO_CREATE_TABLES", "false").lower() == "true"


@lru_cache
def get_settings() -> Settings:
    return Settings()
