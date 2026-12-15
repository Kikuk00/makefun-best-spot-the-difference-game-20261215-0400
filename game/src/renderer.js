// renderer.js — draws one postcard panel (left original / right mutated) plus markers,
// particles, hint ring, wrong-click X, keyboard reticle and reveal rings.
import { PANEL_W, PANEL_H } from './scenes.js';
import { paintObject, paintCloud } from './painters.js';

function seededRand(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Apply this scene's difference mutations to a copy of the hero list for the right panel.
export function mutatedHeroes(scene) {
  const byIndex = new Map(scene.diffs.filter((d) => d.i !== undefined).map((d) => [d.i, d]));
  const out = [];
  scene.heroes.forEach((o, i) => {
    const d = byIndex.get(i);
    if (!d) { out.push(o); return; }
    if (d.type === 'missing') return;
    const m = { ...o };
    if (d.type === 'color') m.c = d.c;
    if (d.type === 'move') { m.x += d.dx; m.y += d.dy; }
    if (d.type === 'resize') m.s *= d.f;
    if (d.type === 'flip') m.flip = m.flip ? 0 : 1;
    if (d.type === 'pattern') m.v = d.v;
    out.push(m);
  });
  for (const d of scene.diffs) if (d.type === 'extra') out.push(d.o);
  return out;
}

function drawSky(c, scene, rand, t) {
  const g = c.createLinearGradient(0, 0, 0, PANEL_H);
  g.addColorStop(0, scene.sky[0]); g.addColorStop(0.62, scene.sky[1]); g.addColorStop(1, scene.ground);
  c.fillStyle = g; c.fillRect(0, 0, PANEL_W, PANEL_H);
  const night = scene.biome === 'city';
  if (night || scene.dusk || scene.biome === 'cove') {
    c.fillStyle = night ? 'rgba(255,255,255,0.9)' : scene.dusk ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.45)';
    for (let i = 0; i < 70; i++) {
      const x = rand() * PANEL_W, y = rand() * 230, r = 0.8 + rand() * 1.7;
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    }
  }
  const s = scene.sun;
  if (scene.biome === 'reef') {
    c.fillStyle = scene.dusk ? 'rgba(255,246,190,0.08)' : 'rgba(255,246,190,0.20)';
    for (let i = 0; i < 5; i++) {
      const x = 60 + i * 120 + Math.sin(t / 2400 + i) * 8;
      c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 46, 0); c.lineTo(x + 110, PANEL_H); c.lineTo(x + 30, PANEL_H); c.closePath(); c.fill();
    }
  } else {
    const glow = c.createRadialGradient(s.x, s.y, 4, s.x, s.y, s.r * 3.1);
    glow.addColorStop(0, 'rgba(255,226,150,0.75)'); glow.addColorStop(1, 'rgba(255,226,150,0)');
    c.fillStyle = glow; c.beginPath(); c.arc(s.x, s.y, s.r * 3.1, 0, Math.PI * 2); c.fill();
    c.fillStyle = s.c; c.beginPath(); c.arc(s.x, s.y, s.r, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(59,42,32,0.28)'; c.lineWidth = 2; c.stroke();
    if (s.moon) {
      c.fillStyle = 'rgba(0,0,0,0.10)';
      for (const [dx, dy, r] of [[-10, -6, 6], [8, 8, 8], [12, -12, 4.5]]) {
        c.beginPath(); c.arc(s.x + dx, s.y + dy, r, 0, Math.PI * 2); c.fill();
      }
    }
    const cloudColor = night ? 'rgba(70,90,130,0.55)' : scene.dusk ? 'rgba(96,72,120,0.5)' : 'rgba(255,255,255,0.88)';
    for (let i = 0; i < 6; i++) {
      const x = 40 + rand() * 520, y = 36 + rand() * 120, sc = 0.65 + rand() * 0.8;
      paintCloud(c, x, y, sc, cloudColor);
    }
  }
}

