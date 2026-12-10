# Сохранение лайков и истории в Postgres + проверка, что запрос от своего пользователя
import hashlib, hmac, json, os, time
from urllib.parse import parse_qsl
import asyncpg
from aiohttp import web

TOKEN = os.environ["BOT_TOKEN"].encode()
DB = os.environ.get("DATABASE_URL")

def sign(uid):
    return f"{uid}." + hmac.new(TOKEN, f"sync:{uid}".encode(), hashlib.sha256).hexdigest()[:32]

def user_id(auth):
    kind, _, value = auth.partition(":")
    try:
        if kind == "key" and hmac.compare_digest(value, sign(int(value.split(".")[0]))):
            return int(value.split(".")[0])
        if kind == "tg":  # подпись Telegram initData
            data = dict(parse_qsl(value))
            got = data.pop("hash")
            check = "\n".join(f"{k}={v}" for k, v in sorted(data.items()))
            secret = hmac.new(b"WebAppData", TOKEN, hashlib.sha256).digest()
            good = hmac.new(secret, check.encode(), hashlib.sha256).hexdigest()
            if hmac.compare_digest(got, good) and time.time() - int(data["auth_date"]) < 7 * 86400:
                return json.loads(data["user"])["id"]
    except (KeyError, ValueError, TypeError):
        pass
    raise web.HTTPUnauthorized()

async def connect(app):
    app["db"] = None
    if DB:
        try:
            app["db"] = await asyncpg.create_pool(DB, min_size=0, max_size=3)
            await app["db"].execute("CREATE TABLE IF NOT EXISTS state (uid BIGINT PRIMARY KEY, data TEXT NOT NULL)")
        except Exception as e:
            print("database error:", type(e).__name__)
            app["db"] = None
    yield
    if app["db"]:
        await app["db"].close()

async def get_state(req):
    uid = user_id(req.headers.get("X-Auth", ""))
    if not req.app["db"]:
        raise web.HTTPServiceUnavailable()
    row = await req.app["db"].fetchval("SELECT data FROM state WHERE uid=$1", uid)
    return web.json_response({"data": json.loads(row) if row else None, "key": sign(uid)})

async def put_state(req):
    uid = user_id(req.headers.get("X-Auth", ""))
    if not req.app["db"]:
        raise web.HTTPServiceUnavailable()
    body = await req.json()
    data = json.dumps({"likes": list(body["likes"])[:1000], "recent": list(body["recent"])[:20]}, ensure_ascii=False)
    await req.app["db"].execute(
        "INSERT INTO state VALUES ($1,$2) ON CONFLICT (uid) DO UPDATE SET data=$2", uid, data)
    return web.json_response({"ok": True})
