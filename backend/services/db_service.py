from motor.motor_asyncio import AsyncIOMotorClient
from config.settings import MONGODB_URI, DB_NAME
from typing import Optional

_client: Optional[AsyncIOMotorClient] = None


def get_client() -> AsyncIOMotorClient:
    global _client
    if _client is None:
        # pymongo 4.x auto-loads certifi when installed; no need to pass tlsCAFile
        _client = AsyncIOMotorClient(MONGODB_URI)
    return _client


def get_database():
    return get_client()[DB_NAME]


def get_reports_collection():
    return get_database()["reports"]


def get_users_collection():
    return get_database()["users"]


async def close_db():
    global _client
    if _client:
        _client.close()
        _client = None
