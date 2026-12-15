// main.js — wires HUD, menu, overlays, animation loop and screenshot modes together.
import { SCENES, TOTAL_DIFFS, sceneTime, sceneStars, diffLabel } from './scenes.js';
import { drawPanel, drawThumbnail } from './renderer.js';
import { createGame, startScene, markAt, remaining, useHint, tickClock, formatTime } from './state.js';
import { SoundBank } from './audio.js';
import { attachPanelInput, attachKeyboard, createReticle, moveReticle } from './input.js';

const $ = (id) => document.getElementById(id);
const canvasL = $('panelLeft'), canvasR = $('panelRight');
const ctxL = canvasL.getContext('2d'), ctxR = canvasR.getContext('2d');
const game = createGame();
const sound = new SoundBank();
const reticle = createReticle();
const view = { hint: null, wrong: null, particles: [], floaters: [], reveal: false };
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
let lastSecond = -1;

function burst(x, y, panel) {
  const colors = ['#ffcf3f', '#2a9d8f', '#e56b8c', '#ffffff', '#f4845f'];
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2, sp = 1.2 + Math.random() * 3.4;
    view.particles.push({ x, y, panel, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1.4,
      r: 2.4 + Math.random() * 3.6, life: 1, color: colors[i % colors.length] });
  }
}

function updateHud() {
  const scene = SCENES[game.sceneIndex];
  $('sceneLabel').textContent = `Scene ${game.sceneIndex + 1}/24 · ${scene.dusk ? '🌆 ' : ''}${scene.name}`;
  $('foundVal').textContent = `${game.found.size}/${game.diffs.length}`;
  const left = remaining(game);
  const pill = $('remainingPill');
  pill.textContent = left === 0 ? 'ALL FOUND ✓' : `${left} LEFT`;
  pill.classList.toggle('done', left === 0);
  $('timerNum').textContent = formatTime(game.timeLeft);
  $('timerNum').classList.toggle('low', game.timeLeft < 15 && game.phase === 'playing');
  const fill = $('timerFill');
  fill.style.width = `${Math.max(0, game.timeLeft / game.timeTotal * 100)}%`;
  fill.classList.toggle('low', game.timeLeft < 15);
  $('scoreVal').textContent = game.score.toLocaleString('en-US');
  $('comboVal').textContent = `×${Math.max(1, game.combo)}`;
  $('hintVal').textContent = '💡'.repeat(game.hintsLeft) + '·'.repeat(3 - game.hintsLeft);
  $('btnHint').disabled = game.hintsLeft === 0 || game.phase !== 'playing';
  const pips = $('pips');
  if (pips.childElementCount !== game.diffs.length) {
    pips.innerHTML = game.diffs.map(() => '<span class="pip"></span>').join('');
  }
  [...pips.children].forEach((el, i) => el.classList.toggle('found', game.found.has(i)));
}

function showOverlay(html) { $('overlayCard').innerHTML = html; $('overlay').classList.remove('hidden'); }
function hideOverlay() { $('overlay').classList.add('hidden'); }

