from datetime import datetime, timezone

from fastapi import APIRouter, Depends, Header, HTTPException, status
from motor.motor_asyncio import AsyncIOMotorDatabase

from config import get_settings
from db import get_db
from models.lead import LeadCreate, LeadOut, serialize_lead

router = APIRouter(prefix="/api/leads", tags=["leads"])


@router.post("", response_model=LeadOut, status_code=status.HTTP_201_CREATED)
async def create_lead(payload: LeadCreate, db: AsyncIOMotorDatabase = Depends(get_db)):
    doc = payload.model_dump()
    doc["status"] = "new"
    doc["created_at"] = datetime.now(timezone.utc)

    result = await db.leads.insert_one(doc)
    doc["_id"] = result.inserted_id

    # TODO: push lead to WhatsApp notification / CRM
    return serialize_lead(doc)


async def require_api_key(x_api_key: str | None = Header(default=None)):
    settings = get_settings()
    if not x_api_key or x_api_key != settings.ADMIN_API_KEY:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing API key",
        )


@router.get("", response_model=list[LeadOut], dependencies=[Depends(require_api_key)])
async def list_leads(
    limit: int = 100,
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    limit = max(1, min(limit, 500))
    cursor = db.leads.find().sort("created_at", -1).limit(limit)
    return [serialize_lead(doc) async for doc in cursor]
