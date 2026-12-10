# Сохранение лайков и истории в Postgres + проверка, что запрос от своего пользователя
import asyncio, re, hashlib, hmac, json, os, time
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

async def pool(app):
    if not app["db"] and DB:
        db = await asyncpg.create_pool(DB, min_size=0, max_size=3, max_inactive_connection_lifetime=30, command_timeout=10)
        await db.execute("CREATE TABLE IF NOT EXISTS state (uid BIGINT PRIMARY KEY, data TEXT NOT NULL)")
        await db.execute("CREATE TABLE IF NOT EXISTS users (id BIGSERIAL PRIMARY KEY, login TEXT UNIQUE NOT NULL, hash TEXT NOT NULL)")
        app["db"] = db

async def query(app, method, *args):
    if not DB:
        raise web.HTTPServiceUnavailable()
    for attempt in (1, 2, 3):
        try:
            await pool(app)
            return await getattr(app["db"], method)(*args)
        except Exception as e:  # оборванное соединение: повторяем на новом
            print("database error:", type(e).__name__, flush=True)
            if attempt == 3:
                raise web.HTTPBadGateway()
            await asyncio.sleep(attempt)

async def connect(app):
    app["db"] = None
    yield
    if app["db"]:
        await app["db"].close()

async def get_state(req):
    uid = user_id(req.headers.get("X-Auth", ""))
    row = await query(req.app, "fetchval", "SELECT data FROM state WHERE uid=$1", uid)
    return web.json_response({"data": json.loads(row) if row else None, "key": sign(uid)})

async def put_state(req):
    uid = user_id(req.headers.get("X-Auth", ""))
    body = await req.json()
    data = json.dumps({"likes": list(body["likes"])[:1000], "recent": list(body["recent"])[:20],
                       "follows": list(body.get("follows", []))[:500]}, ensure_ascii=False)
    await query(req.app, "execute",
        "INSERT INTO state VALUES ($1,$2) ON CONFLICT (uid) DO UPDATE SET data=$2", uid, data)
    return web.json_response({"ok": True})

# ---------- регистрация и вход ----------
tries = {}

def pw_hash(password, salt=None):
    salt = salt or os.urandom(16)
    key = hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1)
    return salt.hex() + "$" + key.hex()

def fail(status, text):
    return web.json_response({"error": text}, status=status)

async def account(req):
    ip = req.headers.get("X-Forwarded-For", req.remote or "").split(",")[0]
    now = time.time()
    recent = [t for t in tries.get(ip, []) if now - t < 300]
    if len(recent) >= 10:
        return fail(429, "Слишком много попыток, подождите 5 минут")
    tries[ip] = recent + [now]
    if not DB:
        return fail(503, "База данных не подключена")
    try:
        body = await req.json()
        login, password = str(body["login"]).strip().lower(), str(body["password"])
    except (ValueError, KeyError, TypeError):
        return fail(400, "Неверный запрос")
    if not re.fullmatch(r"[a-z0-9_.-]{3,32}", login):
        return fail(400, "Логин: 3–32 символа, латиница, цифры, _ . -")
    if not 8 <= len(password) <= 128:
        return fail(400, "Пароль: от 8 символов")
    if req.match_info["action"] == "register":
        hashed = await asyncio.to_thread(pw_hash, password)
        uid = await query(req.app, "fetchval",
            "INSERT INTO users (login, hash) VALUES ($1,$2) ON CONFLICT (login) DO NOTHING RETURNING id", login, hashed)
        if not uid:
            return fail(409, "Этот логин уже занят")
    else:
        row = await query(req.app, "fetchrow", "SELECT id, hash FROM users WHERE login=$1", login)
        salt = bytes.fromhex(row["hash"].split("$")[0]) if row else bytes(16)
        hashed = await asyncio.to_thread(pw_hash, password, salt)
        if not row or not hmac.compare_digest(hashed, row["hash"]):
            return fail(401, "Неверный логин или пароль")
        uid = row["id"]
    # у аккаунтов отрицательные номера, чтобы не пересекаться с Telegram
    return web.json_response({"login": login, "key": sign(-uid)})
