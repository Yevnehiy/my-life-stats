// ── Наукові дані ───────────────────────────────────────────────────

const SUGGESTED = [
  {
    emoji: '🧘', name: 'Медитація 5 хвилин', goal: 1,
    why: 'Найдоступніший спосіб тренування мозку',
    desc: 'Знижує кортизол на 23%, покращує концентрацію та зменшує тривожність. Harvard Medical School: структурні зміни мозку вже за 8 тижнів практики.',
  },
  {
    emoji: '💧', name: 'Склянка води вранці', goal: 1,
    why: 'Займає 30 секунд — ефект відчутний одразу',
    desc: 'Після 8 годин сну тіло зневоднене. Вода вранці запускає метаболізм, покращує когнітивні функції та зменшує апетит протягом дня.',
  },
  {
    emoji: '📚', name: 'Читання 10 сторінок', goal: 1,
    why: 'Мінімальна дія з максимальним річним ефектом',
    desc: '10 сторінок/день = ~12 книг на рік. Принцип складних відсотків від Дарена Харді: маленька щоденна дія творить разючу різницю через рік.',
  },
  {
    emoji: '🚶', name: 'Прогулянка 20 хвилин', goal: 1,
    why: 'Мозок краще працює під час руху',
    desc: 'Stanford: прогулянка підвищує творчість на 81%. Знижує ризик депресії та серцевих хвороб, покращує якість сну та пам\'ять.',
  },
  {
    emoji: '✍️', name: 'Щоденник подяки', goal: 1,
    why: 'Перебудовує мозок на позитивне сприйняття',
    desc: 'Роберт Еммонс (UC Davis): запис 3 речей подяки щодня підвищує відчуття щастя на 25% за 10 тижнів і зміцнює імунітет.',
  },
  {
    emoji: '😴', name: 'Сон до 23:00', goal: 1,
    why: 'Найпотужніший біохак для відновлення',
    desc: 'Меттью Вокер (Why We Sleep): мелатонін досягає піку о 22–23:00. Стабільний час сну — найважливіший фактор відновлення мозку та тіла.',
  },
  {
    emoji: '💪', name: 'Зарядка 10 хвилин', goal: 1,
    why: 'Тіло і мозок покращуються одночасно',
    desc: 'Джон Рейті (Spark): фізичне навантаження збільшує BDNF — «добриво для мозку». Покращує пам\'ять, увагу та знижує симптоми депресії.',
  },
  {
    emoji: '📵', name: 'Без телефону до 9:00', goal: 1,
    why: 'Ранок — найцінніший час для мозку',
    desc: 'Кел Ньюпорт (Digital Minimalism): перша година без соцмереж зберігає мозок у стані глибокої роботи. Захищає пік ранкової концентрації.',
  },
  {
    emoji: '🥗', name: '5 порцій овочів на день', goal: 5,
    why: 'Основа довголіття у блакитних зонах',
    desc: 'ВООЗ: 5+ порцій овочів/фруктів знижує ризик серцевих хвороб на 20%, онкологій на 13%. Клітковина підтримує мікробіом кишківника.',
  },
  {
    emoji: '🌅', name: 'Підйом о 7:00', goal: 1,
    why: 'Стабільний ритм = стабільна енергія',
    desc: 'Andrew Huberman (Stanford): циркадний ритм регулює 15% генів. Постійний час підйому — найважливіший фактор якості сну та рівня енергії.',
  },
];

