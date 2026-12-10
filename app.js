const $ = id => document.getElementById(id);
const tg = window.Telegram?.WebApp;
tg?.ready(); tg?.expand(); tg?.disableVerticalSwipes?.();

// значки из src/design/icons/registry.ts
const wrap = (kind, vb, d) => `<svg viewBox="${vb}" ${kind === 'fill' ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'}>${d}</svg>`;
const line = d => wrap('stroke', '0 0 24 24', d);
const ICON = Object.fromEntries(Object.entries({
  play: ['fill', '0 0 24 24', `<path d="M8 5.6v12.8c0 1 1.1 1.6 2 1.1l10.3-6.4c.8-.5.8-1.7 0-2.2L10 4.5c-.9-.5-2 .1-2 1.1Z"/>`],
  pause: ['fill', '0 0 24 24', `<g transform="translate(12 12) scale(0.86) translate(-12 -12)"><path d="M10.65 19.11V4.89C10.65 3.54 10.08 3 8.64 3H5.01C3.57 3 3 3.54 3 4.89V19.11C3 20.46 3.57 21 5.01 21H8.64C10.08 21 10.65 20.46 10.65 19.11Z"/><path d="M21 19.11V4.89C21 3.54 20.43 3 18.99 3H15.36C13.93 3 13.35 3.54 13.35 4.89V19.11C13.35 20.46 13.92 21 15.36 21H18.99C20.43 21 21 20.46 21 19.11Z"/></g>`],
  next: ['fill', '0 0 24 24', `<path d="M5.5 6.4v11.2c0 .9 1 1.4 1.7.9l7.4-5.6c.6-.4.6-1.4 0-1.8L7.2 5.5c-.7-.5-1.7 0-1.7.9Z"/><rect x="16.3" y="5" width="2.6" height="14" rx="1.3"/>`],
  prev: ['fill', '0 0 24 24', `<path d="M18.5 6.4v11.2c0 .9-1 1.4-1.7.9l-7.4-5.6c-.6-.4-.6-1.4 0-1.8l7.4-5.6c.7-.5 1.7 0 1.7.9Z"/><rect x="5.1" y="5" width="2.6" height="14" rx="1.3"/>`],
  down: ['stroke', '0 0 24 24', `<path d="m6 9 6 6 6-6"/>`],
  back: ['stroke', '0 0 24 24', `<path d="m15 6-6 6 6 6"/>`],
  home: ['stroke', '0 0 24 24', `<path d="M12 18V15"/><path d="M20.6398 19.2398C20.3998 20.6498 19.0298 21.8098 17.5998 21.8098H6.39978C4.95978 21.8098 3.59978 20.6598 3.35978 19.2398L2.02978 11.2798C1.85978 10.2998 2.35978 8.98985 3.13978 8.36985L10.0698 2.81985C11.1298 1.96985 12.8598 1.96985 13.9298 2.82985L20.8598 8.36985C21.6298 8.98985 22.1298 10.2998 21.9698 11.2798L21.3498 14.9998"/>`],
  library: ['stroke', '0 0 24 24', `<path d="M20.5002 11V17C20.5002 17.14 20.5002 17.28 20.4902 17.42"/><path d="M3.5 18V7C3.5 3 4.5 2 8.5 2H15.5C19.5 2 20.5 3 20.5 7"/><path d="M6.35 15H20.5V18.5C20.5 20.43 18.93 22 17 22H7C5.07 22 3.5 20.43 3.5 18.5V17.85C3.5 16.28 4.78 15 6.35 15Z"/><path d="M8 7H16"/><path d="M8 10.5H13"/>`],
  heart: ['stroke', '0 0 24 24', `<path d="M20.59 4.96961C21.47 5.95961 22 7.25961 22 8.68961C22 15.6896 15.52 19.8196 12.62 20.8196C12.28 20.9396 11.72 20.9396 11.38 20.8196C8.48 19.8196 2 15.6896 2 8.68961C2 5.59961 4.49 3.09961 7.56 3.09961C9.38 3.09961 10.99 3.97961 12 5.33961C13.01 3.97961 14.63 3.09961 16.44 3.09961"/>`],
  heartFilled: ['fill', '0 0 24 24', `<path d="M20.59 4.96961C21.47 5.95961 22 7.25961 22 8.68961C22 15.6896 15.52 19.8196 12.62 20.8196C12.28 20.9396 11.72 20.9396 11.38 20.8196C8.48 19.8196 2 15.6896 2 8.68961C2 5.59961 4.49 3.09961 7.56 3.09961C9.38 3.09961 10.99 3.97961 12 5.33961C13.01 3.97961 14.63 3.09961 16.44 3.09961C18.1 3.09961 19.6 3.79961 20.59 4.96961Z"/>`],
  check: ['stroke', '0 0 24 24', `<path d="m5 12.5 4.5 4.5L19 7.5"/>`]
}).map(([name, def]) => [name, wrap(...def)]));
ICON.search = wrap('fill', '0 0 24 24', `<g stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="9" fill="currentColor"/><path fill="currentColor" d="M18.8978 20.4629C19.1822 22.1242 20.3546 22.4637 21.4838 21.2188C22.5159 20.0805 22.1195 18.9585 20.5969 18.7278C19.4713 18.5472 18.7052 19.3313 18.8978 20.4629Z"/></g>`);
const icon = (el, name) => el.innerHTML = ICON[name];
document.querySelectorAll('[data-i]').forEach(el => icon(el, el.dataset.i));
const audio = $('audio');
const load = k => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} if (k === 'likes' || k === 'recent') push(); };
let likes = load('likes'), recent = load('recent'), queue = [], pos = 0;
const time = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

