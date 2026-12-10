/* Lucky Puzzle — Spot the Mistake. Game logic (no external dependencies).
   Progress key: 'luckyPuzzleProgressV1' in localStorage.
   STAR RULE (documented, deterministic):
     par time = 60s + 15s per mistake.
     3 stars: 0 hints used, <= 2 wrong taps, time <= par.
     2 stars: <= 1 hint used, <= 5 wrong taps, time <= 2 x par.
     1 star : anything else (finishing always earns at least 1 star).
   SCORE: +100 per mistake found, -10 per wrong tap (floor 0), -25 per hint used (floor 0).
*/
'use strict';

const STORE_KEY = 'luckyPuzzleProgressV1';
const HINTS_PER_LEVEL = 3;
const $ = (id) => document.getElementById(id);

/* ---------------- Progress ---------------- */
function defaultProgress() {
  return { completed: {}, stars: {}, settings: { sound: true, music: false, vibrate: true } };
}
function loadProgress() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaultProgress();
    const p = JSON.parse(raw);
    p.completed = p.completed || {}; p.stars = p.stars || {};
    p.settings = Object.assign(defaultProgress().settings, p.settings || {});
    return p;
  } catch (e) { return defaultProgress(); }
}
function saveProgress() { try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch (e) {} }
let progress = loadProgress();

function isUnlocked(levelId) {
  if (levelId === 1) return true;
  return !!progress.completed[levelId - 1];
}
function totalStars() { return Object.values(progress.stars).reduce((a, b) => a + b, 0); }
function completedCount() { return Object.keys(progress.completed).length; }

/* ---------------- Sound (WebAudio, synthesised — no audio files) ---------------- */
let audioCtx = null;
function ac() {
  if (!audioCtx) { try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}
function tone(freq, dur, type, vol, when) {
  if (!progress.settings.sound) return;
  const ctx = ac(); if (!ctx) return;
  const t = ctx.currentTime + (when || 0);
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(vol || 0.15, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g); g.connect(ctx.destination);
  o.start(t); o.stop(t + dur + 0.02);
}
const sfx = {
  tap() { tone(600, 0.06, 'triangle', 0.08); },
  correct() { tone(523, 0.12, 'sine', 0.18); tone(659, 0.12, 'sine', 0.18, 0.09); tone(784, 0.22, 'sine', 0.2, 0.18); },
  wrong() { tone(180, 0.18, 'sawtooth', 0.08); tone(140, 0.22, 'sawtooth', 0.08, 0.1); },
  hint() { tone(880, 0.1, 'sine', 0.12); tone(1175, 0.16, 'sine', 0.12, 0.1); },
  complete() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.25, 'sine', 0.18, i * 0.12)); },
  click() { tone(440, 0.05, 'triangle', 0.06); }
};

/* Background music: gentle looping arpeggio, scheduled with lookahead timer. */
let musicTimer = null, musicStep = 0;
const MUSIC_NOTES = [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 587.33, 698.46];
function startMusic() {
  if (musicTimer || !progress.settings.music) return;
  musicTimer = setInterval(() => {
    if (!progress.settings.music) { stopMusic(); return; }
    const ctx = ac(); if (!ctx) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(MUSIC_NOTES[musicStep % MUSIC_NOTES.length], t);
    g.gain.setValueAtTime(0.045, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
    o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.55);
    musicStep++;
  }, 420);
}
function stopMusic() { if (musicTimer) { clearInterval(musicTimer); musicTimer = null; } }

/* ---------------- Screens ---------------- */
const screens = ['home', 'levels', 'game'];
function showScreen(name) {
  screens.forEach((s) => $('screen-' + s).classList.toggle('active', s === name));
  if (name === 'home') renderHome();
  if (name === 'levels') renderLevels();
  window.scrollTo(0, 0);
}

