# Тексты с Genius: поиск песни и разбор её страницы
from html.parser import HTMLParser
from soundcloud import UA, other

class Lyrics(HTMLParser):
    def __init__(self):
        super().__init__()
        self.depth, self.skip, self.out = 0, 0, []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "br":
            if self.depth and not self.skip: self.out.append("\n")
            return
        if tag in ("img", "input", "hr", "meta"): return
        if self.skip: self.skip += 1
        elif self.depth and a.get("data-exclude-from-selection") == "true": self.skip = 1
        if self.depth: self.depth += 1
        elif a.get("data-lyrics-container") == "true": self.depth = 1
    def handle_endtag(self, tag):
        if tag in ("br", "img", "input", "hr", "meta"): return
        if self.skip: self.skip -= 1
        if self.depth:
            self.depth -= 1
            if not self.depth: self.out.append("\n")
    def handle_data(self, data):
        if self.depth and not self.skip: self.out.append(data)

def key(s):
    return "".join(c for c in s.casefold() if c.isalnum())

async def find(http, artist, title):
    data = await other(http, "https://genius.com/api/search", {"q": f"{artist} {title}"})
    for hit in (data.get("response") or {}).get("hits", []):
        song = hit.get("result") or {}
        found = key(song.get("title", ""))
        if not found or not key(title) or (found not in key(title) and key(title) not in found):
            continue
        async with http.get(song["url"], headers=UA) as r:
            if r.status != 200:
                print("genius:", r.status, flush=True)
                return {}
            parser = Lyrics()
            parser.feed(await r.text())
        text = "".join(parser.out).strip()
        return {"text": text, "url": song["url"]} if text else {}
    return {}