function item(t, kind, onTap) {
  const b = document.createElement('button'), img = new Image(), m = document.createElement('div');
  const title = document.createElement('b'), artist = document.createElement('span');
  b.className = kind; img.src = t.art; img.alt = ''; img.loading = 'lazy';
  title.textContent = t.title; artist.textContent = t.artist;
  if (kind.startsWith('card')) b.append(img, title, artist);
  else { m.className = 'meta'; m.append(title, artist); b.append(img, m); }
  b.onclick = onTap;
  return b;
}
function render(box, tracks, empty, kind = 'track') {
  box.replaceChildren(...tracks.map((t, i) => item(t, kind, () => { queue = [...tracks]; start(i); })));
  if (!tracks.length) {
    const p = document.createElement('p'); p.className = 'empty'; p.textContent = empty; box.append(p);
  }
}
function hero() {
  const box = $('hero'), list = recent.length ? recent : likes, t = list[0];
  if (!t) return box.replaceChildren(Object.assign(document.createElement('p'), { className: 'empty', textContent: 'Найдите первый трек во вкладке «Поиск»' }));
  const img = new Image(), m = document.createElement('div'), btn = document.createElement('button');
  img.src = t.art; img.alt = ''; m.className = 'meta'; btn.className = 'pill'; btn.textContent = 'Слушать';
  m.append(Object.assign(document.createElement('b'), { textContent: t.title }), Object.assign(document.createElement('span'), { textContent: t.artist }), btn);
  btn.onclick = () => { queue = [...list]; start(0); };
  box.style.setProperty('--art', `url("${t.art}")`);
  box.replaceChildren(img, m);
}
function library() {
  hero();
  render($('likes'), likes, 'Нажмите на сердечко в плеере, и трек появится здесь');
  render($('recent'), recent, 'Здесь будет история', 'card');
}
function drawQueue() {
  $('queue').replaceChildren(...queue.map((t, i) => item(t, i === pos ? 'track on' : 'track', () => start(i))));
}
const liked = () => likes.some(t => t.id === queue[pos]?.id);