/* ---------------- Home / Levels ---------------- */
function renderHome() {
  $('home-progress-text').textContent = completedCount() + ' / ' + LEVELS.length + ' levels complete';
  $('home-stars-text').textContent = '⭐ ' + totalStars() + ' / ' + (LEVELS.length * 3);
  $('home-progress-fill').style.width = (completedCount() / LEVELS.length * 100) + '%';
  syncSoundButtons();
}
function renderLevels() {
  const grid = $('level-grid');
  grid.innerHTML = '';
  LEVELS.forEach((lv) => {
    const unlocked = isUnlocked(lv.id);
    const stars = progress.stars[lv.id] || 0;
    const card = document.createElement('button');
    card.className = 'level-card' + (unlocked ? '' : ' locked');
    card.disabled = !unlocked;
    card.innerHTML =
      '<span class="lvl-num">LEVEL ' + lv.id + '</span>' +
      '<span class="lvl-emoji">' + (unlocked ? lv.emoji : '🔒') + '</span>' +
      '<span class="lvl-name">' + lv.name + '</span>' +
      '<span class="lvl-stars">' + (unlocked ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : 'Complete Level ' + (lv.id - 1) + ' to unlock') + '</span>' +
      '<span class="lvl-count">' + lv.mistakes.length + ' mistakes to find</span>';
    if (unlocked) card.addEventListener('click', () => { sfx.click(); startLevel(lv.id); });
    grid.appendChild(card);
  });
}
function syncSoundButtons() {
  $('btn-sound').textContent = (progress.settings.sound ? '🔊 Sound: On' : '🔇 Sound: Off');
  $('btn-music').textContent = (progress.settings.music ? '🎵 Music: On' : '🎵 Music: Off');
  $('set-sound').checked = progress.settings.sound;
  $('set-music').checked = progress.settings.music;
  $('set-vibrate').checked = progress.settings.vibrate;
  if (progress.settings.music) startMusic(); else stopMusic();
}

/* ---------------- Game state ---------------- */
let current = null; // { level, found:Set, hintsLeft, hintsUsed, wrong, score, elapsed, timerId, paused, over }
let hintTimer = null;

function startLevel(levelId) {
  const level = LEVELS.find((l) => l.id === levelId);
  if (!level || !isUnlocked(levelId)) return;
  current = {
    level, found: new Set(), hintsLeft: HINTS_PER_LEVEL, hintsUsed: 0,
    wrong: 0, score: 0, elapsed: 0, timerId: null, paused: false, over: false
  };
  $('overlay-complete').hidden = true;
  $('overlay-pause').hidden = true;
  $('scene').innerHTML = level.svg;
  $('scene').setAttribute('aria-label', 'Puzzle scene: ' + level.name);
  $('fx-layer').innerHTML = '';
  $('found-toast').textContent = 'Find ' + level.mistakes.length + ' mistakes in the ' + level.name.toLowerCase() + '!';
  buildHotspots();
  updateHud();
  showScreen('game');
  startTimer();
}

function buildHotspots() {
  const layer = $('hotspots');
  layer.innerHTML = '';
  current.level.mistakes.forEach((m, i) => {
    const b = document.createElement('button');
    b.className = 'hotspot';
    b.style.left = m.x + '%';
    b.style.top = m.y + '%';
    // Radius in % of scene width; height uses aspect ratio via aspect-ratio trick:
    // width/height in % of container; keep circle by sizing with vmin-like % of width.
    const d = Math.max(m.r * 2, 11); // min ~44px at 400px wide scene
    b.style.width = d + '%';
    b.style.height = (d / 0.75) + '%'; // scene is 4:3: height% = width% / 0.75 for a circle
    b.setAttribute('aria-label', 'Possible mistake ' + (i + 1));
    b.dataset.idx = i;
    b.addEventListener('click', (ev) => { ev.stopPropagation(); onHotspotTap(i, b); });
    layer.appendChild(b);
  });
  // Wrong taps: tapping the scene itself (not a hotspot) counts as a wrong tap.
  $('scene-wrap').onclick = (ev) => {
    if (!current || current.over || current.paused) return;
    if (ev.target.closest('.hotspot')) return; // handled by hotspot handler
    onWrongTap(ev);
  };
}

function updateHud() {
  const lv = current.level;
  $('hud-level').textContent = 'Level ' + lv.id + ' — ' + lv.name;
  $('hud-count').textContent = 'Found ' + current.found.size + ' / ' + lv.mistakes.length + '  •  ' + (lv.mistakes.length - current.found.size) + ' left';
  $('hud-timer').textContent = '⏱ ' + fmtTime(current.elapsed);
  $('hud-score').textContent = '⭐ ' + current.score + ' pts';
  $('hint-count').textContent = '(' + current.hintsLeft + ')';
  $('btn-hint').disabled = current.hintsLeft <= 0 || current.over;
}
function fmtTime(s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }

function startTimer() {
  stopTimer();
  current.timerId = setInterval(() => {
    if (current.paused || current.over) return;
    current.elapsed++;
    $('hud-timer').textContent = '⏱ ' + fmtTime(current.elapsed);
  }, 1000);
}
function stopTimer() { if (current && current.timerId) { clearInterval(current.timerId); current.timerId = null; } }

