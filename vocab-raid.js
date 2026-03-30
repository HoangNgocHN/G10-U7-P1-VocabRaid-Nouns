// ═══════════════════════════════════════════════════════════════════════
//TODO  ██████  DATA ZONE — EDIT HERE EASILY  ██████
// ═══════════════════════════════════════════════════════════════════════

// ┌─────────────────────────────────────────────────────────────────────┐
// │  VOCABULARY DATA                                                     │
// │  word:     displayed word                                            │
// │  phonetic: IPA pronunciation                                         │
// │  scenario: context clue / story (from slides)                        │
// │  meaning:  short English definition (also used as distractor pool)   │
// │  vi:       nghĩa tiếng Việt — dùng cho mode "Viet Strike"           │
// │  emoji:    flavour emoji shown in story                              │
// └─────────────────────────────────────────────────────────────────────┘
const VOCAB = [
  {
    word: "office",
    phonetic: "/ˈɒfɪs/",
    scenario: "People work in a building. They sit at desks and use computers.",
    meaning: "A room or building where people do their work.",
    vi: "văn phòng",
    emoji: "🏢"
  },
  {
    word: "project",
    phonetic: "/ˈprɒdʒekt/",
    scenario: "Your English teacher says: 'Make a video about your school.' You plan, film, edit, then show it in class. This is your project",
    meaning: "A planned task with a specific goal.",
    vi: "dự án",
    emoji: "🎬"
  },
  {
    word: "field",
    phonetic: "/fiːld/",
    scenario: "Doctor. Teacher. IT Engineer. These are all different areas of work.",
    meaning: "An area of study or type of work / profession.",
    vi: "lĩnh vực",
    emoji: "🔬"
  },
  {
    word: "support",
    phonetic: "/səˈpɔːt/",
    scenario: "You fail a test 😓. Your friend helps you study again.",
    meaning: "Help given to someone who needs it.",
    vi: "sự hỗ trợ",
    emoji: "🤝"
  },
  {
    word: "opportunity",
    phonetic: "/ˌɒpəˈtjuːnəti/",
    scenario: "You play games all day 🎮. Your friend studies hard and gets a scholarship. He has more chances to succeed.",
    meaning: "A chance to do or achieve something.",
    vi: "cơ hội",
    emoji: "🚀"
  },
  {
    word: "programme",
    phonetic: "/ˈprəʊɡræm/",
    scenario: "Your fitness coach gives you a plan: Monday — legs, Tuesday — arms, Wednesday — rest, then repeat.",
    meaning: " A plan with many parts to help you learn or do something.",
    vi: "chương trình",
    emoji: "📋"
  },
  {
    word: "aim",
    phonetic: "/eɪm/",
    scenario: "Your friend says: 'I want IELTS 7.0 this year.' 🔥 That is what he wants to achieve.",
    meaning: "A goal or target someone wants to get.",
    vi: "mục tiêu",
    emoji: "🎯"
  },
  {
    word: "education",
    phonetic: "/ˌedʒuˈkeɪʃn/",
    scenario: "You go to school every day. You learn English, Maths, and Science over many years.",
    meaning: "The process of learning and gaining knowledge at school.",
    vi: "giáo dục",
    emoji: "📚"
  },
  {
    word: "job training",
    phonetic: "/dʒɒb ˈtreɪnɪŋ/",
    scenario: "You work at a company. Your boss teaches you how to use the machines.",
    meaning: "Learning specific skills needed for a particular job.",
    vi: "đào tạo nghề",
    emoji: "🔧"
  },
  {
    word: "career advice",
    phonetic: "/kəˈrɪər ədˈvaɪs/",
    scenario: "You don't know which job to choose 🤷. An expert explains different jobs and helps you decide.",
    meaning: "Guidance about which job or career path to follow.",
    vi: "lời khuyên nghề nghiệp",
    emoji: "🗺️"
  },
  {
    word: "organisation",
    phonetic: "/ˌɔːɡənaɪˈzeɪʃn/",
    scenario: "A large group of people work together towards a shared goal — like a company, school, or club.",
    meaning: "A group of people working together for a shared purpose.",
    vi: "tổ chức",
    emoji: "🏛️"
  }
];

