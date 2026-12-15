// input.js — pointer marking on either panel + full keyboard play with a visible reticle.
import { PANEL_W, PANEL_H } from './scenes.js';

export function attachPanelInput(canvas, panel, onMark) {
  canvas.addEventListener('pointerdown', (ev) => {
    const rect = canvas.getBoundingClientRect();
    const x = (ev.clientX - rect.left) / rect.width * PANEL_W;
    const y = (ev.clientY - rect.top) / rect.height * PANEL_H;
    onMark(x, y, panel);
  });
}

// Reticle lives in panel coordinates; arrows/WASD move it, crossing the seam switches panel.
export function createReticle() {
  return { x: 300, y: 250, panel: 'left', visible: false };
}

export function moveReticle(reticle, dx, dy) {
  reticle.visible = true;
  reticle.x += dx; reticle.y += dy;
  if (reticle.x > PANEL_W && reticle.panel === 'left') { reticle.panel = 'right'; reticle.x -= PANEL_W; }
  if (reticle.x < 0 && reticle.panel === 'right') { reticle.panel = 'left'; reticle.x += PANEL_W; }
  reticle.x = Math.max(8, Math.min(PANEL_W - 8, reticle.x));
  reticle.y = Math.max(8, Math.min(PANEL_H - 8, reticle.y));
}

export function attachKeyboard(handlers) {
  window.addEventListener('keydown', (ev) => {
    const key = ev.key.toLowerCase();
    const step = ev.shiftKey ? 42 : 20;
    if (key === 'arrowleft' || key === 'a') { handlers.move(-step, 0); ev.preventDefault(); }
    else if (key === 'arrowright' || key === 'd') { handlers.move(step, 0); ev.preventDefault(); }
    else if (key === 'arrowup' || key === 'w') { handlers.move(0, -step); ev.preventDefault(); }
    else if (key === 'arrowdown' || key === 's') { handlers.move(0, step); ev.preventDefault(); }
    else if (key === 'enter' || key === ' ') { handlers.mark(); ev.preventDefault(); }
    else if (key === 'h') handlers.hint();
    else if (key === 'p' || key === 'escape') handlers.pause();
    else if (key === 'm') handlers.mute();
    else if (key === 'r') handlers.restart();
    else if (key === '?') handlers.help();
  });
}
