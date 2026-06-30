"""Application settings loaded from the environment.

Uses pydantic-settings so config is typed, validated at startup, and sourced
from environment variables (or a local .env) with sensible defaults.
"""

from __future__ import annotations

from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_prefix="API_", extra="ignore")

    app_name: str = "nextjs-fastapi-template"
    environment: str = "development"
    # Origins allowed by CORS. The Next.js dev server proxies /api in dev, so
    # this matters mainly when the frontend is served from a different origin.
    cors_origins: list[str] = ["http://localhost:3000"]


@lru_cache
def get_settings() -> Settings:
    """Return a cached Settings instance (parsed once per process)."""
    return Settings()
