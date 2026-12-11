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
// значки из srcLirix: логотип SoundCloud и верификация (цвет задаётся через color площадки)
const LOGO = '<svg viewBox="0 0 291.319 291.319"><path fill="currentColor" d="M72.83,218.485h18.207V103.832c-6.828,1.93-12.982,5.435-18.207,10.041C72.83,113.874,72.83,218.485,72.83,218.485z M36.415,140.921v77.436l1.174,0.127h17.033v-77.682H37.589C37.589,140.803,36.415,140.921,36.415,140.921z M0,179.63c0,14.102,7.338,26.328,18.207,33.147V146.52C7.338,153.329,0,165.556,0,179.63z M109.245,218.485h18.207v-109.6c-5.444-3.396-11.607-5.635-18.207-6.5V218.485z M253.73,140.803h-10.242c0.519-3.168,0.847-6.382,0.847-9.705c0-32.182-25.245-58.264-56.388-58.264c-16.896,0-31.954,7.775-42.287,19.955v125.695h108.07c20.747,0,37.589-17.388,37.589-38.855C291.319,158.182,274.477,140.803,253.73,140.803z"/></svg>';
const VERIFIED = '<svg viewBox="0 0 24 24"><path fill-rule="evenodd" fill="currentColor" d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12ZM16.0303 8.96967C16.3232 9.26256 16.3232 9.73744 16.0303 10.0303L11.0303 15.0303C10.7374 15.3232 10.2626 15.3232 9.96967 15.0303L7.96967 13.0303C7.67678 12.7374 7.67678 12.2626 7.96967 11.9697C8.26256 11.6768 8.73744 11.6768 9.03033 11.9697L10.5 13.4393L12.7348 11.2045L14.9697 8.96967C15.2626 8.67678 15.7374 8.67678 16.0303 8.96967Z"/></svg>';
function coverOf(img, size) {
  const box = document.createElement('span'), badge = document.createElement('i');
  box.className = `cover ${size}`; badge.className = 'badge-sc'; badge.innerHTML = LOGO;
  box.append(img, badge);
  return box;
}

// ---------- Моя Волна и миксы ----------
const NEED = 3;
let heard = [], counted = false, waveQueue = null, waveMode = 'mix', waveBusy = false;
try { heard = JSON.parse(localStorage.getItem('heard')) || []; } catch {}
const audio = $('audio');
const load = k => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} if (k === 'likes' || k === 'recent') push(); };
let follows = load('follows');
let likes = load('likes'), recent = load('recent'), queue = [], pos = 0;
const time = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

