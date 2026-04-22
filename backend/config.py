from pydantic_settings import BaseSettings
from functools import lru_cache

class Settings(BaseSettings):
    google_api_key: str = ""
    google_model: str = "gemini-2.5-flash"
    app_name: str = "Automotive Creator"
    debug: bool = False
    chroma_persist_dir: str = "./chroma_db"

    class Config:
        env_file = ".env"

@lru_cache()
def get_settings() -> Settings:
    return Settings()