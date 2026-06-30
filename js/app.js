// ============================================================
//  加缪宇宙 4.0 · 手机优先 · 全按钮导航 · AI插画
// ============================================================

// ─── 全局状态 ───
const state = {
  screen: 'home',
  tlIndex: 0,
  qIndex: 0,
  qOrder: [],
  pvIndex: 0,
  game: { scene: null, absurdity: 0, endingsFound: new Set() },
  chatReady: false,
  graphReady: false,
  typing: false,
  skipTyping: false,
  tlHintShown: false
};

// ─── 图片映射 ───
const IMG_BASE = 'img/';

// 时间线插画映射（按索引）
const TL_IMAGES = [
  'mediterranean.png', // 0: 1913 出生
  'vigil.png',          // 1: 1914 父亲阵亡
  'football.png',       // 2: 1923 恩师
  'prison.png',         // 3: 1930 肺结核
  'lovers.png',         // 4: 1934 第一段婚姻
  'mediterranean.png',  // 5: 1937 反与正
  'mediterranean.png',  // 6: 1938 加入报社
  'lovers.png',         // 7: 1940 与弗朗辛结婚
  'beach.png',          // 8: 1942 局外人
  'mediterranean.png',  // 9: 1942 西西弗神话
  'mediterranean.png',  // 10: 1944 巴黎解放
  'lovers.png',         // 11: 1944 与卡萨雷斯相遇
  'mediterranean.png',  // 12: 1947 鼠疫
  'mediterranean.png',  // 13: 1951 反抗者
  'mediterranean.png',  // 14: 1954 弗朗辛自杀
  'mediterranean.png',  // 15: 1956 堕落
  'mediterranean.png',  // 16: 1957 诺贝尔
  'mediterranean.png',  // 17: 1960 车祸
];

// 私生活插画映射
const PV_IMAGES = [
  'mother.png',        // 0: 文盲母亲
  'vigil.png',         // 1: 父亲的呕吐
  'prison.png',        // 2: 17岁的肺结核
  'lovers.png',        // 3: 第一段婚姻
  'lovers.png',        // 4: 唐璜的忏悔
  'mediterranean.png', // 5: 弗朗辛的坠落
  'lovers.png',        // 6: 865封信
  'mediterranean.png', // 7: 最荒诞的死法
];

// 游戏场景背景图映射
const GAME_BG_IMAGES = {
  start: 'vigil.png',
  vigil: 'vigil.png',
  vigil_fake: 'vigil.png',
  beach_intro: 'beach.png',
  shooting: 'beach.png',
  no_shooting: 'beach.png',
  retreat: 'beach.png',
  trial_start: 'courtroom.png',
  trial_silent: 'courtroom.png',
  trial_explain: 'courtroom.png',
  trial_outburst: 'courtroom.png',
  trial_truth: 'courtroom.png',
  prison: 'prison.png',
  stars: 'prison.png',
  chapel: 'vigil.png',
  beach_peace: 'beach.png',
  honest: 'beach.png',
  ending_absurd: 'mediterranean.png',
  ending_faith: 'vigil.png',
  ending_escape: 'beach.png',
  ending_honest: 'courtroom.png',
  alt_ending_1: 'mediterranean.png',
  alt_ending_2: 'courtroom.png',
};

// ─── 音频系统 ───
let audioCtx = null;
function initAudio() {
  if (audioCtx) return;
  try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e) {}
}
function snd(freq, dur, type, vol) {
  if (!audioCtx) return;
  const o = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  o.type = type || 'sine';
  o.frequency.value = freq;
  g.gain.setValueAtTime(vol || 0.06, audioCtx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
  o.connect(g).connect(audioCtx.destination);
  o.start();
  o.stop(audioCtx.currentTime + dur);
}
const SFX = {
  click:    () => snd(660, 0.04, 'sine', 0.04),
  nav:      () => snd(440, 0.08, 'triangle', 0.05),
  choice:   () => snd(523, 0.12, 'sine', 0.06),
  absurd:   () => { snd(330, 0.15, 'sawtooth', 0.04); setTimeout(() => snd(440, 0.1, 'sine', 0.04), 100); },
  achieve:  () => { snd(523, 0.1, 'sine'); setTimeout(() => snd(659, 0.1, 'sine'), 100); setTimeout(() => snd(784, 0.2, 'sine'), 200); },
  ending:   () => { snd(220, 0.5, 'sawtooth', 0.05); setTimeout(() => snd(165, 0.8, 'triangle', 0.05), 300); },
  type:     () => snd(800 + Math.random() * 200, 0.02, 'square', 0.01),
  whoosh:   () => { snd(200, 0.3, 'sine', 0.05); }
};

// ─── 屏幕导航 ───
function go(id) {
  if (state.screen === id) return;
  SFX.nav();

  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + id).classList.add('active');

  document.querySelectorAll('.nav-dot').forEach(b => b.classList.remove('active'));
  const navBtn = document.querySelector('.nav-dot[data-go="' + id + '"]');
  if (navBtn) navBtn.classList.add('active');

  state.screen = id;

  if (id === 'timeline') renderTimeline();
  if (id === 'chat' && !state.chatReady) initChat();
  if (id === 'game') initGame();
  if (id === 'graph' && !state.graphReady) initGraph();
  if (id === 'quotes') renderQuote();
  if (id === 'private') renderPrivate();
}