function start(i) {
  pos = (i + queue.length) % queue.length;
  const t = queue[pos];
  audio.src = `/api/stream/${t.id}`;
  audio.play().catch(() => {});
  $('title').textContent = $('miniTitle').textContent = t.title;
  $('artist').classList.remove('tapped');
  $('artist').textContent = $('miniArtist').textContent = t.artist;
  $('art').src = $('miniArt').src = t.art;
  icon($('like'), liked() ? 'heartFilled' : 'heart');
  $('seek').value = 0; $('seek').style.setProperty('--p', '0%'); $('cur').textContent = '0:00'; $('dur').textContent = time(t.duration);
  $('mini').hidden = false;
  recent = [t, ...recent.filter(x => x.id !== t.id)].slice(0, 20);
  save('recent', recent); library(); drawQueue(); lyrics(t); backdrop(t.art);
  $('full').style.setProperty('--art', `url("${t.art}")`);
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist, artwork: t.art ? [{ src: t.art }] : [] });
  }
}
const toggle = () => audio.paused ? audio.play().catch(() => {}) : audio.pause();
$('play').onclick = toggle;
$('miniPlay').onclick = e => { e.stopPropagation(); toggle(); };
$('prev').onclick = () => start(pos - 1);
$('next').onclick = () => start(pos + 1);
audio.onplay = audio.onpause = () => {
  const name = audio.paused ? 'play' : 'pause';
  icon($('play'), name); icon($('miniPlay'), name);
  document.body.classList.toggle('playing', !audio.paused);
};
$('miniNext').onclick = e => { e.stopPropagation(); start(pos + 1); };
audio.onended = () => start(pos + 1);
audio.onerror = () => $('artist').textContent = $('miniArtist').textContent = 'Не удалось загрузить трек';
audio.ontimeupdate = () => {
  syncLyrics();
  $('cur').textContent = time(audio.currentTime);
  $('seek').value = audio.currentTime / (audio.duration || queue[pos].duration) * 1000 || 0;
  $('seek').style.setProperty('--p', $('seek').value / 10 + '%');
};
$('seek').oninput = e => audio.currentTime = e.target.value / 1000 * (audio.duration || queue[pos].duration);
if ('mediaSession' in navigator) {
  navigator.mediaSession.setActionHandler('previoustrack', () => start(pos - 1));
  navigator.mediaSession.setActionHandler('nexttrack', () => start(pos + 1));
}
$('like').onclick = () => {
  likes = liked() ? likes.filter(t => t.id !== queue[pos].id) : [queue[pos], ...likes];
  icon($('like'), liked() ? 'heartFilled' : 'heart');
  save('likes', likes); library();
};
$('mini').onclick = () => $('full').hidden = false;
const wait = ms => new Promise(r => setTimeout(r, ms));
const el = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls || '', textContent: text || '' });
const main = document.querySelector('main');
let tab = 'home', stack = [], view = 0;

async function closeFull() {
  $('full').classList.add('out');
  await wait(200);
  $('full').hidden = true; $('full').classList.remove('out');
}
$('close').onclick = closeFull;

// плавная смена экрана: гаснем, меняем содержимое, проявляемся
async function fade(change) {
  const id = ++view;
  main.classList.add('out');
  await wait(180);
  if (id !== view) return;
  change();
  scrollTo(0, 0);
  main.classList.remove('out');
}
function show() {
  const page = stack[stack.length - 1];
  ['home', 'search', 'library'].forEach(n => $(n).hidden = !!page || n !== tab);
  $('detail').hidden = !page;
  if (page) { page.node.refresh?.(); $('detail').replaceChildren(page.node); }
  page ? tg?.BackButton?.show() : tg?.BackButton?.hide();
}
const back = () => fade(() => { stack.pop(); show(); });
tg?.BackButton?.onClick(() => $('full').hidden ? back() : closeFull());

function shelf(title, list, kind) {
  if (!list?.length) return [];
  const row = el('div', 'hscroll');
  row.append(...list.map(x => item(
    { art: x.art, title: x.name || x.title, artist: kind === 'artist' ? 'Исполнитель' : x.artist },
    kind === 'artist' ? 'card round' : 'card', () => open(kind === 'artist' ? 'artist' : 'playlist', x.id))));
  return [el('h2', '', title), row];
}
const SERVICES = { soundcloud: ['SoundCloud', '#ff5500'], yandex: ['Яндекс Музыка', '#ffcc00'], deezer: ['Deezer', '#a238ff'] };
const compact = n => new Intl.NumberFormat('ru', { notation: 'compact', maximumFractionDigits: 1 }).format(n);
const CHECK = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="m7 12.5 3.2 3.2L17 9" fill="none" stroke="#000" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CLOUD = '<svg viewBox="0 0 24 24" fill="#fff"><path d="M9 7v10h10a3.5 3.5 0 0 0 0-7h-.6A5 5 0 0 0 9 7ZM6 9v8h1.5V9ZM3 11v6h1.5v-6Z"/></svg>';