// ┌─────────────────────────────────────────────────────────────────────┐
//TODO  GAME SETTINGS — tweak difficulty here                              │
// └─────────────────────────────────────────────────────────────────────┘
const CONFIG = {
  questionsPerRound: VOCAB.length,  // tự động = số từ trong VOCAB bên trên
  timerSeconds: 20,     // seconds per question (0 = no timer)
  choicesCount: 4,      // number of answer choices
  pointsCorrect: 100,    // base points for correct answer
  pointsTimeBonus: 5,      // extra points per second remaining
  pointsComboBonus: 20,     // bonus per combo hit
  maxCombo: 5,      // combo cap multiplier
  hpMax: 5,      // wrong answers allowed before game over
  showPhonetic: true,   // show IPA under word in Word Decode mode
  storageKey: "vocabRaid_sessions"  // localStorage key
};

// ┌─────────────────────────────────────────────────────────────────────┐
//TODO  GAME MODES                                                       │
// └─────────────────────────────────────────────────────────────────────┘
const MODES = {
  scenario2word: {
    id: "scenario2word",
    name: "Story Attack",
    icon: "⚔️",
    desc: "Read the scene → pick the word",
    questionFn(item) {
      return {
        prompt: `<span class="q-mode-badge">⚔️ Story Attack — Find the Word</span>${item.emoji} ${item.scenario}`,
        answer: item.word
      };
    },
    choiceFn: (item) => item.word
  },
  word2meaning: {
    id: "word2meaning",
    name: "Word Decode",
    icon: "🔍",
    desc: "See the word → pick the meaning",
    questionFn(item) {
      const phonetic = CONFIG.showPhonetic
        ? `<div class="q-phonetic">${item.phonetic}</div>` : '';
      return {
        prompt: `<span class="q-mode-badge">🔍 Word Decode — What does it mean?</span>
                 <div style="text-align:center;padding:12px 0">
                   <span class="q-word-highlight">${item.word}</span>
                   ${phonetic}
                 </div>`,
        answer: item.meaning
      };
    },
    choiceFn: (item) => item.meaning
  },
  meaning2word: {
    id: "meaning2word",
    name: "Sniper Mode",
    icon: "🎯",
    desc: "Read the definition → name the word",
    questionFn(item) {
      return {
        prompt: `<span class="q-mode-badge">🎯 Sniper — Name the Word</span>"${item.meaning}"`,
        answer: item.word
      };
    },
    choiceFn: (item) => item.word
  },
  word2vi: {
    id: "word2vi",
    name: "Viet Nam",
    // Lá cờ Việt Nam vẽ bằng SVG — hiển thị đúng trên mọi trình duyệt / Windows
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" width="44" height="30"
               style="border-radius:4px;vertical-align:middle;display:block;margin:0 auto">
             <rect width="30" height="20" fill="#da251d"/>
             <polygon points="15,3.8 16.4,8.1 20.7,8.1 17.3,10.7 18.5,14.9
                               15,12.4 11.5,14.9 12.7,10.7 9.3,8.1 13.6,8.1"
                      fill="#ffff00"/>
           </svg>`,
    desc: "Choose the correct Vietnamese Words!",
    questionFn(item) {
      const phonetic = CONFIG.showPhonetic
        ? `<div class="q-phonetic">${item.phonetic}</div>` : '';
      // SVG nhỏ hơn dùng trong badge câu hỏi
      const flagBadge = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" width="22" height="15"
                              style="border-radius:2px;vertical-align:middle;margin-right:5px">
                           <rect width="30" height="20" fill="#da251d"/>
                           <polygon points="15,3.8 16.4,8.1 20.7,8.1 17.3,10.7 18.5,14.9
                                           15,12.4 11.5,14.9 12.7,10.7 9.3,8.1 13.6,8.1"
                                    fill="#ffff00"/>
                         </svg>`;
      return {
        prompt: `<span class="q-mode-badge">${flagBadge}What does this word mean in Vietnamese?</span>
                 <div style="text-align:center;padding:12px 0">
                   <span class="q-word-highlight">${item.word}</span>
                   ${phonetic}
                 </div>`,
        answer: item.vi
      };
    },
    choiceFn: (item) => item.vi
  },
  mixed: {
    id: "mixed",
    name: "RAID MODE",
    icon: "🔥",
    desc: "All modes randomised — max XP",
    questionFn: null,   // resolved dynamically in buildQuestion()
    choiceFn: null
  }
};