const MILESTONES = [
  {
    days: 7, icon: '🧠', title: '7 днів поспіль!', suggest: false,
    sub: 'Перша іскра нейропластичності',
    science: 'Після 7 повторень нейронні шляхи починають зміцнюватись. Дофамін тепер виділяється не лише під час дії, але й в очікуванні — це «передбачуване винагородження» (anticipatory reward). Джеймс Кліер (Atomic Habits): ти подолав найважчий бар\'єр — початок. Зупинитись зараз — як кинути вирощувати дерево за тиждень до перших паростків.',
  },
  {
    days: 14, icon: '⚡', title: '2 тижні — потужно!', suggest: false,
    sub: 'Нейронні з\'єднання зміцнюються',
    science: 'Філіппа Лалі (UCL, 2010): прості фізичні звички можуть автоматизуватись за 18–21 день. Ти вже на фінальному відрізку для легких дій. Мозок починає «очікувати» цю дію — пропустивши, відчуватимеш легкий дискомфорт. Це хороший знак: звичка вкорінюється!',
  },
  {
    days: 21, icon: '🌟', title: '21 день!', suggest: false,
    sub: 'Розвінчуємо популярний міф',
    science: 'Міф про «21 день» виник від хірурга Максвелла Мольца (1960), який помітив, що пацієнтам потрібно ~21 день звикнути до зовнішності після операції. Реальна наука: 18–254 дні, середнє — 66 днів (Lally, 2010). Але ти вже пройшов третину шляху до повного автоматизму, і воля потрібна значно менша!',
  },
  {
    days: 30, icon: '🏆', title: '30 днів — рекорд!', suggest: true,
    sub: 'Близько до автоматизму',
    science: 'Нейровізуалізація: після 30 повторень активність мозку при виконанні дії поступово зміщується з префронтальної кори (свідоме рішення) до базальних гангліїв (автоматизм). Тіло вже «знає» цю дію. БіДжей Фогг (Tiny Habits): прив\'яжи звичку до якоря — іншої усталеної дії — щоб вона залишилась назавжди.',
  },
  {
    days: 66, icon: '👑', title: '66 днів — наукова звичка!', suggest: true,
    sub: 'Офіційно сформована за UCL',
    science: 'Філіппа Лалі (2010): 66 днів — середній час формування звички в реальних умовах. Ти досяг наукового стандарту! Префронтальна кора більше не витрачає ресурси на це рішення — воно повністю автоматизоване. Джеймс Кліер: «Ти не намагаєшся досягти результату — ти є людиною, яка робить це щодня».',
  },
  {
    days: 100, icon: '🚀', title: '100 ДНІВ!!!', suggest: true,
    sub: 'Ти у топ-1% людей планети',
    science: 'Лише ~1% людей формують і підтримують позитивну звичку понад 100 днів. Нейробіологічно — пропуск одного дня більше не руйнує патерн. Дослідники називають це «звичка-якір»: вона стає основою для нових позитивних змін у всіх сферах життя. Ти довів собі, ким ти є.',
  },
];

const SCIENCE_TIPS = [
  {
    title: '⏰ Правило 2 хвилин — Джеймс Кліер',
    text: 'Якщо нова звичка займає менше 2 хвилин — починай саме з неї. Не «читати 30 хвилин», а «відкрити книгу». Початок — найважча частина. Коли вже почав, продовжити природно.',
    src: 'Atomic Habits, James Clear, 2018',
  },
  {
    title: '⚓ Метод прив\'язки — БіДжей Фогг',
    text: 'Прив\'яжи нову звичку до існуючої: «Після того, як я чищу зуби → медитую 1 хвилину». Мозок автоматично активує нову дію через асоціацію з вже закріпленою. Це знижує потребу в силі волі.',
    src: 'Tiny Habits, BJ Fogg, 2019',
  },
  {
    title: '🔗 Ланцюжок Сайнфелда',
    text: 'Джеррі Сайнфелд щодня писав жарти і ставив хрестик у календарі. Ціль — «не розривати ланцюжок». Візуальна мотивація від безперервності потужніша за силу волі і мотиваційні відео.',
    src: 'Стратегія «Don\'t break the chain»',
  },
  {
    title: '🧬 Нейропластичність і повторення',
    text: 'Кожне повторення зміцнює мієлінову оболонку нейрона (закон Хебба: «Neurons that fire together, wire together»). Після достатньої кількості повторень дія виконується майже без витрат ментальної енергії.',
    src: 'The Power of Habit, Charles Duhigg, 2012',
  },
  {
    title: '🎁 Миттєва нагорода — ключ до автоматизму',
    text: 'Мозок орієнтований на миттєві результати. БіДжей Фогг: одразу після виконання звички відсвяткуй — скажи «відмінно!», посміхнись. Це закріплює дофамінову петлю і прискорює автоматизм.',
    src: 'Tiny Habits, BJ Fogg, 2019',
  },
  {
    title: '📉 Пропустив день — не трагедія',
    text: 'Лалі (UCL, 2010): один пропущений день майже не впливає на формування звички. Небезпечна помилка — «все або нічого». Головне правило: ніколи не пропускай двічі поспіль.',
    src: 'Phillippa Lally, UCL, 2010',
  },
];

