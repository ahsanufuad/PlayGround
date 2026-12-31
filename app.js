'use strict';

/* ---------- content ---------- */
const WORDS = [
  { id:'kitab', ar:'كتاب', tr:'kitāb', en:'Book', emoji:'📘', cat:'home' },
  { id:'bab', ar:'باب', tr:'bāb', en:'Door', emoji:'🚪', cat:'home' },
  { id:'bayt', ar:'بيت', tr:'bayt', en:'House', emoji:'🏠', cat:'home' },
  { id:'nafidha', ar:'نافذة', tr:'nāfidha', en:'Window', emoji:'🪟', cat:'home' },
  { id:'sarir', ar:'سرير', tr:'sarīr', en:'Bed', emoji:'🛏️', cat:'home' },
  { id:'miftah', ar:'مفتاح', tr:'miftāḥ', en:'Key', emoji:'🔑', cat:'home' },
  { id:'tuffaha', ar:'تفاحة', tr:'tuffāḥa', en:'Apple', emoji:'🍎', cat:'food' },
  { id:'khubz', ar:'خبز', tr:'khubz', en:'Bread', emoji:'🍞', cat:'food' },
  { id:'maa', ar:'ماء', tr:'māʾ', en:'Water', emoji:'💧', cat:'food' },
  { id:'halib', ar:'حليب', tr:'ḥalīb', en:'Milk', emoji:'🥛', cat:'food' },
  { id:'samaka', ar:'سمكة', tr:'samaka', en:'Fish', emoji:'🐟', cat:'food' },
  { id:'mawz', ar:'موز', tr:'mawz', en:'Banana', emoji:'🍌', cat:'food' },
  { id:'qitta', ar:'قطة', tr:'qiṭṭa', en:'Cat', emoji:'🐱', cat:'animals' },
  { id:'kalb', ar:'كلب', tr:'kalb', en:'Dog', emoji:'🐶', cat:'animals' },
  { id:'asad', ar:'أسد', tr:'asad', en:'Lion', emoji:'🦁', cat:'animals' },
  { id:'fil', ar:'فيل', tr:'fīl', en:'Elephant', emoji:'🐘', cat:'animals' },
  { id:'tair', ar:'طائر', tr:'ṭāʾir', en:'Bird', emoji:'🐦', cat:'animals' },
  { id:'hisan', ar:'حصان', tr:'ḥiṣān', en:'Horse', emoji:'🐴', cat:'animals' },
  { id:'shams', ar:'شمس', tr:'shams', en:'Sun', emoji:'☀️', cat:'nature' },
  { id:'qamar', ar:'قمر', tr:'qamar', en:'Moon', emoji:'🌙', cat:'nature' },
  { id:'najma', ar:'نجمة', tr:'najma', en:'Star', emoji:'⭐', cat:'nature' },
  { id:'shajara', ar:'شجرة', tr:'shajara', en:'Tree', emoji:'🌳', cat:'nature' },
  { id:'zahra', ar:'زهرة', tr:'zahra', en:'Flower', emoji:'🌸', cat:'nature' },
  { id:'matar', ar:'مطر', tr:'maṭar', en:'Rain', emoji:'🌧️', cat:'nature' }
];

const LETTERS = [
  { char:'ا', name:'Alif', hint:'A long "a" sound, like in "father".' },
  { char:'ب', name:'Bāʾ', hint:'Like the "b" in "book".' },
  { char:'ت', name:'Tāʾ', hint:'Like the "t" in "tree".' },
  { char:'ث', name:'Thāʾ', hint:'Like the "th" in "think".' },
  { char:'ج', name:'Jīm', hint:'Like the "j" in "jam".' },
  { char:'ح', name:'Ḥāʾ', hint:'A deep "h" from the throat.' },
  { char:'خ', name:'Khāʾ', hint:'Like "ch" in the Scottish word "loch".' },
  { char:'د', name:'Dāl', hint:'Like the "d" in "door".' },
  { char:'ذ', name:'Dhāl', hint:'Like the "th" in "this".' },
  { char:'ر', name:'Rāʾ', hint:'A lightly rolled "r".' },
  { char:'ز', name:'Zāy', hint:'Like the "z" in "zebra".' },
  { char:'س', name:'Sīn', hint:'Like the "s" in "sun".' },
  { char:'ش', name:'Shīn', hint:'Like the "sh" in "ship".' },
  { char:'ص', name:'Ṣād', hint:'A heavy, deep "s".' },
  { char:'ض', name:'Ḍād', hint:'A heavy, deep "d".' },
  { char:'ط', name:'Ṭāʾ', hint:'A heavy, deep "t".' },
  { char:'ظ', name:'Ẓāʾ', hint:'A heavy "th", like in "this".' },
  { char:'ع', name:'ʿAyn', hint:'A deep sound from the throat.' },
  { char:'غ', name:'Ghayn', hint:'Like a soft French "r".' },
  { char:'ف', name:'Fāʾ', hint:'Like the "f" in "fish".' },
  { char:'ق', name:'Qāf', hint:'A deep "k" from the back of the throat.' },
  { char:'ك', name:'Kāf', hint:'Like the "k" in "kite".' },
  { char:'ل', name:'Lām', hint:'Like the "l" in "lion".' },
  { char:'م', name:'Mīm', hint:'Like the "m" in "moon".' },
  { char:'ن', name:'Nūn', hint:'Like the "n" in "nest".' },
  { char:'ه', name:'Hāʾ', hint:'Like the "h" in "hat".' },
  { char:'و', name:'Wāw', hint:'Like the "w" in "water".' },
  { char:'ي', name:'Yāʾ', hint:'Like the "y" in "yellow".' }
];

