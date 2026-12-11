// ---------- Моя Волна: настроение, ритм, надёжный запуск ----------
const MOODS = { any: ['Любое', ''], energy: ['Энергия', 'hard trap'], chill: ['Спокойное', 'chill'], sad: ['Грустное', 'sad'], fun: ['Весёлое', 'party'] };
const TEMPO = { any: ['Любой', ''], fast: ['Быстрый', 'speed up'], slow: ['Медленный', 'slowed'] };
const SILENCE = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==';
let mood = 'any', tempo = 'any', prepared = null, ticket = 0, skips = {};
try {
  ({ mood = 'any', tempo = 'any', mode: waveMode = 'mix' } = JSON.parse(localStorage.getItem('wave')) || {});
  skips = JSON.parse(localStorage.getItem('skips')) || {};
} catch {}
const keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const find = q => fetch(`/api/search?q=${encodeURIComponent(q)}`).then(r => r.ok ? r.json() : {}).then(d => d.tracks || []).catch(() => []);

// один артист не идёт дважды подряд
function spread(list) {
  const rest = [...list], out = [];
  while (rest.length) {
    const i = rest.findIndex(t => t.artist_id !== out[out.length - 1]?.artist_id);
    out.push(...rest.splice(Math.max(0, i), 1));
  }
  return out;
}
waveTracks = async function (exclude) {
  const base = unique([...likes, ...heard]);
  const word = `${MOODS[mood][1]} ${TEMPO[tempo][1]}`.trim();
  const favs = shuffled([...new Set(base.map(t => t.artist))]).slice(0, 3);
  let fresh;
  if (word) {
    const lists = await Promise.all([...favs.map(a => find(`${a} ${word}`)), find(word)]);
    fresh = unique(lists.flatMap(l => l.slice(0, 12)));
  } else fresh = await related(shuffled(base).slice(0, 4));
  fresh = shuffled(fresh.filter(t => !base.some(x => x.id === t.id)));
  const own = word ? [] : shuffled(base);
  let list = waveMode === 'fav' && !word ? [...own.slice(0, 18), ...fresh.slice(0, 6)]
    : waveMode === 'new' ? fresh : [...own.slice(0, 6), ...fresh.slice(0, 24)];
  // артистов, которых дважды быстро пропустили, не предлагаем
  list = list.filter(t => !exclude.has(t.id) && (skips[t.artist_id] || 0) < 2 && t.duration > 40 && t.duration < 600);
  return spread(shuffled(list));
};

// готовим треки заранее, чтобы по нажатию музыка стартовала сразу
function prepare() {
  const id = ++ticket;
  prepared = null;
  if (heard.length >= NEED) waveTracks(new Set()).then(list => { if (id === ticket && list.length) prepared = list; });
}
const playingWave = () => waveQueue && queue === waveQueue;
function paintWave() {
  const on = playingWave() && !audio.paused;
  icon($('wavePlay').querySelector('.icon'), on ? 'pause2' : 'tri');
  $('wavePlay').classList.toggle('on', on);
}
async function launch() {
  const button = $('wavePlay');
  const left = NEED - heard.length;
  if (left > 0) {
    $('waveInfo').textContent = `Послушайте ещё треков: ${left}. Открываю поиск`;
    return void setTimeout(() => document.querySelector('nav [data-tab="search"]').click(), 900);
  }
  let list = prepared;
  if (!list) {
    audio.src = SILENCE; audio.play().catch(() => {}); // разрешение на звук берём прямо из нажатия
    button.classList.add('busy'); $('waveInfo').textContent = 'Подбираю треки…';
    list = await waveTracks(new Set());
    button.classList.remove('busy');
  }
  if (!list.length) return $('waveInfo').textContent = 'Ничего не нашлось. Измените настроение или ритм';
  waveQueue = queue = [...list]; start(0);
  describe(); prepare();
}
function caption() {
  if (mood !== 'any' || tempo !== 'any') return [mood !== 'any' && `${MOODS[mood][0]} настроение`, tempo !== 'any' && `${TEMPO[tempo][0].toLowerCase()} ритм`].filter(Boolean).join(', ');
  const h = new Date().getHours();
  const when = h < 5 ? 'этой ночью' : h < 12 ? 'этим утром' : h < 18 ? 'этим днём' : 'этим вечером';
  return `Что хорошо зазвучит ${when}?`;
}
function describe() {
  const left = Math.max(0, NEED - heard.length);
  $('waveInfo').textContent = left ? `Прослушано ${NEED - left} из ${NEED}` : caption();
}
const baseDraw = drawWave;
let wasReady = false;
drawWave = function () {
  baseDraw();
  $('wavePlay').disabled = false;
  describe();
  if (!wasReady && heard.length >= NEED) { wasReady = true; prepare(); }
};
const baseStart = start;
start = function (i) {
  const t = queue[pos];
  if (playingWave() && t && audio.currentTime > 1 && audio.currentTime < 15 && !audio.src.startsWith('data:')) {
    skips[t.artist_id] = (skips[t.artist_id] || 0) + 1;
    keep('skips', skips);
  }
  baseStart(i);
  paintWave();
};
// тишина для разблокировки звука не должна переключать треки
for (const name of ['onended', 'onerror', 'ontimeupdate']) {
  const handler = audio[name];
  audio[name] = e => { if (!String(audio.src).startsWith('data:')) handler?.(e); };
}
audio.addEventListener('play', paintWave);
audio.addEventListener('pause', paintWave);

$('wavePlay').onclick = () => playingWave() ? toggle() : launch();
$('waveInfo').onclick = () => sheet(true);

let changed = false;
function choose(box, options, current, set) {
  box.replaceChildren(...Object.entries(options).map(([key, [label]]) => {
    const b = el('button', key === current ? 'on' : '', label);
    b.onclick = () => {
      set(key); changed = true;
      [...box.children].forEach(x => x.classList.toggle('on', x === b));
    };
    return b;
  }));
}
choose($('chipsStyle'), MOODS, mood, k => mood = k);
choose($('tempo'), TEMPO, tempo, k => tempo = k);
document.querySelectorAll('#waveModes button').forEach(b => {
  b.classList.toggle('on', b.dataset.m === waveMode);
  b.addEventListener('click', () => changed = true);
});
$('sheetDone').onclick = () => {
  sheet(false);
  keep('wave', { mood, tempo, mode: waveMode });
  describe();
  if (changed) { changed = false; prepared = null; ticket++; launch(); } else if (!playingWave()) launch();
};
wasReady = heard.length >= NEED;
$('wavePlay').disabled = false;
describe(); paintWave(); prepare();
