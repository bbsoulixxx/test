# Веб-сервер мини-приложения и Telegram-бот в одном процессе
import asyncio, os, re
from pathlib import Path
import aiohttp
from aiohttp import web
import soundcloud as sc
import store
import genius

TOKEN = os.environ["BOT_TOKEN"]
APP_URL = os.environ.get("APP_URL") or os.environ["RENDER_EXTERNAL_URL"]
HERE = Path(__file__).parent

async def api_search(req):
    q = req.query.get("q", "").strip()[:100]
    if not q:
        return web.json_response({})
    return web.json_response(await sc.search(req.app["http"], q))

async def api_stream(req):
    url = await sc.stream_url(req.app["http"], int(req.match_info["id"]))
    if not url:
        raise web.HTTPNotFound()
    raise web.HTTPFound(url)

async def api_stats(req):
    name = req.query.get("name", "").strip()[:100]
    return web.json_response(await sc.stats(req.app["http"], name) if name else [])

async def api_avatars(req):
    names = [n[:60] for n in req.query.getall("n", [])][:2]
    return web.json_response(await sc.avatars(req.app["http"], names))

async def api_genius(req):
    artist, title = (req.query.get(k, "")[:100] for k in ("artist", "title"))
    return web.json_response(await genius.find(req.app["http"], artist, title) if title else {})

async def api_tracks(req):
    offset = req.query.get("offset", "")[:80]
    return web.json_response(await sc.all_tracks(req.app["http"], int(req.match_info["id"]), offset))

async def manifest(req):
    key = req.query.get("key", "")
    if not re.fullmatch(r"-?\d{1,20}\.[0-9a-f]{32}", key):
        key = ""
    return web.json_response({
        "name": "Lirix", "short_name": "Lirix", "start_url": f"/?key={key}" if key else "/",
        "display": "standalone", "background_color": "#000000", "theme_color": "#000000",
        "icons": [{"src": f"/icon-{n}.png", "sizes": f"{n}x{n}", "type": "image/png"} for n in (192, 512)],
    }, content_type="application/manifest+json")

def api(loader):
    async def handler(req):
        return web.json_response(await loader(req.app["http"], int(req.match_info["id"])))
    return handler

def page(name):
    async def handler(_):
        return web.FileResponse(HERE / name)
    return handler

async def bot(app):
    http, api = app["http"], f"https://api.telegram.org/bot{TOKEN}/"
    button = {"text": "Открыть плеер", "web_app": {"url": APP_URL}}
    async def call(method, **data):
        async with http.post(api + method, json=data, timeout=aiohttp.ClientTimeout(total=40)) as r:
            return await r.json()
    offset, ready = 0, False
    while True:
        try:
            if not ready:
                await call("setChatMenuButton", menu_button={"type": "web_app", **button})
                ready = True
            res = await call("getUpdates", offset=offset, timeout=30)
            if not res.get("ok"):
                await asyncio.sleep(5)
            for u in res.get("result", []):
                offset = u["update_id"] + 1
                msg = u.get("message")
                if msg and msg["chat"]["type"] == "private":
                    await call("sendMessage", chat_id=msg["chat"]["id"], text="🎧 E-music",
                               reply_markup={"inline_keyboard": [[button]]})
        except Exception as e:
            print("bot error:", type(e).__name__)
            await asyncio.sleep(5)

async def lifespan(app):
    app["http"] = aiohttp.ClientSession(timeout=aiohttp.ClientTimeout(total=20))
    task = asyncio.create_task(bot(app))
    yield
    task.cancel()
    await app["http"].close()

async def no_cache(_, response):
    response.headers["Cache-Control"] = "no-cache"

@web.middleware
async def errors(req, handler):
    try:
        return await handler(req)
    except web.HTTPException:
        raise
    except Exception as e:  # причина видна в Render → Logs
        print("error:", req.path, type(e).__name__, getattr(e, "status", ""), flush=True)
        return web.json_response({"error": type(e).__name__}, status=502)

app = web.Application(middlewares=[errors], client_max_size=1024 ** 2)
app.cleanup_ctx.append(store.connect)
app.add_routes([web.get("/manifest.json", manifest), web.get("/install.js", page("install.js")),
                web.get("/sw.js", page("sw.js")), web.get("/icon-192.png", page("icon-192.png")),
                web.get("/icon-512.png", page("icon-512.png")),
                web.post("/api/auth/{action:register|login}", store.account),
                web.get("/auth.js", page("auth.js")), web.get("/wave.js", page("wave.js")),
                web.get("/api/state", store.get_state), web.put("/api/state", store.put_state),
                web.get("/icon.png", page("icon.png"))])
app.on_response_prepare.append(no_cache)
app.cleanup_ctx.append(lifespan)
app.add_routes([web.get("/", page("index.html")), web.get("/style.css", page("style.css")),
                web.get("/app.js", page("app.js")), web.get("/api/search", api_search), web.get("/api/stats", api_stats), web.get("/api/genius", api_genius),
                web.get(r"/api/tracks/{id:\d+}", api_tracks), web.get("/api/avatars", api_avatars),
                web.get(r"/api/artist/{id:\d+}", api(sc.artist)),
                web.get(r"/api/playlist/{id:\d+}", api(sc.playlist)),
                web.get(r"/api/track/{id:\d+}", api(sc.track)),
                web.get(r"/api/related/{id:\d+}", api(sc.related)),
                web.get(r"/api/stream/{id:\d+}", api_stream)])
web.run_app(app, port=int(os.environ.get("PORT", 8080)))