function drawDistance(c, scene, rand) {
  const hz = scene.horizon;
  if (scene.biome === 'city') {
    for (let x = -10; x < PANEL_W; x += 52 + rand() * 30) {
      const w = 44 + rand() * 34, hgt = 120 + rand() * 150;
      c.fillStyle = scene.far; c.fillRect(x, hz - hgt, w, hgt);
      c.fillStyle = 'rgba(255,224,138,0.85)';
      for (let wy = hz - hgt + 14; wy < hz - 16; wy += 22)
        for (let wx = x + 8; wx < x + w - 8; wx += 16)
          if (rand() > 0.45) c.fillRect(wx, wy, 7, 9);
    }
    return;
  }
  if (scene.biome === 'reef') {
    c.fillStyle = 'rgba(23,90,110,0.55)';
    for (let i = 0; i < 7; i++) {
      const x = rand() * PANEL_W, w = 70 + rand() * 90, hgt = 60 + rand() * 110;
      c.beginPath(); c.moveTo(x - w / 2, hz + 40); c.quadraticCurveTo(x, hz + 40 - hgt, x + w / 2, hz + 40); c.closePath(); c.fill();
    }
    return;
  }
  // Rolling hills / dunes / snowy peaks, two silhouette layers.
  for (const [color, lift, amp] of [[scene.far, 64, 46], [scene.mid, 26, 30]]) {
    c.fillStyle = color; c.globalAlpha = color === scene.far ? 0.75 : 0.9;
    c.beginPath(); c.moveTo(0, hz);
    let x = 0;
    while (x < PANEL_W) {
      const w = 90 + rand() * 110, peak = hz - lift - rand() * amp;
      c.quadraticCurveTo(x + w / 2, peak, x + w, hz - lift * 0.35 - rand() * 14);
      x += w;
    }
    c.lineTo(PANEL_W, hz); c.closePath(); c.fill(); c.globalAlpha = 1;
  }
  if (scene.biome === 'mountain' || scene.biome === 'snow') {
    c.fillStyle = 'rgba(255,255,255,0.9)';
    for (let i = 0; i < 5; i++) {
      const x = 50 + i * 125 + rand() * 40, y = hz - 96 - rand() * 30;
      c.beginPath(); c.moveTo(x - 26, y + 30); c.lineTo(x, y); c.lineTo(x + 26, y + 30);
      c.lineTo(x + 9, y + 22); c.lineTo(x, y + 30); c.lineTo(x - 10, y + 21); c.closePath(); c.fill();
    }
  }
}