function item(t, kind, onTap) {
  const b = document.createElement('button'), img = new Image(), m = document.createElement('div');
  const title = document.createElement('b'), artist = document.createElement('span');
  b.className = kind; img.src = t.art; img.alt = '';
  title.textContent = t.title; artist.textContent = t.artist;
  const faceRow = kind.startsWith('track') ? faces(t) : null;
  if (faceRow) artist.prepend(faceRow);
  const cover = coverOf(img, kind.startsWith('card') ? 'lg' : 'sm');
  if (kind.startsWith('card')) b.append(cover, title, artist);
  else { m.className = 'meta'; m.append(title, artist); b.append(cover, m); }
  b.onclick = onTap;
  return b;
}
function render(box, tracks, empty, kind = 'track') {
  const sig = kind + tracks.map(t => t.id).join();
  if (box.dataset.sig === sig && box.children.length) return;
  box.dataset.sig = sig;
  box.replaceChildren(...tracks.map((t, i) => item(t, kind, () => { queue = [...tracks]; start(i); })));
  if (!tracks.length) {
    const p = document.createElement('p'); p.className = 'empty'; p.textContent = empty; box.append(p);
  }
}
function library() {
  drawWave();
  drawHome();
  drawLibrary();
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
  counted = false;
  if (waveQueue === queue && pos >= queue.length - 3) extendWave();
  audio.play().catch(() => {});
  $('title').textContent = $('miniTitle').textContent = t.title;
  $('artist').classList.remove('tapped');
  $('artist').textContent = $('miniArtist').textContent = t.artist;
  $('miniArt').src = t.art;
  $('faces').replaceChildren(faces(t));
  ['title', 'artist', 'faces', 'miniTitle', 'miniArtist'].forEach(id => $(id).animate?.([{ opacity: 0 }, { opacity: 1 }], 450));
  swapArt(t);
  paintLike();
  $('seek').value = 0; $('seek').style.setProperty('--p', '0%'); $('cur').textContent = '0:00'; $('dur').textContent = time(t.duration);
  $('mini').hidden = false;
  recent = [t, ...recent.filter(x => x.id !== t.id)].slice(0, 20);
  save('recent', recent); library(); drawQueue(); lyrics(t); 
  $('mini').style.setProperty('--art', `url("${t.art}")`); $('mini').style.setProperty('--p', '0%');
  $('full').style.setProperty('--art', `url("${t.art}")`);
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist, artwork: t.art ? [{ src: t.art }] : [] });
  }
}
const toggle = () => audio.paused ? audio.play().catch(() => {}) : audio.pause();
$('play').onclick = toggle;
$('miniPlay').onclick = e => { e.stopPropagation(); toggle(); };
$('prev').onclick = () => start(pos - 1);
$('next').onclick = () => start(nextPos());
audio.onplay = audio.onpause = () => {
  const name = audio.paused ? 'play' : 'pause';
  icon($('play'), name); icon($('miniPlay'), name);
  document.body.classList.toggle('playing', !audio.paused);
};
audio.onended = () => start(nextPos());
audio.onerror = () => $('artist').textContent = $('miniArtist').textContent = 'Не удалось загрузить трек';
audio.ontimeupdate = () => {
  syncLyrics();
  countHeard();
  const total = audio.duration || queue[pos].duration;
  $('cur').textContent = time(audio.currentTime);
  $('dur').textContent = '-' + time(Math.max(0, total - audio.currentTime));
  $('mini').style.setProperty('--p', audio.currentTime / total * 100 + '%');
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
  paintLike();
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
  main.scrollTo(0, 0);
  main.classList.remove('out');
}
function show() {
  const page = stack[stack.length - 1];
  ['home', 'search', 'library'].forEach(n => $(n).hidden = !!page || n !== tab);
  $('detail').hidden = !page;
  if (page) { page.node.refresh?.(); $('detail').replaceChildren(page.node); }
  tg?.BackButton?.hide();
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
    img.src = artist.art; img.alt = ''; mark.innerHTML = LOGO; art.append(img, mark);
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
  top.className = 'numbered';
  top.querySelectorAll?.('.track .meta > span').forEach((n, i) => n.textContent = (data.tracks[i].plays || 0).toLocaleString('ru'));
  return [head(data, 'artist'), extra, likedBlock(data), popularHead(data), top,
    ...releases(data.albums), ...shelf('Плейлисты', data.playlists, 'playlist')];
}
const minutes = list => { const m = Math.round(list.reduce((s, t) => s + (t.duration || 0), 0) / 60); return m >= 60 ? `${Math.floor(m / 60)} ч. ${m % 60} мин.` : `${m} мин.`; };
function actions(tracks, ...extra) {
  const row = el('div', 'actions'), mix = el('button', 'icon toggle' + (shuffle ? ' on' : '')), play = el('button', 'bigplay');
  if (tracks[0]) { const thumb = new Image(); thumb.className = 'thumb'; thumb.src = tracks[0].art; thumb.alt = ''; row.append(thumb); }
  icon(mix, 'shuffle'); mix.setAttribute('aria-label', 'Перемешать');
  mix.onclick = () => { $('shuffle').onclick(); mix.classList.toggle('on', shuffle); };
  icon(play, 'play'); play.setAttribute('aria-label', 'Слушать'); play.disabled = !tracks.length;
  play.onclick = () => { queue = [...tracks]; start(shuffle ? Math.floor(Math.random() * tracks.length) : 0); };
  row.append(...extra, el('i'), mix, play);
  return row;
}
// шапка страницы: артист — фото во всю ширину, альбом — обложка по центру, plain — только заголовок
function head(data, kind) {
  const box = el('div', 'ph ' + (data.plain ? 'plain-head' : kind === 'artist' ? 'artist-head' : 'album-head'));
  box.style.setProperty('--art', `url("${data.art}")`);
  if (!data.plain) { const img = new Image(); img.src = data.art; img.alt = ''; img.className = 'hero-img'; box.append(img); }
  const title = el('h1', '', data.name || data.title);
  if (kind === 'artist') {
    const over = el('div', 'over');
    over.append(title);
    if (data.verified) {
      const badge = el('div', 'verified'); badge.innerHTML = VERIFIED; badge.style.color = SERVICES.soundcloud[1];
      badge.append(el('span', '', 'Подтверждено SoundCloud')); over.append(badge);
    }
    const radio = el('button', 'follow', 'Радио'); radio.onclick = () => openRadio(data);
    box.append(over, el('p', 'sub', `Подписчиков: ${compact(data.followers)}`), actions(data.tracks, followButton(data), radio));
  } else {
    box.append(title);
    if (data.artist) {
      const owner = el('button', 'owner'); owner.append(el('span', 'artist', data.artist));
      owner.onclick = () => openArtist(owner.firstChild, data.artist_id);
      box.append(owner);
    }
    const info = data.plain ? `Треков: ${data.tracks.length}` : [data.album ? 'Альбом' : 'Плейлист', data.year, minutes(data.tracks)].filter(Boolean).join(' • ');
    box.append(el('p', 'sub', info), actions(data.tracks));
  }
  return box;
}
function openRadio(artist) {
  subPage(async node => {
    const tracks = unique([...artist.tracks.slice(0, 3), ...shuffled(await related(artist.tracks.slice(0, 3)))]);
    const others = [...new Map(tracks.filter(t => t.artist_id !== artist.id && t.avatar).map(t => [t.artist_id, t])).values()];
    const hero = el('div', 'radio-hero');
    [others[0]?.avatar, artist.art, others[1]?.avatar].forEach(url => {
      if (!url) return;
      const img = new Image(); img.src = url.replace('-large', '-t500x500'); img.alt = ''; hero.append(img);
    });
    const list = el('div'); render(list, tracks, 'Радио пока не собралось');
    const names = others.slice(0, 3).map(t => t.artist).join(', ');
    node.append(hero, el('h1', '', `${artist.name}: радио`), el('p', 'sub', `${names}${names ? ' и другие' : ''} · ${minutes(tracks)}`), actions(tracks), list);
  });
}
async function open(kind, id) {
  const node = el('div'), page = { node };
  const link = el('button', 'icon back'); icon(link, 'back'); link.setAttribute('aria-label', 'Назад'); link.onclick = back;
  const load = async () => {
    node.replaceChildren(link, loader());
    try {
      const r = await fetch(`/api/${kind}/${id}`);
      if (!r.ok) throw r.status;
      const data = await r.json(), list = el('div');
      render(list, data.tracks, 'Здесь нет доступных треков');
      node.replaceChildren(link, ...(kind === 'artist' ? artistPage(data, list) : [head(data, kind), el('h2', '', 'Треки'), list]));
      node.refresh = () => [...node.children].forEach(c => c.refresh?.());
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
  view++; main.classList.remove('out'); tab = b.dataset.tab; stack = []; show(); main.scrollTo(0, 0);
});
let timer, seq = 0;
$('q').oninput = () => {
  clearTimeout(timer);
  const q = $('q').value.trim(), id = ++seq;
  if (!q) return $('results').replaceChildren();
  timer = setTimeout(async () => {
    $('results').replaceChildren(loader());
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
  const id = ++lyricsId, box = $('lyrics'), card = $('lyricsCard');
  lines = []; active = -1;
  card.hidden = true; box.replaceChildren(); box.scrollTop = 0;
  try {
    if (!found.has(t.id)) found.set(t.id, await findLyrics(t));
  } catch { return; }
  let data = found.get(t.id);
  if (!(data?.syncedLyrics || data?.plainLyrics)) {
    const [artist, title] = names(t)[0];
    const g = await fetch(`/api/genius?${new URLSearchParams({ artist, title })}`).then(r => r.ok ? r.json() : {}).catch(() => ({}));
    if (g.text) found.set(t.id, data = { plainLyrics: `${g.text}\n\nИсточник: Genius` });
  }
  if (id !== lyricsId || !(data?.syncedLyrics || data?.plainLyrics)) return;
  card.hidden = false;
  if (data.syncedLyrics) {
    lines = parseLrc(data.syncedLyrics).map(l => {
      const node = el('button', 'line', l.text);
      node.onclick = () => audio.currentTime = l.at;
      return { ...l, node };
    });
    box.replaceChildren(...lines.map(l => l.node));
    syncLyrics();
  } else box.replaceChildren(el('p', 'plain', data.plainLyrics));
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
  img.onload = () => {
    if (queue[pos]?.art !== url) return;
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
    canvas.classList.add('ready');
  };
  img.src = url;
}

// ---------- сохранение на сервере (Render) и значок на экране «Домой» ----------
const urlKey = new URLSearchParams(location.search).get('key');
let account = null;
try { account = JSON.parse(localStorage.getItem('account')); } catch {}
let syncKey = account?.key || urlKey || load('key')[0] || '', synced = false, pushTimer;
if (urlKey) try { localStorage.setItem('key', JSON.stringify([urlKey])); } catch {}
const auth = () => ({ 'X-Auth': account ? `key:${account.key}` : tg?.initData ? `tg:${tg.initData}` : `key:${syncKey}` });

const dirty = on => { try { on ? localStorage.setItem('dirty', '1') : localStorage.removeItem('dirty'); } catch {} };
const isDirty = () => { try { return !!localStorage.getItem('dirty'); } catch { return false; } };
async function request(options = {}) {
  // бесплатный сервер просыпается до минуты, поэтому повторяем
  for (let i = 0; ; i++) {
    try {
      const r = await fetch('/api/state', { ...options, headers: { ...auth(), ...options.headers } });
      if (r.ok) return r.json();
      if (r.status === 401 || r.status === 503 || i >= 5) throw r.status;
    } catch (e) { if (e === 401 || e === 503 || i >= 5) throw e; }
    await new Promise(done => setTimeout(done, 2000 * (i + 1)));
  }
}
async function send() {
  clearTimeout(pushTimer); pushTimer = 0;
  try {
    const body = JSON.stringify({ likes, recent, follows });
    await request({ method: 'PUT', keepalive: body.length < 60000, headers: { 'Content-Type': 'application/json' }, body });
    dirty(false); $('sync').textContent = 'Данные сохраняются на сервере';
  } catch { $('sync').textContent = 'Не удалось сохранить, повторим позже'; }
}
function push() {
  dirty(true);
  if (!synced) return void pull();
  clearTimeout(pushTimer); pushTimer = setTimeout(send, 600);
}
let pulling = false;
async function pull() {
  if (!tg?.initData && !syncKey) return $('sync').textContent = 'Откройте через бота, чтобы включить сохранение';
  if (pulling) return;
  pulling = true;
  try {
    const { data, key } = await request();
    const mine = isDirty(), first = !load('synced')[0];
    syncKey = key; synced = true;
    try { localStorage.setItem('key', JSON.stringify([key])); localStorage.setItem('synced', '[1]'); } catch {}
    if (data) {
      // несохранённые на этом устройстве лайки объединяем с серверными
      const extra = mine || first ? likes.filter(t => !data.likes.some(x => x.id === t.id)) : [];
      follows = [...new Map([...(data.follows || []), ...(mine || first ? follows : [])].map(a => [a.id, a])).values()];
      try { localStorage.setItem('follows', JSON.stringify(follows)); } catch {}
      likes = [...extra, ...data.likes]; recent = mine ? recent : data.recent;
      try { localStorage.setItem('likes', JSON.stringify(likes)); localStorage.setItem('recent', JSON.stringify(recent)); } catch {}
      library();
      $('sync').textContent = 'Данные сохраняются на сервере';
      if (extra.length || mine) await send();
    } else await send();
  } catch (e) {
    $('sync').textContent = e === 503 ? 'База данных не подключена' : e === 401 ? 'Ключ не подошёл: добавьте значок заново через бота' : 'Нет связи с сохранением';
  }
  pulling = false;
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { if (pushTimer) send(); } else if (!pushTimer) pull();
});
window.addEventListener?.('online', pull);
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

// ---------- значки, медиатека и кнопки плеера ----------
const svg = d => wrap('stroke', '0 0 24 24', d);
Object.assign(ICON, {
  home: svg('<path d="M12 18v-3"/><path d="M20.64 19.24c-.24 1.41-1.61 2.57-3.04 2.57H6.4c-1.44 0-2.8-1.15-3.04-2.57L2.03 11.28c-.17-.98.33-2.29 1.11-2.91l6.93-5.55c1.06-.85 2.79-.85 3.86.01l6.93 5.54c.77.62 1.27 1.93 1.11 2.91L21.35 15"/>'),
  search: svg('<path d="M11 2c4.97 0 9 4.03 9 9s-4.03 9-9 9-9-4.03-9-9c0-3.5 2-6.54 4.93-8.03"/><path d="M18.9 20.46c.28 1.66 1.45 2 2.58.76 1.04-1.14.64-2.26-.88-2.49-1.13-.18-1.89.6-1.7 1.73Z"/>'),
  library: svg('<path d="M20.5 11v6c0 .14 0 .28-.01.42"/><path d="M3.5 18V7c0-4 1-5 5-5h7c4 0 5 1 5 5"/><path d="M6.35 15H20.5v3.5c0 1.93-1.57 3.5-3.5 3.5H7c-1.93 0-3.5-1.57-3.5-3.5v-.65C3.5 16.28 4.78 15 6.35 15Z"/><path d="M8 7h8M8 10.5h5"/>'),
  folderHeart: wrap('fill', '0 0 24 24', '<path fill-rule="evenodd" d="M2 7c0-2.5 1.5-4 4-4h3l2.5 2.5H18c2.5 0 4 1.5 4 4V17c0 2.5-1.5 4-4 4H6c-2.5 0-4-1.5-4-4Zm10 11s4-2.3 4-5c0-2.3-2.8-3-4-1.2-1.2-1.800-4-1.100-4 1.2 0 2.7 4 5 4 5Z"/>'),
  add: svg('<circle cx="12" cy="12" r="10"/><path d="M12 7.5v9M7.5 12h9"/>'),
  added: wrap('fill', '0 0 24 24', '<path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1.2 14.3-4-4 1.6-1.6 2.4 2.4 5-5 1.6 1.6Z"/>'),
  shuffle: svg('<path d="M3 6h3c5 0 7 12 12 12h3M3 18h3c2 0 3.5-2 5-4M13 10c1.5-2 3-4 5-4h3M18 3l3 3-3 3M18 15l3 3-3 3"/>'),
  repeat: svg('<path d="M17 3l3 3-3 3M20 6H8a4 4 0 0 0-4 4v1M7 21l-3-3 3-3M4 18h12a4 4 0 0 0 4-4v-1"/>'),
  phones: svg('<path d="M4 18v-6a8 8 0 0 1 16 0v6"/><path d="M4 15h3v6H6a2 2 0 0 1-2-2ZM20 15h-3v6h1a2 2 0 0 0 2-2Z"/>'),
  share: svg('<path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/>'),
  queue: svg('<rect x="4" y="3" width="16" height="6" rx="2"/><path d="M4 14h16M4 19h16"/>'),
  grid: svg('<path d="M4 4h6v6H4ZM14 4h6v6h-6ZM4 14h6v6H4ZM14 14h6v6h-6Z"/>')
});
document.querySelectorAll('[data-i]').forEach(n => icon(n, n.dataset.i));
const loader = () => { const n = el('div', 'loader'); n.setAttribute('role', 'status'); n.setAttribute('aria-label', 'Загрузка'); return n; };

function paintLike() {
  const name = liked() ? 'added' : 'add';
  icon($('like'), name); icon($('miniLike'), name);
}
$('miniLike').onclick = e => { e.stopPropagation(); $('like').onclick(); };

// вид медиатеки запоминается на устройстве
let view_ = {};
try { view_ = JSON.parse(localStorage.getItem('libview')) || {}; } catch {}
let shuffle = false, libFilter = view_.filter || '', alpha = !!view_.alpha, grid = !!view_.grid;
const keepView = () => { try { localStorage.setItem('libview', JSON.stringify({ filter: libFilter, alpha, grid })); } catch {} };
document.querySelectorAll('#chips button').forEach(x => x.classList.toggle('on', x.dataset.f === libFilter));
if (alpha) $('sort').querySelector('span').textContent = 'По алфавиту';
const nextPos = () => shuffle && queue.length > 1 ? (pos + 1 + Math.floor(Math.random() * (queue.length - 1))) % queue.length : pos + 1;
$('shuffle').onclick = () => $('shuffle').classList.toggle('on', shuffle = !shuffle);
$('repeat').onclick = () => $('repeat').classList.toggle('on', audio.loop = !audio.loop);
$('toQueue').onclick = () => $('queueHead').scrollIntoView({ behavior: 'smooth' });
$('share').onclick = () => {
  const t = queue[pos], text = `${t.artist} — ${t.title}`;
  if (tg?.initData) tg.openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(location.origin)}&text=${encodeURIComponent(text)}`);
  else navigator.share?.({ text, url: location.origin }).catch(() => {});
};
// имя Bluetooth-устройства iPhone веб-приложениям не сообщает: открываем системный выбор
$('device').onclick = () => {
  if (audio.webkitShowPlaybackTargetPicker) audio.webkitShowPlaybackTargetPicker();
  else document.querySelectorAll('.devname').forEach(n => n.textContent = 'Выберите в Пункте управления');
};

function openAllLiked() {
  const node = el('div'), link = el('button', 'icon back');
  icon(link, 'back'); link.setAttribute('aria-label', 'Назад'); link.onclick = back;
  let genre = '';
  node.refresh = () => {
    const shown = likes.filter(t => !genre || t.genre === genre), list = el('div'), chips = el('div', 'tabs'), add = el('button', 'add-row');
    render(list, shown, 'Здесь пока нет треков');
    chips.append(...[...new Set(likes.map(t => t.genre).filter(Boolean))].slice(0, 8).map(g => {
      const b = el('button', g === genre ? 'on' : '', g);
      b.onclick = () => { genre = genre === g ? '' : g; node.refresh(); };
      return b;
    }));
    add.append(el('i', '', '+'), el('span', '', 'Добавить треки'));
    add.onclick = () => document.querySelector('nav [data-tab="search"]').click();
    node.replaceChildren(link, head({ title: 'Любимые треки', art: likes[0]?.art || 'icon.png', tracks: shown, plain: true }, 'playlist'), chips, add, list);
  };
  node.refresh();
  fade(() => { stack.push({ node }); show(); });
}
function drawLibrary() {
  const box = $('lib'), artists = new Map();
  [...follows.map(a => ({ artist_id: a.id, artist: a.name, art: a.art })), ...recent, ...likes].forEach(t => { if (t.artist_id && !artists.has(t.artist_id)) artists.set(t.artist_id, t); });
  const rows = [...artists.values()].map(t => ({ kind: 'artist', title: t.artist, art: t.art, id: t.artist_id }));
  if (alpha) rows.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  const liked = { kind: 'playlist', title: 'Любимые треки' };
  box.className = grid ? 'grid' : '';
  const sig = [grid, libFilter, likes.length, ...rows.map(r => r.id + r.art)].join();
  if (box.dataset.sig === sig && box.children.length) return;
  box.dataset.sig = sig;
  box.animate?.([{ opacity: 0 }, { opacity: 1 }], 300); // смена вида медиатеки
  box.replaceChildren(...[liked, ...rows].filter(x => !libFilter || x.kind === libFilter).map(x => {
    const node = item({ art: x.art || '', title: x.title, artist: x.kind === 'artist' ? 'Исполнитель' : grid ? `Треков: ${likes.length}` : `Плейлист • Треков: ${likes.length}` },
      grid ? 'card lib' : 'track lib', () => x.kind === 'artist' ? open('artist', x.id) : openAllLiked());
    node.classList.add(x.kind);
    if (x.kind === 'artist') node.querySelector('.badge-sc')?.remove();
    if (x === liked) { const tile = el('span', 'tile'); icon(tile, 'folderHeart'); node.querySelector('.cover').replaceWith(tile); }
    return node;
  }));
}
document.querySelectorAll('#chips button').forEach(b => b.onclick = () => {
  libFilter = libFilter === b.dataset.f ? '' : b.dataset.f;
  document.querySelectorAll('#chips button').forEach(x => x.classList.toggle('on', x.dataset.f === libFilter));
  keepView();
  drawLibrary();
});
$('sort').onclick = () => { alpha = !alpha; $('sort').querySelector('span').textContent = alpha ? 'По алфавиту' : 'Недавние'; keepView(); drawLibrary(); };
$('gridBtn').onclick = () => { grid = !grid; keepView(); drawLibrary(); };
$('libSearch').onclick = () => document.querySelector('nav [data-tab="search"]').click();
$('avatar').textContent = (tg?.initDataUnsafe?.user?.first_name || 'L')[0].toUpperCase();

// значки плеера пользователя
Object.assign(ICON, {
  play: wrap('fill', '0 0 24 24', '<path d="M11.97 2C6.44997 2 1.96997 6.48 1.96997 12C1.96997 17.52 6.44997 22 11.97 22C17.49 22 21.97 17.52 21.97 12C21.97 6.48 17.5 2 11.97 2ZM14.97 14.23L12.07 15.9C11.71 16.11 11.31 16.21 10.92 16.21C10.52 16.21 10.13 16.11 9.76997 15.9C9.04997 15.48 8.61997 14.74 8.61997 13.9V10.55C8.61997 9.72 9.04997 8.97 9.76997 8.55C10.49 8.13 11.35 8.13 12.08 8.55L14.98 10.22C15.7 10.64 16.13 11.38 16.13 12.22C16.13 13.06 15.7 13.81 14.97 14.23Z"/>'),
  pause: wrap('fill', '0 0 24 24', '<path fill-rule="evenodd" d="M11.97 2C6.44997 2 1.96997 6.48 1.96997 12C1.96997 17.52 6.44997 22 11.97 22C17.49 22 21.97 17.52 21.97 12C21.97 6.48 17.5 2 11.97 2ZM8.3 8.6c0-1.3 2.8-1.3 2.8 0v6.8c0 1.3-2.8 1.3-2.8 0ZM12.9 8.6c0-1.3 2.8-1.3 2.8 0v6.8c0 1.3-2.8 1.3-2.8 0Z"/>'),
  prev: wrap('fill', '0 0 24 24', '<path d="M20.24 7.21957V16.7896C20.24 18.7496 18.11 19.9796 16.41 18.9996L12.26 16.6096L8.10996 14.2096C6.40996 13.2296 6.40996 10.7796 8.10996 9.79957L12.26 7.39957L16.41 5.00957C18.11 4.02957 20.24 5.24957 20.24 7.21957Z"/><path d="M3.76001 18.9303C3.35001 18.9303 3.01001 18.5903 3.01001 18.1803V5.82031C3.01001 5.41031 3.35001 5.07031 3.76001 5.07031C4.17001 5.07031 4.51001 5.41031 4.51001 5.82031V18.1803C4.51001 18.5903 4.17001 18.9303 3.76001 18.9303Z"/>'),
  next: wrap('fill', '0 0 24 24', '<path d="M3.76001 7.21957V16.7896C3.76001 18.7496 5.89001 19.9796 7.59001 18.9996L11.74 16.6096L15.89 14.2096C17.59 13.2296 17.59 10.7796 15.89 9.79957L11.74 7.39957L7.59001 5.00957C5.89001 4.02957 3.76001 5.24957 3.76001 7.21957Z"/><path d="M20.24 18.9303C19.83 18.9303 19.49 18.5903 19.49 18.1803V5.82031C19.49 5.41031 19.83 5.07031 20.24 5.07031C20.65 5.07031 20.99 5.41031 20.99 5.82031V18.1803C20.99 18.5903 20.66 18.9303 20.24 18.9303Z"/>')
});
document.querySelectorAll('[data-i]').forEach(n => icon(n, n.dataset.i));

const shuffled = list => list.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const unique = list => [...new Map(list.map(t => [t.id, t])).values()];

// трек считается прослушанным после 30 секунд (или половины, если он короткий)
function countHeard() {
  const t = queue[pos];
  if (counted || !t || audio.currentTime < Math.min(30, t.duration / 2 || 30)) return;
  counted = true;
  heard = [t, ...heard.filter(x => x.id !== t.id)].slice(0, 60);
  try { localStorage.setItem('heard', JSON.stringify(heard)); } catch {}
  drawWave();
}
async function related(seeds) {
  const lists = await Promise.all(seeds.map(t => fetch(`/api/related/${t.id}`).then(r => r.ok ? r.json() : {}).then(d => d.tracks || []).catch(() => [])));
  return unique(lists.flat());
}
async function waveTracks(exclude) {
  const base = unique([...likes, ...heard]);
  const fresh = (await related(shuffled(base).slice(0, 3))).filter(t => !base.some(x => x.id === t.id));
  const own = shuffled(base);
  const list = waveMode === 'fav' ? [...own.slice(0, 15), ...shuffled(fresh).slice(0, 5)]
    : waveMode === 'new' ? fresh : [...own.slice(0, 7), ...shuffled(fresh).slice(0, 15)];
  if (!styles.size) return shuffled(list).filter(t => !exclude.has(t.id));
  const match = t => [...styles].some(k => STYLES[k][1].test(t.genre || ''));
  const extra = await Promise.all([...styles].map(k => fetch(`/api/search?q=${encodeURIComponent(k)}`).then(r => r.json()).then(d => d.tracks || []).catch(() => [])));
  return unique(shuffled([...list.filter(match), ...extra.flat()])).filter(t => !exclude.has(t.id));
}
async function extendWave() {
  if (waveBusy) return;
  waveBusy = true;
  const q = waveQueue, more = await waveTracks(new Set(q.map(t => t.id)));
  q.push(...more); drawQueue(); waveBusy = false;
}
function drawWave() {
  const left = Math.max(0, NEED - heard.length);
  $('wavePlay').disabled = !!left;
  [...$('dots').children].forEach((d, i) => d.classList.toggle('on', i < NEED - left));
  $('dots').hidden = !left;
  $('waveInfo').textContent = left ? `Прослушано ${NEED - left} из ${NEED}. Волна и миксы откроются после трёх треков` : 'Подбирается по тому, что вы слушаете';
  $('mixesBox').hidden = !!left;
  if (left) return;
  // по миксу на каждого из трёх самых частых артистов
  const by = new Map();
  heard.forEach(t => by.set(t.artist, [...(by.get(t.artist) || []), t]));
  const top = [...by.values()].sort((a, b) => b.length - a.length).slice(0, 3);
  const sig = top.map(own => own[0].artist + own[0].art).join();
  if ($('mixes').dataset.sig !== sig) {
    $('mixes').dataset.sig = sig;
    $('mixes').replaceChildren(...top.map((own, i) => mixCard(own, i)));
  }
}
const TINTS = ['#cdbcff', '#e8c8f5', '#c8f5dc'];
function mixCard(own, i) {
  const card = el('button', 'mix'), art = el('span', 'mix-art'), pix = el('canvas'), img = new Image();
  pix.width = pix.height = 96;
  img.onload = () => { const g = pix.getContext('2d'); g.drawImage(img, 0, 0, 96, 96); };
  img.src = own[0].art;
  art.append(pix, el('strong', '', `MIX ${i + 1}`));
  card.append(art, el('b', '', `Микс дня ${i + 1}`), el('span', '', `${own[0].artist} и похожее`));
  card.onclick = () => subPage(async node => {
    const tracks = unique([...own.slice(0, 5), ...shuffled(await related(own.slice(0, 2)))]);
    const list = el('div'); render(list, tracks, 'Не удалось собрать микс');
    node.append(head({ title: `Микс дня ${i + 1}`, art: own[0].art, artist: '', tracks }, 'playlist'), list);
  });
  return card;
}
$('wavePlay').onclick = async () => {
  const button = $('wavePlay');
  audio.play().catch(() => {}); // iPhone разрешает звук только сразу по нажатию
  button.disabled = true; button.classList.add('busy');
  const list = await waveTracks(new Set());
  button.disabled = false; button.classList.remove('busy');
  if (!list.length) return $('waveInfo').textContent = 'Не удалось подобрать треки, попробуйте ещё раз';
  waveQueue = queue = list; start(0);
};
$('waveCfg').onclick = () => sheet(true);
document.querySelectorAll('#waveModes button').forEach(b => b.onclick = () => {
  waveMode = b.dataset.m;
  document.querySelectorAll('#waveModes button').forEach(x => x.classList.toggle('on', x === b));
});
library();

// ---------- свайп от левого края: назад ----------
let edge = null;
document.addEventListener('touchstart', e => {
  const p = e.touches[0], target = $('full').hidden ? (stack.length ? main : null) : $('full');
  edge = target && e.touches.length === 1 && p.clientX <= 40 ? { x: p.clientX, y: p.clientY, dx: 0, target } : null;
}, { passive: true });
document.addEventListener('touchmove', e => {
  if (!edge) return;
  const dx = e.touches[0].clientX - edge.x, dy = Math.abs(e.touches[0].clientY - edge.y);
  if (!edge.dx && dy > Math.max(10, dx)) return void (edge = null); // это обычная прокрутка
  if (dx < 8 && !edge.dx) return;
  e.preventDefault();
  edge.dx = Math.max(1, dx);
  edge.target.style.transition = 'none';
  edge.target.style.transform = `translateX(${edge.dx}px)`;
}, { passive: false });
const edgeEnd = async e => {
  if (!edge) return;
  const { target, dx } = edge;
  edge = null;
  target.style.transition = '';
  if (dx > 80 && e.type === 'touchend') await (target === main ? back() : closeFull());
  target.style.transform = '';
};
document.addEventListener('touchend', edgeEnd);
document.addEventListener('touchcancel', edgeEnd);

// ---------- пиксельная волна: квадраты с дизерингом Байера ----------
var BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
function pixelWave(ctx, w, h, phase, energy, cell, color) {
  BAYER ||= [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = color;
  for (let gx = 0; gx * cell < w; gx++) {
    const x = gx * cell / w, edge = Math.sin(Math.PI * Math.min(1, x + .02)) ** .6;
    const waves = [0, 1, 2].map(k => h * (.5 + Math.sin(x * (7 + k * 3) + phase * (1 + k * .35) + k * 2) * (.14 + energy * .17) * edge));
    for (let gy = 0; gy * cell < h; gy++) {
      const y = gy * cell;
      let level = y > waves[0] ? .5 * (1 - (y - waves[0]) / (h - waves[0] + 1)) : 0; // «вода» под первой лентой
      waves.forEach((c, k) => level = Math.max(level, (1 - Math.abs(y - c) / (cell * 2.4)) * (1 - k * .22)));
      level *= edge;
      if (level * 16 <= BAYER[gy & 3][gx & 3] + .5) continue;
      ctx.globalAlpha = Math.min(1, .35 + level * .75);
      ctx.fillRect(gx * cell, y, cell - 1, cell - 1);
    }
  }
  ctx.globalAlpha = 1;
}
const glyph = $('glyph');
let phase = 0, energy = 0, last = 0;
function frame(now) {
  requestAnimationFrame(frame);
  // ~30 кадров и только пока волна на экране
  if (now - last < 33 || document.hidden || !glyph.offsetParent || !$('full').hidden) return;
  const dt = Math.min(.05, (now - last) / 1000), playing = !audio.paused;
  last = now;
  energy += ((playing ? 1 : 0) - energy) * dt * 4;
  if (!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) phase += dt * (1.2 + energy * 3);
  const d = Math.min(2, window.devicePixelRatio || 1), w = glyph.clientWidth, h = glyph.clientHeight;
  if (glyph.width !== Math.round(w * d)) { glyph.width = Math.round(w * d); glyph.height = Math.round(h * d); }
  const ctx = glyph.getContext('2d');
  ctx.setTransform(d, 0, 0, d, 0, 0);
  // под музыку — лёгкая пульсация
  pixelEye(ctx, w, h, phase, energy * (.75 + .25 * Math.sin(now / 160)));
}
requestAnimationFrame(frame);

// ---------- нижняя панель: активная вкладка залита белым, play открывает плеер ----------
Object.assign(ICON, {
  homeFilled: wrap('stroke', '0 0 24 24', `<g stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path fill="currentColor" d="M20.6398 19.2398C20.3998 20.6498 19.0298 21.8098 17.5998 21.8098H6.39978C4.95978 21.8098 3.59978 20.6598 3.35978 19.2398L2.02978 11.2798C1.85978 10.2998 2.35978 8.98985 3.13978 8.36985L10.0698 2.81985C11.1298 1.96985 12.8598 1.96985 13.9298 2.82985L20.8598 8.36985C21.6298 8.98985 22.1298 10.2998 21.9698 11.2798L20.6398 19.2398Z"/><path d="M12 18V15" stroke="var(--bg-canvas)" stroke-width="1.8"/></g>`).replace('fill="none"', ''),
  searchFilled: ICON.search.replace('<path', '<circle cx="11" cy="11" r="9" fill="currentColor"/><path').replace(/<path d="M18\.9/, '<path fill="currentColor" d="M18.9'),
  libraryFilled: ICON.folderHeart,
  navPlay: wrap('stroke', '0 0 24 24', '<path d="M4 12.0004V8.44038C4 4.02038 7.13 2.21038 10.96 4.42038L14.05 6.20038L17.14 7.98038C20.97 10.1904 20.97 13.8104 17.14 16.0204L14.05 17.8004L10.96 19.5804C7.13 21.7904 4 19.9804 4 15.5604V12.0004Z"/>'),
  navPlayFilled: wrap('stroke', '0 0 24 24', '<path fill="currentColor" d="M4 12.0004V8.44038C4 4.02038 7.13 2.21038 10.96 4.42038L14.05 6.20038L17.14 7.98038C20.97 10.1904 20.97 13.8104 17.14 16.0204L14.05 17.8004L10.96 19.5804C7.13 21.7904 4 19.9804 4 15.5604V12.0004Z"/>')
});
function paintNav() {
  document.querySelectorAll('nav button[data-tab]').forEach(b => icon(b.querySelector('.icon'), b.dataset.tab + (b.classList.contains('on') ? 'Filled' : '')));
  icon($('navPlay').querySelector('.icon'), 'navPlay');
}
document.querySelectorAll('nav button[data-tab]').forEach(b => b.addEventListener('click', paintNav));
audio.addEventListener('play', paintNav);
audio.addEventListener('pause', paintNav);
$('navPlay').onclick = () => {
  if (!queue.length) {
    if (!recent.length) return document.querySelector('nav [data-tab="search"]').click(); // играть пока нечего
    queue = [...recent];
    start(0);
  }
  $('full').hidden = false;
};
paintNav();

// ---------- аватарки артистов: первый целиком, остальные выглядывают ----------
const faceCache = new Map();
function faces(t) {
  const box = el('span', 'faces');
  const feat = (t.title || '').match(/(?:feat\.?|ft\.?)\s+([^()\[\]]+)/i)?.[1] || '';
  const names = [...new Set(`${t.artists || ''},${feat}`.split(/\s*(?:,|&)\s*/).map(n => n.trim()).filter(Boolean))]
    .filter(n => n.toLowerCase() !== (t.artist || '').toLowerCase()).slice(0, 2);
  const add = (url, z) => {
    if (!url) return;
    const img = new Image(); img.src = url; img.alt = ''; img.loading = 'lazy'; img.style.zIndex = z; box.append(img);
  };
  add(t.avatar, 3);
  if (names.length) {
    const key = names.join('|');
    if (!faceCache.has(key)) faceCache.set(key, fetch(`/api/avatars?${names.map(n => 'n=' + encodeURIComponent(n)).join('&')}`).then(r => r.ok ? r.json() : {}).catch(() => ({})));
    faceCache.get(key).then(found => names.forEach((n, i) => add(found[n], 2 - i)));
  }
  return box;
}

// ---------- длинное название едет, пока палец на треке ----------
let scrolling = [];
const stopScroll = () => { scrolling.forEach(a => a.cancel()); scrolling = []; };
document.addEventListener('touchstart', e => {
  stopScroll();
  const host = e.target.closest?.('.track, .card, #mini, #full .row');
  host?.querySelectorAll('.meta > b, .card > b, #title').forEach(n => {
    const over = n.scrollWidth - n.clientWidth;
    if (over < 4 || !n.animate) return;
    // чем длиннее название, тем быстрее: от 40 до 110 пикселей в секунду
    const speed = Math.min(110, 40 + over / 4);
    const move = [{ textIndent: '0px' }, { textIndent: '0px', offset: .1 }, { textIndent: `-${over}px`, offset: .9 }, { textIndent: `-${over}px` }];
    scrolling.push(n.animate(move, { duration: over / speed * 1250, iterations: Infinity }));
    n.style.textOverflow = 'clip';
    scrolling.at(-1).oncancel = () => n.style.textOverflow = '';
  });
}, { passive: true });
document.addEventListener('touchend', () => setTimeout(stopScroll, 2500), { passive: true });

// ---------- свайпы: обложка и мини-плеер листают треки, мини вверх открывает плеер ----------
function swipes(node, target, up) {
  let x = 0, y = 0, dx = 0;
  node.addEventListener('touchstart', e => { x = e.touches[0].clientX; y = e.touches[0].clientY; dx = 0; }, { passive: true });
  node.addEventListener('touchmove', e => {
    const mx = e.touches[0].clientX - x;
    if (x <= 30 || Math.abs(mx) < Math.abs(e.touches[0].clientY - y)) return;
    e.preventDefault(); dx = mx;
    target.style.transform = `translateX(${dx}px)`;
  }, { passive: false });
  node.addEventListener('touchend', e => {
    target.style.transform = '';
    if (Math.abs(dx) > 60 && queue.length) {
      start(dx < 0 ? nextPos() : pos - 1);
      target.animate?.([{ transform: `translateX(${dx < 0 ? 100 : -100}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'ease-out' });
    } else if (up && !dx && y - e.changedTouches[0].clientY > 40) $('full').hidden = false;
  });
}
swipes($('art'), $('art'));
swipes($('mini'), $('mini'), true);