const CATEGORIES = [
  { id:'all', label:'All words', emoji:'✨' },
  { id:'home', label:'At home', emoji:'🏠' },
  { id:'animals', label:'Animals', emoji:'🐾' },
  { id:'food', label:'Food', emoji:'🍎' },
  { id:'nature', label:'Nature', emoji:'🌿' }
];

const GAMES = {
  match: {
    title:'Picture Match', tag:'Word game', emoji:'🖼️', accent:'#d97543', tint:'#fbe7da',
    meta:['5 rounds','Warm-up'], desc:'Read an Arabic word and find the picture that matches.'
  },
  letters: {
    title:'Letter Hunt', tag:'Letter game', emoji:'🔤', accent:'#0e6d67', tint:'#dcefe8',
    meta:['5 rounds','Focus'], desc:'Meet the Arabic alphabet and hunt for the right letter.'
  },
  memory: {
    title:'Memory Garden', tag:'Memory game', emoji:'🌿', accent:'#a8781f', tint:'#f7ebc9',
    meta:['4 pairs','Memory'], desc:'Flip the cards and pair each Arabic word with its picture.'
  }
};
const GAME_ORDER = ['match','letters','memory'];

/* ---------- icons ---------- */
const SVG_SPEAKER = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
const SVG_MUTED = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="m16 9 5 6"/><path d="m21 9-5 6"/></svg>';
const SVG_ARROW = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>';

/* ---------- storage ---------- */
const STORE_KEY = 'arabica-v1';
function todayKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
function freshStore() {
  return {
    xp: 0, streak: 0, lastPlayed: null,
    best: { match: 0, letters: 0, memory: 0 },
    learned: [], letters: [],
    today: { date: todayKey(), xp: 0 }
  };
}
function loadStore() {
  const base = freshStore();
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return base;
    const d = JSON.parse(raw);
    const s = {
      ...base, ...d,
      best: { ...base.best, ...(d.best || {}) },
      learned: Array.isArray(d.learned) ? d.learned : [],
      letters: Array.isArray(d.letters) ? d.letters : [],
      today: d.today && d.today.date === todayKey() ? d.today : { date: todayKey(), xp: 0 }
    };
    if (typeof s.xp !== 'number' || !isFinite(s.xp)) s.xp = 0;
    if (typeof s.streak !== 'number' || !isFinite(s.streak)) s.streak = 0;
    return s;
  } catch (e) { return base; }
}
function saveStore() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {}
}
let store = loadStore();

/* ---------- state + helpers ---------- */
const app = document.getElementById('app');
let session = null;
let timers = [];
let soundOn = true;
let resetArmed = false;
let audioCtx = null;
const uiCats = { match: 'all', memory: 'all' };

const $ = (sel, root = document) => root.querySelector(sel);
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const sample = (arr, n) => shuffle(arr).slice(0, n);
function clearTimers() {
  timers.forEach((id) => clearTimeout(id));
  timers = [];
}
function schedule(fn, ms) {
  const id = setTimeout(() => {
    timers = timers.filter((t) => t !== id);
    fn();
  }, ms);
  timers.push(id);
  return id;
}
function heartsMarkup(left) {
  return [0, 1, 2].map((i) => `<span class="heart ${i < left ? 'full' : ''}">♥</span>`).join('');
}
function levelFor(xp) {
  if (xp >= 500) return 'Arabic Star';
  if (xp >= 250) return 'Little Explorer';
  if (xp >= 100) return 'Word Collector';
  return 'First Steps';
}
function getWordOfDay() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const day = Math.floor((now - start) / 86400000);
  return WORDS[day % WORDS.length];
}
function dayGap(a, b) {
  const da = new Date(a + 'T00:00:00');
  const db = new Date(b + 'T00:00:00');
  return Math.round((db - da) / 86400000);
}