function stat(service, count, label) {
  const [name, color] = SERVICES[service], row = el('div', 'stat');
  const dot = el('i'); dot.style.background = color;
  row.append(dot, el('span', '', `${name}: ${compact(count)} ${label}`));
  return row;
}
// карточка «Тебе понравилось» и отдельная страница с этими треками
function likedBlock(artist) {
  const box = el('div');
  const mine = () => likes.filter(t => t.artist_id === artist.id || (!t.artist_id && t.artist === artist.name));
  box.refresh = () => {
    const list = mine();
    if (!list.length) return box.replaceChildren();
    const b = el('button', 'liked'), art = el('span', 'liked-art'), img = new Image(), mark = el('i'), m = el('span', 'meta');
    img.src = artist.art; img.alt = ''; mark.innerHTML = CLOUD; art.append(img, mark);
    m.append(el('b', '', 'Тебе понравилось'), el('span', '', `Треков: ${list.length} • ${artist.name}`));
    b.append(art, m); b.onclick = () => openLiked(artist, mine);
    box.replaceChildren(b);
  };
  box.refresh();
  return box;
}
function openLiked(artist, mine) {
  const node = el('div'), link = el('button', 'icon back');
  icon(link, 'back'); link.setAttribute('aria-label', 'Назад'); link.onclick = back;
  node.refresh = () => {
    const tracks = mine(), list = el('div');
    render(list, tracks, 'Здесь пока нет треков');
    node.replaceChildren(link, head({ id: artist.id, title: 'Тебе понравилось', art: artist.art, artist: artist.name, artist_id: artist.id, album: false, tracks }, 'playlist'),
      el('h2', '', 'Треки'), list);
  };
  node.refresh();
  fade(() => { stack.push({ node }); show(); });
}
function releases(list) {
  if (!list.length) return [];
  const sorted = [...list].sort((a, b) => b.likes - a.likes);
  const tabs = el('div', 'tabs'), row = el('div', 'hscroll');
  const names = { all: 'All', album: 'Albums', single: 'Singles', ep: 'EPs' };
  const pick = type => {
    [...tabs.children].forEach(b => b.classList.toggle('on', b.dataset.type === type));
    const shown = sorted.filter(x => type === 'all' || x.type === type);
    row.replaceChildren(...shown.map(x => item({ art: x.art, title: x.title, artist: [x.year, names[x.type].replace(/s$/, '')].filter(Boolean).join(' • ') }, 'card', () => open('playlist', x.id))));
    if (!shown.length) row.append(el('p', 'empty', 'Пока пусто'));
    row.scrollLeft = 0;
  };
  tabs.append(...Object.entries(names).map(([type, label]) => {
    const b = el('button', '', label); b.dataset.type = type; b.onclick = () => pick(type); return b;
  }));
  pick('all');
  return [el('h2', '', 'Популярные релизы'), tabs, row];
}
function artistPage(data, list) {
  const extra = el('div', 'stats');
  extra.append(stat('soundcloud', data.followers, 'подписчиков'));
  fetch(`/api/stats?name=${encodeURIComponent(data.name)}`).then(r => r.ok ? r.json() : [])
    .then(all => extra.append(...all.map(s => stat(s.service, s.count, s.label)))).catch(() => {});
  const top = el('div');
  render(top, data.tracks.slice(0, 10), 'Здесь нет доступных треков');
  return [head(data, 'artist'), extra, likedBlock(data), el('h2', '', 'Популярные треки'), top,
    ...releases(data.albums), ...shelf('Плейлисты', data.playlists, 'playlist')];
}
function head(data, kind) {
  const box = el('div', 'head' + (kind === 'artist' ? ' round' : ''));
  const img = new Image(), play = el('button', 'pill', 'Слушать');
  img.src = data.art; img.alt = '';
  box.style.setProperty('--art', `url("${data.art}")`);
  box.append(img);
  if (data.verified) {
    const badge = el('div', 'verified');
    badge.innerHTML = CHECK;
    badge.style.color = SERVICES.soundcloud[1];
    badge.append(el('span', '', 'Подтверждено SoundCloud'));
    box.append(badge);
  }
  box.append(el('h1', '', data.name || data.title));
  if (kind !== 'artist') {
    const owner = el('button', 'artist', data.artist);
    owner.onclick = () => openArtist(owner, data.artist_id);
    box.append(el('p', 'sub', data.album ? 'Альбом' : 'Плейлист'), owner);
  }
  play.disabled = !data.tracks.length;
  play.onclick = () => { queue = [...data.tracks]; start(0); };
  box.append(play);
  return box;
}
async function open(kind, id) {
  const node = el('div'), page = { node };
  const link = el('button', 'icon back'); icon(link, 'back'); link.setAttribute('aria-label', 'Назад'); link.onclick = back;
  const load = async () => {
    node.replaceChildren(link, el('p', 'empty', 'Загружаем…'));
    try {
      const r = await fetch(`/api/${kind}/${id}`);
      if (!r.ok) throw r.status;
      const data = await r.json(), list = el('div');
      render(list, data.tracks, 'Здесь нет доступных треков');
      node.replaceChildren(link, ...(kind === 'artist' ? artistPage(data, list) : [head(data, kind), el('h2', '', 'Треки'), list]));
      node.refresh = () => [...node.children].forEach(c => c.refresh?.());
      node.classList.remove('rise'); void node.offsetWidth; node.classList.add('rise');
    } catch (e) {
      const retry = el('button', 'pill', 'Повторить'); retry.onclick = load;
      node.replaceChildren(link, el('p', 'empty', `Не удалось загрузить страницу (${typeof e === 'number' ? 'код ' + e : 'нет связи или ошибка приложения'})`), retry);
    }
  };
  load();
  await fade(() => { stack.push(page); show(); });
}
async function openArtist(button, id) {
  button.classList.add('tapped');
  await wait(220);
  if (id) await open('artist', id);
  button.classList.remove('tapped');
}
$('artist').onclick = async () => {
  const t = queue[pos], button = $('artist');
  button.classList.add('tapped');
  // у треков, сохранённых раньше, ещё нет id артиста
  if (!t.artist_id) {
    try { t.artist_id = (await (await fetch(`/api/track/${t.id}`)).json()).artist_id; } catch {}
  }
  await wait(220);
  if (t.artist_id) { open('artist', t.artist_id); await closeFull(); }
  button.classList.remove('tapped');
};