// ─── 全局事件委托 ───
document.addEventListener('click', (e) => {
  initAudio();
  const goEl = e.target.closest('[data-go]');
  if (goEl) {
    go(goEl.dataset.go);
    return;
  }
});

// ─── 首页进入按钮 ───
document.getElementById('hero-enter').addEventListener('click', () => {
  SFX.whoosh();
  go('timeline');
});

// ═══════════════════════════════════════════
//  人生长卷 — 每页都有插画 + 下一页按钮
// ═══════════════════════════════════════════
function renderTimeline() {
  showTimelineCard(false);
  // 首次进入时显示操作提示
  if (!state.tlHintShown) {
    state.tlHintShown = true;
    setTimeout(() => {
      const hint = document.getElementById('choice-hint');
      if (hint) {
        hint.innerHTML = '👉 点击「下一页」或左右滑动查看加缪的一生';
        hint.classList.add('show');
        setTimeout(() => hint.classList.remove('show'), 3500);
      }
    }, 800);
  }
}

function showTimelineCard(rev) {
  const item = TIMELINE[state.tlIndex];
  if (!item) return;

  const card = document.getElementById('tl-card');
  card.classList.toggle('reverse', rev);

  const isLast = state.tlIndex === TIMELINE.length - 1;
  const img = TL_IMAGES[state.tlIndex] || 'mediterranean.png';

  card.innerHTML =
    '<img class="tl-illustration" src="' + IMG_BASE + img + '" alt="" loading="lazy">' +
    '<div class="tl-icon">' + iconFor(item.icon) + '</div>' +
    '<div class="tl-year">' + item.year + (item.month ? '.' + String(item.month + 1).padStart(2, '0') : '') + '</div>' +
    '<div class="tl-place">' + (item.place || '') + '</div>' +
    '<h3 class="tl-title">' + item.title + '</h3>' +
    '<p class="tl-fr">« ' + item.fr + ' »</p>' +
    '<p class="tl-cn">' + item.cn + '</p>' +
    '<p class="tl-detail">' + item.detail + '</p>';

  card.style.animation = 'none';
  card.offsetHeight;
  card.style.animation = '';

  // 更新计数器和进度条
  document.getElementById('tl-counter').textContent = (state.tlIndex + 1) + '/' + TIMELINE.length;
  const pct = ((state.tlIndex + 1) / TIMELINE.length) * 100;
  document.getElementById('tl-progress').style.width = pct + '%';

  // 更新操作栏按钮
  const prevBtn = document.getElementById('tl-prev');
  const nextBtn = document.getElementById('tl-next-btn');
  prevBtn.disabled = state.tlIndex === 0;

  if (isLast) {
    nextBtn.textContent = '进入审判 →';
    nextBtn.classList.add('continue-btn');
  } else {
    nextBtn.textContent = '下一页 ›';
    nextBtn.classList.remove('continue-btn');
  }
}

function iconFor(name) {
  const map = { sun:'☀️', cross:'✚', book:'📖', lung:'🫁', heart:'💔', ring:'💍', pen:'✒️', flag:'🏳️', fist:'✊', rat:'🐀', fall:'🔻', medal:'🏅', car:'🚗', broken:'💔', mountain:'⛰️' };
  return map[name] || '☀️';
}

