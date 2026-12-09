const $ = id => document.getElementById(id);
const tg = window.Telegram?.WebApp;
tg?.ready(); tg?.expand(); tg?.disableVerticalSwipes?.();

const solid = d => `<svg viewBox="0 0 24 24" fill="currentColor">${d}</svg>`;
const line = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const HEART = '<path d="M20.6 5C21.5 6 22 7.3 22 8.7c0 7-6.5 11.1-9.4 12.1-.3.1-.9.1-1.2 0C8.5 19.8 2 15.7 2 8.7c0-3.1 2.5-5.6 5.6-5.6 1.8 0 3.4.9 4.4 2.2 1-1.4 2.6-2.2 4.4-2.2 1.7 0 3.2.7 4.2 1.9Z"/>';
const ICON = {
  play: solid('<path d="M8 5.6v12.8c0 1 1.1 1.6 2 1.1l10.3-6.4c.8-.5.8-1.7 0-2.2L10 4.5c-.9-.5-2 .1-2 1.1Z"/>'),
  pause: solid('<rect x="5" y="4" width="5" height="16" rx="1.5"/><rect x="14" y="4" width="5" height="16" rx="1.5"/>'),
  next: solid('<path d="M5.5 6.4v11.2c0 .9 1 1.4 1.7.9l7.4-5.6c.6-.4.6-1.4 0-1.8L7.2 5.5c-.7-.5-1.7 0-1.7.9Z"/><rect x="16.3" y="5" width="2.6" height="14" rx="1.3"/>'),
  prev: solid('<path d="M18.5 6.4v11.2c0 .9-1 1.4-1.7.9l-7.4-5.6c-.6-.4-.6-1.4 0-1.8l7.4-5.6c.7-.5 1.7 0 1.7.9Z"/><rect x="5.1" y="5" width="2.6" height="14" rx="1.3"/>'),
  down: line('<path d="m6 9 6 6 6-6"/>'),
  home: line('<path d="M3 11 12 3l9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"/>'),
  search: line('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'),
  library: line('<path d="M4 4v16M9 4v16M14 5l5 15"/>'),
  heart: line(HEART), heartFilled: solid(HEART)
};
const icon = (el, name) => el.innerHTML = ICON[name];
document.querySelectorAll('[data-i]').forEach(el => icon(el, el.dataset.i));
const audio = $('audio');
const load = k => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
let likes = load('likes'), recent = load('recent'), queue = [], pos = 0;
const time = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

function item(t, kind, onTap) {
  const b = document.createElement('button'), img = new Image(), m = document.createElement('div');
  const title = document.createElement('b'), artist = document.createElement('span');
  b.className = kind; img.src = t.art; img.alt = ''; img.loading = 'lazy';
  title.textContent = t.title; artist.textContent = t.artist;
  if (kind === 'card') b.append(img, title, artist);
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
  $('artist').textContent = $('miniArtist').textContent = t.artist;
  $('art').src = $('miniArt').src = t.art;
  icon($('like'), liked() ? 'heartFilled' : 'heart');
  $('seek').value = 0; $('seek').style.setProperty('--p', '0%'); $('cur').textContent = '0:00'; $('dur').textContent = time(t.duration);
  $('mini').hidden = false;
  recent = [t, ...recent.filter(x => x.id !== t.id)].slice(0, 20);
  save('recent', recent); library(); drawQueue();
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
$('close').onclick = () => $('full').hidden = true;
document.querySelectorAll('nav button').forEach(b => b.onclick = () => {
  document.querySelectorAll('nav button').forEach(x => x.classList.toggle('on', x === b));
  $('home').hidden = b.dataset.tab !== 'home';
  $('search').hidden = b.dataset.tab !== 'search';
  $('library').hidden = b.dataset.tab !== 'library';
  scrollTo(0, 0);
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
      const list = await r.json();
      if (id === seq) render($('results'), list, 'Ничего не нашлось');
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
