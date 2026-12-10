# SoundCloud api-v2 (логика из soundcloud.rs вашего проекта)
import asyncio
import re
from urllib.parse import parse_qs, urlsplit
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
    return {"id": t["id"], "artist_id": user.get("id"), "title": t.get("title", ""), "artist": user.get("username", ""), "avatar": user.get("avatar_url") or "",
            "genre": t.get("genre") or "", "plays": t.get("playback_count") or 0,
            "artists": (t.get("publisher_metadata") or {}).get("artist") or "",
            "art": art.replace("-large", "-t500x500"), "duration": t.get("duration", 0) // 1000}

def pic(url):
    return (url or "").replace("-large", "-t500x500")

def person(u):
    return {"id": u["id"], "name": u.get("username", ""), "art": pic(u.get("avatar_url")),
            "followers": u.get("followers_count") or 0,
            "verified": bool(u.get("verified") or (u.get("badges") or {}).get("verified"))}

def collection(p):
    tracks = p.get("tracks") or []
    art = p.get("artwork_url") or next((x.get("artwork_url") for x in tracks if x.get("artwork_url")), "") \
        or (p.get("user") or {}).get("avatar_url")
    return {"id": p["id"], "title": p.get("title", ""), "art": pic(art), "album": bool(p.get("is_album")),
            "type": "ep" if p.get("set_type") == "ep" else
                    "single" if p.get("set_type") == "single" or p.get("track_count") == 1 else "album",
            "year": (p.get("release_date") or p.get("created_at") or "")[:4], "likes": p.get("likes_count") or 0,
            "artist": (p.get("user") or {}).get("username", ""), "duration": 0, "artist_id": (p.get("user") or {}).get("id")}

async def part(http, path, **params):
    # один неудачный раздел не должен ронять всю страницу
    try:
        return (await get(http, API + path, params)).get("collection", [])
    except (aiohttp.ClientError, asyncio.TimeoutError):
        return []

async def search(http, text):
    tracks, users, albums, lists = await asyncio.gather(
        part(http, "/search/tracks", q=text, limit=30), part(http, "/search/users", q=text, limit=10),
        part(http, "/search/albums", q=text, limit=10),
        part(http, "/search/playlists_without_albums", q=text, limit=10))
    return {"tracks": [card(t) for t in tracks if playable(t)], "artists": [person(u) for u in users],
            "albums": [collection(p) for p in albums], "playlists": [collection(p) for p in lists]}

async def artist(http, user_id):
    user, tracks, albums, lists = await asyncio.gather(
        get(http, f"{API}/users/{user_id}"), part(http, f"/users/{user_id}/toptracks", limit=30),
        part(http, f"/users/{user_id}/albums", limit=50),
        part(http, f"/users/{user_id}/playlists_without_albums", limit=20))
    if not tracks:
        tracks = await part(http, f"/users/{user_id}/tracks", limit=30)
    return {**person(user), "tracks": [card(t) for t in tracks if playable(t)],
            "albums": [collection(p) for p in albums], "playlists": [collection(p) for p in lists]}

async def playlist(http, playlist_id):
    data = await get(http, f"{API}/playlists/{playlist_id}")
    items = data.get("tracks", [])[:200]
    # api-v2 отдаёт часть треков только с id: догружаем пачками по 50
    missing = [str(t["id"]) for t in items if "media" not in t]
    full = {}
    for i in range(0, len(missing), 50):
        for t in await get(http, f"{API}/tracks", {"ids": ",".join(missing[i:i + 50])}):
            full[t["id"]] = t
    tracks = [full.get(t["id"], t) for t in items]
    return {**collection(data), "tracks": [card(t) for t in tracks if playable(t)]}

async def related(http, track_id):
    items = await part(http, f"/tracks/{track_id}/related", limit=20)
    return {"tracks": [card(t) for t in items if playable(t)]}

async def track(http, track_id):
    return card(await get(http, f"{API}/tracks/{track_id}"))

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

# ---------- цифры из других сервисов: только настоящие, при сомнении не показываем ----------
async def other(http, url, params):
    try:
        async with http.get(url, params=params, headers=UA, timeout=aiohttp.ClientTimeout(total=6)) as r:
            r.raise_for_status()
            return await r.json(content_type=None)
    except (aiohttp.ClientError, asyncio.TimeoutError, ValueError):
        return {}

async def yandex(http, name):
    base = "https://api.music.yandex.net"
    data = await other(http, base + "/search", {"text": name, "type": "artist", "page": 0})
    found = ((data.get("result") or {}).get("artists") or {}).get("results") or []
    match = next((a for a in found if a.get("name", "").casefold() == name.casefold()), None)
    if not match:
        return None
    info = await other(http, f"{base}/artists/{match['id']}/brief-info", {})
    count = ((info.get("result") or {}).get("stats") or {}).get("lastMonthListeners")
    return {"service": "yandex", "count": count, "label": "слушателей за месяц"} if count else None

async def deezer(http, name):
    data = await other(http, "https://api.deezer.com/search/artist", {"q": name, "limit": 10})
    same = [a for a in data.get("data", []) if a.get("name", "").casefold() == name.casefold()]
    count = max((a.get("nb_fan", 0) for a in same), default=0)
    return {"service": "deezer", "count": count, "label": "фанатов"} if count else None

async def stats(http, name):
    return [x for x in await asyncio.gather(yandex(http, name), deezer(http, name)) if x]

async def avatars(http, names):
    async def one(name):
        found = await part(http, "/search/users", q=name, limit=5)
        u = next((u for u in found if u.get("username", "").casefold() == name.casefold()), None)
        return name, (u or {}).get("avatar_url") or ""
    return dict(await asyncio.gather(*map(one, names)))

async def all_tracks(http, user_id, offset=""):
    params = {"limit": 30, "linked_partitioning": 1}
    if offset:
        params["offset"] = offset
    data = await get(http, f"{API}/users/{user_id}/tracks", params)
    next_offset = parse_qs(urlsplit(data.get("next_href") or "").query).get("offset", [""])[0]
    return {"tracks": [card(t) for t in data.get("collection", []) if playable(t)], "next": next_offset}