/* ---------- home ---------- */
function renderHome() {
  updateHeader();
  resetArmed = false;
  const word = getWordOfDay();
  const todayXp = store.today.date === todayKey() ? store.today.xp : 0;
  const goal = 50;
  const pct = Math.min(100, Math.round((todayXp / goal) * 100));
  const goalDone = todayXp >= goal;
  const cards = GAME_ORDER.map((mode) => {
    const g = GAMES[mode];
    const best = store.best[mode] || 0;
    return `
      <article class="game-card" style="--accent:${g.accent};--tint:${g.tint}">
        <div class="game-icon" aria-hidden="true">${g.emoji}</div>
        <div class="game-main">
          <div class="game-tags">${g.meta.map((m) => `<span>${m}</span>`).join('')}</div>
          <h3>${g.title}</h3>
          <p>${g.desc}</p>
          <div class="game-foot">
            <span class="best">${best > 0 ? `Best · ${best} XP` : 'Not played yet'}</span>
            <button class="play-btn" data-play="${mode}" aria-label="Play ${g.title}">Play ${SVG_ARROW}</button>
          </div>
        </div>
      </article>`;
  }).join('');

  app.innerHTML = `
    <section class="hero">
      <div class="hero-copy">
        <span class="eyebrow">ARABIC ADVENTURE</span>
        <h1>Little games.<br><em>Big Arabic steps.</em></h1>
        <p>Match words, hunt letters, and grow a garden of memories — one playful round at a time.</p>
        <div class="hero-actions">
          <button class="btn primary" data-scroll="games">Pick a game <span aria-hidden="true">↓</span></button>
          <span class="hero-note">Free to play · Ages 5+</span>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <span class="hero-dot d1"></span><span class="hero-dot d2"></span>
        <span class="glyph g1" lang="ar">ض</span>
        <span class="glyph g2" lang="ar">م</span>
        <span class="glyph g3" lang="ar">ع</span>
        <span class="glyph g4" lang="ar">ن</span>
        <div class="hello-card">
          <small>HELLO IN ARABIC</small>
          <strong lang="ar" dir="rtl">مرحباً</strong>
          <span>marḥaban</span>
        </div>
      </div>
    </section>

    <div class="home-grid">
      <section id="games" aria-labelledby="gamesTitle">
        <div class="section-heading">
          <h2 id="gamesTitle">Choose a game</h2>
          <p>Three playful ways to build your Arabic.</p>
        </div>
        <div class="games-list">${cards}</div>
      </section>

      <aside class="home-side">
        <article class="side-card wotd">
          <div class="side-head">
            <span class="eyebrow">WORD OF THE DAY</span>
            <button class="speak-icon" data-speak="${word.ar}" aria-label="Hear the Arabic word for ${word.en}">${SVG_SPEAKER}</button>
          </div>
          <div class="wotd-main">
            <div class="wotd-emoji" aria-hidden="true">${word.emoji}</div>
            <div>
              <div class="wotd-ar" lang="ar" dir="rtl">${word.ar}</div>
              <div class="wotd-tr">${word.tr}</div>
              <div class="wotd-en">${word.en}</div>
            </div>
          </div>
          <button class="btn soft full" data-speak="${word.ar}">${SVG_SPEAKER} Hear it in Arabic</button>
        </article>

        <article class="side-card journey">
          <div class="side-head">
            <span class="eyebrow">YOUR JOURNEY</span>
            <span class="journey-level">Level · ${levelFor(store.xp)}</span>
          </div>
          <h3>${levelFor(store.xp)}</h3>
          <div class="journey-xp">${store.xp} XP earned · ${store.streak} day streak</div>
          <div class="goal">
            <div class="goal-top"><span>${goalDone ? 'Daily goal complete! 🎉' : "Today's goal"}</span><span>${Math.min(todayXp, goal)} / ${goal} XP</span></div>
            <div class="goal-bar" role="progressbar" aria-label="Daily XP goal" aria-valuemin="0" aria-valuemax="${goal}" aria-valuenow="${Math.min(todayXp, goal)}"><i style="width:${pct}%"></i></div>
          </div>
          <div class="mini-stats">
            <div class="mini-stat"><span class="mini-icon" aria-hidden="true">📚</span><b>${store.learned.length} / ${WORDS.length}</b><small>words met</small></div>
            <div class="mini-stat"><span class="mini-icon" aria-hidden="true">🔤</span><b>${store.letters.length} / ${LETTERS.length}</b><small>letters met</small></div>
          </div>
        </article>
      </aside>
    </div>

    <footer class="page-foot">
      <span>${WORDS.length} words · ${LETTERS.length} letters · Made for curious minds</span>
      <button class="text-btn ${resetArmed ? 'armed' : ''}" data-reset>${resetArmed ? 'Tap again to reset progress' : 'Reset progress'}</button>
    </footer>`;

  window.scrollTo(0, 0);
}