// ---------- «глаз» волны из точек ----------
function pixelEye(ctx, w, h, time, energy) {
  // полутоновая волна: белые точки на косой сетке, гребень «Λ»
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#fff';
  const step = 6, row = 5.2;
  const apex = Math.sin(time * .35) * .1 - .06;
  const amp = .035 + energy * .06;
  ctx.beginPath();
  for (let j = 0, y = 3; y < h; y += row, j++) for (let x = (j % 2) * step / 2 + 2; x < w; x += step) {
    const u = x / w * 2 - 1, d = u - apex;
    const crest = h * (.25 + .62 * (Math.sqrt(d * d + .05) - .22))
      + Math.sin(u * 3.4 - time * 1.3) * h * amp + Math.sin(u * 7 + time * 2.1) * h * amp * .35;
    const thick = h * (.17 + .04 * Math.sin(u * 2 + time * .8) + energy * .025);
    const q = (y - crest) / thick;
    const level = Math.exp(-q * q * (q < 0 ? 2.4 : 1.1)) * Math.max(0, 1 - Math.pow(Math.abs(u), 5))
      * (.88 + .12 * Math.sin(u * 5 + y * .04 - time * 1.8));
    const r = level * 2.75;
    if (r < .35) continue;
    ctx.moveTo(x + r, y);
    ctx.arc(x, y, r, 0, Math.PI * 2);
  }
  ctx.fill();
}