// ── Storage ────────────────────────────────────────────────────────

const LS = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
};

// ── Стан ──────────────────────────────────────────────────────────

let habits   = LS.get('habits', []);
let logs     = LS.get('logs', {});
let msShown  = LS.get('ms_shown', {});
let flex30   = LS.get('flex30', {});
let theme    = LS.get('theme', 'light');
let activeTab = 'today';
let editId   = null;
let pickedEmoji  = '💧';
let pickedSuggest = null;
let msQueue  = [];
let msActive = false;

// ── Дати ──────────────────────────────────────────────────────────

function dKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function todayKey() { return dKey(new Date()); }

function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
}

function getCount(habitId, key) {
  key = key || todayKey();
  return (logs[key] || {})[habitId] || 0;
}

function increment(habitId, goal) {
  const key = todayKey();
  if (!logs[key]) logs[key] = {};
  const cur = logs[key][habitId] || 0;
  logs[key][habitId] = cur >= goal ? 0 : cur + 1;
  LS.set('logs', logs);
}

// ── Серія ─────────────────────────────────────────────────────────

function getStreak(habitId, goal) {
  let streak = 0;
  for (let i = 0; i < 400; i++) {
    const key = dKey(daysAgo(i));
    if (getCount(habitId, key) >= goal) {
      streak++;
    } else if (i > 0) {
      break;
    }
  }
  return streak;
}

function getBestStreak(habitId, goal) {
  let best = 0, cur = 0;
  const keys = Object.keys(logs).sort();
  if (!keys.length) return 0;
  let d = new Date(keys[0]);
  const end = new Date();
  while (d <= end) {
    const k = dKey(new Date(d));
    if (getCount(habitId, k) >= goal) { cur++; best = Math.max(best, cur); }
    else cur = 0;
    d.setDate(d.getDate() + 1);
  }
  return best;
}

function flexCheck(habitId, goal) {
  let done = 0;
  for (let i = 0; i < 33; i++) {
    if (getCount(habitId, dKey(daysAgo(i))) >= goal) done++;
  }
  return done >= 30;
}

// ── Тема ──────────────────────────────────────────────────────────

function applyTheme(t) {
  theme = t;
  document.documentElement.setAttribute('data-theme', t);
  document.getElementById('theme-toggle').textContent = t === 'dark' ? '☀️' : '🌙';
  LS.set('theme', t);
}

document.getElementById('theme-toggle').addEventListener('click', () =>
  applyTheme(theme === 'dark' ? 'light' : 'dark')
);
applyTheme(theme);

// ── Навігація ─────────────────────────────────────────────────────

const TABS = {
  today:    { el: 'tab-today',    title: '✅ Звички' },
  calendar: { el: 'tab-calendar', title: '📅 Календар' },
  stats:    { el: 'tab-stats',    title: '📊 Статистика' },
};

function switchTab(tab) {
  activeTab = tab;
  Object.entries(TABS).forEach(([k, v]) =>
    document.getElementById(v.el).classList.toggle('hidden', k !== tab)
  );
  document.querySelectorAll('.nav-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.tab === tab)
  );
  document.getElementById('page-title').textContent = TABS[tab].title;
  document.getElementById('add-btn').style.display = tab === 'today' ? 'flex' : 'none';

  if (tab === 'calendar') renderCalendar();
  if (tab === 'stats')    renderStats();
}

document.querySelectorAll('.nav-btn').forEach(b =>
  b.addEventListener('click', () => switchTab(b.dataset.tab))
);

// ── Рендер: Сьогодні ──────────────────────────────────────────────

function renderDate() {
  document.getElementById('today-date').textContent =
    new Date().toLocaleDateString('uk-UA', { weekday: 'short', day: 'numeric', month: 'short' });
}