function starsHtml(n) {
  return `<div class="big-stars">${'★'.repeat(n)}<span class="dim">${'★'.repeat(3 - n)}</span></div>`;
}
function showComplete() {
  const scene = SCENES[game.sceneIndex];
  const last = game.sceneIndex === SCENES.length - 1;
  showOverlay(`
    <h2>${last ? '🏆 Every Postcard Solved!' : '🎉 Scene Complete!'}</h2>
    ${starsHtml(game.stars)}
    <p>${scene.name} — all ${game.diffs.length} differences found with ${formatTime(game.timeLeft)} to spare.</p>
    <div class="score-lines">
      <div><span>Finds + combo</span><span>${game.sceneScore - game.timeBonus}</span></div>
      <div><span>Time bonus</span><span>+${game.timeBonus}</span></div>
      <div><span>Mistakes / hints</span><span>${game.mistakes} / ${game.hintsUsed}</span></div>
      <div class="total"><span>Total score</span><span>${game.score.toLocaleString('en-US')}</span></div>
    </div>
    <div class="overlay-buttons">
      ${last ? '' : '<button class="primary" id="ovNext" type="button">Next Scene ▶</button>'}
      <button id="ovReplay" type="button">↻ Replay</button>
      <button id="ovMenu" type="button">☰ All Scenes</button>
    </div>`);
  if (!last) $('ovNext').onclick = () => { sound.click(); beginScene(game.sceneIndex + 1); };
  $('ovReplay').onclick = () => { sound.click(); beginScene(game.sceneIndex); };
  $('ovMenu').onclick = () => { sound.click(); openMenu(); };
}
function showTimeUp() {
  const left = remaining(game);
  showOverlay(`
    <h2>⏰ Time Up!</h2>
    <p>${left} difference${left === 1 ? '' : 's'} still hiding — dashed red rings show where they were.</p>
    <div class="score-lines">
      <div><span>Found</span><span>${game.found.size}/${game.diffs.length}</span></div>
      <div class="total"><span>Score</span><span>${game.score.toLocaleString('en-US')}</span></div>
    </div>
    <div class="overlay-buttons">
      <button class="primary" id="ovRetry" type="button">↻ Try Again</button>
      <button id="ovMenu" type="button">☰ All Scenes</button>
    </div>`);
  $('ovRetry').onclick = () => { sound.click(); beginScene(game.sceneIndex); };
  $('ovMenu').onclick = () => { sound.click(); openMenu(); };
}
function showHelp() {
  const wasPlaying = game.phase === 'playing';
  if (wasPlaying) game.phase = 'paused';
  showOverlay(`
    <h2>How to Play</h2>
    <div class="help-list">
      🔍 Every postcard hides <b>15 differences</b> (24 postcards, ${TOTAL_DIFFS} in all):
      missing, extra, recoloured, moved, resized, flipped or re-patterned things.<br>
      🌆 Scenes 13–24 are the same postcards <b>returning at dusk</b> — windows lit,
      lamps glowing, objects rearranged and a fresh set of 15 changes.<br>
      👆 Click <b>either</b> picture to mark one. Chained finds grow your combo (+50 each step).<br>
      ❌ A wrong click costs <b>5 seconds</b> and resets the combo.<br>
      💡 <b>3 hints</b> per scene (−75 pts) ring the neighbourhood of a hidden difference.<br>
      ⌨️ Arrows/WASD move the reticle, Enter marks. H hint · P pause · R restart · M mute.<br>
      ⭐ Finish fast, clean and hint-free for 3 stars. Time left becomes bonus points.
    </div>
    <div class="overlay-buttons"><button class="primary" id="ovClose" type="button">Got It ▶</button></div>`);
  $('ovClose').onclick = () => { hideOverlay(); if (wasPlaying) game.phase = 'playing'; };
}
function showPause() {
  showOverlay(`
    <h2>⏸ Paused</h2>
    <p>${SCENES[game.sceneIndex].name} · ${remaining(game)} left · ${formatTime(game.timeLeft)} on the clock.</p>
    <div class="overlay-buttons">
      <button class="primary" id="ovResume" type="button">▶ Resume</button>
      <button id="ovRestart" type="button">↻ Restart</button>
      <button id="ovMenu" type="button">☰ All Scenes</button>
    </div>`);
  $('ovResume').onclick = () => togglePause();
  $('ovRestart').onclick = () => beginScene(game.sceneIndex);
  $('ovMenu').onclick = () => openMenu();
}

function buildMenu() {
  const grid = $('sceneGrid');
  grid.innerHTML = '';
  SCENES.forEach((scene, i) => {
    const best = game.best[i] || { stars: 0 };
    const card = document.createElement('button');
    card.type = 'button'; card.className = scene.dusk ? 'scene-card dusk-card' : 'scene-card';
    card.innerHTML = `<canvas width="300" height="150"></canvas>
      <span class="card-name">${i + 1}. ${scene.name}</span>
      <span class="card-meta"><span>${'★'.repeat(sceneStars(i))} · ${scene.diffs.length} diffs · ${sceneTime(i)}s</span>
      <span class="card-stars">${'★'.repeat(best.stars)}${'☆'.repeat(3 - best.stars)}</span></span>`;
    card.onclick = () => { sound.ensure(); sound.click(); beginScene(i); };
    grid.appendChild(card);
    drawThumbnail(card.querySelector('canvas').getContext('2d'), scene, 300, 150);
  });
  const totalStars = SCENES.reduce((sum, _s, i) => sum + (game.best[i]?.stars || 0), 0);
  $('menuScore').textContent = `Total score ${game.score.toLocaleString('en-US')} · ${totalStars}/72 stars · ${TOTAL_DIFFS} differences`;
}
function openMenu() {
  game.phase = 'menu'; hideOverlay(); buildMenu();
  $('menu').classList.remove('hidden'); updateHud();
}
function beginScene(index) {
  startScene(game, index, true);
  view.hint = null; view.wrong = null; view.particles = []; view.floaters = []; view.reveal = false;
  reticle.visible = false; lastSecond = -1;
  $('menu').classList.add('hidden'); hideOverlay(); updateHud();
}

function onMark(x, y, panel) {
  sound.ensure();
  if (game.phase !== 'playing') return;
  reticle.visible = false;
  const result = markAt(game, x, y);
  if (result.kind === 'found') {
    sound.find(game.combo);
    burst(result.diff.cx, result.diff.cy, 'left');
    burst(result.diff.cx, result.diff.cy, 'right');
    view.floaters.push({ x: result.diff.cx, y: result.diff.cy - 44, panel,
      text: `+${result.gain}`, color: '#ffcf3f', life: 1 });
    if (game.combo >= 3) {
      view.floaters.push({ x: 300, y: 64, panel, text: `COMBO ×${game.combo}!`, color: '#ffffff', life: 1 });
    }
    if (game.phase === 'complete' || game.phase === 'winall') { sound.win(); setTimeout(showComplete, 650); }
  } else if (result.kind === 'wrong') {
    sound.wrong();
    view.wrong = { x, y, panel, at: performance.now() };
    view.floaters.push({ x, y: y - 34, panel, text: '−5s', color: '#ff8fa3', life: 1 });
    const wrap = panel === 'left' ? $('wrapLeft') : $('wrapRight');
    wrap.classList.remove('shake'); void wrap.offsetWidth; wrap.classList.add('shake');
    if (game.timeLeft <= 0) { game.phase = 'timeup'; view.reveal = true; sound.timeup(); setTimeout(showTimeUp, 650); }
  }
  updateHud();
}

