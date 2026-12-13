"""Windmill runnable Python script for Suprsonic (search, scrape, enrich, email verify, transcribe, TTS, images)."""
# extra_requirements:
# suprsonic>=0.3.8
import os
from suprsonic import Suprsonic


def main(
    capability: str = "search",
    params: dict | None = None,
    suprsonic_api_key: str = "",
) -> dict:
    key = (suprsonic_api_key or os.environ.get("SUPRSONIC_API_KEY", "")).strip()
    if not key:
        raise ValueError("Set suprsonic_api_key or SUPRSONIC_API_KEY (https://suprsonic.ai/get-api-key?utm_source=windmill)")
    with Suprsonic(key, client_name="windmill-suprsonic/0.1.0") as client:
        res = client.run(capability, **(params or {"query": "Suprsonic unified API", "mode": "serp"}))
        return {"success": res.success, "data": res.data, "error": res.error, "request_id": res.request_id, "credits_used": res.credits_used}
