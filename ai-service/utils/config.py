from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    ai_provider: str = "openai"
    openai_api_key: str = ""
    gemini_api_key: str = ""
    database_url: str = "postgresql://geovend_user:geovend_pass@localhost:5432/geovend"
    backend_url: str = "http://localhost:8080"
    port: int = 8000

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")


@lru_cache
def get_settings() -> Settings:
    return Settings()