/* ---------- sound ---------- */
function ensureAudio() {
  if (!soundOn) return null;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === 'suspended') {
      const p = audioCtx.resume();
      if (p && p.catch) p.catch(() => {});
    }
    return audioCtx;
  } catch (e) { return null; }
}
function tone(freq, offset, dur, type = 'sine', vol = 0.045) {
  const ctx = ensureAudio();
  if (!ctx) return;
  try {
    const t0 = ctx.currentTime + offset;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  } catch (e) {}
}
function sfx(name) {
  if (!soundOn) return;
  if (name === 'correct') {
    tone(523.25, 0, 0.14); tone(659.25, 0.08, 0.16); tone(783.99, 0.16, 0.22);
  } else if (name === 'wrong') {
    tone(246.94, 0, 0.16, 'triangle', 0.035); tone(196, 0.11, 0.2, 'triangle', 0.035);
  } else if (name === 'flip') {
    tone(440, 0, 0.07, 'sine', 0.03);
  } else if (name === 'win') {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.1, 0.24, 'sine', 0.05));
  } else if (name === 'click') {
    tone(600, 0, 0.06, 'sine', 0.025);
  }
}
function stopSpeech() {
  try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
}
function speakArabic(text) {
  if (!soundOn) return;
  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ar-SA';
    u.rate = 0.78;
    u.pitch = 1;
    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    const arVoice = voices.find((v) => (v.lang || '').toLowerCase().startsWith('ar'));
    if (arVoice) u.voice = arVoice;
    window.speechSynthesis.speak(u);
  } catch (e) {}
}
function toggleSound() {
  soundOn = !soundOn;
  if (!soundOn) stopSpeech();
  else { ensureAudio(); sfx('click'); }
  updateHeader();
}
function updateHeader() {
  const xpEl = document.getElementById('headerXp');
  const stEl = document.getElementById('headerStreak');
  const btn = document.getElementById('soundBtn');
  if (xpEl) xpEl.textContent = store.xp;
  if (stEl) stEl.textContent = store.streak;
  if (btn) {
    btn.innerHTML = soundOn ? SVG_SPEAKER : SVG_MUTED;
    btn.setAttribute('aria-label', soundOn ? 'Mute sound' : 'Turn sound on');
    btn.setAttribute('aria-pressed', String(soundOn));
    btn.classList.toggle('is-off', !soundOn);
    btn.title = soundOn ? 'Sound is on' : 'Sound is off';
  }
}

/* ---------- routing + shell ---------- */
function route() {
  clearTimers();
  stopSpeech();
  const mode = (location.hash || '').replace('#', '');
  if (['match', 'letters', 'memory'].includes(mode)) startSession(mode);
  else { session = null; renderHome(); }
}
function navigate(mode) {
  if (location.hash === '#' + mode) startSession(mode);
  else location.hash = mode;
}
function goHome() {
  if (location.hash && location.hash !== '#') location.hash = '';
  else route();
}
function startSession(mode) {
  clearTimers();
  stopSpeech();
  if (mode === 'match') session = createMatch(uiCats.match);
  else if (mode === 'letters') session = createLetters();
  else session = createMemory(uiCats.memory);
  renderGame();
}
function renderGame() {
  updateHeader();
  const g = GAMES[session.mode];
  const showCats = session.mode !== 'letters';
  const chips = showCats ? CATEGORIES.map((c) => `
    <button class="chip ${session.category === c.id ? 'active' : ''}" data-cat="${c.id}" aria-pressed="${session.category === c.id}">
      <span aria-hidden="true">${c.emoji}</span>${c.label}
    </button>`).join('') : '';
  app.innerHTML = `
    <section class="play-wrap">
      <div class="play-top">
        <button class="back-btn" data-go="home" aria-label="Back to all games">← <span>All games</span></button>
        <div class="play-mode">
          <span class="play-mode-icon" style="background:${g.tint}" aria-hidden="true">${g.emoji}</span>
          <div><small>${g.tag}</small><h1>${g.title}</h1></div>
        </div>
        <button class="restart-btn" data-action="restart" aria-label="Restart game" title="Start over">↻ <span>Restart</span></button>
      </div>
      ${showCats ? `<div class="filter-row" role="group" aria-label="Choose a word theme">${chips}</div>` : ''}
      <div class="play-card" id="playCard"></div>
    </section>`;
  if (session.mode === 'memory') renderMemory();
  else renderRound();
  window.scrollTo(0, 0);
}

/* ---------- session factories ---------- */
function poolFor(category) {
  return category === 'all' ? WORDS : WORDS.filter((w) => w.cat === category);
}
function createMatch(category) {
  const pool = poolFor(category);
  const chosen = sample(pool, Math.min(5, pool.length));
  const rounds = chosen.map((word) => {
    const distractors = sample(WORDS.filter((w) => w.id !== word.id && w.emoji !== word.emoji), 3);
    return { word, options: shuffle([word, ...distractors]) };
  });
  return {
    mode: 'match', category, rounds, index: 0, attemptsLeft: 3, answered: false,
    xp: 0, perfect: 0, newWords: new Set(), result: null, completed: false
  };
}
function createLetters() {
  const chosen = sample(LETTERS, 5);
  const rounds = chosen.map((target) => {
    const distractors = sample(LETTERS.filter((l) => l.char !== target.char), 3);
    return { target, options: shuffle([target, ...distractors]) };
  });
  return {
    mode: 'letters', rounds, index: 0, attemptsLeft: 3, answered: false,
    xp: 0, perfect: 0, newWords: new Set(), result: null, completed: false
  };
}
function createMemory(category) {
  const pairs = sample(poolFor(category), 4);
  const cards = shuffle(pairs.flatMap((w) => [
    { key: w.id + '-word', wordId: w.id, type: 'word', word: w },
    { key: w.id + '-pic', wordId: w.id, type: 'pic', word: w }
  ]));
  return {
    mode: 'memory', category, pairs, cards, matched: new Set(), flipped: [],
    moves: 0, locked: false, phase: 'playing', xp: 0, newWords: new Set(), result: null, completed: false
  };
}
function progressFraction() {
  if (!session) return 0;
  if (session.mode === 'memory') return session.matched.size / session.pairs.length;
  return (session.index + (session.answered ? 1 : 0)) / session.rounds.length;
}
function updateHud() {
  if (!session) return;
  const bar = $('#gameProgress');
  if (bar) bar.style.width = (progressFraction() * 100) + '%';
  if (session.mode === 'memory') {
    const mc = $('#matchedCount'); if (mc) mc.textContent = session.matched.size;
    const mv = $('#moveCount'); if (mv) mv.textContent = session.moves;
    return;
  }
  const hb = $('#heartsBox');
  if (hb) {
    hb.innerHTML = heartsMarkup(session.attemptsLeft);
    hb.setAttribute('aria-label', `${session.attemptsLeft} ${session.attemptsLeft === 1 ? 'try' : 'tries'} left`);
  }
  const xb = $('#xpBox');
  if (xb) xb.textContent = `✦ ${session.xp} XP`;
}

