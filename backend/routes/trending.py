from fastapi import APIRouter
from services.fetch_trending import fetch_trending, fetch_devs_trending

router = APIRouter()

@router.get("/trending")
async def trending(language: str = "All", timeframe: str = "daily"):
    return await fetch_trending(language, timeframe)

@router.get("/trending/devs")
async def devs_trending(language: str = "All", timeframe: str = "daily"):
    return await fetch_devs_trending(language, timeframe)
