from fastapi import APIRouter
from fastapi.responses import JSONResponse

router = APIRouter()

@router.get("/api/v1/health")
async def health_check():
    return JSONResponse("status: OK")