function renderHabits() {
  const list   = document.getElementById('habits-list');
  const empty  = document.getElementById('empty-state');
  const doneEl = document.getElementById('done-count');
  const totEl  = document.getElementById('total-count');
  const fillEl = document.getElementById('progress-fill');
  const pctEl  = document.getElementById('progress-pct');

  list.innerHTML = '';

  if (!habits.length) {
    empty.style.display = 'block';
    doneEl.textContent = totEl.textContent = '0';
    fillEl.style.width = '0%';
    pctEl.textContent  = '0%';
    return;
  }
  empty.style.display = 'none';

  let doneCnt = 0;
  habits.forEach(h => {
    const cnt  = getCount(h.id);
    const done = cnt >= h.goal;
    const str  = getStreak(h.id, h.goal);
    if (done) doneCnt++;

    const dots = Array.from({ length: h.goal }, (_, i) =>
      `<span class="dot${i < cnt ? ' filled' : ''}" data-id="${h.id}"></span>`
    ).join('');

    const card = document.createElement('div');
    card.className = 'habit-card' + (done ? ' done' : '');
    card.innerHTML = `
      <div class="habit-emoji">${h.emoji}</div>
      <div class="habit-info">
        <div class="habit-name">${h.name}</div>
        <div class="habit-meta">${cnt}/${h.goal} сьогодні${str > 0 ? ` &bull; <span class="habit-streak">🔥 ${str} ${sLabel(str)}</span>` : ''}</div>
        <div class="habit-dots">${dots}</div>
      </div>
      <div class="habit-actions">
        <button class="btn-icon" data-edit="${h.id}" title="Редагувати">✏️</button>
        <button class="btn-icon" data-del="${h.id}"  title="Видалити">🗑️</button>
      </div>`;
    list.appendChild(card);
  });

  const pct = Math.round((doneCnt / habits.length) * 100);
  doneEl.textContent = doneCnt;
  totEl.textContent  = habits.length;
  fillEl.style.width = pct + '%';
  pctEl.textContent  = pct + '%';

  if (doneCnt === habits.length && habits.length > 0) {
    const ck = 'cf_' + todayKey();
    if (!LS.get(ck, false)) { LS.set(ck, true); setTimeout(launchConfetti, 300); }
  }

  checkMilestones();
}

// ── Події на списку звичок ────────────────────────────────────────

document.getElementById('habits-list').addEventListener('click', e => {
  const dot = e.target.closest('.dot');
  if (dot) {
    const h = habits.find(x => x.id === dot.dataset.id);
    if (h) { increment(h.id, h.goal); renderHabits(); }
    return;
  }
  const editBtn = e.target.closest('[data-edit]');
  if (editBtn) { openEdit(editBtn.dataset.edit); return; }
  const delBtn = e.target.closest('[data-del]');
  if (delBtn && confirm('Видалити цю звичку?')) {
    habits = habits.filter(x => x.id !== delBtn.dataset.del);
    LS.set('habits', habits);
    renderHabits();
  }
});

// ── Рендер: Календар ─────────────────────────────────────────────

const UK_DAYS = ['Нд','Пн','Вт','Ср','Чт','Пт','Сб'];

function renderCalendar() {
  renderWeek();
  renderMonth();
}

function renderWeek() {
  const el = document.getElementById('week-list');
  el.innerHTML = '';
  if (!habits.length) {
    el.innerHTML = '<p style="color:var(--muted);padding:20px;text-align:center">Ще немає звичок</p>';
    return;
  }

  const days = Array.from({ length: 7 }, (_, i) => {
    const d = daysAgo(6 - i);
    return { key: dKey(d), lbl: UK_DAYS[d.getDay()], isToday: i === 6 };
  });

  habits.forEach(h => {
    const cols = days.map(day => {
      const cnt  = getCount(h.id, day.key);
      const done = cnt >= h.goal;
      const part = cnt > 0 && !done;
      let cls = done ? 'done' : part ? 'partial' : 'empty';
      if (day.isToday) cls += ' today';
      const lbl = done ? '✓' : (cnt > 0 ? cnt : '');
      return `<div class="week-col"><div class="week-lbl">${day.lbl}</div><div class="week-dot ${cls}">${lbl}</div></div>`;
    }).join('');

    const c = document.createElement('div');
    c.className = 'cal-card';
    c.innerHTML = `<div class="cal-head"><span class="cal-emoji">${h.emoji}</span><span class="cal-name">${h.name}</span></div><div class="week-grid">${cols}</div>`;
    el.appendChild(c);
  });
}