// ---------- блоки главной: плитки, станции, любимые исполнители ----------
function homeArtists() {
  const map = new Map();
  follows.forEach(a => map.set(a.id, a));
  [...heard, ...recent, ...likes].forEach(t => {
    if (t.artist_id && !map.has(t.artist_id)) map.set(t.artist_id, { id: t.artist_id, name: t.artist, art: t.avatar ? t.avatar.replace('-large', '-t500x500') : t.art });
  });
  return [...map.values()];
}
function shot(url) { const img = new Image(); img.src = url; img.alt = ''; return img; }
async function station(a) {
  const r = await fetch(`/api/artist/${a.id}`).catch(() => null);
  if (r?.ok) openRadio(await r.json());
}
function drawHome() {
  const list = homeArtists(), box = $('quick');
  const sig = list.slice(0, 12).map(a => a.id).join() + (likes.length > 0);
  if (box.dataset.sig === sig) return;
  box.dataset.sig = sig;
  const tile = (art, name, act) => {
    const b = el('button', 'tile-q');
    b.append(art, el('span', '', name)); b.onclick = act; return b;
  };
  const heart = el('i', '', '♥');
  box.replaceChildren(tile(heart, 'Любимые треки', () => openAllLiked()), ...list.slice(0, 5).map(a => tile(shot(a.art), a.name, () => open('artist', a.id))));
  const colors = ['#cdbcff', '#ffd9a0', '#a8ecd9', '#ffb3c1'];
  $('stations').replaceChildren(...list.slice(0, 6).map((a, i) => {
    const card = el('button', 'station'), cover = el('span', 'st-cover'), ring = el('span', 'st-ring');
    cover.style.background = colors[i % 4];
    [list[(i + 1) % list.length], a, list[(i + 2) % list.length]].forEach(x => ring.append(shot(x.art)));
    cover.append(el('small', '', 'РАДИО'), ring, el('b', '', a.name));
    card.append(cover, el('span', 'st-sub', `${a.name} и похожее`));
    card.onclick = () => station(a);
    return card;
  }));
  $('faves').replaceChildren(...list.slice(0, 10).map(a => {
    const b = el('button', 'fave');
    b.append(shot(a.art), el('span', '', a.name)); b.onclick = () => open('artist', a.id); return b;
  }));
  $('stationsBox').hidden = $('favesBox').hidden = !list.length;
}