// ┌─────────────────────────────────────────────────────────────────────┐
//TODO  MUSIC DATA — chỉ cần sửa ở đây                                   │
// │                                                                     │
// │  file:   tên file nhạc đặt cùng thư mục với 3 file code             │
// │          hỗ trợ .mp3  .ogg  .wav  .m4a                             │
// │          để trống "" nếu không dùng nhạc file                       │
// │  volume: âm lượng mặc định  (0.0 → 1.0)                            │
// └─────────────────────────────────────────────────────────────────────┘
const MUSIC = {
  file: "music.mp3",   // ← đổi tên file tại đây
  volume: 0.3,           // âm lượng mặc định
};

// ═══════════════════════════════════════════════════════════════════════
//TODO  MUSIC ENGINE — đọc MUSIC bên trên, không cần sửa
// ═══════════════════════════════════════════════════════════════════════
const MusicEngine = (() => {
  let audio = null;
  let playing = false;

  function init() {
    if (audio) return;
    if (!MUSIC.file) return;
    audio = new Audio(MUSIC.file);
    audio.loop = true;
    audio.volume = MUSIC.volume;
    audio.addEventListener('error', () => {
      console.warn(`[MusicEngine] Không load được file: "${MUSIC.file}"`);
      audio = null;
    });
  }

  function play() {
    init();
    if (!audio) return;
    audio.play().catch(() => { });   // bỏ qua lỗi autoplay policy
    playing = true;
  }

  function pause() {
    if (audio) audio.pause();
    playing = false;
  }

  function toggle() {
    playing ? pause() : play();
    return playing;
  }

  function setVolume(v) {   // 0–1
    if (audio) audio.volume = v;
  }

  return { play, pause, toggle, setVolume, get isPlaying() { return playing; } };
})();

// ═══════════════════════════════════════════════════════════════════════
//TODO GAME ENGINE — no need to edit below unless changing game logic
// ═══════════════════════════════════════════════════════════════════════

const modeKeys = ['scenario2word', 'word2meaning', 'meaning2word', 'word2vi'];

let state = {
  player: "",
  mode: "mixed",
  questions: [],
  qi: 0,
  score: 0,
  combo: 1,
  bestCombo: 1,
  hp: CONFIG.hpMax,
  timer: null,
  timerLeft: 0,
  answered: false,
  log: [],
  sessionStart: null
};

