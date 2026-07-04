from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase

from config import get_settings

_client: AsyncIOMotorClient | None = None


def connect() -> None:
    """Create the Motor client. Called on app startup."""
    global _client
    settings = get_settings()
    _client = AsyncIOMotorClient(settings.MONGODB_URI)


def close() -> None:
    """Close the Motor client. Called on app shutdown."""
    global _client
    if _client is not None:
        _client.close()
        _client = None


def get_db() -> AsyncIOMotorDatabase:
    """FastAPI dependency that returns the app database."""
    if _client is None:
        raise RuntimeError("MongoDB client is not initialised")
    return _client[get_settings().DB_NAME]
