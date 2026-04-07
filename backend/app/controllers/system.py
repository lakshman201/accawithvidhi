from fastapi import APIRouter

from app.services import system_service

router = APIRouter()


@router.get("/health")
async def api_health() -> dict[str, str]:
    return {"status": "ok"}


@router.get("/ping")
async def api_ping() -> dict[str, str]:
    return await system_service.ping()