/* ---------------- Taps ---------------- */
function onHotspotTap(i, btn) {
  if (!current || current.over || current.paused) return;
  if (current.found.has(i)) return; // cannot count twice
  const m = current.level.mistakes[i];
  current.found.add(i);
  current.score += 100;
  sfx.correct();
  btn.classList.add('found');
  showFoundRing(m, '✅');
  showFoundLabel(m);
  $('found-toast').textContent = '✅ Found: ' + m.label + '  (' + current.found.size + '/' + current.level.mistakes.length + ')';
  updateHud();
  if (current.found.size === current.level.mistakes.length) completeLevel();
}
function onWrongTap(ev) {
  current.wrong++;
  current.score = Math.max(0, current.score - 10);
  sfx.wrong();
  if (progress.settings.vibrate && navigator.vibrate) navigator.vibrate(60);
  const wrap = $('scene-wrap');
  wrap.classList.remove('shake'); void wrap.offsetWidth; wrap.classList.add('shake');
  const rect = wrap.getBoundingClientRect();
  const x = ((ev.clientX - rect.left) / rect.width) * 100;
  const y = ((ev.clientY - rect.top) / rect.height) * 100;
  const mark = document.createElement('div');
  mark.className = 'wrong-mark';
  mark.textContent = '✕';
  mark.style.left = x + '%'; mark.style.top = y + '%';
  $('fx-layer').appendChild(mark);
  setTimeout(() => mark.remove(), 550);
  $('found-toast').textContent = '❌ Not a mistake — −10 points. Look closer!';
  updateHud();
}
function showFoundRing(m, icon) {
  const ring = document.createElement('div');
  ring.className = 'found-ring';
  ring.style.left = m.x + '%'; ring.style.top = m.y + '%';
  const d = Math.max(m.r * 2, 11);
  ring.style.width = d + '%'; ring.style.height = (d / 0.75) + '%';
  ring.innerHTML = '<span>' + icon + '</span>';
  $('fx-layer').appendChild(ring);
}
function showFoundLabel(m) {
  const lab = document.createElement('div');
  lab.className = 'found-label';
  lab.textContent = m.label;
  lab.style.left = m.x + '%';
  lab.style.top = Math.min(m.y + m.r + 2, 92) + '%';
  $('fx-layer').appendChild(lab);
  setTimeout(() => lab.remove(), 1700);
}

/* ---------------- Hints ---------------- */
function useHint() {
  if (!current || current.over || current.paused) return;
  if (current.hintsLeft <= 0) return;
  const remaining = current.level.mistakes.map((m, i) => i).filter((i) => !current.found.has(i));
  if (!remaining.length) return;
  const pick = remaining[Math.floor(Math.random() * remaining.length)];
  current.hintsLeft--; current.hintsUsed++;
  current.score = Math.max(0, current.score - 25);
  sfx.hint();
  const btn = document.querySelector('.hotspot[data-idx="' + pick + '"]');
  if (btn) {
    btn.classList.add('hint-pulse');
    setTimeout(() => btn.classList.remove('hint-pulse'), 2600);
  }
  $('found-toast').textContent = '💡 Hint: look near the pulsing ring! (' + current.hintsLeft + ' left)';
  updateHud();
}

/* ---------------- Pause / Restart / Quit ---------------- */
function pauseGame() {
  if (!current || current.over) return;
  current.paused = true;
  $('overlay-pause').hidden = false;
}
function resumeGame() {
  if (!current) return;
  current.paused = false;
  $('overlay-pause').hidden = true;
}
function restartLevel() {
  if (!current) return;
  const id = current.level.id;
  $('overlay-pause').hidden = true;
  startLevel(id);
}
function quitToLevels() {
  stopTimer();
  current = null;
  $('overlay-pause').hidden = true;
  $('overlay-complete').hidden = true;
  showScreen('levels');
}

/* ---------------- Completion ---------------- */
function starsFor(level, hintsUsed, wrong, elapsed) {
  const par = 60 + level.mistakes.length * 15;
  if (hintsUsed === 0 && wrong <= 2 && elapsed <= par) return 3;
  if (hintsUsed <= 1 && wrong <= 5 && elapsed <= par * 2) return 2;
  return 1;
}
function completeLevel() {
  current.over = true;
  stopTimer();
  sfx.complete();
  const lv = current.level;
  const stars = starsFor(lv, current.hintsUsed, current.wrong, current.elapsed);
  progress.completed[lv.id] = true;
  progress.stars[lv.id] = Math.max(progress.stars[lv.id] || 0, stars);
  saveProgress();
  $('complete-stars').innerHTML =
    [1, 2, 3].map((n) => '<span class="' + (n <= stars ? '' : 'dim') + '">⭐</span>').join('');
  $('complete-level-name').textContent = 'Level ' + lv.id + ' — ' + lv.name;
  $('complete-time').textContent = fmtTime(current.elapsed);
  $('complete-score').textContent = current.score;
  $('complete-wrong').textContent = current.wrong;
  $('complete-hints').textContent = current.hintsUsed;
  $('btn-next').style.display = lv.id < LEVELS.length ? '' : 'none';
  $('btn-next').textContent = lv.id < LEVELS.length ? 'Next Level →' : 'All Levels Done! 🎉';
  setTimeout(() => { $('overlay-complete').hidden = false; }, 450);
}