/* ---------- round rendering ---------- */
function renderRound() {
  const card = $('#playCard');
  if (!card || !session) return;
  const total = session.rounds.length;
  const r = session.rounds[session.index];
  let stage = '';
  if (session.mode === 'match') {
    stage = `
      <p class="prompt-label">Which picture matches this word?</p>
      <div class="word-block">
        <div class="word-text">
          <div class="arabic-word" lang="ar" dir="rtl">${r.word.ar}</div>
          <div class="word-translit">${r.word.tr}</div>
        </div>
        <button class="audio-orb" data-speak="${r.word.ar}" aria-label="Hear the Arabic word for ${r.word.en}">${SVG_SPEAKER}</button>
      </div>
      <div class="choice-grid" id="choiceGrid">
        ${r.options.map((o, i) => `
          <button class="choice" data-choice="${i}" aria-label="Picture option ${i + 1}">
            <span class="choice-emoji" aria-hidden="true">${o.emoji}</span>
            <span class="choice-caption">${o.en}</span>
          </button>`).join('')}
      </div>`;
  } else {
    stage = `
      <p class="prompt-label">Which letter is called</p>
      <div class="letter-prompt">
        <div class="letter-name">${r.target.name}</div>
        <button class="audio-orb" data-speak="${r.target.char}" aria-label="Hear the letter ${r.target.name}">${SVG_SPEAKER}</button>
      </div>
      <p class="letter-hint">${r.target.hint}</p>
      <div class="letter-grid" id="letterGrid">
        ${r.options.map((o, i) => `
          <button class="letter-choice" data-choice="${i}" aria-label="Letter option ${i + 1}">
            <span class="letter-char" lang="ar" dir="rtl">${o.char}</span>
            <span class="letter-caption">${o.name}</span>
          </button>`).join('')}
      </div>`;
  }
  card.innerHTML = `
    <div class="stage-head">
      <span class="round-label" id="roundLabel">${session.mode === 'match' ? 'Word' : 'Letter'} ${session.index + 1} of ${total}</span>
      <div class="stage-status">
        <span class="hearts" id="heartsBox" role="img" aria-label="3 tries left">${heartsMarkup(3)}</span>
        <span class="score-pill" id="xpBox">✦ 0 XP</span>
      </div>
    </div>
    <div class="progress-track"><i id="gameProgress" style="width:${progressFraction() * 100}%"></i></div>
    <div class="round-stage">${stage}
      <div class="feedback-row">
        <p class="feedback hint" id="feedback" aria-live="polite">${session.mode === 'match' ? 'Tip: tap the speaker to hear the Arabic word.' : 'Tip: tap the speaker to hear the letter.'}</p>
        <button class="btn primary next-btn" id="nextBtn" data-next hidden>Next →</button>
      </div>
    </div>`;
}

function renderMemory() {
  const card = $('#playCard');
  if (!card || !session) return;
  card.innerHTML = `
    <div class="stage-head">
      <span class="round-label">Pairs <b id="matchedCount">${session.matched.size}</b> / ${session.pairs.length}</span>
      <div class="stage-status"><span class="score-pill">Moves <b id="moveCount">${session.moves}</b></span></div>
    </div>
    <div class="progress-track"><i id="gameProgress" style="width:${progressFraction() * 100}%"></i></div>
    <div class="round-stage memory-stage">
      <p class="prompt-label">Flip two cards to match each Arabic word with its picture.</p>
      <div class="memory-board" id="memoryBoard">
        ${session.cards.map((c, i) => `
          <button class="mem-card" data-card="${i}" aria-label="Hidden card ${i + 1}">
            <span class="mem-inner">
              <span class="mem-face mem-back" aria-hidden="true"><span>✦</span></span>
              <span class="mem-face mem-front">
                ${c.type === 'word'
                  ? `<span class="mem-arabic" lang="ar" dir="rtl">${c.word.ar}</span>`
                  : `<span class="mem-emoji" aria-hidden="true">${c.word.emoji}</span>`}
              </span>
            </span>
          </button>`).join('')}
      </div>
      <div class="memory-feedback"><p class="feedback hint" id="feedback" aria-live="polite">Tap any card to turn it over.</p></div>
    </div>`;
}

