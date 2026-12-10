// ---------- установка Lirix на телефон ----------
const APPLE = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.1 19.16c.59-.9.81-1.36 1.26-2.37-3.32-1.26-3.85-5.99-.57-7.8-1-1.26-2.41-1.99-3.74-1.99-.96 0-1.62.25-2.21.48-.5.19-.95.36-1.51.36-.6 0-1.13-.19-1.69-.39C10.03 7.23 9.39 7 8.59 7 7.1 7 5.51 7.91 4.5 9.47c-1.42 2.2-1.17 6.32 1.12 9.84.82 1.26 1.92 2.67 3.35 2.69.6.01.99-.17 1.42-.36.49-.22 1.02-.46 1.95-.46.93-.01 1.45.24 1.94.46.42.19.8.37 1.39.36 1.45-.02 2.61-1.58 3.43-2.84ZM15.84 2c.16 1.1-.29 2.19-.88 2.95-.63.82-1.73 1.46-2.79 1.42-.19-1.06.3-2.15.9-2.88.67-.8 1.8-1.42 2.77-1.49Z"/></svg>';
const ANDROID = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 18h2v3a1 1 0 0 1-2 0ZM13 18h2v3a1 1 0 0 1-2 0ZM7 11a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2ZM3 11a1 1 0 0 1 2 0v4a1 1 0 0 1-2 0ZM19 11a1 1 0 0 1 2 0v4a1 1 0 0 1-2 0ZM9.6 7.6h4.8c.88 0 1.6-.72 1.6-1.6a4 4 0 0 0-8 0c0 .88.72 1.6 1.6 1.6Z"/></svg>';

const params = new URLSearchParams(location.search);
const installed = !tg?.initData && (navigator.standalone === true || window.matchMedia?.('(display-mode: standalone)').matches);
const phone = /android/i.test(navigator.userAgent || '') ? 'android' : 'ios';
let deferred = null;
window.addEventListener?.('beforeinstallprompt', e => { e.preventDefault(); deferred = e; });
navigator.serviceWorker?.register('sw.js').catch(() => {});

const manifest = document.createElement('link');
manifest.rel = 'manifest';
manifest.href = `manifest.json?key=${encodeURIComponent(syncKey)}`;
document.head?.append(manifest);

function installSheet(os) {
  document.querySelector('.menu.install')?.remove?.();
  const wrap = el('div', 'menu install'), card = el('div', 'card-sheet');
  const button = (html, text, act) => {
    const b = el('button', 'get'), i = el('span');
    i.innerHTML = html; b.append(i, el('span', '', text)); b.onclick = act; return b;
  };
  card.append(el('h2', '', 'Lirix на рабочий стол'));
  if (tg?.initData) {
    // внутри Telegram установить нельзя: открываем браузер сразу на нужном шаге
    const go = target => tg.openLink(`${location.origin}/?${syncKey ? `key=${syncKey}&` : ''}install=${target}`);
    card.append(button(APPLE, 'Установить на iPhone', () => go('ios')), button(ANDROID, 'Установить на Android', () => go('android')));
  } else if (os === 'android') {
    const hint = el('p', 'hint');
    card.append(button(ANDROID, 'Добавить на рабочий стол', async () => {
      if (!deferred) return void (hint.textContent = 'Откройте меню браузера ⋮ и нажмите «Добавить на главный экран»');
      deferred.prompt();
      const { outcome } = await deferred.userChoice;
      deferred = null;
      if (outcome === 'accepted') wrap.remove();
    }), hint);
  } else {
    const steps = el('ol', 'steps');
    ['Нажмите «Поделиться» внизу экрана (квадрат со стрелкой)', 'Выберите «На экран „Домой“»', 'Нажмите «Добавить»']
      .forEach(text => steps.append(el('li', '', text)));
    card.append(steps, el('div', 'pointer', '↓'));
  }
  wrap.onclick = e => { if (e.target === wrap) wrap.remove(); };
  wrap.append(card);
  document.body.append(wrap);
}

function notch() {
  const box = el('div', 'notch'), main = el('button'), icons = el('span'), close = el('button', 'x', '✕');
  icons.className = 'os'; icons.innerHTML = APPLE + ANDROID;
  main.append(icons, el('span', '', 'Скачайте Lirix на iPhone, Android'));
  const hide = () => { box.classList.add('gone'); setTimeout(() => box.remove(), 350); };
  main.onclick = () => { hide(); installSheet(phone); };
  close.setAttribute('aria-label', 'Закрыть'); close.onclick = hide;
  box.append(main, close);
  document.body.append(box);
  setTimeout(hide, 9000);
}

$('install').onclick = () => installSheet(phone);
if (!installed) {
  const wanted = params.get('install');
  if (wanted && !tg?.initData) {
    // ключ остаётся в адресе, чтобы значок на экране открывал ваши данные
    params.delete('install');
    window.history?.replaceState(null, '', `${location.pathname}${params.size ? `?${params}` : ''}`);
    installSheet(wanted);
  } else notch();
}