/* ---------------- Reset progress ---------------- */
let confirmAction = null;
function askConfirm(title, text, onYes) {
  $('confirm-title').textContent = title;
  $('confirm-text').textContent = text;
  confirmAction = onYes;
  $('overlay-confirm').hidden = false;
}
function resetProgress() {
  progress = defaultProgress();
  saveProgress();
  syncSoundButtons();
  renderHome();
  renderLevels();
}

/* ---------------- Wiring ---------------- */
document.addEventListener('DOMContentLoaded', () => {
  renderHome();
  $('btn-play').addEventListener('click', () => {
    sfx.click();
    const next = LEVELS.find((l) => !progress.completed[l.id]) || LEVELS[0];
    startLevel(next.id);
  });
  $('btn-levels').addEventListener('click', () => { sfx.click(); showScreen('levels'); });
  document.querySelectorAll('[data-go="home"]').forEach((b) => b.addEventListener('click', () => { sfx.click(); showScreen('home'); }));
  $('btn-sound').addEventListener('click', () => {
    progress.settings.sound = !progress.settings.sound; saveProgress(); syncSoundButtons();
    if (progress.settings.sound) sfx.click();
  });
  $('btn-music').addEventListener('click', () => {
    progress.settings.music = !progress.settings.music; saveProgress(); syncSoundButtons();
    if (progress.settings.music) sfx.click();
  });
  $('btn-settings').addEventListener('click', () => { syncSoundButtons(); $('overlay-settings').hidden = false; });
  $('btn-settings-close').addEventListener('click', () => { $('overlay-settings').hidden = true; });
  $('set-sound').addEventListener('change', (e) => { progress.settings.sound = e.target.checked; saveProgress(); syncSoundButtons(); });
  $('set-music').addEventListener('change', (e) => { progress.settings.music = e.target.checked; saveProgress(); syncSoundButtons(); });
  $('set-vibrate').addEventListener('change', (e) => { progress.settings.vibrate = e.target.checked; saveProgress(); });

  $('btn-hint').addEventListener('click', useHint);
  $('btn-restart').addEventListener('click', () => { sfx.click(); restartLevel(); });
  $('btn-quit').addEventListener('click', () => { sfx.click(); quitToLevels(); });
  $('btn-pause').addEventListener('click', () => { sfx.click(); pauseGame(); });
  $('btn-resume').addEventListener('click', () => { sfx.click(); resumeGame(); });
  $('btn-pause-restart').addEventListener('click', () => { sfx.click(); restartLevel(); });
  $('btn-pause-quit').addEventListener('click', () => { sfx.click(); quitToLevels(); });

  $('btn-next').addEventListener('click', () => {
    sfx.click();
    const nextId = current ? current.level.id + 1 : 1;
    if (nextId <= LEVELS.length && isUnlocked(nextId)) startLevel(nextId);
    else quitToLevels();
  });
  $('btn-replay').addEventListener('click', () => { sfx.click(); if (current) startLevel(current.level.id); });
  $('btn-complete-levels').addEventListener('click', () => { sfx.click(); quitToLevels(); });

  $('btn-reset-progress').addEventListener('click', () =>
    askConfirm('Reset all progress?', 'All completed levels and stars will be erased. This cannot be undone.', resetProgress));
  $('btn-settings-reset').addEventListener('click', () => {
    $('overlay-settings').hidden = true;
    askConfirm('Reset all progress?', 'All completed levels and stars will be erased. This cannot be undone.', resetProgress);
  });
  $('btn-confirm-yes').addEventListener('click', () => { $('overlay-confirm').hidden = true; if (confirmAction) confirmAction(); });
  $('btn-confirm-no').addEventListener('click', () => { $('overlay-confirm').hidden = true; confirmAction = null; });

  // Prevent double-tap zoom / scroll gestures on the puzzle area (iOS Safari).
  $('scene-wrap').addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
  document.addEventListener('gesturestart', (e) => e.preventDefault());

  // Register service worker for offline play (https / localhost only; fails silently on file://).
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }
});
