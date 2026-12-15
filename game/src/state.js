// state.js — pure game rules: scene setup, marking, combo scoring, hints, stars.
import { SCENES, resolveDiffs, sceneTime } from './scenes.js';

export function createGame() {
  return {
    sceneIndex: 4, diffs: [], found: new Set(), timeLeft: 90, timeTotal: 90,
    score: 0, sceneScore: 0, combo: 0, bestCombo: 0, mistakes: 0, hintsLeft: 3,
    hintsUsed: 0, phase: 'menu', // menu | playing | paused | complete | timeup | winall
    best: loadBest(), lastGain: 0, timeBonus: 0, stars: 0,
  };
}

function loadBest() {
  try { return JSON.parse(localStorage.getItem('twin-postcards-best') || '{}'); }
  catch { return {}; }
}
export function saveBest(game) {
  try { localStorage.setItem('twin-postcards-best', JSON.stringify(game.best)); } catch { /* private mode */ }
}

export function startScene(game, index, keepScore = true) {
  game.sceneIndex = index;
  game.diffs = resolveDiffs(SCENES[index]);
  game.found = new Set();
  game.timeTotal = sceneTime(index);
  game.timeLeft = game.timeTotal;
  game.combo = 0; game.mistakes = 0; game.hintsLeft = 3; game.hintsUsed = 0;
  game.sceneScore = 0; game.timeBonus = 0; game.stars = 0; game.lastGain = 0;
  if (!keepScore) game.score = 0;
  game.phase = 'playing';
  return game;
}

export function remaining(game) { return game.diffs.length - game.found.size; }

// Mark a point on either panel. Returns {kind:'found',diff,gain} | {kind:'wrong'} | {kind:'already'}.
export function markAt(game, x, y) {
  let best = null, bestDist = Infinity;
  for (const d of game.diffs) {
    const spots = d.type === 'move' ? [[d.ax, d.ay], [d.bx, d.by], [d.cx, d.cy]] : [[d.cx, d.cy]];
    for (const [sx, sy] of spots) {
      const dist = Math.hypot(x - sx, y - sy);
      if (dist < bestDist) { bestDist = dist; best = d; }
    }
  }
  if (best && bestDist <= best.r) {
    if (game.found.has(best.idx)) return { kind: 'already', diff: best };
    game.found.add(best.idx);
    game.combo += 1;
    game.bestCombo = Math.max(game.bestCombo, game.combo);
    const gain = 100 + (game.combo - 1) * 50;
    game.lastGain = gain;
    game.score += gain; game.sceneScore += gain;
    if (remaining(game) === 0) finishScene(game);
    return { kind: 'found', diff: best, gain };
  }
  game.mistakes += 1;
  game.combo = 0;
  game.timeLeft = Math.max(0, game.timeLeft - 5);
  return { kind: 'wrong' };
}

export function finishScene(game) {
  game.timeBonus = Math.round(game.timeLeft) * 10;
  game.score += game.timeBonus; game.sceneScore += game.timeBonus;
  const flawless = game.mistakes === 0 && game.hintsUsed === 0;
  game.stars = flawless && game.timeLeft > game.timeTotal * 0.35 ? 3
    : (game.mistakes <= 2 && game.timeLeft > game.timeTotal * 0.15 ? 2 : 1);
  const prev = game.best[game.sceneIndex] || { stars: 0, score: 0 };
  game.best[game.sceneIndex] = {
    stars: Math.max(prev.stars, game.stars),
    score: Math.max(prev.score, game.sceneScore),
  };
  saveBest(game);
  game.phase = game.sceneIndex === SCENES.length - 1 ? 'winall' : 'complete';
}

export function useHint(game) {
  if (game.hintsLeft <= 0 || remaining(game) === 0) return null;
  const open = game.diffs.filter((d) => !game.found.has(d.idx));
  const d = open[Math.floor(Math.random() * open.length)];
  game.hintsLeft -= 1; game.hintsUsed += 1;
  game.score = Math.max(0, game.score - 75);
  game.sceneScore = Math.max(0, game.sceneScore - 75);
  // Ring centre is offset from the true spot so the hint narrows the search, not solves it.
  const a = Math.random() * Math.PI * 2, off = 26 + Math.random() * 22;
  return { x: clamp(d.cx + Math.cos(a) * off, 76, 524), y: clamp(d.cy + Math.sin(a) * off, 76, 424) };
}

export function tickClock(game, dtSeconds) {
  if (game.phase !== 'playing') return false;
  game.timeLeft -= dtSeconds;
  if (game.timeLeft <= 0) { game.timeLeft = 0; game.phase = 'timeup'; return true; }
  return false;
}

function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