function renderMonth() {
  const el = document.getElementById('month-list');
  el.innerHTML = '';
  if (!habits.length) return;

  const days30 = Array.from({ length: 30 }, (_, i) => ({ key: dKey(daysAgo(29 - i)) }));

  habits.forEach(h => {
    let done30 = 0;
    const cells = days30.map(day => {
      const cnt  = getCount(h.id, day.key);
      const done = cnt >= h.goal;
      const part = cnt > 0 && !done;
      if (done) done30++;
      return `<div class="month-cell${done ? ' done' : part ? ' partial' : ''}" title="${day.key}"></div>`;
    }).join('');

    const pct = Math.round((done30 / 30) * 100);
    const c = document.createElement('div');
    c.className = 'cal-card';
    c.innerHTML = `
      <div class="cal-head">
        <span class="cal-emoji">${h.emoji}</span>
        <span class="cal-name">${h.name}</span>
        <span class="month-pct">${pct}%</span>
      </div>
      <div class="month-grid">${cells}</div>`;
    el.appendChild(c);
  });
}

// ── Рендер: Статистика ────────────────────────────────────────────

function renderStats() {
  const grid = document.getElementById('stats-grid');
  grid.innerHTML = '';

  if (!habits.length) {
    grid.innerHTML = '<p style="color:var(--muted);grid-column:span 2;text-align:center;padding:20px">Ще немає звичок</p>';
  } else {
    habits.forEach(h => {
      const streak = getStreak(h.id, h.goal);
      const best   = getBestStreak(h.id, h.goal);
      const total  = Object.values(logs).reduce((s, d) => s + ((d[h.id] || 0) >= h.goal ? 1 : 0), 0);

      const pct = Math.min(100, Math.round((streak / 66) * 100));
      const R = 30, C = +(2 * Math.PI * R).toFixed(2);
      const off = +(C - (pct / 100) * C).toFixed(2);

      const card = document.createElement('div');
      card.className = 'stat-card';
      card.innerHTML = `
        <div class="stat-emoji">${h.emoji}</div>
        <div class="stat-name">${h.name}</div>
        <div class="ring-wrap">
          <svg width="80" height="80" viewBox="0 0 80 80">
            <circle class="ring-bg" cx="40" cy="40" r="${R}" stroke-width="8"/>
            <circle class="ring-fg" cx="40" cy="40" r="${R}" stroke-width="8"
              stroke-dasharray="${C}" stroke-dashoffset="${off}"/>
          </svg>
          <div class="ring-val">${streak}</div>
        </div>
        <div class="stat-streak">🔥 ${streak} ${sLabel(streak)} поспіль</div>
        <div class="stat-info">Всього: ${total} дн. &bull; Рекорд: ${best}</div>`;
      grid.appendChild(card);
    });
  }

  const sciEl = document.getElementById('science-list');
  sciEl.innerHTML = '';
  SCIENCE_TIPS.forEach(t => {
    const c = document.createElement('div');
    c.className = 'science-card';
    c.innerHTML = `<div class="sc-title">${t.title}</div><div class="sc-text">${t.text}</div><div class="sc-src">📖 ${t.src}</div>`;
    sciEl.appendChild(c);
  });
}

// ── Досягнення (milestones) ───────────────────────────────────────

function checkMilestones() {
  habits.forEach(h => {
    const streak = getStreak(h.id, h.goal);
    const shown  = msShown[h.id] || [];

    for (const ms of MILESTONES) {
      if (streak >= ms.days && !shown.includes(ms.days)) {
        if (!msShown[h.id]) msShown[h.id] = [];
        msShown[h.id].push(ms.days);
        LS.set('ms_shown', msShown);
        msQueue.push({ habit: h, ms });
        break;
      }
    }

    if (!flex30[h.id] && flexCheck(h.id, h.goal)) {
      flex30[h.id] = true;
      LS.set('flex30', flex30);
      msQueue.push({ habit: h, ms: {
        icon: '🎊', title: '30 днів — звичка сформована!', suggest: true,
        sub: 'Навіть з невеликими паузами — закріпилась!',
        science: 'Лалі (UCL, 2010): пропуск 1–3 днів не руйнує звичку, якщо загальна послідовність збережена. «Один пропущений день не має значення — важлива консистентність у довгостроковій перспективі». БіДжей Фогг: тепер прив\'яжи цю звичку до якоря — іншої щоденної дії — щоб вона залишилась назавжди.',
      }});
    }
  });

  flushMsQueue();
}