// ── INIT ───────────────────────────────────────────────────────────────
(function init() {
  // Build mode cards
  const grid = document.getElementById('modeGrid');
  Object.values(MODES).forEach(m => {
    const card = document.createElement('div');
    card.className = 'mode-card' + (m.id === 'mixed' ? ' selected' : '');
    card.dataset.mode = m.id;
    card.innerHTML = `<div class="mode-icon">${m.icon}</div>
                      <div class="mode-name">${m.name}</div>
                      <div class="mode-desc">${m.desc}</div>`;
    card.addEventListener('click', () => {
      document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      state.mode = m.id;
    });
    grid.appendChild(card);
  });

  // Build vocabulary index pills
  const idx = document.getElementById('wordIndex');
  VOCAB.forEach(v => {
    const pill = document.createElement('div');
    pill.className = 'wi-pill';
    pill.textContent = v.emoji + ' ' + v.word;
    pill.dataset.word = v.word;
    pill.addEventListener('click', () => openModal(v));
    idx.appendChild(pill);
  });

  // Close modal on backdrop click
  document.getElementById('wordModal').addEventListener('click', function (e) {
    if (e.target === this) closeModal();
  });

  // Music widget wiring
  const musicToggle = document.getElementById('musicToggle');
  const volSlider = document.getElementById('volSlider');
  const volIcon = document.getElementById('volIcon');

  musicToggle.addEventListener('click', () => {
    const nowPlaying = MusicEngine.toggle();
    document.getElementById('musicIcon').textContent = nowPlaying ? '♪' : '♩';
    musicToggle.classList.toggle('muted', !nowPlaying);
  });

  volSlider.addEventListener('input', function () {
    const v = this.value / 100;
    MusicEngine.setVolume(v);
    volIcon.textContent = v === 0 ? '🔇' : v < 0.5 ? '🔉' : '🔊';
  });

  // Keyboard shortcuts: 1/2/3/4 or a/b/c/d
  document.addEventListener('keydown', e => {
    const map = { '1': 'A', '2': 'B', '3': 'C', '4': 'D', 'a': 'A', 'b': 'B', 'c': 'C', 'd': 'D' };
    const letter = map[e.key];
    if (!letter) return;
    if (!document.getElementById('screen-game').classList.contains('active')) return;
    const btns = document.querySelectorAll('.choice-btn:not(:disabled)');
    const idx = ['A', 'B', 'C', 'D'].indexOf(letter);
    if (btns[idx]) btns[idx].click();
  });
})();

// ── UTILS ──────────────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function flash(text, ok) {
  const el = document.getElementById('feedbackFlash');
  el.textContent = text;
  el.className = 'feedback-flash';
  void el.offsetWidth; // force reflow to restart animation
  el.className = 'feedback-flash ' + (ok ? 'show-ok' : 'show-bad');
}

function openModal(v) {
  document.getElementById('modal-word').textContent = v.emoji + ' ' + v.word;
  document.getElementById('modal-phonetic').textContent = v.phonetic;
  document.getElementById('modal-body').innerHTML =
    `<span style="color:var(--neon);font-size:1.15em;font-weight:700">🇻🇳 ${v.vi}</span><br><br>` +
    `${v.scenario}<br><br>📖 ${v.meaning}`;
  document.getElementById('wordModal').classList.add('open');
}

function closeModal() {
  document.getElementById('wordModal').classList.remove('open');
}

// ── QUESTION BUILDER ───────────────────────────────────────────────────
function buildQuestion(item, modeId) {
  if (modeId === 'mixed') {
    modeId = modeKeys[Math.floor(Math.random() * modeKeys.length)];
  }
  const m = MODES[modeId];

  const others = shuffle(VOCAB.filter(v => v.word !== item.word));
  const distractors = others.slice(0, CONFIG.choicesCount - 1).map(m.choiceFn);
  const correctStr = m.choiceFn(item);
  const choices = shuffle([correctStr, ...distractors]);

  const { prompt, answer } = m.questionFn(item);

  return { item, modeId, prompt, answer, choices, correctStr };
}

// ── START GAME ─────────────────────────────────────────────────────────
function startGame() {
  const nameEl = document.getElementById('playerName');
  state.player = nameEl.value.trim() || 'UNKNOWN';
  nameEl.value = state.player;

  const pool = shuffle(VOCAB);
  const picked = pool.slice(0, Math.min(CONFIG.questionsPerRound, VOCAB.length));
  state.questions = picked.map(item => buildQuestion(item, state.mode));

  // pad if questionsPerRound > word count
  if (CONFIG.questionsPerRound > VOCAB.length) {
    const extra = shuffle(VOCAB).slice(0, CONFIG.questionsPerRound - VOCAB.length);
    state.questions.push(...extra.map(item => buildQuestion(item, state.mode)));
  }

  state.qi = 0;
  state.score = 0;
  state.combo = 1;
  state.bestCombo = 1;
  state.hp = CONFIG.hpMax;
  state.log = [];
  state.sessionStart = new Date().toISOString();

  document.getElementById('hudPlayer').textContent = state.player;
  showScreen('screen-game');
  MusicEngine.play();
  renderQuestion();
}