/* ---------- progress helpers ---------- */
function addLearnedWord(id) {
  if (!store.learned.includes(id)) {
    store.learned.push(id);
    if (session) session.newWords.add(id);
    saveStore();
  }
}
function addLearnedLetter(ch) {
  if (!store.letters.includes(ch)) {
    store.letters.push(ch);
    if (session) session.newWords.add(ch);
    saveStore();
  }
}
function showNext() {
  const nextBtn = $('#nextBtn');
  if (!nextBtn) return;
  const isLast = session.index >= session.rounds.length - 1;
  nextBtn.hidden = false;
  nextBtn.textContent = isLast ? 'See results →' : 'Next →';
  nextBtn.focus({ preventScroll: true });
}

/* ---------- round answers ---------- */
function handleChoice(i, btn) {
  if (!session || session.answered || !btn || btn.disabled) return;
  if (session.mode === 'match') handleMatchChoice(i, btn);
  else if (session.mode === 'letters') handleLetterChoice(i, btn);
}
function handleMatchChoice(i, btn) {
  const r = session.rounds[session.index];
  const chosen = r.options[i];
  const grid = $('#choiceGrid');
  const fb = $('#feedback');
  if (!grid || !fb) return;
  if (chosen.id === r.word.id) {
    session.answered = true;
    session.perfect++;
    const earned = [20, 10, 5][Math.min(2, 3 - session.attemptsLeft)];
    session.xp += earned;
    btn.classList.add('correct');
    grid.classList.add('resolved');
    grid.querySelectorAll('.choice').forEach((b, idx) => {
      b.disabled = true;
      b.setAttribute('aria-label', r.options[idx].en);
    });
    addLearnedWord(r.word.id);
    fb.classList.remove('bad', 'hint');
    fb.innerHTML = `<strong>${r.word.en}</strong> · ${r.word.tr} — great job! +${earned} XP`;
    updateHud();
    sfx('correct');
    speakArabic(r.word.ar);
    showNext();
  } else {
    session.attemptsLeft--;
    btn.disabled = true;
    btn.classList.add('wrong');
    updateHud();
    sfx('wrong');
    if (session.attemptsLeft <= 0) {
      session.answered = true;
      grid.classList.add('resolved');
      grid.querySelectorAll('.choice').forEach((b, idx) => {
        b.disabled = true;
        b.setAttribute('aria-label', r.options[idx].en);
      });
      const correctIdx = r.options.findIndex((o) => o.id === r.word.id);
      const correctBtn = grid.querySelectorAll('.choice')[correctIdx];
      if (correctBtn) correctBtn.classList.add('correct');
      addLearnedWord(r.word.id);
      fb.classList.remove('hint');
      fb.classList.add('bad');
      fb.innerHTML = `The answer is <strong>${r.word.en}</strong> (${r.word.tr}). You'll get it next time!`;
      updateHud();
      showNext();
    } else {
      fb.classList.remove('hint');
      fb.classList.add('bad');
      fb.textContent = session.attemptsLeft === 2 ? 'Not quite — try another picture.' : 'Almost! One more try.';
      updateHud();
    }
  }
}
function handleLetterChoice(i, btn) {
  const r = session.rounds[session.index];
  const chosen = r.options[i];
  const grid = $('#letterGrid');
  const fb = $('#feedback');
  if (!grid || !fb) return;
  if (chosen.char === r.target.char) {
    session.answered = true;
    session.perfect++;
    const earned = [20, 10, 5][Math.min(2, 3 - session.attemptsLeft)];
    session.xp += earned;
    btn.classList.add('correct');
    grid.classList.add('resolved');
    grid.querySelectorAll('.letter-choice').forEach((b, idx) => {
      b.disabled = true;
      b.setAttribute('aria-label', r.options[idx].name);
    });
    addLearnedLetter(r.target.char);
    fb.classList.remove('bad', 'hint');
    fb.innerHTML = `That's <span class="ar-inline" lang="ar" dir="rtl">${r.target.char}</span> — <strong>${r.target.name}</strong>! +${earned} XP`;
    updateHud();
    sfx('correct');
    speakArabic(r.target.char);
    showNext();
  } else {
    session.attemptsLeft--;
    btn.disabled = true;
    btn.classList.add('wrong');
    updateHud();
    sfx('wrong');
    if (session.attemptsLeft <= 0) {
      session.answered = true;
      grid.classList.add('resolved');
      grid.querySelectorAll('.letter-choice').forEach((b, idx) => {
        b.disabled = true;
        b.setAttribute('aria-label', r.options[idx].name);
      });
      const correctIdx = r.options.findIndex((o) => o.char === r.target.char);
      const correctBtn = grid.querySelectorAll('.letter-choice')[correctIdx];
      if (correctBtn) correctBtn.classList.add('correct');
      addLearnedLetter(r.target.char);
      fb.classList.remove('hint');
      fb.classList.add('bad');
      fb.innerHTML = `The answer is <span class="ar-inline" lang="ar" dir="rtl">${r.target.char}</span> — <strong>${r.target.name}</strong>. You'll catch it next time!`;
      updateHud();
      showNext();
    } else {
      fb.classList.remove('hint');
      fb.classList.add('bad');
      fb.textContent = session.attemptsLeft === 2 ? 'Not that one — listen to the clue and try again.' : 'So close! One more try.';
      updateHud();
    }
  }
}
function handleNext() {
  if (!session || !session.answered) return;
  if (session.index < session.rounds.length - 1) {
    session.index++;
    session.attemptsLeft = 3;
    session.answered = false;
    renderRound();
    const stage = $('.round-stage');
    if (stage) stage.scrollIntoView({ block: 'nearest' });
    const wordEl = $('.arabic-word, .letter-name');
    if (wordEl) wordEl.focus?.({ preventScroll: true });
  } else {
    finishRounds();
  }
}