// ---------- значок медиатеки: папка с разрезом и сердцем ----------
const TOP = 'M4 7.5V6a3 3 0 0 1 3-3h2.5l2 2H17a3 3 0 0 1 3 2.5Z';
const BODY = 'M3 11a1.5 1.5 0 0 1 1.5-1.5h15A1.5 1.5 0 0 1 21 11v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z';
const HEARTH = 'M12 18.2s-3.6-2-3.6-4.3c0-1.9 2.400-2.5 3.6-.9 1.2-1.6 3.6-1 3.6.9 0 2.3-3.6 4.3-3.6 4.3Z';
ICON.library = wrap('stroke', '0 0 24 24', `<path d="${TOP}"/><path d="${BODY}"/><path d="${HEARTH}"/>`);
ICON.libraryFilled = ICON.folderHeart = wrap('fill', '0 0 24 24', `<path d="${TOP}"/><path fill-rule="evenodd" d="${BODY}${HEARTH}"/>`);
ICON.tune = wrap('stroke', '0 0 24 24', '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/>');
icon($('waveCfg'), 'tune');
paintNav();

// ---------- окно настройки волны ----------
const STYLES = { 'hip hop': ['Хип-хоп', /hip|rap|рэп|trap/i], pop: ['Поп', /pop|поп/i], electronic: ['Электроника', /electro|house|techno|edm/i], rock: ['Рок', /rock|рок|punk|metal/i], phonk: ['Фонк', /phonk|фонк/i] };
const styles = new Set();
async function sheet(open) {
  const box = $('sheet');
  if (open) { box.hidden = false; box.classList.add('out'); void box.offsetWidth; box.classList.remove('out'); }
  else { box.classList.add('out'); await wait(250); box.hidden = true; }
}
$('chipsStyle').replaceChildren(...Object.entries(STYLES).map(([k, [label]]) => {
  const b = el('button', '', label);
  b.onclick = () => b.classList.toggle('on', !styles.delete(k) && !!styles.add(k));
  return b;
}));
$('sheetDone').onclick = () => sheet(false);
$('sheet').onclick = e => { if (e.target === $('sheet')) sheet(false); };

