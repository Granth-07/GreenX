# app/services/cache_service.py
import json
import logging

logger = logging.getLogger("tickerclone")

# For mock implementation, simple memory dict since asyncio-redis requires full DB startup
# We keep the interface async so replacing it with aioredis later is seamless
_MEMORY_CACHE = {}


async def get_cached(key: str) -> dict | list | None:
    """Returns parsed JSON from cache or None."""
    try:
        val = _MEMORY_CACHE.get(key)
        if val:
            return json.loads(val)
    except Exception as e:
        logger.warning(f"Cache get error for {key}: {e}")
    return None


async def set_cache(key: str, data: dict | list, ttl_seconds: int = 300) -> bool:
    """Serializes and saves to cache."""
    try:
        _MEMORY_CACHE[key] = json.dumps(data)
        # Note: manual TTL eviction not implemented in mock memory dict
        return True
    except Exception as e:
        logger.warning(f"Cache set error for {key}: {e}")
        return False


async def invalidate(key: str) -> None:
    _MEMORY_CACHE.pop(key, None)