function flushMsQueue() {
  if (msActive || !msQueue.length) return;
  const { habit, ms } = msQueue.shift();
  showMilestone(habit, ms);
}

function showMilestone(habit, ms) {
  msActive = true;
  document.getElementById('ms-icon').textContent  = ms.icon;
  document.getElementById('ms-title').textContent = `${habit.emoji} ${ms.title}`;
  document.getElementById('ms-sub').textContent   = ms.sub;
  document.getElementById('ms-science').textContent = ms.science;
  document.getElementById('ms-ok').dataset.suggest = ms.suggest ? '1' : '0';
  document.getElementById('modal-milestone').classList.add('active');
  launchConfetti();
}

document.getElementById('ms-ok').addEventListener('click', () => {
  document.getElementById('modal-milestone').classList.remove('active');
  const doSuggest = document.getElementById('ms-ok').dataset.suggest === '1';
  setTimeout(() => {
    msActive = false;
    if (doSuggest) showSuggestion();
    else flushMsQueue();
  }, 350);
});

// ── Рекомендація нової звички ─────────────────────────────────────

function showSuggestion() {
  pickedSuggest = null;
  const existing = habits.map(h => h.name.toLowerCase());
  const pool = SUGGESTED.filter(s => !existing.includes(s.name.toLowerCase()));
  const picks = pool.sort(() => Math.random() - .5).slice(0, 3);

  const list = document.getElementById('suggest-list');
  list.innerHTML = '';
  picks.forEach(s => {
    const c = document.createElement('div');
    c.className = 'suggest-card';
    c.innerHTML = `
      <div class="suggest-head">
        <span class="suggest-emoji">${s.emoji}</span>
        <div>
          <div class="suggest-name">${s.name}</div>
          <div class="suggest-why">💡 ${s.why}</div>
        </div>
      </div>
      <div class="suggest-desc">${s.desc}</div>`;
    c.addEventListener('click', () => {
      document.querySelectorAll('.suggest-card').forEach(x => x.classList.remove('selected'));
      c.classList.add('selected');
      pickedSuggest = s;
    });
    list.appendChild(c);
  });

  document.getElementById('modal-suggest').classList.add('active');
}

document.getElementById('suggest-skip').addEventListener('click', () => {
  document.getElementById('modal-suggest').classList.remove('active');
  flushMsQueue();
});

document.getElementById('suggest-add').addEventListener('click', () => {
  if (!pickedSuggest) return;
  habits.push({
    id: Date.now().toString(),
    name: pickedSuggest.name,
    emoji: pickedSuggest.emoji,
    goal: pickedSuggest.goal,
    createdAt: todayKey(),
  });
  LS.set('habits', habits);
  document.getElementById('modal-suggest').classList.remove('active');
  switchTab('today');
  renderHabits();
  flushMsQueue();
});

// ── Конфеті ───────────────────────────────────────────────────────

function launchConfetti() {
  const ct   = document.getElementById('confetti-ct');
  const cols = ['#6C63FF','#FF6B9D','#22c55e','#FFD700','#f97316','#06b6d4','#ec4899'];
  for (let i = 0; i < 70; i++) {
    setTimeout(() => {
      const p = document.createElement('div');
      p.className = 'confetti-piece';
      p.style.cssText = `
        left:${Math.random() * 100}vw;
        width:${6 + Math.random() * 9}px;
        height:${6 + Math.random() * 9}px;
        background:${cols[Math.floor(Math.random() * cols.length)]};
        border-radius:${Math.random() > .5 ? '50%' : '3px'};
        animation-duration:${1.4 + Math.random() * 2}s;
        animation-delay:${Math.random() * .6}s;
      `;
      ct.appendChild(p);
      setTimeout(() => p.remove(), 3600);
    }, i * 20);
  }
}