// ── RENDER QUESTION ────────────────────────────────────────────────────
function renderQuestion() {
  if (state.timer) clearInterval(state.timer);
  state.answered = false;

  const q = state.questions[state.qi];
  const total = state.questions.length;

  document.getElementById('progressFill').style.width = (state.qi / total * 100) + '%';
  document.getElementById('qNumber').textContent = `Q${state.qi + 1} / ${total}`;
  document.getElementById('qText').innerHTML = q.prompt;

  // render choices
  const choicesEl = document.getElementById('choices');
  choicesEl.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D'];
  q.choices.forEach((ch, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.innerHTML = `<span class="choice-letter">${letters[i]}</span>${ch}`;
    btn.addEventListener('click', () => handleAnswer(btn, ch, q));
    choicesEl.appendChild(btn);
  });

  // timer
  if (CONFIG.timerSeconds > 0) {
    state.timerLeft = CONFIG.timerSeconds;
    updateTimerUI();
    state.timer = setInterval(() => {
      state.timerLeft--;
      updateTimerUI();
      if (state.timerLeft <= 0) {
        clearInterval(state.timer);
        if (!state.answered) handleAnswer(null, '__timeout__', q);
      }
    }, 1000);
  } else {
    document.getElementById('hudTimer').textContent = '';
  }

  updateHpUI();
  document.getElementById('hudScore').textContent = state.score;
  document.getElementById('hudCombo').textContent = `x${state.combo}`;
}

function updateTimerUI() {
  const el = document.getElementById('hudTimer');
  el.textContent = state.timerLeft + 's';
  el.className = 'hud-timer' + (state.timerLeft <= 5 ? ' urgent' : '');
}

function updateHpUI() {
  document.getElementById('hudHp').textContent =
    '❤️'.repeat(state.hp) + '🖤'.repeat(CONFIG.hpMax - state.hp);
  const pct = (state.hp / CONFIG.hpMax * 100) + '%';
  const fill = document.getElementById('hpBarFill');
  fill.style.width = pct;
  fill.className = 'hp-bar-fill' +
    (state.hp <= 1 ? ' danger' : state.hp <= 2 ? ' warn' : '');
}

// ── HANDLE ANSWER ──────────────────────────────────────────────────────
function handleAnswer(btnEl, chosen, q) {
  if (state.answered) return;
  state.answered = true;
  if (state.timer) clearInterval(state.timer);

  const isTimeout = chosen === '__timeout__';
  const isCorrect = !isTimeout && chosen === q.correctStr;
  const timeUsed = CONFIG.timerSeconds - state.timerLeft;

  let earned = 0;
  if (isCorrect) {
    earned = CONFIG.pointsCorrect
      + (CONFIG.timerSeconds > 0 ? state.timerLeft * CONFIG.pointsTimeBonus : 0)
      + (state.combo - 1) * CONFIG.pointsComboBonus;
    state.score += earned;
    state.combo = Math.min(state.combo + 1, CONFIG.maxCombo);
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    flash(state.combo > 3 ? `COMBO x${state.combo}!` : '✓ CORRECT', true);
  } else {
    state.combo = 1;
    state.hp -= 1;
    flash(isTimeout ? '⏱ TIME OUT' : '✗ WRONG', false);
  }

  // highlight buttons
  document.querySelectorAll('.choice-btn').forEach(b => {
    b.disabled = true;
    if (b === btnEl && !isCorrect && !isTimeout) b.classList.add('wrong');
    if (b.innerText.includes(q.correctStr.slice(0, 10))) b.classList.add('correct');
  });

  // log this interaction
  state.log.push({
    qi: state.qi + 1,
    word: q.item.word,
    mode: q.modeId,
    correct: isCorrect,
    timeout: isTimeout,
    chosen: isTimeout ? '(timeout)' : chosen,
    expected: q.correctStr,
    timeUsed,
    earned,
    comboAt: state.combo,
    ts: new Date().toISOString()
  });

  document.getElementById('hudScore').textContent = state.score;
  document.getElementById('hudCombo').textContent = `x${state.combo}`;
  updateHpUI();

  setTimeout(() => {
    if (state.hp <= 0) {
      showResults(false);
    } else if (state.qi + 1 >= state.questions.length) {
      showResults(true);
    } else {
      state.qi++;
      renderQuestion();
    }
  }, 900);
}