document.getElementById('tl-prev').addEventListener('click', () => {
  if (state.tlIndex > 0) { SFX.click(); state.tlIndex--; showTimelineCard(true); }
});

document.getElementById('tl-next-btn').addEventListener('click', () => {
  SFX.click();
  if (state.tlIndex < TIMELINE.length - 1) {
    state.tlIndex++;
    showTimelineCard(false);
  } else {
    // 最后一页 → 进入审判
    SFX.whoosh();
    go('game');
  }
});

// 键盘导航
document.addEventListener('keydown', (e) => {
  if (state.screen === 'timeline') {
    if (e.key === 'ArrowLeft' && state.tlIndex > 0) { state.tlIndex--; showTimelineCard(true); }
    if (e.key === 'ArrowRight') {
      if (state.tlIndex < TIMELINE.length - 1) { state.tlIndex++; showTimelineCard(false); }
      else { SFX.whoosh(); go('game'); }
    }
  }
  if (state.screen === 'quotes') {
    if (e.key === 'ArrowLeft') prevQuote();
    if (e.key === 'ArrowRight') nextQuote();
  }
  if (state.screen === 'private') {
    if (e.key === 'ArrowLeft') prevPrivate();
    if (e.key === 'ArrowRight') nextPrivate();
  }
  if (e.key === 'Escape' && state.screen !== 'home') go('home');
});

// 触摸滑动导航（手机端）
let touchStartX = 0, touchStartY = 0, touchEndX = 0, touchEndY = 0;
document.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
  touchStartY = e.changedTouches[0].screenY;
}, { passive: true });
document.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  touchEndY = e.changedTouches[0].screenY;
  handleSwipe();
}, { passive: true });

function handleSwipe() {
  const dx = touchEndX - touchStartX;
  const dy = touchEndY - touchStartY;
  // 只处理水平滑动（水平距离 > 垂直距离的 1.5 倍，且 > 50px）
  if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;

  if (state.screen === 'timeline') {
    if (dx > 0 && state.tlIndex > 0) {
      SFX.click();
      state.tlIndex--;
      showTimelineCard(true);
    } else if (dx < 0) {
      SFX.click();
      if (state.tlIndex < TIMELINE.length - 1) {
        state.tlIndex++;
        showTimelineCard(false);
      } else {
        SFX.whoosh();
        go('game');
      }
    }
  } else if (state.screen === 'quotes') {
    if (dx > 0) prevQuote();
    if (dx < 0) nextQuote();
  } else if (state.screen === 'private') {
    if (dx > 0) prevPrivate();
    if (dx < 0) nextPrivate();
  }
}

// ═══════════════════════════════════════════
//  对话加缪
// ═══════════════════════════════════════════
function initChat() {
  state.chatReady = true;

  const topics = ['荒诞', '反抗', '死亡', '爱情', '阿尔及利亚', '死刑', '萨特', '宗教', '写作', '幸福', '足球', '母亲'];
  const tc = document.getElementById('chat-topics');
  tc.innerHTML = topics.map(t => '<button class="topic-chip">' + t + '</button>').join('');
  tc.querySelectorAll('.topic-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      SFX.click();
      sendChatMessage(chip.textContent);
    });
  });

  const input = document.getElementById('chat-input');
  const sendBtn = document.getElementById('chat-send');

  sendBtn.addEventListener('click', () => {
    SFX.click();
    sendChatMessage(input.value);
  });
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      SFX.click();
      sendChatMessage(input.value);
    }
  });

  setTimeout(() => {
    addChatMessage('camus',
      'Bonjour. 我是阿尔贝·加缪。\n\n你可以问我任何问题——荒诞、反抗、爱情、死亡、阿尔及利亚、萨特、足球、阳光……\n\n« Il faut imaginer Sisyphe heureux. »\n必须想象西西弗是幸福的。\n\n你想聊什么？',
      'Bonjour. Je suis Albert Camus.'
    );
  }, 400);
}

function addChatMessage(sender, text, fr) {
  const area = document.getElementById('chat-area');
  const msg = document.createElement('div');
  msg.className = 'chat-msg ' + sender;
  if (sender === 'camus' && fr) {
    msg.innerHTML = '<div class="fr-quote">' + fr + '</div>' + text.replace(/\n/g, '<br>');
  } else {
    msg.innerHTML = text.replace(/\n/g, '<br>');
  }
  area.appendChild(msg);
  area.scrollTop = area.scrollHeight;
}

