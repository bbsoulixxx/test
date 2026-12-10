// ---------- вход и регистрация ----------
const FIELDS = ['likes', 'recent', 'follows', 'heard', 'key', 'synced', 'dirty', 'account'];

function logout() {
  FIELDS.forEach(k => { try { localStorage.removeItem(k); } catch {} });
  location.replace(location.pathname);
}

function authScreen() {
  const screen = el('div', 'auth'), box = el('div', 'auth-box'), logo = new Image();
  const tabs = el('div', 'seg'), login = el('input'), pass = el('input'), eye = el('button', 'eye', 'Показать');
  const error = el('p', 'auth-error'), submit = el('button', 'primary'), skip = el('button', 'skip');
  let mode = 'login';
  logo.src = 'icon.png'; logo.alt = 'Lirix';
  login.placeholder = 'Логин'; login.autocomplete = 'username'; login.autocapitalize = 'none'; login.spellcheck = false;
  pass.type = 'password'; pass.placeholder = 'Пароль, от 8 символов';
  const title = el('h1'), field = el('div', 'pass');
  eye.onclick = () => {
    pass.type = pass.type === 'password' ? 'text' : 'password';
    eye.textContent = pass.type === 'password' ? 'Показать' : 'Скрыть';
  };
  field.append(pass, eye);
  const pick = next => {
    mode = next; error.textContent = '';
    [...tabs.children].forEach(b => b.classList.toggle('on', b.dataset.m === mode));
    title.textContent = mode === 'login' ? 'С возвращением' : 'Создайте аккаунт';
    submit.textContent = mode === 'login' ? 'Войти' : 'Зарегистрироваться';
    pass.autocomplete = mode === 'login' ? 'current-password' : 'new-password';
  };
  [['login', 'Вход'], ['register', 'Регистрация']].forEach(([m, label]) => {
    const b = el('button', '', label); b.dataset.m = m; b.onclick = () => pick(m); tabs.append(b);
  });
  const send = async () => {
    submit.disabled = true; error.textContent = '';
    try {
      const r = await fetch(`/api/auth/${mode}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ login: login.value, password: pass.value }) });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error);
      localStorage.setItem('account', JSON.stringify(data));
      localStorage.removeItem('synced'); // лайки этого устройства объединятся с аккаунтом
      location.replace(location.pathname);
    } catch (e) {
      error.textContent = e.message && /[а-я]/i.test(e.message) ? e.message : 'Нет связи с сервером, попробуйте ещё раз';
      submit.disabled = false;
    }
  };
  submit.onclick = send;
  pass.onkeydown = e => { if (e.key === 'Enter') send(); };
  skip.textContent = tg?.initData ? 'Продолжить через Telegram' : 'Продолжить без аккаунта';
  skip.onclick = () => { try { localStorage.setItem('guest', '1'); } catch {} screen.remove(); };
  box.append(logo, title, el('p', 'auth-sub', 'Любимые треки и подписки на всех устройствах'), tabs, login, field, error, submit, skip);
  screen.append(box);
  pick('login');
  document.body.append(screen);
}

$('avatar').onclick = () => {
  if (!account) return authScreen();
  const wrap = el('div', 'menu'), card = el('div', 'card-sheet'), out = el('button', 'option', 'Выйти из аккаунта');
  out.onclick = logout;
  card.append(el('b', '', account.login), el('p', 'auth-sub', 'Данные сохраняются в аккаунте'), out);
  wrap.onclick = e => { if (e.target === wrap) wrap.remove(); };
  wrap.append(card);
  document.body.append(wrap);
};
if (account) $('avatar').textContent = account.login[0].toUpperCase();
else {
  let guest = false;
  try { guest = !!localStorage.getItem('guest'); } catch {}
  if (!guest && !tg?.initData) authScreen();
}
