const $ = id => document.getElementById(id);
const tg = window.Telegram?.WebApp;
tg?.ready(); tg?.expand(); tg?.disableVerticalSwipes?.();

const audio = $('audio');
const load = k => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
let likes = load('likes'), recent = load('recent'), queue = [], pos = 0;
const time = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

function render(box, tracks, empty) {
  box.replaceChildren(...tracks.map((t, i) => {
    const b = document.createElement('button'), img = new Image(), m = document.createElement('div');
    const title = document.createElement('b'), artist = document.createElement('span');
    b.className = 'track'; m.className = 'meta'; img.src = t.art; img.alt = ''; img.loading = 'lazy';
    title.textContent = t.title; artist.textContent = t.artist;
    m.append(title, artist); b.append(img, m);
    b.onclick = () => { queue = [...tracks]; start(i); };
    return b;
  }));
  if (!tracks.length) { box.textContent = empty; box.classList.add('empty'); }
  else box.classList.remove('empty');
}
function library() {
  render($('likes'), likes, 'Нажмите ♡ в плеере, и трек появится здесь');
  render($('recent'), recent, 'Найдите первый трек во вкладке «Поиск»');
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
  $('like').textContent = liked() ? '♥︎' : '♡';
  $('seek').value = 0; $('cur').textContent = '0:00'; $('dur').textContent = time(t.duration);
  $('mini').hidden = false;
  recent = [t, ...recent.filter(x => x.id !== t.id)].slice(0, 20);
  save('recent', recent); library();
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist, artwork: t.art ? [{ src: t.art }] : [] });
  }
}
const toggle = () => audio.paused ? audio.play().catch(() => {}) : audio.pause();
$('play').onclick = toggle;
$('miniPlay').onclick = e => { e.stopPropagation(); toggle(); };
$('prev').onclick = () => start(pos - 1);
$('next').onclick = () => start(pos + 1);
audio.onplay = audio.onpause = () => $('play').textContent = $('miniPlay').textContent = audio.paused ? '▶︎' : '⏸︎';
audio.onended = () => start(pos + 1);
audio.onerror = () => $('artist').textContent = $('miniArtist').textContent = 'Не удалось загрузить трек';
audio.ontimeupdate = () => {
  $('cur').textContent = time(audio.currentTime);
  $('seek').value = audio.currentTime / (audio.duration || queue[pos].duration) * 1000 || 0;
};
$('seek').oninput = e => audio.currentTime = e.target.value / 1000 * (audio.duration || queue[pos].duration);
if ('mediaSession' in navigator) {
  navigator.mediaSession.setActionHandler('previoustrack', () => start(pos - 1));
  navigator.mediaSession.setActionHandler('nexttrack', () => start(pos + 1));
}
$('like').onclick = () => {
  likes = liked() ? likes.filter(t => t.id !== queue[pos].id) : [queue[pos], ...likes];
  $('like').textContent = liked() ? '♥︎' : '♡';
  save('likes', likes); library();
};
$('mini').onclick = () => $('full').hidden = false;
$('close').onclick = () => $('full').hidden = true;
document.querySelectorAll('nav button').forEach(b => b.onclick = () => {
  document.querySelectorAll('nav button').forEach(x => x.classList.toggle('on', x === b));
  $('home').hidden = b.dataset.tab !== 'home';
  $('search').hidden = b.dataset.tab !== 'search';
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