// ── Модал: Додати / Редагувати ────────────────────────────────────

const addOverlay = document.getElementById('modal-add');
const nameInput  = document.getElementById('habit-name');
const goalSelect = document.getElementById('habit-goal');
const remInput   = document.getElementById('habit-reminder');

function setEmoji(e) {
  pickedEmoji = e;
  document.querySelectorAll('.emoji-opt').forEach(el =>
    el.classList.toggle('selected', el.dataset.emoji === e)
  );
}

function openAdd() {
  editId = null;
  document.getElementById('modal-add-title').textContent = 'Нова звичка';
  nameInput.value = ''; goalSelect.value = '1'; remInput.value = '';
  setEmoji('💧');
  addOverlay.classList.add('active');
  setTimeout(() => nameInput.focus(), 280);
}

function openEdit(id) {
  const h = habits.find(x => x.id === id);
  if (!h) return;
  editId = id;
  document.getElementById('modal-add-title').textContent = 'Редагувати';
  nameInput.value  = h.name;
  goalSelect.value = h.goal;
  remInput.value   = h.reminder || '';
  setEmoji(h.emoji);
  addOverlay.classList.add('active');
  setTimeout(() => nameInput.focus(), 280);
}

document.getElementById('add-btn').addEventListener('click', openAdd);
document.getElementById('modal-add-cancel').addEventListener('click', () =>
  addOverlay.classList.remove('active')
);
addOverlay.addEventListener('click', e => {
  if (e.target === addOverlay) addOverlay.classList.remove('active');
});
document.getElementById('emoji-picker').addEventListener('click', e => {
  const opt = e.target.closest('.emoji-opt');
  if (opt) setEmoji(opt.dataset.emoji);
});

document.getElementById('modal-add-save').addEventListener('click', () => {
  const name = nameInput.value.trim();
  if (!name) { nameInput.focus(); return; }

  if (editId) {
    const h = habits.find(x => x.id === editId);
    if (h) { h.name = name; h.emoji = pickedEmoji; h.goal = +goalSelect.value; h.reminder = remInput.value; }
  } else {
    habits.push({
      id: Date.now().toString(), name,
      emoji: pickedEmoji, goal: +goalSelect.value,
      reminder: remInput.value, createdAt: todayKey(),
    });
  }

  LS.set('habits', habits);
  addOverlay.classList.remove('active');
  renderHabits();
  if (remInput.value) requestNotif();
});

// ── Нагадування ───────────────────────────────────────────────────

function requestNotif() {
  if (!('Notification' in window)) return;
  if (Notification.permission === 'granted') {
    startNotifLoop();
  } else if (Notification.permission !== 'denied') {
    Notification.requestPermission().then(p => { if (p === 'granted') startNotifLoop(); });
  }
}

let notifTimer = null;

function startNotifLoop() {
  if (notifTimer) clearInterval(notifTimer);
  notifTimer = setInterval(checkNotifs, 60000);
  checkNotifs();
}

function checkNotifs() {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const now  = new Date();
  const hhmm = now.getHours().toString().padStart(2,'0') + ':' + now.getMinutes().toString().padStart(2,'0');

  habits.forEach(h => {
    if (!h.reminder || h.reminder !== hhmm) return;
    if (getCount(h.id) >= h.goal) return;
    const nk = `n_${h.id}_${todayKey()}_${hhmm}`;
    if (LS.get(nk, false)) return;
    LS.set(nk, true);
    new Notification(`${h.emoji} ${h.name}`, {
      body: `Час виконати звичку! Прогрес: ${getCount(h.id)}/${h.goal}`,
    });
  });
}

// ── Допоміжні ─────────────────────────────────────────────────────

function sLabel(n) {
  if (n % 10 === 1 && n % 100 !== 11) return 'день';
  if ([2,3,4].includes(n % 10) && ![12,13,14].includes(n % 100)) return 'дні';
  return 'днів';
}

// ── Ініціалізація ──────────────────────────────────────────────────

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
if (habits.some(h => h.reminder)) requestNotif();

renderDate();
switchTab('today');
renderHabits();