function sendChatMessage(text) {
  text = (text || '').trim();
  if (!text) return;

  const input = document.getElementById('chat-input');
  input.value = '';

  addChatMessage('user', text);

  const area = document.getElementById('chat-area');
  const typing = document.createElement('div');
  typing.className = 'typing-bubble';
  typing.id = 'typing-bubble';
  typing.innerHTML = '<span></span><span></span><span></span>';
  area.appendChild(typing);
  area.scrollTop = area.scrollHeight;

  setTimeout(() => {
    const t = document.getElementById('typing-bubble');
    if (t) t.remove();
    const resp = findCamusResponse(text);
    addChatMessage('camus', resp.cn, resp.fr);
    SFX.type();
  }, 700 + Math.random() * 500);
}

function findCamusResponse(input) {
  const lower = input.toLowerCase();
  let best = null, bestScore = 0;

  for (const resp of CHAT_RESPONSES) {
    let score = 0;
    for (const kw of resp.keywords) {
      if (lower.includes(kw.toLowerCase())) score += kw.length;
    }
    if (score > bestScore) { bestScore = score; best = resp; }
  }

  if (best) return best;

  return {
    fr: "Je ne suis pas sûr de comprendre.",
    cn: '我不确定完全理解你的问题。但让我们和它待一会儿。\n\n荒诞教会我：不是所有问题都需要答案。\n\n你可以试试问我：\n• 荒诞是什么？\n• 什么是反抗？\n• 你怎么看待死亡？\n• 谈谈你的母亲\n\n« Sans désespoir de vivre, pas d\u2019amour de vivre. »\n没有对生活的绝望，就没有对生活的爱。'
  };
}

// ═══════════════════════════════════════════
//  局外人审判 — 游戏 with 插画背景
// ═══════════════════════════════════════════
function initGame() {
  if (state.game.scene) {
    renderGameScene();
  } else {
    showGameTitle();
  }
}

function showGameTitle() {
  const stage = document.getElementById('game-stage');

  stage.innerHTML =
    '<div class="game-scene-bg-img" style="background-image:url(\'' + IMG_BASE + 'mediterranean.png\');"></div>' +
    '<div class="game-scene-bg-overlay"></div>' +
    '<div class="game-title-screen">' +
      '<div class="gts-label">ALBERT CAMUS · 1942</div>' +
      '<div class="gts-title">局外人 · 审判</div>' +
      '<div class="gts-fr">L\'Étranger — Le Procès</div>' +
      '<div class="gts-desc">' +
        '你是默尔索。今天，妈妈死了。<br>' +
        '在阿尔及尔的烈日下，你的每一个选择都将决定你的命运。<br>' +
        '荒诞度越高，你越接近加缪的真相。<br>' +
        '共 4 种结局等待解锁。' +
      '</div>' +
      '<button class="game-start-btn" id="game-start">开始审判 ⚖️</button>' +
      (state.game.endingsFound.size > 0 ?
        '<div class="endings-collected">' +
        Array.from({length:4}).map((_, i) => '<div class="ending-dot ' + (i < state.game.endingsFound.size ? 'collected' : '') + '"></div>').join('') +
        '</div>' +
        '<p style="font-family:var(--font-type);font-size:0.55rem;color:rgba(255,255,255,0.4);margin-top:0.3rem;">已解锁 ' + state.game.endingsFound.size + ' / 5</p>'
      : '') +
    '</div>';

  document.getElementById('game-start').addEventListener('click', () => {
    SFX.click();
    state.game.scene = 'start';
    state.game.absurdity = 0;
    renderGameScene();
  });
}

let typewriterTimer = null;