function drawGround(c, scene, rand) {
  const hz = scene.horizon;
  const g = c.createLinearGradient(0, hz, 0, PANEL_H);
  g.addColorStop(0, scene.mid); g.addColorStop(1, scene.ground);
  c.fillStyle = g; c.fillRect(0, hz, PANEL_W, PANEL_H - hz);
  if (scene.water && scene.biome !== 'reef') {
    c.fillStyle = 'rgba(255,255,255,0.20)'; c.fillRect(0, hz, PANEL_W, 5);
    // Sun glitter path on the water.
    c.fillStyle = 'rgba(255,226,150,0.5)';
    for (let i = 0; i < 26; i++) {
      const y = hz + 12 + rand() * (PANEL_H - hz - 24);
      const spread = 14 + (y - hz) * 0.35;
      const x = scene.sun.x + (rand() - 0.5) * spread * 2;
      c.beginPath(); c.ellipse(x, y, 9 + rand() * 16, 2.2, 0, 0, Math.PI * 2); c.fill();
    }
  }
  if (!scene.water && scene.biome !== 'city') {
    c.fillStyle = scene.path; c.globalAlpha = 0.85;
    c.beginPath(); c.moveTo(258, hz + 6); c.lineTo(342, hz + 6); c.lineTo(430, PANEL_H); c.lineTo(170, PANEL_H); c.closePath(); c.fill();
    c.globalAlpha = 1;
    c.fillStyle = 'rgba(120,90,55,0.35)';
    for (let i = 0; i < 22; i++) {
      const y = hz + 14 + rand() * (PANEL_H - hz - 20), spread = 26 + (y - hz) * 0.55;
      c.beginPath(); c.ellipse(300 + (rand() - 0.5) * spread * 2, y, 4 + rand() * 7, 2.4, 0, 0, Math.PI * 2); c.fill();
    }
  }
  if (scene.biome === 'city') {
    c.fillStyle = 'rgba(255,255,255,0.16)'; c.fillRect(0, hz, PANEL_W, 4);
    c.fillStyle = scene.path;
    for (let x = 16; x < PANEL_W; x += 64) c.fillRect(x, 452, 34, 6);
    c.fillStyle = 'rgba(255,255,255,0.10)'; c.fillRect(0, 428, PANEL_W, 3);
  }
  if (scene.biome === 'market') {
    // Cobblestone plaza rows between the houses and the stalls.
    c.fillStyle = 'rgba(255,240,210,0.35)';
    for (let row = 0; row < 4; row++)
      for (let x = 24 + (row % 2) * 26; x < PANEL_W - 10; x += 52) {
        c.beginPath(); c.ellipse(x, hz + 26 + row * 34, 21, 8.5, 0, 0, Math.PI * 2); c.fill();
      }
    c.strokeStyle = 'rgba(59,42,32,0.5)'; c.lineWidth = 2;
    const bunt = ['#e63946', '#ffd93d', '#2a9d8f', '#f4845f', '#7209b7'];
    for (const y0 of [118, 168]) {
      c.beginPath(); c.moveTo(0, y0); c.quadraticCurveTo(300, y0 + 52, 600, y0); c.stroke();
      for (let i = 0; i < 15; i++) {
        const t = (i + 0.5) / 15, x = t * 600, y = y0 + 2 * t * (1 - t) * 52;
        c.fillStyle = bunt[i % 5];
        c.beginPath(); c.moveTo(x - 11, y); c.lineTo(x + 11, y); c.lineTo(x, y + 20); c.closePath(); c.fill();
      }
    }
  }
}

function drawScatter(c, scene, rand, t) {
  const hz = scene.horizon;
  const reef = scene.biome === 'reef';
  for (let i = 0; i < 64; i++) {
    const x = 14 + rand() * (PANEL_W - 28);
    const y = reef ? 60 + rand() * 400 : hz + 14 + rand() * (PANEL_H - hz - 22);
    const k = rand();
    if (reef) {
      c.strokeStyle = 'rgba(255,255,255,0.65)'; c.lineWidth = 1.6;
      c.beginPath(); c.arc(x, y - ((t / 40 + i * 37) % 46), 2 + rand() * 4, 0, Math.PI * 2); c.stroke();
    } else if (scene.water) {
      c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 2.2; c.lineCap = 'round';
      const w = 12 + rand() * 26;
      c.beginPath(); c.arc(x, y, w / 2, 0.25, Math.PI - 0.25); c.stroke();
    } else if (scene.biome === 'snow') {
      c.fillStyle = 'rgba(255,255,255,0.95)';
      c.beginPath(); c.arc(x, 20 + rand() * 440, 1.6 + rand() * 2.6, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(140,175,210,0.4)';
      c.beginPath(); c.ellipse(x, y, 6 + rand() * 10, 2.4, 0, 0, Math.PI * 2); c.fill();
    } else if (scene.biome === 'desert' || scene.biome === 'city') {
      c.fillStyle = scene.biome === 'city' ? 'rgba(255,255,255,0.13)' : 'rgba(150,100,45,0.4)';
      c.beginPath(); c.ellipse(x, y, 4 + rand() * 9, 2.2, 0, 0, Math.PI * 2); c.fill();
    } else if (k < 0.55) {
      c.strokeStyle = 'rgba(38,90,50,0.75)'; c.lineWidth = 2.2; c.lineCap = 'round';
      for (let b = -1; b <= 1; b++) {
        c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + b * 5, y - 9, x + b * 8, y - 14 - rand() * 6); c.stroke();
      }
    } else if (k < 0.8) {
      const cols = ['#ffffff', '#ffd93d', '#e56b8c', '#f4845f'];
      c.fillStyle = cols[Math.floor(rand() * 4)];
      for (let p = 0; p < 5; p++) {
        const a = p * Math.PI * 2 / 5;
        c.beginPath(); c.arc(x + Math.cos(a) * 4.4, y - 6 + Math.sin(a) * 4.4, 3.6, 0, Math.PI * 2); c.fill();
      }
      c.fillStyle = '#ffb703'; c.beginPath(); c.arc(x, y - 6, 2.8, 0, Math.PI * 2); c.fill();
    } else {
      c.fillStyle = 'rgba(110,95,80,0.55)';
      c.beginPath(); c.ellipse(x, y, 4 + rand() * 6, 2.8, 0, 0, Math.PI * 2); c.fill();
    }
  }
}

