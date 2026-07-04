from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import db
from config import get_settings
from routes.leads import router as leads_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    db.connect()
    # Ensure the leads collection is indexed for the admin listing query.
    try:
        await db.get_db().leads.create_index("created_at")
    except Exception:
        pass
    yield
    db.close()


settings = get_settings()

app = FastAPI(
    title="Abhiram Logistics API",
    description="Lead capture API for the Abhiram Logistics website.",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

app.include_router(leads_router)


@app.get("/", tags=["health"])
async def root():
    return {"service": "Abhiram Logistics API", "status": "ok"}


@app.get("/health", tags=["health"])
async def health():
    return {"status": "healthy"}