/* ---------- memory ---------- */
function cardEl(i) {
  return document.querySelector(`.mem-card[data-card="${i}"]`);
}
function handleCard(idx, btn) {
  if (!session || session.mode !== 'memory' || session.phase !== 'playing' || session.locked || !btn) return;
  if (btn.classList.contains('matched') || btn.classList.contains('flipped')) return;
  const card = session.cards[idx];
  if (!card) return;
  btn.classList.add('flipped');
  btn.setAttribute('aria-label', card.type === 'word' ? `Arabic word: ${card.word.tr}` : `Picture: ${card.word.en}`);
  session.flipped.push(idx);
  sfx('flip');
  const fb = $('#feedback');
  if (fb) { fb.classList.remove('bad', 'hint'); fb.textContent = ''; }
  if (session.flipped.length === 2) {
    session.moves++;
    updateHud();
    const [ia, ib] = session.flipped;
    const a = session.cards[ia];
    const b = session.cards[ib];
    if (a.wordId === b.wordId && a.type !== b.type) {
      session.matched.add(a.wordId);
      session.flipped = [];
      [ia, ib].forEach((i) => {
        const el = cardEl(i);
        if (el) {
          el.classList.remove('flipped');
          el.classList.add('matched');
          el.disabled = true;
        }
      });
      addLearnedWord(a.wordId);
      updateHud();
      sfx('correct');
      speakArabic(a.word.ar);
      if (fb) fb.innerHTML = `Match! <span class="ar-inline" lang="ar" dir="rtl">${a.word.ar}</span> = <strong>${a.word.en}</strong>`;
      if (session.matched.size === session.pairs.length) {
        session.phase = 'done';
        session.locked = true;
        schedule(finishMemory, 850);
      }
    } else {
      session.locked = true;
      if (fb) { fb.classList.add('bad'); fb.textContent = 'Not a pair — keep exploring!'; }
      const ids = [ia, ib];
      schedule(() => {
        if (!session || session.mode !== 'memory' || session.completed) return;
        ids.forEach((i) => {
          const el = cardEl(i);
          if (el && !el.classList.contains('matched')) {
            el.classList.remove('flipped');
            el.setAttribute('aria-label', `Hidden card ${i + 1}`);
          }
        });
        session.flipped = [];
        session.locked = false;
        const f = $('#feedback');
        if (f && session.phase === 'playing') {
          f.classList.remove('bad');
          f.classList.add('hint');
          f.textContent = 'Tap any card to turn it over.';
        }
      }, 1000);
    }
  }
}