function renderGameScene() {
  const scene = GAME_SCENES[state.game.scene];
  if (!scene) return;

  if (scene.isEnding) {
    SFX.ending();
    showGameEnding(scene);
    return;
  }

  const stage = document.getElementById('game-stage');
  const bgImg = GAME_BG_IMAGES[state.game.scene] || 'mediterranean.png';

  const chapterMap = { start:'CH.1', vigil:'CH.1', vigil_fake:'CH.1', beach_intro:'CH.2', shooting:'CH.2', no_shooting:'CH.2', trial_start:'CH.3', trial_silent:'CH.3', trial_explain:'CH.3', trial_outburst:'CH.3', trial_truth:'CH.3', prison:'CH.4' };
  const ch = chapterMap[state.game.scene] || 'CH.1';

  stage.innerHTML =
    '<div class="game-scene-bg-img" style="background-image:url(\'' + IMG_BASE + bgImg + '\');"></div>' +
    '<div class="game-scene-bg-overlay"></div>' +
    '<div class="game-hud">' +
      '<span class="hud-chapter">' + ch + '</span>' +
      '<div class="hud-absurd">' +
        '<span class="hud-absurd-label">荒诞度</span>' +
        '<div class="hud-absurd-bar"><div class="hud-absurd-fill" id="hud-absurd-fill" style="width:0%"></div></div>' +
        '<span class="hud-absurd-val" id="hud-absurd-val">0</span>' +
      '</div>' +
    '</div>' +
    '<div class="game-content">' +
      '<div class="game-chapter-tag">' + ch + ' · ' + scene.title + '</div>' +
      '<h3 class="game-scene-title">' + scene.title + '</h3>' +
      '<p class="game-scene-fr">« ' + scene.fr + ' »</p>' +
      '<div class="game-narration" id="game-narration"><span class="cursor"></span></div>' +
      '<div class="game-choices" id="game-choices" style="display:none;"></div>' +
    '</div>';

  // 更新荒诞度
  const max = 25;
  const pct = Math.min(100, (state.game.absurdity / max) * 100);
  const fillEl = document.getElementById('hud-absurd-fill');
  const valEl = document.getElementById('hud-absurd-val');
  if (fillEl) fillEl.style.width = pct + '%';
  if (valEl) valEl.textContent = state.game.absurdity;

  state.typing = true;
  state.skipTyping = false;
  const narrationEl = document.getElementById('game-narration');
  const text = scene.narration;
  let i = 0;

  function typeNext() {
    if (state.skipTyping) {
      narrationEl.innerHTML = text.replace(/\n/g, '<br>');
      state.typing = false;
      showChoices(scene);
      return;
    }
    if (i < text.length) {
      narrationEl.innerHTML = text.substring(0, i + 1).replace(/\n/g, '<br>') + '<span class="cursor"></span>';
      if (i % 3 === 0) SFX.type();
      i++;
      typewriterTimer = setTimeout(typeNext, 25 + Math.random() * 15);
    } else {
      narrationEl.innerHTML = text.replace(/\n/g, '<br>');
      state.typing = false;
      showChoices(scene);
    }
  }

  narrationEl.addEventListener('click', () => {
    if (state.typing) {
      state.skipTyping = true;
      clearTimeout(typewriterTimer);
    }
  });

  typewriterTimer = setTimeout(typeNext, 400);
}

function showChoices(scene) {
  const container = document.getElementById('game-choices');
  container.innerHTML = scene.choices.map((c, i) =>
    '<button class="game-choice" data-idx="' + i + '">' + c.text + '</button>'
  ).join('');
  container.style.display = 'flex';

  container.querySelectorAll('.game-choice').forEach(btn => {
    btn.addEventListener('click', () => makeChoice(scene, parseInt(btn.dataset.idx)));
  });
}

function makeChoice(scene, idx) {
  const choice = scene.choices[idx];
  SFX.choice();

  if (choice.absurdity) {
    state.game.absurdity += choice.absurdity;
    if (choice.absurdity > 0) SFX.absurd();
    // 更新HUD
    const max = 25;
    const pct = Math.min(100, (state.game.absurdity / max) * 100);
    const fillEl = document.getElementById('hud-absurd-fill');
    const valEl = document.getElementById('hud-absurd-val');
    if (fillEl) fillEl.style.width = pct + '%';
    if (valEl) valEl.textContent = state.game.absurdity;
  }

  if (choice.hint) {
    showHint(choice.hint);
  }

  checkAchievements(choice);

  setTimeout(() => {
    state.game.scene = choice.next;
    renderGameScene();
  }, 800);
}

function showHint(text) {
  const el = document.getElementById('choice-hint');
  el.textContent = text;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2400);
}

function showAchievement(name, icon) {
  SFX.achieve();
  const popup = document.getElementById('achievement-popup');
  document.getElementById('ap-icon').textContent = icon || '🏆';
  document.getElementById('ap-name').textContent = name;
  popup.classList.add('show');
  setTimeout(() => popup.classList.remove('show'), 3000);
}