// ---------- отдельные страницы, подписки, все треки артиста ----------
function subPage(fill) {
  const node = el('div'), link = el('button', 'icon back'), wheel = loader();
  icon(link, 'back'); link.setAttribute('aria-label', 'Назад'); link.onclick = back;
  node.append(link, wheel);
  fade(() => { stack.push({ node }); show(); });
  Promise.resolve(fill(node)).catch(() => node.append(el('p', 'empty', 'Не удалось загрузить'))).finally(() => wheel.remove());
}
function followButton(a) {
  const b = el('button', 'follow');
  const paint = () => b.textContent = follows.some(x => x.id === a.id) ? 'Вы подписаны' : 'Подписаться';
  b.onclick = () => {
    follows = follows.some(x => x.id === a.id) ? follows.filter(x => x.id !== a.id) : [{ id: a.id, name: a.name, art: a.art }, ...follows];
    save('follows', follows); push(); paint(); drawLibrary();
  };
  paint();
  return b;
}
function popularHead(artist) {
  const row = el('div', 'row'), all = el('button', 'tool', 'Показать все');
  all.onclick = () => openTracks(artist);
  row.append(el('h2', '', 'Популярные треки'), all);
  return row;
}
library();

function swapArt(t) {
  const next = new Image();
  const apply = () => {
    if (queue[pos]?.id !== t.id) return; // уже переключили дальше
    $('art').src = t.art;
    $('art').animate?.([{ opacity: .35 }, { opacity: 1 }], 350);
    $('ambient').style.setProperty('--art', `url("${t.art}")`); $('ambient').classList.add('cover-on');
    backdrop(t.art);
  };
  next.onload = next.onerror = apply;
  next.src = t.art;
}