/* ---------- completion + results ---------- */
function finishRounds() {
  const total = session.rounds.length;
  const perfect = session.perfect;
  const stars = perfect >= total - 1 ? 3 : perfect >= Math.ceil(total / 2) ? 2 : 1;
  const noun = session.mode === 'match' ? 'words' : 'letters';
  const heading = stars === 3 ? 'Mabrouk! You nailed it!' : stars === 2 ? 'Great work!' : 'Nice effort!';
  const sub = stars === 3
    ? `You knew ${perfect} of ${total} ${noun} on the first try.`
    : stars === 2 ? `You got ${perfect} of ${total} ${noun} on the first try — keep going!`
    : `You finished all ${total} ${noun}. Every try makes you sharper!`;
  const stats = [
    { v: `${perfect} / ${total}`, l: 'first try' },
    { v: session.newWords.size, l: session.mode === 'match' ? 'new words' : 'new letters' },
    { v: `${session.xp}`, l: 'XP this round' }
  ];
  completeSession({ xp: session.xp, stars, heading, sub, stats, badge: stars === 3 ? '🏆' : '🌟' });
}
function finishMemory() {
  if (!session || session.mode !== 'memory' || session.completed) return;
  const extra = Math.max(0, session.moves - session.pairs.length);
  const xp = Math.max(20, 60 - extra * 5);
  session.xp = xp;
  const stars = session.moves <= 5 ? 3 : session.moves <= 8 ? 2 : 1;
  const heading = stars === 3 ? 'Memory master!' : stars === 2 ? 'Lovely matching!' : 'You grew your memory!';
  const sub = `You found all ${session.pairs.length} pairs in ${session.moves} moves.`;
  const stats = [
    { v: `${session.moves}`, l: 'moves used' },
    { v: `${session.pairs.length} / ${session.pairs.length}`, l: 'pairs matched' },
    { v: session.newWords.size, l: 'new words' }
  ];
  completeSession({ xp, stars, heading, sub, stats, badge: stars === 3 ? '🌿' : '🌟' });
}
function completeSession(details) {
  if (!session || session.completed) return;
  session.completed = true;
  const gained = Math.max(0, details.xp || 0);
  const tk = todayKey();
  const prev = store.lastPlayed;
  if (prev !== tk) {
    if (prev && dayGap(prev, tk) === 1) store.streak = (store.streak || 0) + 1;
    else store.streak = 1;
    store.lastPlayed = tk;
  } else if (!store.streak) {
    store.streak = 1;
  }
  if (store.today.date !== tk) store.today = { date: tk, xp: 0 };
  store.today.xp += gained;
  store.xp += gained;
  store.best[session.mode] = Math.max(store.best[session.mode] || 0, gained);
  saveStore();
  session.result = { ...details, gained };
  sfx('win');
  updateHeader();
  renderResults();
}
function renderResults() {
  const card = $('#playCard');
  if (!card || !session || !session.result) return;
  const r = session.result;
  const starMarkup = [0, 1, 2].map((i) => `<span class="star ${i < r.stars ? '' : 'off'}" aria-hidden="true">★</span>`).join('');
  const colors = ['#ef8b53', '#f4c867', '#4bab98', '#6ea8b1', '#e97762', '#8fbe7a'];
  const pieces = Array.from({ length: 26 }, (_, i) => {
    const left = Math.round(Math.random() * 100);
    const delay = (Math.random() * 0.45).toFixed(2);
    const dur = (1.6 + Math.random() * 1.1).toFixed(2);
    const dx = Math.round(Math.random() * 180 - 90);
    const rot = Math.round(Math.random() * 720 - 360);
    return `<i class="confetti" style="left:${left}%;background:${colors[i % colors.length]};--delay:${delay}s;--dur:${dur}s;--dx:${dx}px;--rot:${rot}deg"></i>`;
  }).join('');
  card.innerHTML = `
    <div class="results">
      <div class="confetti-layer" aria-hidden="true">${pieces}</div>
      <div class="result-badge" aria-hidden="true">${r.badge}</div>
      <div class="stars" role="img" aria-label="${r.stars} out of 3 stars">${starMarkup}</div>
      <h2>${r.heading}</h2>
      <p class="result-sub">${r.sub}</p>
      <div class="result-xp">✦ +${r.gained} XP</div>
      <div class="result-stats">
        ${r.stats.map((s) => `<div class="result-stat"><b>${s.v}</b><span>${s.l}</span></div>`).join('')}
      </div>
      <div class="result-actions">
        <button class="btn primary" data-action="again">Play again ${SVG_ARROW}</button>
        <button class="btn ghost" data-go="home">More games</button>
      </div>
    </div>`;
  window.scrollTo(0, 0);
}

/* ---------- actions ---------- */
function handleAction(action) {
  if (!session) return;
  if (action === 'restart' || action === 'again') startSession(session.mode);
}
function handleReset() {
  if (!resetArmed) {
    resetArmed = true;
    const btn = $('[data-reset]');
    if (btn) {
      btn.classList.add('armed');
      btn.textContent = 'Tap again to reset progress';
    }
    schedule(() => {
      if (!resetArmed) return;
      resetArmed = false;
      const b = $('[data-reset]');
      if (b) { b.classList.remove('armed'); b.textContent = 'Reset progress'; }
    }, 3500);
    return;
  }
  resetArmed = false;
  clearTimers();
  store = freshStore();
  saveStore();
  renderHome();
}

/* ---------- events + boot ---------- */
document.addEventListener('click', (e) => {
  const el = e.target.closest ? e.target.closest('button') : null;
  if (!el || el.disabled) return;
  if (el.hasAttribute('data-sound')) { toggleSound(); return; }
  if (el.hasAttribute('data-speak')) {
    if (!soundOn) { soundOn = true; updateHeader(); }
    speakArabic(el.getAttribute('data-speak'));
    return;
  }
  if (el.hasAttribute('data-go')) { goHome(); return; }
  if (el.hasAttribute('data-scroll')) {
    const target = document.getElementById(el.getAttribute('data-scroll'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  if (el.hasAttribute('data-reset')) { handleReset(); return; }
  if (el.hasAttribute('data-play')) {
    ensureAudio();
    sfx('click');
    navigate(el.getAttribute('data-play'));
    return;
  }
  if (el.hasAttribute('data-cat')) {
    if (session && (session.mode === 'match' || session.mode === 'memory')) {
      const c = el.getAttribute('data-cat');
      if (uiCats[session.mode] !== c) {
        uiCats[session.mode] = c;
        sfx('click');
        startSession(session.mode);
      }
    }
    return;
  }
  if (el.hasAttribute('data-action')) {
    ensureAudio();
    handleAction(el.getAttribute('data-action'));
    return;
  }
  if (!session) return;
  if (el.id === 'nextBtn' || el.hasAttribute('data-next')) { handleNext(); return; }
  if (el.hasAttribute('data-choice')) { handleChoice(Number(el.getAttribute('data-choice')), el); return; }
  if (el.hasAttribute('data-card')) { handleCard(Number(el.getAttribute('data-card')), el); return; }
});

window.addEventListener('hashchange', route);
updateHeader();
route();



