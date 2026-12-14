import asyncio
from fastapi import APIRouter, Depends, HTTPException
from api.v1.schemas.analyze_schema import AnalyzeRequest, AnalyzeResponse
from api.v1.services.analyze_service import AnalyzeService

ROUTE_TIMEOUT_SECONDS = 6

router = APIRouter(prefix="/api/v1", tags=["Analysis"])

@router.post(
    "/analyze",
    response_model=AnalyzeResponse,
    summary="Analisa uma mensagem curta",
    description="Recebe uma mensagem e avalia se ela apresenta sinais de golpe."
)
async def analyze_message(
    request: AnalyzeRequest,
    service: AnalyzeService = Depends(AnalyzeService),
) -> AnalyzeResponse:
    try:
        result = await asyncio.wait_for(
            service.evaluate_message(request.message),
            timeout=ROUTE_TIMEOUT_SECONDS,
        )
        return AnalyzeResponse(**result)
    except asyncio.TimeoutError:
        raise HTTPException(
            status_code=504,
            detail=f"O modelo demorou mais de {ROUTE_TIMEOUT_SECONDS}s para responder. Tente novamente."
        ) from None
    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error)) from error
    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Erro interno ao processar a mensagem no ZapGuard: {error}",
        ) from error