// ---------- полный экран и запрет масштабирования ----------
if (tg?.initData && ['ios', 'android'].includes(tg.platform) && tg.isVersionAtLeast?.('8.0')) {
  tg.requestFullscreen();
}
// iPhone игнорирует user-scalable=no, поэтому гасим щипок вручную
['gesturestart', 'gesturechange'].forEach(name => document.addEventListener(name, e => e.preventDefault(), { passive: false }));
document.addEventListener('touchmove', e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });

// ---------- страница «Треки» артиста ----------
const isFeat = t => /(feat\.?|ft\.)\s|\sft\s/i.test(t.title) || /,|&/.test(t.artists || '');
function openTracks(artist) {
  subPage(async node => {
    const tracks = [], seen = new Set(), count = el('span', 'sub', 'Загружаем…');
    let next = '';
    do {
      const r = await fetch(`/api/tracks/${artist.id}?offset=${encodeURIComponent(next)}`);
      if (!r.ok) throw r.status;
      const data = await r.json();
      tracks.push(...data.tracks); next = data.next;
      count.textContent = `Загружено треков: ${tracks.length}`;
      if (!node.children.length) return; // страницу уже закрыли
    } while (next && !seen.has(next) && seen.add(next));

    const FILTERS = [['Все', () => true], ['Сольные', t => !isFeat(t)], ['Фиты', isFeat]];
    const SORTS = [['Популярные', (a, b) => b.plays - a.plays], ['Новые', () => 0], ['По названию', (a, b) => a.title.localeCompare(b.title, 'ru')]];
    let f = 0, s = 0, shown = [], drawn = 0;
    const header = el('div', 'tracks-head'), who = el('div', 'who'), face = new Image(), chips = el('div', 'tabs');
    const filter = el('button'), sort = el('button'), list = el('div'), end = el('div', 'end');
    header.style.setProperty('--art', `url("${artist.art}")`);
    face.src = artist.art; face.alt = '';
    count.textContent = `• Треков: ${tracks.length}`;
    who.append(face, el('b', '', artist.name), count);
    chips.append(filter, sort);
    header.append(el('h1', '', 'Треки'), who, chips);
    const more = () => {
      list.append(...shown.slice(drawn, drawn + 40).map((t, i) => trackRow(t, shown, drawn + i)));
      drawn += 40;
    };
    const redraw = () => {
      filter.textContent = `⚙︎ ${FILTERS[f][0]}`; sort.textContent = `≡ ${SORTS[s][0]}`;
      shown = tracks.filter(FILTERS[f][1]).sort(SORTS[s][1]); drawn = 0;
      list.replaceChildren(); more();
      if (!shown.length) list.append(el('p', 'empty', 'Таких треков нет'));
    };
    filter.onclick = () => { f = (f + 1) % FILTERS.length; redraw(); };
    sort.onclick = () => { s = (s + 1) % SORTS.length; redraw(); };
    redraw();
    node.append(header, list, end);
    new IntersectionObserver(x => x[0].isIntersecting && drawn < shown.length && more(), { rootMargin: '600px' }).observe(end);
  });
}
function trackRow(t, list, i) {
  const row = el('div', 'trow'), dots = el('button', 'more', '•••');
  dots.setAttribute('aria-label', 'Действия с треком');
  dots.onclick = () => trackMenu(t);
  row.append(item(t, 'track', () => { queue = [...list]; start(i); }), dots);
  return row;
}
function trackMenu(t) {
  const wrap = el('div', 'menu'), card = el('div', 'card-sheet');
  const close = () => wrap.remove();
  const option = (label, act) => { const b = el('button', 'option', label); b.onclick = () => { close(); act(); }; return b; };
  const has = likes.some(x => x.id === t.id);
  card.append(el('b', '', t.title),
    option(has ? 'Убрать из любимых' : 'Добавить в любимые', () => {
      likes = has ? likes.filter(x => x.id !== t.id) : [t, ...likes];
      save('likes', likes); library(); if (queue[pos]) paintLike();
    }),
    option('Играть следующим', () => {
      if (!queue.length) { queue = [t]; return start(0); }
      queue.splice(pos + 1, 0, t); drawQueue();
    }),
    option('Поделиться', () => {
      const text = `${t.artist} — ${t.title}`;
      if (tg?.initData) tg.openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(location.origin)}&text=${encodeURIComponent(text)}`);
      else navigator.share?.({ text, url: location.origin }).catch(() => {});
    }));
  wrap.onclick = e => { if (e.target === wrap) close(); };
  wrap.append(card);
  document.body.append(wrap);
}

// ---------- плавающий мини-плеер: сердце и простой значок play ----------
ICON.tri = wrap('fill', '0 0 24 24', '<path d="M7 4.9c0-1.1 1.2-1.8 2.2-1.2l11 6.6c.9.6.9 2 0 2.6l-11 6.9c-1 .6-2.2-.1-2.2-1.2Z"/>');
const miniState = () => icon($('miniPlay'), audio.paused ? 'tri' : 'pause2');
ICON.pause2 = wrap('fill', '0 0 24 24', '<rect x="6" y="4" width="4.2" height="16" rx="1.4"/><rect x="13.8" y="4" width="4.2" height="16" rx="1.4"/>');
const miniHeart = () => icon($('miniLike'), queue[pos] && liked() ? 'heartFilled' : 'heart');
const basePaint = paintLike;
paintLike = function () { basePaint(); miniHeart(); };
audio.addEventListener('play', miniState);
audio.addEventListener('pause', miniState);
miniState(); miniHeart();