document.querySelectorAll('nav button').forEach(b => b.onclick = () => {
  document.querySelectorAll('nav button').forEach(x => x.classList.toggle('on', x === b));
  fade(() => { tab = b.dataset.tab; stack = []; show(); });
});
let timer, seq = 0;
$('q').oninput = () => {
  clearTimeout(timer);
  const q = $('q').value.trim(), id = ++seq;
  if (!q) return $('results').replaceChildren();
  timer = setTimeout(async () => {
    $('results').textContent = 'Ищем…';
    try {
      const r = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
      if (!r.ok) throw 0;
      const data = await r.json(), list = el('div');
      if (id !== seq) return;
      render(list, data.tracks, 'Треков не нашлось');
      $('results').replaceChildren(...shelf('Исполнители', data.artists, 'artist'), ...shelf('Альбомы', data.albums, 'playlist'),
        ...shelf('Плейлисты', data.playlists, 'playlist'), el('h2', '', 'Треки'), list);
    } catch { if (id === seq) $('results').textContent = 'Поиск не отвечает, попробуйте ещё раз'; }
  }, 400);
};
$('q').onkeydown = e => { if (e.key === 'Enter') e.target.blur(); };
library();
// GitHub Pages отдаёт только файлы: поиск и музыка там не заработают
if (location.hostname.endsWith('github.io')) {
  $('q').disabled = true;
  $('results').textContent = 'Нет сервера. Откройте плеер по адресу Render (onrender.com), см. README.';
}

// ---------- тексты песен с lrclib.net ----------
const found = new Map();
let lines = [], active = -1, lyricsId = 0;

