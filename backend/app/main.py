from __future__ import annotations

from contextlib import asynccontextmanager

from fastapi import APIRouter, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.exceptions import RequestValidationError

from app.config import settings
from app.controllers import auth, courses, payments, study_hub, system
from app.core.handlers import (
    app_error_handler,
    fastapi_http_exception_handler,
    starlette_http_exception_handler,
    validation_error_handler,
)
from fastapi.exceptions import HTTPException as FastAPIHTTPException
from starlette.exceptions import HTTPException as StarletteHTTPException
from app.db.session import engine
from app.exceptions import AppError
from app.middleware.request_id import RequestIDMiddleware


@asynccontextmanager
async def lifespan(app: FastAPI):
    yield
    await engine.dispose()


def create_app() -> FastAPI:
    app = FastAPI(
        title=settings.app_name,
        debug=settings.app_debug,
        lifespan=lifespan,
    )
    app.add_middleware(RequestIDMiddleware)

    _cors = [o.strip() for o in settings.cors_allowed_origins.split(",") if o.strip()]
    if _cors:
        app.add_middleware(
            CORSMiddleware,
            allow_origins=_cors,
            allow_credentials=True,
            allow_methods=["*"],
            allow_headers=["*"],
        )

    app.add_exception_handler(AppError, app_error_handler)  # type: ignore[arg-type]
    app.add_exception_handler(RequestValidationError, validation_error_handler)  # type: ignore[arg-type]
    app.add_exception_handler(FastAPIHTTPException, fastapi_http_exception_handler)  # type: ignore[arg-type]
    app.add_exception_handler(StarletteHTTPException, starlette_http_exception_handler)  # type: ignore[arg-type]

    @app.get("/health")
    async def root_health() -> dict[str, str]:
        return {"status": "ok"}

    api = APIRouter()
    api.include_router(system.router, tags=["system"])
    api.include_router(auth.router, tags=["auth"])
    api.include_router(courses.public_router, tags=["courses"])
    api.include_router(courses.admin_router, tags=["admin-courses"])
    api.include_router(study_hub.public_router, tags=["study-hub"])
    api.include_router(study_hub.admin_router, tags=["admin-content"])
    api.include_router(payments.router, tags=["payments"])
    app.include_router(api, prefix=settings.api_prefix)

    return app


app = create_app()