function checkAchievements(choice) {
  if (choice.next === 'no_shooting') showAchievement('转身者', '↩️');
  if (choice.next === 'ending_faith') showAchievement('信仰飞跃', '⛪');
  if (choice.next === 'ending_absurd') showAchievement('荒诞之子', '☀️');
  if (choice.next === 'alt_ending_2') showAchievement('说真话的人', '⚖️');
}

function showGameEnding(scene) {
  state.game.endingsFound.add(scene.endingType);

  const stage = document.getElementById('game-stage');
  const bgImg = GAME_BG_IMAGES[state.game.scene] || 'mediterranean.png';

  stage.innerHTML =
    '<div class="game-scene-bg-img" style="background-image:url(\'' + IMG_BASE + bgImg + '\'); opacity:0.3;"></div>' +
    '<div class="game-scene-bg-overlay"></div>' +
    '<div class="game-ending-screen">' +
      '<div class="ges-label">FIN — 结局</div>' +
      '<div class="ges-title">' + scene.endingTitle + '</div>' +
      '<div class="ges-fr">« ' + scene.fr + ' »</div>' +
      '<div class="ges-desc">' + scene.narration + '<br><br>' + (scene.endingDesc || '') + '</div>' +
      '<div class="endings-collected">' +
        ['absurd','faith','escape','honest'].map(t =>
          '<div class="ending-dot ' + (state.game.endingsFound.has(t) ? 'collected' : '') + '"></div>'
        ).join('') +
      '</div>' +
      '<p style="font-family:var(--font-type);font-size:0.55rem;color:rgba(255,255,255,0.4);margin-top:0.3rem;margin-bottom:0.6rem;">已解锁 ' + state.game.endingsFound.size + ' / 4</p>' +
      '<div class="game-ending-btns">' +
        '<button class="geb geb-primary" id="ge-restart">↻ 重新开始</button>' +
        '<button class="geb geb-secondary" id="ge-chat">和加缪聊聊 →</button>' +
        '<button class="geb geb-secondary" id="ge-home">返回首页</button>' +
      '</div>' +
    '</div>';

  document.getElementById('ge-restart').addEventListener('click', () => {
    SFX.click();
    state.game.scene = 'start';
    state.game.absurdity = 0;
    renderGameScene();
  });
  document.getElementById('ge-chat').addEventListener('click', () => {
    SFX.whoosh();
    go('chat');
  });
  document.getElementById('ge-home').addEventListener('click', () => {
    SFX.click();
    go('home');
  });
}

