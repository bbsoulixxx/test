# SoundCloud api-v2 (логика из soundcloud.rs вашего проекта)
import re
import aiohttp

API = "https://api-v2.soundcloud.com"
FALLBACK_ID = "QhVEWrrJKvW4uSU5u5EoI0FTXYUGzy5k"
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36"}
_cid = None

async def client_id(http, refresh=False):
    global _cid
    if _cid and not refresh:
        return _cid
    try:
        async with http.get("https://soundcloud.com", headers=UA) as r:
            m = re.search(r'"apiClient".{0,200}?"id":"([A-Za-z0-9]{10,64})"', await r.text(), re.S)
        _cid = m.group(1) if m else FALLBACK_ID
    except aiohttp.ClientError:
        _cid = FALLBACK_ID
    return _cid

async def get(http, url, params=None):
    for attempt in (0, 1):
        q = {**(params or {}), "client_id": await client_id(http, refresh=attempt == 1)}
        async with http.get(url, params=q, headers=UA) as r:
            if r.status in (401, 403) and attempt == 0:
                continue
            r.raise_for_status()
            return await r.json()

def playable(t):
    return [x for x in t.get("media", {}).get("transcodings", [])
            if not x.get("snipped") and "/preview" not in x["url"]
            and x["format"]["protocol"] in ("progressive", "hls")]

def card(t):
    user = t.get("user") or {}
    art = t.get("artwork_url") or user.get("avatar_url") or ""
    return {"id": t["id"], "title": t.get("title", ""), "artist": user.get("username", ""),
            "art": art.replace("-large", "-t500x500"), "duration": t.get("duration", 0) // 1000}

async def search(http, text):
    data = await get(http, f"{API}/search/tracks", {"q": text, "limit": 40})
    return [card(t) for t in data.get("collection", []) if playable(t)]

async def stream_url(http, track_id):
    track = await get(http, f"{API}/tracks/{track_id}")
    # сначала progressive mp3, затем HLS (iPhone играет его сам)
    items = sorted(playable(track), key=lambda x: x["format"]["protocol"] != "progressive")
    auth = track.get("track_authorization")
    for item in items:
        try:
            data = await get(http, item["url"], {"track_authorization": auth} if auth else None)
            return data["url"]
        except (aiohttp.ClientError, KeyError):
            continue
    return None