// чистим названия только для запроса: на экране они остаются как есть
const JUNK = /\b(slowed( down)?|sped ?up|speed ?up|reverb(ed)?|nightcore|bass ?boost(ed)?|remix|snippet|leak(ed)?|unreleased|official( (music )?(video|audio))?|lyrics?( video)?|audio|video|clip|hq|8d|сниппет|слив|клип|ремикс|премьера( трека)?|текст( песни)?)\b/gi;
const clean = s => s.replace(/[([{【「][^)\]}】」]*[)\]}】」]?/g, ' ')
  .replace(/\.(mp3|wav|m4a)\b/gi, ' ')
  .replace(/(^|\s)(feat|ft|prod|при уч)(\.|\s).*$/i, ' ')
  .replace(/\s(\||\/\/|#).*$/, ' ')
  .replace(JUNK, ' ')
  .replace(/[\p{Extended_Pictographic}\uFE0F"'«»“”*~_]/gu, ' ')
  .replace(/\s+/g, ' ').replace(/^[\s\-–—+.]+|[\s\-–—+.]+$/g, '');
const key = s => (s || '').toLowerCase().replace(/ё/g, 'е').replace(/[^\p{L}\p{N}]/gu, '');
const like = (a, b) => { a = key(a); b = key(b); return !!a && !!b && (a === b || (Math.min(a.length, b.length) > 3 && (a.includes(b) || b.includes(a)))); };

// все разумные пары «артист + трек», от самой вероятной
function names(t) {
  const uploader = clean(t.artist) || t.artist;
  const parts = t.title.split(/\s+[-–—]\s+/).map(clean).filter(Boolean);
  const title = clean(t.title) || t.title;
  const pairs = [];
  if (parts.length > 1) {
    pairs.push([parts[0], parts.slice(1).join(' ')], [parts[1], parts[0]], [uploader, parts[parts.length - 1]]);
  }
  pairs.push([uploader, title]);
  // «A, B» и «A x B»: пробуем только первого артиста
  return pairs.flatMap(([a, n]) => {
    const first = a.split(/\s*(?:,|&|\+|\sx\s|\sх\s)\s*/i)[0];
    return first && first !== a ? [[a, n], [first, n]] : [[a, n]];
  });
}
async function findLyrics(t) {
  const asked = new Set();
  let loose = null;
  const diff = x => Math.abs(x.duration - t.duration);
  const attempt = async (params, artist, title) => {
    const query = new URLSearchParams(params).toString();
    if (asked.has(query)) return null;
    asked.add(query);
    const r = await fetch(`https://lrclib.net/api/search?${query}`);
    if (!r.ok) throw new Error(r.status);
    const list = (await r.json())
      .filter(x => (x.syncedLyrics || x.plainLyrics) && like(x.trackName, title))
      .sort((a, b) => !!b.syncedLyrics - !!a.syncedLyrics || diff(a) - diff(b));
    const exact = list.find(x => diff(x) <= 5 && (like(x.artistName, artist) || diff(x) <= 2));
    // другая длина (slowed, sped up): текст тот же, но тайминги не подойдут
    const other = list.find(x => like(x.artistName, artist) && x.plainLyrics);
    if (!loose && other) loose = { ...other, syncedLyrics: null };
    return exact || null;
  };
  const pairs = names(t);
  for (const [artist, title] of pairs) {
    const hit = await attempt({ track_name: title, artist_name: artist }, artist, title)
      || await attempt({ q: `${artist} ${title}` }, artist, title);
    if (hit) return hit;
    if (loose) return loose;
  }
  for (const [artist, title] of pairs) {
    const hit = await attempt({ q: title }, artist, title);
    if (hit) return hit;
  }
  return loose;
}
function parseLrc(text) {
  return text.split('\n').flatMap(row => {
    const m = row.match(/^\[(\d+):(\d+(?:\.\d+)?)\](.*)$/);
    return m ? [{ at: m[1] * 60 + Number(m[2]), text: m[3].trim() || '♪' }] : [];
  });
}
async function lyrics(t) {
  const id = ++lyricsId, box = $('lyrics');
  lines = []; active = -1;
  box.scrollTop = 0;
  box.replaceChildren(el('p', 'empty', 'Ищем текст…'));
  try {
    if (!found.has(t.id)) found.set(t.id, await findLyrics(t));
  } catch {
    if (id !== lyricsId) return;
    const retry = el('button', 'pill', 'Повторить'); retry.onclick = () => lyrics(t);
    return box.replaceChildren(el('p', 'empty', 'Не удалось загрузить текст'), retry);
  }
  if (id !== lyricsId) return;
  const data = found.get(t.id);
  if (!data) return box.replaceChildren(el('p', 'empty', 'Текст не найден'));
  if (data.syncedLyrics) {
    lines = parseLrc(data.syncedLyrics).map(l => {
      const node = el('button', 'line', l.text);
      node.onclick = () => audio.currentTime = l.at;
      return { ...l, node };
    });
    box.replaceChildren(...lines.map(l => l.node));
    syncLyrics();
  } else box.replaceChildren(el('p', 'plain', data.plainLyrics || 'Инструментал'));
}
function syncLyrics() {
  let i = -1;
  while (i + 1 < lines.length && lines[i + 1].at <= audio.currentTime + 0.2) i++;
  if (i === active) return;
  lines[active]?.node.classList.remove('now');
  active = i;
  const node = lines[i]?.node;
  if (!node) return;
  node.classList.add('now');
  const box = $('lyrics');
  box.scrollTo({ top: node.offsetTop - box.clientHeight / 2 + node.clientHeight / 2, behavior: 'smooth' });
}

// фон из обложки: маленький холст растягивается на весь экран, поэтому анимация не тормозит
function backdrop(url) {
  const canvas = $('bg'), img = new Image();
  canvas.classList.remove('ready');
  img.onload = () => {
    if (queue[pos]?.art !== url) return;
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
    canvas.classList.add('ready');
  };
  img.src = url;
}

// ---------- сохранение на сервере (Render) и значок на экране «Домой» ----------
const urlKey = new URLSearchParams(location.search).get('key');
let syncKey = urlKey || load('key')[0] || '', synced = false, pushTimer;
if (urlKey) try { localStorage.setItem('key', JSON.stringify([urlKey])); } catch {}
const auth = () => ({ 'X-Auth': tg?.initData ? `tg:${tg.initData}` : `key:${syncKey}` });

function push() {
  if (!synced) return; // пока не скачали, не затираем то, что на сервере
  clearTimeout(pushTimer);
  pushTimer = setTimeout(() => {
    pushTimer = 0;
    fetch('/api/state', { method: 'PUT', keepalive: true, headers: { ...auth(), 'Content-Type': 'application/json' }, body: JSON.stringify({ likes, recent }) })
      .then(r => { if (!r.ok) throw r.status; }).catch(() => $('sync').textContent = 'Не удалось сохранить на сервере');
  }, 600);
}
async function pull() {
  if (!tg?.initData && !syncKey) return $('sync').textContent = 'Откройте через бота, чтобы включить сохранение';
  try {
    const r = await fetch('/api/state', { headers: auth() });
    if (!r.ok) throw r.status;
    const { data, key } = await r.json();
    const first = !synced && !load('synced')[0];
    syncKey = key; synced = true;
    if (data) {
      // при самом первом входе не теряем лайки, поставленные на этом устройстве
      const extra = first ? likes.filter(t => !data.likes.some(x => x.id === t.id)) : [];
      likes = [...data.likes, ...extra]; recent = data.recent;
      try { localStorage.setItem('likes', JSON.stringify(likes)); localStorage.setItem('recent', JSON.stringify(recent)); } catch {}
      library();
      if (extra.length) push();
    } else push();
    try { localStorage.setItem('synced', '[1]'); } catch {}
    $('sync').textContent = 'Данные сохраняются на сервере';
  } catch (e) {
    $('sync').textContent = e === 503 ? 'База данных не подключена: сохраняется только на устройстве' : 'Нет связи с сохранением';
  }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && !pushTimer) pull(); });
$('install').onclick = () => {
  if (tg?.initData) {
    if (!syncKey) return $('sync').textContent = 'Сначала подключите базу данных (см. README)';
    tg.openLink(`${location.origin}/?key=${syncKey}`);
  } else $('sync').textContent = 'В Safari: «Поделиться» → «На экран „Домой“»';
};
pull();

// ---------- смахивание большого плеера вниз ----------
const full = $('full');
let startX, startY, dragY = 0, canDrag = false;
const place = y => { full.style.top = y ? `${y}px` : ''; full.style.bottom = y ? `${-y}px` : ''; };
full.addEventListener('touchstart', e => {
  const on = s => e.target.closest(s);
  startX = e.touches[0].clientX; startY = e.touches[0].clientY; dragY = 0;
  canDrag = !!on('.grab') || (full.scrollTop <= 0 && !on('#seek') && !(on('#lyrics') && $('lyrics').scrollTop > 0));
  full.style.transition = 'none';
}, { passive: true });
full.addEventListener('touchmove', e => {
  if (!canDrag) return;
  const x = e.touches[0].clientX - startX, y = e.touches[0].clientY - startY;
  if (!dragY && (y < 8 || Math.abs(x) > y)) return;
  e.preventDefault();
  dragY = Math.max(1, y);
  place(dragY);
}, { passive: false });
const release = async () => {
  full.style.transition = '';
  if (dragY > 110) { await closeFull(); }
  place(0); dragY = 0; canDrag = false;
};
full.addEventListener('touchend', release);
full.addEventListener('touchcancel', release);
$('grab').onclick = closeFull;