// ═══════════════════════════════════════════
//  思想宇宙 — 知识图谱
// ═══════════════════════════════════════════
function initGraph() {
  state.graphReady = true;
  const svg = document.getElementById('graph-svg');
  svg.innerHTML = '';

  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  defs.innerHTML =
    '<filter id="glow" x="-50%" y="-50%" width="200%" height="200%">' +
      '<feGaussianBlur stdDeviation="3" result="blur"/>' +
      '<feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>' +
    '</filter>';
  svg.appendChild(defs);

  const edgesG = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  GRAPH_EDGES.forEach((edge) => {
    const from = GRAPH_NODES.find(n => n.id === edge.from);
    const to = GRAPH_NODES.find(n => n.id === edge.to);
    if (!from || !to) return;

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', from.x); line.setAttribute('y1', from.y);
    line.setAttribute('x2', to.x); line.setAttribute('y2', to.y);
    line.setAttribute('class', 'graph-edge');
    line.setAttribute('data-from', edge.from);
    line.setAttribute('data-to', edge.to);
    edgesG.appendChild(line);

    const mx = (from.x + to.x) / 2;
    const my = (from.y + to.y) / 2;
    const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    label.setAttribute('x', mx); label.setAttribute('y', my - 3);
    label.setAttribute('text-anchor', 'middle');
    label.setAttribute('font-size', '8');
    label.setAttribute('font-family', 'Special Elite, monospace');
    label.setAttribute('fill', 'rgba(125,132,113,0.5)');
    label.setAttribute('pointer-events', 'none');
    label.textContent = edge.label;
    edgesG.appendChild(label);
  });
  svg.appendChild(edgesG);

  const nodesG = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  GRAPH_NODES.forEach(node => {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('transform', 'translate(' + node.x + ', ' + node.y + ')');
    g.style.cursor = 'pointer';

    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('r', node.r);
    circle.setAttribute('fill', node.color);
    circle.setAttribute('class', 'graph-node-circle');
    circle.setAttribute('opacity', '0.85');
    if (node.id === 'camus') circle.setAttribute('filter', 'url(#glow)');
    g.appendChild(circle);

    const lines = node.label.split('\n');
    lines.forEach((line, i) => {
      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('x', 0);
      text.setAttribute('y', node.r + 14 + i * 12);
      text.setAttribute('class', 'graph-node-label');
      text.textContent = line;
      g.appendChild(text);
    });

    g.addEventListener('click', () => {
      SFX.click();
      showGraphNode(node);
    });
    nodesG.appendChild(g);
  });
  svg.appendChild(nodesG);

  // 拖拽平移
  let dragging = false, sx, sy, vb = { x: 0, y: 0, w: 800, h: 600 };
  svg.addEventListener('mousedown', (e) => {
    if (e.target.tagName === 'circle' || e.target.tagName === 'text' || e.target.closest('g')) return;
    dragging = true; sx = e.clientX; sy = e.clientY;
  });
  svg.addEventListener('mousemove', (e) => {
    if (!dragging) return;
    const dx = (e.clientX - sx) * (vb.w / svg.clientWidth);
    const dy = (e.clientY - sy) * (vb.h / svg.clientHeight);
    svg.setAttribute('viewBox', (vb.x - dx) + ' ' + (vb.y - dy) + ' ' + vb.w + ' ' + vb.h);
  });
  svg.addEventListener('mouseup', () => { dragging = false; });
  svg.addEventListener('mouseleave', () => { dragging = false; });
  svg.addEventListener('wheel', (e) => {
    e.preventDefault();
    const scale = e.deltaY > 0 ? 1.1 : 0.9;
    vb.w = Math.min(1600, Math.max(400, vb.w * scale));
    vb.h = vb.w * (600 / 800);
    svg.setAttribute('viewBox', vb.x + ' ' + vb.y + ' ' + vb.w + ' ' + vb.h);
  }, { passive: false });

  // 触摸
  let touchStart = null;
  svg.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  });
  svg.addEventListener('touchmove', (e) => {
    if (!touchStart || e.touches.length !== 1) return;
    e.preventDefault();
    const dx = (e.touches[0].clientX - touchStart.x) * (vb.w / svg.clientWidth);
    const dy = (e.touches[0].clientY - touchStart.y) * (vb.h / svg.clientHeight);
    svg.setAttribute('viewBox', (vb.x - dx) + ' ' + (vb.y - dy) + ' ' + vb.w + ' ' + vb.h);
  }, { passive: false });
  svg.addEventListener('touchend', () => { touchStart = null; });
}

function showGraphNode(node) {
  document.getElementById('gm-title').textContent = node.label.replace('\n', ' ');
  document.getElementById('gm-fr').textContent = node.detail.fr;
  document.getElementById('gm-cn').textContent = node.detail.cn;
  document.getElementById('graph-modal').classList.add('show');

  document.querySelectorAll('.graph-edge').forEach(edge => {
    if (edge.dataset.from === node.id || edge.dataset.to === node.id) {
      edge.classList.add('highlighted');
    } else {
      edge.classList.remove('highlighted');
    }
  });
}

document.getElementById('graph-modal-close').addEventListener('click', () => {
  SFX.click();
  document.getElementById('graph-modal').classList.remove('show');
  document.querySelectorAll('.graph-edge').forEach(e => e.classList.remove('highlighted'));
});

// ═══════════════════════════════════════════
//  语录长廊 — 每页都有下一页按钮
// ═══════════════════════════════════════════
function renderQuote() {
  if (state.qOrder.length === 0) {
    state.qOrder = QUOTES.map((_, i) => i);
  }
  showQuote();
}

