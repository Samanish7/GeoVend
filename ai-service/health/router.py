from datetime import datetime, timezone
from fastapi import APIRouter
from sqlalchemy import create_engine, text
from utils.config import get_settings

router = APIRouter(prefix="/health", tags=["health"])


@router.get("")
def health_check():
    settings = get_settings()
    status = {
        "service": "geovend-ai-service",
        "status": "UP",
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }

    try:
        engine = create_engine(settings.database_url, pool_pre_ping=True)
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
        status["database"] = "UP"
    except Exception as exc:  # noqa: BLE001
        status["database"] = "DOWN"
        status["databaseError"] = str(exc)

    return status
