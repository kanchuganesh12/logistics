"""Entry point to run the Abhiram Logistics API.

Usage:
    python server.py

Honors env vars: HOST (default 0.0.0.0), PORT (default 8040), RELOAD (default true).
"""
import os

import uvicorn


def _bool(value: str, default: bool = False) -> bool:
    if value is None:
        return default
    return value.strip().lower() in {"1", "true", "yes", "on"}


if __name__ == "__main__":
    host = os.getenv("HOST", "0.0.0.0")
    port = int(os.getenv("PORT", "8040"))
    reload = _bool(os.getenv("RELOAD"), default=True)

    uvicorn.run("main:app", host=host, port=port, reload=reload)