function doHint() {
  sound.ensure();
  if (game.phase !== 'playing') return;
  const spot = useHint(game);
  if (spot) { view.hint = { ...spot, until: performance.now() + 2600 }; sound.hint(); updateHud(); }
}
function togglePause() {
  if (game.phase === 'playing') { game.phase = 'paused'; showPause(); }
  else if (game.phase === 'paused') { game.phase = 'playing'; hideOverlay(); }
  updateHud();
}

attachPanelInput(canvasL, 'left', onMark);
attachPanelInput(canvasR, 'right', onMark);
attachKeyboard({
  move: (dx, dy) => { if (game.phase === 'playing') moveReticle(reticle, dx, dy); },
  mark: () => { if (reticle.visible) onMark(reticle.x, reticle.y, reticle.panel); },
  hint: doHint,
  pause: togglePause,
  mute: () => toggleSound(),
  restart: () => { if (game.phase !== 'menu') beginScene(game.sceneIndex); },
  help: showHelp,
});
function toggleSound() {
  sound.ensure(); sound.muted = !sound.muted;
  $('btnSound').innerHTML = sound.muted ? '🔇 Muted <kbd>M</kbd>' : '🔊 Sound <kbd>M</kbd>';
}
$('btnHint').onclick = doHint;
$('btnPause').onclick = () => { sound.ensure(); togglePause(); };
$('btnRestart').onclick = () => beginScene(game.sceneIndex);
$('btnSound').onclick = toggleSound;
$('btnHelp').onclick = showHelp;
$('btnMenu').onclick = () => openMenu();

// Deterministic screenshot setups, marked through the real marking path.
function setupShot(name) {
  const markDiff = (d) => markAt(game, d.type === 'move' ? d.ax : d.cx, d.type === 'move' ? d.ay : d.cy);
  // Mark n differences spread across the panel so the rings read clearly.
  const markSpread = (n) => {
    const sorted = [...game.diffs].sort((a, b) => a.cx - b.cx);
    for (let k = 0; k < n; k++) markDiff(sorted[Math.floor(k * sorted.length / n)]);
  };
  if (name === 'cover') {
    beginScene(4); markSpread(6); game.timeLeft = 118; game.phase = 'playing';
  } else if (name === 'dusk') {
    beginScene(12); markSpread(5); game.timeLeft = 132; game.phase = 'playing';
  } else if (name === 'complete') {
    beginScene(16);
    for (const d of game.diffs.slice(0, -1)) markDiff(d);
    game.timeLeft = 74;
    markDiff(game.diffs[game.diffs.length - 1]);
    game.phase = 'complete'; showComplete();
  } else if (name === 'menu') {
    game.best = { 0: { stars: 3, score: 3200 }, 1: { stars: 3, score: 3100 },
      2: { stars: 2, score: 2600 }, 3: { stars: 3, score: 3300 }, 4: { stars: 2, score: 2400 },
      12: { stars: 2, score: 2500 } };
    beginScene(4); game.score = 12450; openMenu();
  }
  view.particles = []; view.floaters = [];
  updateHud();
}

let prevT = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - prevT) / 1000); prevT = now;
  if (!shot && tickClock(game, dt)) {
    view.reveal = true; sound.timeup(); setTimeout(showTimeUp, 500);
  }
  if (!shot && game.phase === 'playing' && game.timeLeft < 15) {
    const sec = Math.ceil(game.timeLeft);
    if (sec !== lastSecond) { lastSecond = sec; sound.tick(); }
  }
  view.particles = view.particles.filter((p) => (p.life -= dt * 1.15) > 0);
  for (const p of view.particles) { p.x += p.vx; p.y += p.vy; p.vy += 0.09; }
  view.floaters = view.floaters.filter((f) => (f.life -= dt * 0.85) > 0);
  for (const f of view.floaters) f.y -= dt * 42;
  const scene = SCENES[game.sceneIndex];
  const base = { found: game.found, diffs: game.diffs, hint: view.hint, wrong: view.wrong,
    particles: view.particles, floaters: view.floaters, reticle, reveal: view.reveal, t: shot ? 1200 : now };
  drawPanel(ctxL, scene, 'left', base);
  drawPanel(ctxR, scene, 'right', base);
  if (game.phase === 'playing' || game.phase === 'paused') updateHud();
  requestAnimationFrame(frame);
}

const startParam = Number(params.get('scene'));
if (shot) setupShot(shot);
else if (Number.isInteger(startParam) && startParam >= 1 && startParam <= SCENES.length) beginScene(startParam - 1);
else { beginScene(4); openMenu(); }
updateHud();
requestAnimationFrame(frame);
export { diffLabel };