function drawFoundMarker(c, d, t, reveal) {
  const pulse = 1 + Math.sin(t / 260) * 0.045;
  const r = Math.min(d.r, 46) * pulse;
  c.save();
  c.strokeStyle = reveal ? '#e63946' : '#ffcf3f'; c.lineWidth = 5;
  if (reveal) c.setLineDash([9, 7]);
  c.shadowColor = reveal ? 'rgba(230,57,70,0.7)' : 'rgba(255,180,0,0.85)'; c.shadowBlur = 13;
  c.beginPath(); c.arc(d.cx, d.cy, r, 0, Math.PI * 2); c.stroke();
  c.shadowBlur = 0; c.strokeStyle = reveal ? '#ffffff' : '#2a9d8f'; c.lineWidth = 2.4;
  c.beginPath(); c.arc(d.cx, d.cy, r + 4.5, 0, Math.PI * 2); c.stroke();
  c.setLineDash([]);
  if (!reveal) {
    const bx = d.cx + r * 0.78, by = d.cy - r * 0.78;
    c.fillStyle = '#2a9d8f'; c.beginPath(); c.arc(bx, by, 13, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#ffffff'; c.lineWidth = 2.4; c.stroke();
    c.strokeStyle = '#ffffff'; c.lineWidth = 3.4; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(bx - 6, by); c.lineTo(bx - 1.5, by + 5); c.lineTo(bx + 6.5, by - 5.5); c.stroke();
  }
  c.restore();
}

// view: {found:Set, diffs, hint:{x,y,until}|null, wrong:{x,y,at,panel}|null, panel,
//        particles:[], floaters:[], reticle:{x,y,panel,visible}|null, reveal:boolean, t}
export function drawPanel(c, scene, side, view) {
  const rand = seededRand(scene.seed);
  c.clearRect(0, 0, PANEL_W, PANEL_H);
  c.save();
  c.beginPath(); c.roundRect(0, 0, PANEL_W, PANEL_H, 14); c.clip();
  drawSky(c, scene, rand, view.t);
  drawDistance(c, scene, rand);
  drawGround(c, scene, rand);
  drawScatter(c, scene, rand, view.t);
  const heroes = side === 'right' ? mutatedHeroes(scene) : scene.heroes;
  [...heroes].sort((a, b) => a.y - b.y).forEach((o) => paintObject(c, o));
  if (scene.dusk) {
    // Twilight wash over the whole postcard (both panels equally, markers drawn after).
    const wash = c.createLinearGradient(0, 0, 0, PANEL_H);
    wash.addColorStop(0, 'rgba(28,22,72,0.20)');
    wash.addColorStop(0.55, 'rgba(80,40,80,0.08)');
    wash.addColorStop(1, 'rgba(255,110,40,0.10)');
    c.fillStyle = wash; c.fillRect(0, 0, PANEL_W, PANEL_H);
  }
  // Foreground grass / sand fringe for depth.
  c.fillStyle = 'rgba(0,0,0,0.10)'; c.fillRect(0, PANEL_H - 12, PANEL_W, 12);
  const vg = c.createRadialGradient(300, 240, 260, 300, 250, 520);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(43,28,18,0.20)');
  c.fillStyle = vg; c.fillRect(0, 0, PANEL_W, PANEL_H);
  if (view.hint && view.t < view.hint.until) {
    const a = 0.55 + Math.sin(view.t / 150) * 0.3;
    c.save(); c.strokeStyle = `rgba(114,9,183,${a})`; c.lineWidth = 5; c.setLineDash([12, 9]);
    c.shadowColor = 'rgba(114,9,183,0.7)'; c.shadowBlur = 12;
    c.beginPath(); c.arc(view.hint.x, view.hint.y, 74, 0, Math.PI * 2); c.stroke(); c.restore();
  }
  for (const d of view.diffs) {
    if (view.found.has(d.idx)) drawFoundMarker(c, d, view.t, false);
    else if (view.reveal) drawFoundMarker(c, d, view.t, true);
  }
  if (view.wrong && view.wrong.panel === side && view.t - view.wrong.at < 650) {
    const { x, y } = view.wrong, k = 1 - (view.t - view.wrong.at) / 650;
    c.save(); c.globalAlpha = Math.min(1, k + 0.25); c.strokeStyle = '#e63946'; c.lineWidth = 7; c.lineCap = 'round';
    c.shadowColor = 'rgba(230,57,70,0.8)'; c.shadowBlur = 10;
    c.beginPath(); c.moveTo(x - 17, y - 17); c.lineTo(x + 17, y + 17);
    c.moveTo(x + 17, y - 17); c.lineTo(x - 17, y + 17); c.stroke(); c.restore();
  }
  for (const p of view.particles) {
    if (p.panel !== side) continue;
    c.save(); c.globalAlpha = Math.max(0, p.life); c.fillStyle = p.color;
    c.beginPath(); c.arc(p.x, p.y, p.r, 0, Math.PI * 2); c.fill(); c.restore();
  }
  for (const f of view.floaters) {
    if (f.panel !== side) continue;
    c.save(); c.globalAlpha = Math.max(0, f.life);
    c.font = '800 27px system-ui, sans-serif'; c.textAlign = 'center';
    c.lineWidth = 5; c.strokeStyle = 'rgba(43,28,18,0.75)';
    c.strokeText(f.text, f.x, f.y); c.fillStyle = f.color; c.fillText(f.text, f.x, f.y);
    c.restore();
  }
  if (view.reticle && view.reticle.visible && view.reticle.panel === side) {
    const { x, y } = view.reticle;
    c.save(); c.strokeStyle = '#ffffff'; c.lineWidth = 5;
    c.beginPath(); c.arc(x, y, 21, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = '#e63946'; c.lineWidth = 3;
    c.beginPath(); c.arc(x, y, 21, 0, Math.PI * 2); c.stroke();
    c.lineCap = 'round';
    for (const [dx, dy] of [[0, -30], [0, 30], [-30, 0], [30, 0]]) {
      c.beginPath(); c.moveTo(x + dx * 0.72, y + dy * 0.72); c.lineTo(x + dx, y + dy); c.stroke();
    }
    c.fillStyle = '#e63946'; c.beginPath(); c.arc(x, y, 3.4, 0, Math.PI * 2); c.fill();
    c.restore();
  }
  c.restore();
  c.strokeStyle = 'rgba(59,42,32,0.55)'; c.lineWidth = 3;
  c.beginPath(); c.roundRect(1.5, 1.5, PANEL_W - 3, PANEL_H - 3, 14); c.stroke();
}

export function drawThumbnail(c, scene, w, hgt) {
  c.save(); c.scale(w / PANEL_W, hgt / PANEL_H);
  drawPanel(c, scene, 'left', { found: new Set(), diffs: [], hint: null, wrong: null,
    particles: [], floaters: [], reticle: null, reveal: false, t: 0 });
  c.restore();
}