// ── RESULTS ────────────────────────────────────────────────────────────
function showResults(completed) {
  if (state.timer) clearInterval(state.timer);

  const correct = state.log.filter(l => l.correct).length;
  const total = state.log.length;
  const acc = total ? Math.round(correct / total * 100) : 0;

  document.getElementById('resScore').textContent = state.score;
  document.getElementById('resCorrect').textContent = `${correct}/${total}`;
  document.getElementById('resAccuracy').textContent = acc + '%';
  document.getElementById('resBestCombo').textContent = `x${state.bestCombo}`;

  const title = document.getElementById('resultsTitle');
  if (!completed) { title.textContent = 'ELIMINATED'; title.className = 'results-title lose'; }
  else if (acc >= 90) { title.textContent = 'LEGENDARY!'; title.className = 'results-title win'; }
  else if (acc >= 70) { title.textContent = 'VICTORY!'; title.className = 'results-title win'; }
  else { title.textContent = 'SURVIVED'; title.className = 'results-title win'; }

  const rank =
    acc >= 95 ? '🏆 S — GRANDMASTER' :
      acc >= 85 ? '⭐ A — ELITE' :
        acc >= 70 ? '🥇 B — VETERAN' :
          acc >= 50 ? '🥈 C — RECRUIT' : '💀 D — TRY HARDER';
  document.getElementById('rankBadge').textContent = rank;

  // debrief list
  const rl = document.getElementById('reviewList');
  rl.innerHTML = '<h3>Debrief — Question Log</h3>';
  state.log.forEach(l => {
    const div = document.createElement('div');
    div.className = 'review-item';
    const note = l.correct
      ? `+${l.earned} pts · combo x${l.comboAt}`
      : `Expected: "${l.expected.slice(0, 50)}${l.expected.length > 50 ? '…' : ''}"`;
    div.innerHTML = `
      <div class="ri-icon">${l.correct ? '✅' : '❌'}</div>
      <div>
        <div class="ri-word">${l.word}</div>
        <div class="ri-note">${note}</div>
      </div>`;
    rl.appendChild(div);
  });

  saveSession();
  showScreen('screen-results');
}

// ── PERSIST / EXPORT ───────────────────────────────────────────────────
function buildSessionObject() {
  return {
    player: state.player,
    mode: state.mode,
    startedAt: state.sessionStart,
    endedAt: new Date().toISOString(),
    score: state.score,
    bestCombo: state.bestCombo,
    hpLeft: state.hp,
    log: state.log
  };
}

function saveSession() {
  try {
    const existing = JSON.parse(localStorage.getItem(CONFIG.storageKey) || '[]');
    existing.push(buildSessionObject());
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(existing));
  } catch (e) { /* storage unavailable */ }
}

function exportSession() {
  const data = buildSessionObject();
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `vocabraid_${state.player}_${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

// ── NAV ────────────────────────────────────────────────────────────────
function playAgain() { startGame(); }

function showTitle() {
  if (state.timer) clearInterval(state.timer);
  MusicEngine.pause();
  showScreen('screen-title');
}