function showQuote() {
  const idx = state.qOrder[state.qIndex];
  const q = QUOTES[idx];
  if (!q) return;

  const card = document.getElementById('quote-card');
  const isLast = state.qIndex === QUOTES.length - 1;

  card.innerHTML =
    '<div class="qc-mark">"</div>' +
    '<p class="qc-fr">« ' + q.fr + ' »</p>' +
    '<p class="qc-cn">' + q.cn + '</p>' +
    '<p class="qc-src">' + q.src + ' · ' + q.year + '</p>';

  card.style.animation = 'none';
  card.offsetHeight;
  card.style.animation = '';

  document.getElementById('q-counter').textContent = (state.qIndex + 1) + '/' + QUOTES.length;

  // 更新操作栏
  const nextBtn = document.getElementById('q-next-btn');
  if (isLast) {
    nextBtn.textContent = '继续 · 私生活 →';
  } else {
    nextBtn.textContent = '下一页 ›';
  }
}

function nextQuote() {
  SFX.click();
  if (state.qIndex < QUOTES.length - 1) {
    state.qIndex++;
    showQuote();
  } else {
    SFX.whoosh();
    go('private');
  }
}
function prevQuote() {
  SFX.click();
  state.qIndex = (state.qIndex - 1 + QUOTES.length) % QUOTES.length;
  showQuote();
}

document.getElementById('q-next-btn').addEventListener('click', nextQuote);
document.getElementById('q-prev').addEventListener('click', prevQuote);
document.getElementById('q-shuffle').addEventListener('click', () => {
  SFX.click();
  for (let i = state.qOrder.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = state.qOrder[i]; state.qOrder[i] = state.qOrder[j]; state.qOrder[j] = tmp;
  }
  state.qIndex = 0;
  showQuote();
});

// ═══════════════════════════════════════════
//  私生活 — 每页都有插画 + 下一页按钮
// ═══════════════════════════════════════════
function renderPrivate() {
  // 生成小圆点
  const dotsContainer = document.getElementById('pv-dots');
  dotsContainer.innerHTML = PRIVATE_CARDS.map((_, i) =>
    '<button class="pv-dot ' + (i === state.pvIndex ? 'active' : '') + '" data-idx="' + i + '"></button>'
  ).join('');
  dotsContainer.querySelectorAll('.pv-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.dataset.idx);
      if (idx !== state.pvIndex) {
        SFX.click();
        state.pvIndex = idx;
        showPrivateCard();
      }
    });
  });

  showPrivateCard();
}

function showPrivateCard() {
  const card = PRIVATE_CARDS[state.pvIndex];
  if (!card) return;

  const el = document.getElementById('pv-card');
  const img = PV_IMAGES[state.pvIndex] || 'mediterranean.png';
  const isLast = state.pvIndex === PRIVATE_CARDS.length - 1;

  el.innerHTML =
    '<img class="pv-illustration" src="' + IMG_BASE + img + '" alt="" loading="lazy">' +
    '<div class="pv-card-body">' +
      '<div class="pv-icon">' + card.icon + '</div>' +
      '<h4>' + card.title + '</h4>' +
      '<p class="pv-fr">« ' + card.fr + ' »</p>' +
      '<p class="pv-cn">' + card.cn + '</p>' +
    '</div>';

  el.style.animation = 'none';
  el.offsetHeight;
  el.style.animation = '';

  document.getElementById('pv-counter').textContent = (state.pvIndex + 1) + '/' + PRIVATE_CARDS.length;

  // 更新圆点
  document.querySelectorAll('.pv-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === state.pvIndex);
  });

  // 更新操作栏
  const prevBtn = document.getElementById('pv-prev');
  const nextBtn = document.getElementById('pv-next-btn');
  prevBtn.disabled = state.pvIndex === 0;

  if (isLast) {
    nextBtn.textContent = '回到起点 ↺';
  } else {
    nextBtn.textContent = '下一页 ›';
  }
}

function prevPrivate() {
  if (state.pvIndex > 0) { SFX.click(); state.pvIndex--; showPrivateCard(); }
}
function nextPrivate() {
  SFX.click();
  if (state.pvIndex < PRIVATE_CARDS.length - 1) {
    state.pvIndex++;
    showPrivateCard();
  } else {
    SFX.whoosh();
    go('home');
  }
}

document.getElementById('pv-prev').addEventListener('click', prevPrivate);
document.getElementById('pv-next-btn').addEventListener('click', nextPrivate);

// ═══════════════════════════════════════════
//  初始化
// ═══════════════════════════════════════════
console.log('☀️ 加缪宇宙 4.0 · L\'Univers de Camus');
console.log('« Il faut imaginer Sisyphe heureux. »');
