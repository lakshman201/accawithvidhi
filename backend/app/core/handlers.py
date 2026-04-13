from __future__ import annotations

from fastapi import Request, status
from fastapi.exceptions import HTTPException as FastAPIHTTPException
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException as StarletteHTTPException

from app.exceptions import AppError
from app.schemas.errors import ErrorBody, ErrorResponse


def _request_id(request: Request) -> str | None:
    return getattr(request.state, "request_id", None)


async def app_error_handler(request: Request, exc: AppError) -> JSONResponse:
    body = ErrorResponse(
        error=ErrorBody(
            code=exc.code,
            message=exc.message,
            request_id=_request_id(request),
        )
    )
    return JSONResponse(
        status_code=exc.status_code,
        content=body.model_dump(),
    )


async def validation_error_handler(
    request: Request,
    exc: RequestValidationError,
) -> JSONResponse:
    msg = exc.errors()[0].get("msg", "Invalid request") if exc.errors() else "Invalid request"
    body = ErrorResponse(
        error=ErrorBody(
            code="VALIDATION_ERROR",
            message=msg,
            request_id=_request_id(request),
        )
    )
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content=body.model_dump(),
    )


def _http_exception_to_response(
    request: Request,
    exc: FastAPIHTTPException | StarletteHTTPException,
) -> JSONResponse:
    detail = exc.detail
    if isinstance(detail, str):
        message = detail
    elif isinstance(detail, (list, dict)):
        message = str(detail)
    else:
        message = str(detail)
    body = ErrorResponse(
        error=ErrorBody(
            code="HTTP_ERROR",
            message=message,
            request_id=_request_id(request),
        )
    )
    return JSONResponse(status_code=exc.status_code, content=body.model_dump())


async def fastapi_http_exception_handler(
    request: Request,
    exc: FastAPIHTTPException,
) -> JSONResponse:
    return _http_exception_to_response(request, exc)


async def starlette_http_exception_handler(
    request: Request,
    exc: StarletteHTTPException,
) -> JSONResponse:
    return _http_exception_to_response(request, exc)
