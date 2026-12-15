// painters.js — one small painter per object kind. Origin is the object's base centre,
// y grows downward, so painters draw upward into negative y. All art is procedural canvas.
const INK = 'rgba(59,42,32,0.45)';
function rr(c, x, y, w, h, r) {
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r); c.closePath();
}
function ell(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); }
function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); }
function tri(c, x1, y1, x2, y2, x3, y3) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath(); }
function fillStroke(c, color) { c.fillStyle = color; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.6; c.stroke(); }
function shade(c, x, y, w, h) { c.fillStyle = 'rgba(0,0,0,0.10)'; c.fillRect(x, y, w, h); }
function glow(c, x, y, r, color) {
  const g = c.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, 'rgba(255,220,120,0)');
  c.fillStyle = g; circ(c, x, y, r); c.fill();
}

function paintHouse(c, o) {
  rr(c, -42, -62, 84, 62, 3); fillStroke(c, o.c); shade(c, 18, -62, 24, 62);
  tri(c, -50, -60, 50, -60, 0, -98); fillStroke(c, '#a44a3f');
  c.strokeStyle = 'rgba(0,0,0,0.18)'; c.lineWidth = 1.4;
  for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 13, -62); c.lineTo(i * 4, -94); c.stroke(); }
  rr(c, 24, -92, 12, 22, 2); fillStroke(c, '#8d6e63');
  c.fillStyle = 'rgba(255,255,255,0.75)'; ell(c, 34, -100, 7, 5); c.fill(); ell(c, 42, -108, 9, 6); c.fill();
  rr(c, -11, -38, 22, 38, 8); fillStroke(c, '#7d5636'); circ(c, 6, -19, 2.4); fillStroke(c, '#ffd93d');
  const win = o.v ? '#ffe08a' : '#5a7d8a';
  for (const wx of [-32, 20]) {
    rr(c, wx, -52, 15, 17, 2); fillStroke(c, win);
    c.strokeStyle = INK; c.beginPath(); c.moveTo(wx + 7.5, -52); c.lineTo(wx + 7.5, -35);
    c.moveTo(wx, -43.5); c.lineTo(wx + 15, -43.5); c.stroke();
    c.fillStyle = '#c65b4e'; c.fillRect(wx - 2, -34, 19, 4);
  }
  c.fillStyle = 'rgba(0,0,0,0.14)'; ell(c, 0, 2, 48, 6); c.fill();
}
function paintBuilding(c, o) {
  rr(c, -38, -150, 76, 150, 4); fillStroke(c, o.c); shade(c, 14, -150, 24, 150);
  c.fillStyle = 'rgba(0,0,0,0.22)'; c.fillRect(-38, -150, 76, 8);
  for (let row = 0; row < 5; row++) for (let colI = 0; colI < 3; colI++) {
    const lit = o.v ? ((row * 3 + colI) % 2 === 0) : ((row + colI) % 3 === 0);
    rr(c, -28 + colI * 22, -134 + row * 26, 14, 17, 2); fillStroke(c, lit ? '#ffe08a' : '#33415e');
  }
  rr(c, -10, -30, 20, 30, 3); fillStroke(c, '#2b2d42');
  c.fillStyle = 'rgba(0,0,0,0.2)'; ell(c, 0, 2, 44, 6); c.fill();
}
function paintTree(c, o) {
  c.fillStyle = '#7d5636'; rr(c, -6, -42, 12, 42, 4); c.fill(); c.strokeStyle = INK; c.stroke();
  c.strokeStyle = '#7d5636'; c.lineWidth = 6; c.lineCap = 'round';
  c.beginPath(); c.moveTo(0, -38); c.lineTo(-22, -62); c.moveTo(0, -42); c.lineTo(24, -66); c.stroke();
  for (const [x, y, r] of [[-26, -72, 27], [26, -74, 28], [0, -96, 34], [-8, -64, 26], [14, -60, 24]]) {
    circ(c, x, y, r); fillStroke(c, o.c);
  }
  c.fillStyle = 'rgba(255,255,255,0.16)'; ell(c, -14, -92, 22, 13); c.fill();
  if (o.v) { c.fillStyle = '#e63946'; for (const [x, y] of [[-28, -66], [8, -104], [30, -70], [-4, -78], [18, -90]]) { circ(c, x, y, 4.5); c.fill(); } }
  c.fillStyle = 'rgba(0,0,0,0.14)'; ell(c, 0, 2, 36, 6); c.fill();
}
function paintPine(c, o) {
  c.fillStyle = '#6d4c2f'; rr(c, -5, -26, 10, 26, 3); c.fill();
  for (let i = 0; i < 3; i++) {
    const w = 44 - i * 10, y = -22 - i * 34;
    tri(c, -w, y, w, y, 0, y - 46); fillStroke(c, o.c);
    c.fillStyle = 'rgba(255,255,255,0.14)'; tri(c, 0, y - 46, w * 0.55, y, 0, y); c.fill();
  }
  c.fillStyle = '#ffd93d'; circ(c, 0, -128, 4); c.fill();
  c.fillStyle = 'rgba(0,0,0,0.14)'; ell(c, 0, 2, 34, 6); c.fill();
}
function paintPalm(c, o) {
  c.strokeStyle = '#9a6a44'; c.lineWidth = 9; c.lineCap = 'round';
  c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(10, -60, 26, -104); c.stroke();
  c.strokeStyle = 'rgba(0,0,0,0.2)'; c.lineWidth = 2;
  for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(2 + i * 4, -i * 22); c.lineTo(12 + i * 4, -i * 22 - 4); c.stroke(); }
  c.strokeStyle = o.c; c.lineWidth = 7;
  for (const a of [-2.7, -2.1, -1.5, -0.9, -0.3]) {
    c.beginPath(); c.moveTo(26, -106);
    c.quadraticCurveTo(26 + Math.cos(a) * 42, -106 + Math.sin(a) * 42 - 12, 26 + Math.cos(a) * 62, -106 + Math.sin(a) * 62 + 16);
    c.stroke();
  }
  c.fillStyle = '#7d5636'; circ(c, 20, -100, 6); c.fill(); circ(c, 32, -98, 6); c.fill();
  c.fillStyle = 'rgba(0,0,0,0.14)'; ell(c, 0, 2, 34, 6); c.fill();
}
function paintBoat(c, o) {
  c.strokeStyle = '#6d4c2f'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -14); c.lineTo(0, -96); c.stroke();
  tri(c, 3, -94, 3, -26, 44, -26); fillStroke(c, '#fff8e7');
  tri(c, -3, -86, -3, -26, -34, -26); fillStroke(c, '#f2e3c6');
  if (o.v) { c.fillStyle = o.c; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(3, -82 + i * 18); c.lineTo(3 + 30 - i * 8, -26 + i * 2); c.lineTo(3, -70 + i * 18); c.closePath(); c.fill(); } }
  tri(c, 0, -96, 20, -90, 0, -84); fillStroke(c, '#e63946');
  c.beginPath(); c.moveTo(-52, -22); c.lineTo(52, -22); c.lineTo(38, 4); c.lineTo(-36, 4); c.closePath(); fillStroke(c, o.c);
  c.fillStyle = 'rgba(255,255,255,0.85)'; c.fillRect(-52, -22, 104, 6);
  c.fillStyle = 'rgba(0,0,0,0.16)'; c.fillRect(10, -16, 32, 18);
  for (const px of [-28, 0, 28]) { circ(c, px, -9, 5); fillStroke(c, '#f2e3c6'); }
  c.strokeStyle = 'rgba(255,255,255,0.65)'; c.lineWidth = 2.4;
  for (const [x, w] of [[-48, 34], [8, 44], [-14, 26]]) { c.beginPath(); c.arc(x, 10, w / 2, 0.15, Math.PI - 0.15); c.stroke(); }
}
function paintLamp(c, o) {
  c.fillStyle = '#37505c'; rr(c, -3, -78, 6, 78, 3); c.fill();
  ell(c, 0, 0, 13, 4); fillStroke(c, '#2b3a44');
  if (o.v) glow(c, 0, -88, 42, 'rgba(255,224,138,0.75)');
  rr(c, -10, -100, 20, 24, 5); fillStroke(c, o.v ? '#ffe08a' : '#9fb6c3');
  tri(c, -14, -100, 14, -100, 0, -114); fillStroke(c, '#2b3a44');
  c.fillStyle = 'rgba(0,0,0,0.14)'; ell(c, 0, 3, 18, 4); c.fill();
}
function paintStall(c, o) {
  c.fillStyle = '#8a5a3b'; c.fillRect(-46, -44, 7, 44); c.fillRect(39, -44, 7, 44);
  rr(c, -50, -46, 100, 30, 3); fillStroke(c, '#a9744f');
  c.strokeStyle = 'rgba(0,0,0,0.2)'; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 14, -46); c.lineTo(i * 14, -16); c.stroke(); }
  const goods = ['#e63946', '#ffd93d', '#74c69d', '#f4845f', '#e56b8c'];
  for (let i = 0; i < 5; i++) { circ(c, -36 + i * 18, -52, 8); fillStroke(c, goods[i]); circ(c, -30 + i * 18, -60, 7); fillStroke(c, goods[(i + 2) % 5]); }
  for (let i = 0; i < 6; i++) {
    c.fillStyle = (i % 2 === 0) === Boolean(o.v) ? o.c : '#fff8e7';
    c.beginPath(); c.moveTo(-58 + i * 19.3, -92); c.lineTo(-38.7 + i * 19.3, -92);
    c.lineTo(-34 + i * 19.3, -68); c.arc(-48.3 + i * 19.3, -68, 9.6, 0, Math.PI); c.closePath(); c.fill();
    c.strokeStyle = INK; c.lineWidth = 1.2; c.stroke();
  }
  c.fillStyle = 'rgba(0,0,0,0.14)'; ell(c, 0, 3, 54, 6); c.fill();
}
function paintTent(c, o) {
  tri(c, -52, 0, 52, 0, 0, -72); fillStroke(c, o.c);
  tri(c, 0, -72, 52, 0, 12, 0); c.fillStyle = 'rgba(0,0,0,0.14)'; c.fill();
  tri(c, -16, 0, 16, 0, 0, -44); fillStroke(c, '#5a4632');
  if (o.v) { c.strokeStyle = '#fff8e7'; c.lineWidth = 4; c.beginPath(); c.moveTo(-34, -24); c.lineTo(34, -24); c.stroke();
    c.fillStyle = '#ffd93d'; for (const x of [-24, 0, 24]) { circ(c, x, -24, 4); c.fill(); } }
  tri(c, 0, -72, 22, -66, 0, -60); fillStroke(c, '#ffd93d');
  c.fillStyle = 'rgba(0,0,0,0.14)'; ell(c, 0, 3, 54, 6); c.fill();
}
function paintUmbrella(c, o) {
  c.strokeStyle = '#8a5a3b'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -78); c.stroke();
  for (let i = 0; i < 6; i++) {
    c.fillStyle = (i % 2 === 0) === Boolean(o.v) ? o.c : '#fff8e7';
    c.beginPath(); c.moveTo(0, -104); c.arc(0, -78, 58, Math.PI + i * Math.PI / 6, Math.PI + (i + 1) * Math.PI / 6); c.closePath(); c.fill();
    c.strokeStyle = INK; c.lineWidth = 1.2; c.stroke();
  }
  circ(c, 0, -106, 4); fillStroke(c, '#ffd93d');
}
function paintTable(c, o) {
  c.fillStyle = '#8a5a3b'; c.fillRect(-42, -34, 6, 34); c.fillRect(36, -34, 6, 34);
  rr(c, -52, -44, 104, 12, 5); fillStroke(c, o.c);
  c.fillStyle = 'rgba(0,0,0,0.08)'; c.fillRect(-52, -36, 104, 4);
  if (o.v) {
    ell(c, -22, -52, 14, 10); fillStroke(c, '#e56b8c');
    c.strokeStyle = '#c44a74'; c.lineWidth = 3.4; c.beginPath(); c.arc(-8, -52, 7, -1.2, 1.2); c.stroke();
    tri(c, -36, -54, -48, -60, -35, -46); fillStroke(c, '#e56b8c');
    circ(c, -22, -64, 4); fillStroke(c, '#ffd93d');
    rr(c, 8, -62, 26, 18, 3); fillStroke(c, '#fff8e7');
    c.fillStyle = '#f4845f'; c.fillRect(8, -56, 26, 5); c.fillStyle = '#e63946'; circ(c, 21, -66, 5); c.fill();
  } else {
    rr(c, -30, -56, 16, 12, 3); fillStroke(c, '#4a90d9'); rr(c, 14, -56, 16, 12, 3); fillStroke(c, '#74c69d');
  }
  c.fillStyle = 'rgba(0,0,0,0.14)'; ell(c, 0, 3, 52, 6); c.fill();
}
function paintLighthouse(c, o) {
  if (o.v) { c.fillStyle = 'rgba(255,240,170,0.4)'; tri(c, -6, -138, -150, -168, -150, -104); c.fill();
    tri(c, 6, -138, 150, -168, 150, -104); c.fill(); }
  c.beginPath(); c.moveTo(-24, 0); c.lineTo(-16, -118); c.lineTo(16, -118); c.lineTo(24, 0); c.closePath(); fillStroke(c, '#fff8e7');
  c.save(); c.beginPath(); c.moveTo(-24, 0); c.lineTo(-16, -118); c.lineTo(16, -118); c.lineTo(24, 0); c.closePath(); c.clip();
  c.fillStyle = o.c; c.fillRect(-26, -96, 52, 24); c.fillRect(-26, -48, 52, 24);
  shade(c, 6, -118, 20, 118); c.restore();
  rr(c, -8, -34, 16, 34, 7); fillStroke(c, '#5a4632');
  rr(c, -14, -140, 28, 24, 3); fillStroke(c, o.v ? '#ffe08a' : '#9fb6c3');
  tri(c, -19, -140, 19, -140, 0, -160); fillStroke(c, '#37505c');
  c.fillStyle = 'rgba(0,0,0,0.16)'; ell(c, 0, 3, 34, 6); c.fill();
}
function paintWindmill(c, o) {
  c.beginPath(); c.moveTo(-26, 0); c.lineTo(-15, -92); c.lineTo(15, -92); c.lineTo(26, 0); c.closePath(); fillStroke(c, o.c);
  shade(c, 4, -92, 22, 92);
  rr(c, -9, -34, 18, 34, 7); fillStroke(c, '#7d5636');
  rr(c, -8, -72, 16, 16, 2); fillStroke(c, '#ffe08a');
  const a0 = o.v ? Math.PI / 4 : 0.12;
  c.strokeStyle = '#8a5a3b'; c.lineWidth = 4; c.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const a = a0 + i * Math.PI / 2, x = Math.cos(a) * 52, y = -104 + Math.sin(a) * 52;
    c.beginPath(); c.moveTo(0, -104); c.lineTo(x, y); c.stroke();
    c.save(); c.translate(x * 0.72, -104 + (y + 104) * 0.72); c.rotate(a + Math.PI / 2);
    rr(c, -3, -24, 20, 44, 2); fillStroke(c, '#f2e3c6'); c.restore();
  }
  circ(c, 0, -104, 7); fillStroke(c, '#a44a3f');
  c.fillStyle = 'rgba(0,0,0,0.14)'; ell(c, 0, 3, 34, 6); c.fill();
}
function paintFish(c, o) {
  ell(c, 0, 0, 30, 16); fillStroke(c, o.c);
  tri(c, -26, 0, -46, -15, -46, 15); fillStroke(c, o.c);
  tri(c, -4, -13, 10, -26, 14, -11); fillStroke(c, o.c);
  if (o.v) { c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 5;
    for (const x of [-12, 2, 16]) { c.beginPath(); c.moveTo(x, -13); c.quadraticCurveTo(x + 5, 0, x, 13); c.stroke(); } }
  circ(c, 17, -4, 4); fillStroke(c, '#ffffff'); circ(c, 18, -4, 2); c.fillStyle = '#2b2118'; c.fill();
  c.strokeStyle = INK; c.lineWidth = 1.6; c.beginPath(); c.arc(24, 4, 5, 0.4, 2.2); c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.5)'; for (const [x, y, r] of [[38, -18, 3.4], [46, -28, 2.4]]) { circ(c, x, y, r); c.fill(); }
}
function paintCoral(c, o) {
  c.strokeStyle = o.c; c.lineCap = 'round';
  const branch = (x, y, a, len, w, depth) => {
    const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
    c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke();
    circ(c, x2, y2, w * 0.62); c.fillStyle = o.c; c.fill();
    if (depth > 0) { branch(x2, y2, a - 0.55, len * 0.72, w * 0.72, depth - 1); branch(x2, y2, a + 0.5, len * 0.7, w * 0.72, depth - 1); }
  };
  branch(0, 0, -Math.PI / 2, 34, 11, 2); branch(-14, 0, -Math.PI / 2 - 0.4, 26, 9, 2); branch(15, 0, -Math.PI / 2 + 0.42, 27, 9, 2);
  if (o.v) { c.fillStyle = '#ffd93d'; for (const [x, y] of [[-24, -38], [0, -66], [26, -40], [-8, -50], [14, -56]]) { circ(c, x, y, 4); c.fill(); } }
  c.fillStyle = 'rgba(0,0,0,0.12)'; ell(c, 0, 3, 36, 5); c.fill();
}
function paintSeaweed(c, o) {
  c.strokeStyle = o.c; c.lineCap = 'round';
  for (const [dx, hgt, sway] of [[-16, 62, 12], [0, 84, -14], [16, 56, 10]]) {
    c.lineWidth = 8; c.beginPath(); c.moveTo(dx, 0);
    c.bezierCurveTo(dx + sway, -hgt * 0.35, dx - sway, -hgt * 0.7, dx + sway * 0.6, -hgt); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.25)'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(dx - 2, -4); c.bezierCurveTo(dx + sway - 2, -hgt * 0.35, dx - sway - 2, -hgt * 0.7, dx + sway * 0.6 - 2, -hgt + 4); c.stroke();
    c.strokeStyle = o.c;
  }
}
function paintBird(c, o) {
  ell(c, 0, 0, 17, 11); fillStroke(c, o.c);
  circ(c, 15, -8, 8.5); fillStroke(c, o.c);
  tri(c, 22, -9, 33, -6, 22, -3); fillStroke(c, '#f4a261');
  circ(c, 17, -10, 2); c.fillStyle = '#2b2118'; c.fill();
  c.beginPath(); c.moveTo(-6, -4); c.quadraticCurveTo(-26, -22, -38, -10);
  c.quadraticCurveTo(-22, -2, -6, 4); c.closePath(); fillStroke(c, o.c);
  shade(c, -16, -2, 30, 10);
  tri(c, -15, 2, -30, 10, -14, 10); fillStroke(c, o.c);
}
function paintCat(c, o) {
  ell(c, 0, -14, 22, 15); fillStroke(c, o.c);
  circ(c, 18, -28, 13); fillStroke(c, o.c);
  tri(c, 8, -38, 11, -50, 17, -40); fillStroke(c, o.c);
  tri(c, 20, -40, 27, -50, 29, -37); fillStroke(c, o.c);
  c.fillStyle = '#f4a7c3'; tri(c, 11, -40, 12, -46, 15, -40); c.fill(); tri(c, 23, -40, 26, -46, 27, -39); c.fill();
  circ(c, 14, -29, 2.2); c.fillStyle = '#2b2118'; c.fill(); circ(c, 23, -29, 2.2); c.fill();
  c.strokeStyle = INK; c.lineWidth = 1.4; c.beginPath(); c.arc(19, -23, 4, 0.2, Math.PI - 0.2); c.stroke();
  c.strokeStyle = o.c; c.lineWidth = 6; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-20, -18); c.quadraticCurveTo(-38, -30, -34, -48); c.stroke();
  c.fillStyle = o.c; rr(c, -16, -10, 8, 10, 3); c.fill(); rr(c, 8, -10, 8, 10, 3); c.fill();
  c.strokeStyle = 'rgba(0,0,0,0.2)'; c.lineWidth = 3;
  for (const x of [-8, 2]) { c.beginPath(); c.moveTo(x, -27); c.lineTo(x, -16); c.stroke(); }
  c.fillStyle = 'rgba(0,0,0,0.14)'; ell(c, 0, 2, 26, 5); c.fill();
}
function paintDuck(c, o) {
  ell(c, 0, -12, 22, 14); fillStroke(c, o.c);
  circ(c, 17, -26, 10); fillStroke(c, o.c);
  ell(c, 29, -24, 8, 4.5); fillStroke(c, '#f4a261');
  circ(c, 19, -29, 2.2); c.fillStyle = '#2b2118'; c.fill();
  c.beginPath(); c.moveTo(-8, -16); c.quadraticCurveTo(4, -26, 12, -14); c.quadraticCurveTo(2, -6, -8, -16); c.closePath();
  fillStroke(c, 'rgba(0,0,0,0.08)');
  tri(c, -19, -16, -32, -24, -20, -8); fillStroke(c, o.c);
  c.strokeStyle = 'rgba(120,160,190,0.7)'; c.lineWidth = 2.2;
  c.beginPath(); c.arc(0, 3, 26, 0.2, Math.PI - 0.2); c.stroke();
}
function paintSheep(c, o) {
  c.fillStyle = '#5a4632'; c.fillRect(-18, -16, 6, 16); c.fillRect(12, -16, 6, 16);
  for (const [x, y, r] of [[-20, -30, 16], [0, -38, 19], [20, -30, 16], [-8, -22, 15], [12, -22, 15]]) { circ(c, x, y, r); fillStroke(c, o.c); }
  ell(c, 34, -32, 11, 13); fillStroke(c, '#5a4632');
  ell(c, 26, -42, 7, 4); fillStroke(c, '#5a4632');
  circ(c, 37, -35, 2.2); c.fillStyle = '#ffffff'; c.fill();
  c.fillStyle = 'rgba(0,0,0,0.14)'; ell(c, 0, 2, 34, 5); c.fill();
}
function paintCamel(c, o) {
  c.fillStyle = o.c; c.fillRect(-26, -34, 7, 34); c.fillRect(18, -34, 7, 34);
  ell(c, 0, -48, 36, 19); fillStroke(c, o.c);
  ell(c, -12, -66, 15, 13); fillStroke(c, o.c); ell(c, 14, -64, 13, 11); fillStroke(c, o.c);
  rr(c, -14, -72, 30, 16, 4); fillStroke(c, '#c65b4e');
  c.strokeStyle = o.c; c.lineWidth = 13; c.lineCap = 'round';
  c.beginPath(); c.moveTo(30, -56); c.quadraticCurveTo(46, -78, 48, -94); c.stroke();
  ell(c, 54, -96, 13, 9); fillStroke(c, o.c);
  circ(c, 56, -99, 2.2); c.fillStyle = '#2b2118'; c.fill();
  c.strokeStyle = '#9a6a44'; c.lineWidth = 4; c.beginPath(); c.moveTo(-34, -52); c.quadraticCurveTo(-44, -34, -40, -20); c.stroke();
  c.fillStyle = 'rgba(0,0,0,0.14)'; ell(c, 0, 2, 42, 6); c.fill();
}
function paintTurtle(c, o) {
  ell(c, -26, 8, 13, 7); fillStroke(c, '#74c69d'); ell(c, 22, 10, 13, 7); fillStroke(c, '#74c69d');
  ell(c, 0, 0, 38, 25); fillStroke(c, o.c);
  ell(c, 0, -3, 28, 18); fillStroke(c, '#95d5b2');
  c.strokeStyle = 'rgba(45,106,79,0.55)'; c.lineWidth = 2;
  for (const x of [-16, 0, 16]) { c.beginPath(); c.moveTo(x, -20); c.lineTo(x, 14); c.stroke(); }
  c.beginPath(); c.moveTo(-27, -4); c.lineTo(27, -4); c.stroke();
  circ(c, 42, -6, 11); fillStroke(c, '#74c69d');
  circ(c, 45, -9, 2.4); c.fillStyle = '#2b2118'; c.fill();
  c.strokeStyle = INK; c.beginPath(); c.arc(46, -1, 4.5, 0.3, 2); c.stroke();
}
function paintCrab(c, o) {
  ell(c, 0, -14, 24, 15); fillStroke(c, o.c);
  circ(c, -30, -30, 11); fillStroke(c, o.c); circ(c, 30, -30, 11); fillStroke(c, o.c);
  tri(c, -38, -36, -26, -30, -36, -22); fillStroke(c, '#fff8e7');
  tri(c, 38, -36, 26, -30, 36, -22); fillStroke(c, '#fff8e7');
  c.strokeStyle = o.c; c.lineWidth = 4.4; c.lineCap = 'round';
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
    c.beginPath(); c.moveTo(s * 20, -8 + i * 3); c.lineTo(s * (34 + i * 3), 2); c.stroke();
  }
  c.strokeStyle = INK; c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(-7, -26); c.lineTo(-8, -36); c.moveTo(7, -26); c.lineTo(8, -36); c.stroke();
  circ(c, -8, -38, 4); fillStroke(c, '#ffffff'); circ(c, 8, -38, 4); fillStroke(c, '#ffffff');
  circ(c, -8, -38, 1.8); c.fillStyle = '#2b2118'; c.fill(); circ(c, 8, -38, 1.8); c.fill();
}
function paintSnowman(c, o) {
  circ(c, 0, -20, 24); fillStroke(c, o.c); circ(c, 0, -56, 17); fillStroke(c, o.c);
  shade(c, 8, -72, 14, 66);
  c.fillStyle = '#2b2118'; circ(c, -6, -60, 2.2); c.fill(); circ(c, 6, -60, 2.2); c.fill();
  tri(c, 0, -55, 20, -51, 0, -49); fillStroke(c, '#f4845f');
  c.strokeStyle = '#7d5636'; c.lineWidth = 4; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-20, -34); c.lineTo(-42, -52); c.moveTo(20, -34); c.lineTo(42, -48); c.stroke();
  rr(c, -15, -46, 30, 9, 4); fillStroke(c, o.v ? '#e63946' : '#2a9d8f');
  rr(c, 6, -40, 9, 20, 3); fillStroke(c, o.v ? '#e63946' : '#2a9d8f');
  c.fillStyle = '#2b2118'; circ(c, 0, -26, 2.6); c.fill(); circ(c, 0, -15, 2.6); c.fill();
  rr(c, -13, -82, 26, 6, 3); fillStroke(c, '#37505c'); rr(c, -9, -98, 18, 17, 3); fillStroke(c, '#37505c');
  c.fillStyle = 'rgba(90,130,170,0.25)'; ell(c, 0, 3, 30, 5); c.fill();
}
function paintCactus(c, o) {
  rr(c, -11, -84, 22, 84, 11); fillStroke(c, o.c);
  rr(c, -34, -62, 13, 34, 6); fillStroke(c, o.c); rr(c, -34, -36, 24, 12, 6); fillStroke(c, o.c);
  rr(c, 21, -72, 13, 38, 6); fillStroke(c, o.c); rr(c, 10, -42, 24, 12, 6); fillStroke(c, o.c);
  c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 2;
  for (const x of [-5, 4]) { c.beginPath(); c.moveTo(x, -78); c.lineTo(x, -8); c.stroke(); }
  if (o.v) { for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5; ell(c, Math.cos(a) * 8, -90 + Math.sin(a) * 8, 6, 6); fillStroke(c, '#e56b8c'); } circ(c, 0, -90, 4.5); fillStroke(c, '#ffd93d'); }
  c.fillStyle = 'rgba(0,0,0,0.14)'; ell(c, 0, 3, 30, 5); c.fill();
}
function paintFlowers(c, o) {
  c.strokeStyle = '#40916c'; c.lineWidth = 3; c.lineCap = 'round';
  const spots = o.v === 2 ? [[-22, -22], [0, -32], [22, -22]] : [[-26, -20], [-9, -34], [9, -26], [26, -36], [0, -16]];
  for (const [x, y] of spots) { c.beginPath(); c.moveTo(x * 0.5, 0); c.quadraticCurveTo(x, y / 2, x, y); c.stroke();
    ell(c, x * 0.7, y / 2, 7, 3.4); c.fillStyle = '#52b788'; c.fill(); }
  for (const [x, y] of spots) {
    for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5 - Math.PI / 2; ell(c, x + Math.cos(a) * 7, y + Math.sin(a) * 7, 6, 6); fillStroke(c, o.c); }
    circ(c, x, y, 4.6); fillStroke(c, '#ffd93d');
  }
}
function paintBush(c, o) {
  for (const [x, y, r] of [[-24, -16, 19], [0, -26, 24], [24, -16, 19], [-8, -12, 18], [12, -12, 17]]) { circ(c, x, y, r); fillStroke(c, o.c); }
  c.fillStyle = 'rgba(255,255,255,0.16)'; ell(c, -10, -34, 18, 9); c.fill();
  if (o.v) { c.fillStyle = '#e63946'; for (const [x, y] of [[-24, -22], [2, -36], [24, -20], [-4, -16]]) { circ(c, x, y, 4.2); c.fill(); } }
  c.fillStyle = 'rgba(0,0,0,0.13)'; ell(c, 0, 3, 38, 5); c.fill();
}
function paintFence(c, o) {
  c.fillStyle = o.c;
  for (let i = 0; i < 5; i++) { const x = -44 + i * 22; rr(c, x, -42, 11, 42, 2); c.fill(); tri(c, x, -42, x + 11, -42, x + 5.5, -52); c.fill();
    c.strokeStyle = INK; c.lineWidth = 1.2; c.stroke(); }
  c.fillStyle = o.c; c.fillRect(-48, -34, 96, 7); c.fillRect(-48, -16, 96, 7);
  c.strokeStyle = INK; c.strokeRect(-48, -34, 96, 7); c.strokeRect(-48, -16, 96, 7);
  shade(c, -48, -13, 96, 3);
}
function paintSign(c, o) {
  c.fillStyle = '#7d5636'; rr(c, -4, -58, 8, 58, 3); c.fill();
  rr(c, -30, -84, 60, 30, 5); fillStroke(c, o.c);
  if (o.v) { c.fillStyle = '#ffd93d'; circ(c, -16, -69, 8); c.fill();
    c.strokeStyle = '#fff8e7'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-2, -69); c.lineTo(18, -69); c.moveTo(10, -77); c.lineTo(19, -69); c.lineTo(10, -61); c.stroke(); }
  else { c.strokeStyle = '#fff8e7'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-18, -76); c.lineTo(16, -76); c.moveTo(-18, -64); c.lineTo(8, -64); c.stroke(); }
  c.fillStyle = 'rgba(0,0,0,0.14)'; ell(c, 0, 3, 24, 4); c.fill();
}
function paintBarrel(c, o) {
  rr(c, -20, -46, 40, 46, 9); fillStroke(c, o.c); shade(c, 8, -46, 12, 46);
  c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 2;
  for (const x of [-10, 0, 10]) { c.beginPath(); c.moveTo(x, -45); c.lineTo(x, -2); c.stroke(); }
  c.fillStyle = '#5a4632'; c.fillRect(-20, -38, 40, 6); c.fillRect(-20, -14, 40, 6);
  ell(c, 0, -46, 20, 5); fillStroke(c, '#c9a06c');
  c.fillStyle = 'rgba(0,0,0,0.14)'; ell(c, 0, 3, 24, 4); c.fill();
}
function paintCart(c, o) {
  rr(c, -44, -44, 88, 30, 4); fillStroke(c, o.c);
  c.strokeStyle = 'rgba(0,0,0,0.22)'; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 13, -44); c.lineTo(i * 13, -14); c.stroke(); }
  if (o.v) { const cols = ['#e63946', '#ffd93d', '#74c69d', '#f4845f'];
    for (let i = 0; i < 4; i++) { circ(c, -30 + i * 20, -50, 9); fillStroke(c, cols[i]); } }
  for (const x of [-28, 28]) { circ(c, x, -8, 13); fillStroke(c, '#5a4632'); circ(c, x, -8, 5); fillStroke(c, '#c9a06c');
    c.strokeStyle = '#c9a06c'; c.lineWidth = 2.4;
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; c.beginPath(); c.moveTo(x - Math.cos(a) * 11, -8 - Math.sin(a) * 11); c.lineTo(x + Math.cos(a) * 11, -8 + Math.sin(a) * 11); c.stroke(); } }
  c.strokeStyle = '#7d5636'; c.lineWidth = 5; c.lineCap = 'round';
  c.beginPath(); c.moveTo(44, -34); c.lineTo(64, -22); c.stroke();
  c.fillStyle = 'rgba(0,0,0,0.14)'; ell(c, 0, 6, 48, 5); c.fill();
}
function paintBench(c, o) {
  c.fillStyle = o.c;
  rr(c, -46, -52, 92, 9, 3); c.fill(); rr(c, -46, -38, 92, 9, 3); c.fill(); rr(c, -48, -24, 96, 10, 3); c.fill();
  c.strokeStyle = INK; c.lineWidth = 1.2; c.strokeRect(-48, -24, 96, 10);
  c.fillStyle = '#37505c'; c.fillRect(-40, -14, 7, 14); c.fillRect(33, -14, 7, 14);
  c.fillRect(-42, -56, 6, 34); c.fillRect(36, -56, 6, 34);
  c.fillStyle = 'rgba(0,0,0,0.14)'; ell(c, 0, 3, 50, 5); c.fill();
}
function paintRock(c, o) {
  c.beginPath(); c.moveTo(-34, 0); c.lineTo(-26, -26); c.lineTo(-6, -40); c.lineTo(20, -34); c.lineTo(34, -12); c.lineTo(30, 0); c.closePath(); fillStroke(c, o.c);
  c.fillStyle = 'rgba(255,255,255,0.22)'; c.beginPath(); c.moveTo(-26, -26); c.lineTo(-6, -40); c.lineTo(8, -20); c.lineTo(-12, -12); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(0,0,0,0.2)'; c.lineWidth = 1.6;
  c.beginPath(); c.moveTo(-14, -8); c.lineTo(2, -18); c.lineTo(16, -8); c.stroke();
  c.fillStyle = 'rgba(0,0,0,0.14)'; ell(c, 0, 3, 36, 5); c.fill();
}
function paintMushroom(c, o) {
  rr(c, -8, -26, 16, 26, 6); fillStroke(c, '#f2e3c6');
  c.beginPath(); c.arc(0, -24, 30, Math.PI, 0); c.closePath(); fillStroke(c, o.c);
  c.fillStyle = 'rgba(255,255,255,0.9)';
  for (const [x, y, r] of [[-16, -38, 5], [4, -48, 6], [18, -34, 4.4]]) { circ(c, x, y, r); c.fill(); }
  circ(c, -22, -14, 9); fillStroke(c, o.c); rr(c, -26, -14, 8, 14, 3); fillStroke(c, '#f2e3c6');
  c.fillStyle = 'rgba(0,0,0,0.13)'; ell(c, 0, 3, 30, 4); c.fill();
}
function paintBalloon(c, o) {
  ell(c, 0, -18, 24, 30); fillStroke(c, o.c);
  c.fillStyle = 'rgba(255,255,255,0.35)'; ell(c, -9, -30, 8, 13); c.fill();
  tri(c, -5, 10, 5, 10, 0, 18); fillStroke(c, o.c);
  c.strokeStyle = 'rgba(59,42,32,0.6)'; c.lineWidth = 1.8;
  c.beginPath(); c.moveTo(0, 18); c.quadraticCurveTo(10, 36, -2, 54); c.stroke();
}
function paintKite(c, o) {
  c.strokeStyle = 'rgba(59,42,32,0.55)'; c.lineWidth = 1.8;
  c.beginPath(); c.moveTo(0, 34); c.quadraticCurveTo(-24, 70, -8, 108); c.stroke();
  tri(c, 0, -42, 30, 0, 0, 0); fillStroke(c, o.c);
  tri(c, 0, -42, -30, 0, 0, 0); fillStroke(c, '#ffd93d');
  tri(c, 0, 38, 30, 0, 0, 0); fillStroke(c, '#2a9d8f');
  tri(c, 0, 38, -30, 0, 0, 0); fillStroke(c, '#f4845f');
  if (o.v) { circ(c, 0, -6, 8); fillStroke(c, '#ffffff'); }
  for (const [x, y] of [[-14, 62], [-4, 86]]) { tri(c, x, y, x + 12, y + 6, x, y + 12); fillStroke(c, '#e63946'); }
}
function paintHaystack(c, o) {
  c.beginPath(); c.moveTo(-40, 0); c.quadraticCurveTo(-36, -52, 0, -60); c.quadraticCurveTo(36, -52, 40, 0); c.closePath(); fillStroke(c, o.c);
  c.strokeStyle = 'rgba(160,110,30,0.55)'; c.lineWidth = 2.2;
  for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 11, -4); c.quadraticCurveTo(i * 13, -34, i * 6, -56); c.stroke(); }
  c.fillStyle = 'rgba(0,0,0,0.13)'; ell(c, 0, 3, 42, 5); c.fill();
}
function paintPumpkin(c, o) {
  ell(c, 0, -18, 27, 20); fillStroke(c, o.c);
  c.strokeStyle = 'rgba(140,60,20,0.5)'; c.lineWidth = 2.2;
  for (const x of [-16, -7, 7, 16]) { c.beginPath(); c.ellipse(0, -18, Math.abs(x) + 4, 19, 0, 0, Math.PI * 2); c.stroke(); }
  rr(c, -4, -46, 8, 12, 3); fillStroke(c, '#40916c');
  c.fillStyle = 'rgba(0,0,0,0.13)'; ell(c, 0, 3, 29, 4); c.fill();
}
function paintStarfish(c, o) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 11 : 27;
    const x = Math.cos(a) * r, y = -16 + Math.sin(a) * r;
    if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
  }
  c.closePath(); fillStroke(c, o.c);
  c.fillStyle = 'rgba(255,255,255,0.75)';
  for (const [x, y] of [[0, -30], [-14, -14], [14, -14], [-7, -2], [8, -3], [0, -16]]) { circ(c, x, y, 2.6); c.fill(); }
}
function paintShell(c, o) {
  c.beginPath(); c.arc(0, -6, 26, Math.PI, 0); c.closePath(); fillStroke(c, o.c);
  c.strokeStyle = 'rgba(190,130,90,0.7)'; c.lineWidth = 2.2;
  for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(0, -6); c.lineTo(i * 8, -6 - Math.sqrt(Math.max(0, 676 - i * i * 64)) + 3); c.stroke(); }
  if (o.v) { circ(c, 0, -14, 7); fillStroke(c, '#ffffff'); c.fillStyle = 'rgba(255,255,255,0.8)'; circ(c, -2, -17, 2.4); c.fill(); }
  c.fillStyle = 'rgba(0,0,0,0.12)'; ell(c, 0, 2, 28, 4); c.fill();
}

const PAINTERS = {
  house: paintHouse, building: paintBuilding, tree: paintTree, pine: paintPine, palm: paintPalm,
  boat: paintBoat, lamp: paintLamp, stall: paintStall, tent: paintTent, umbrella: paintUmbrella,
  table: paintTable, lighthouse: paintLighthouse, windmill: paintWindmill, fish: paintFish,
  coral: paintCoral, seaweed: paintSeaweed, bird: paintBird, cat: paintCat, duck: paintDuck,
  sheep: paintSheep, camel: paintCamel, turtle: paintTurtle, crab: paintCrab, snowman: paintSnowman,
  cactus: paintCactus, flowers: paintFlowers, bush: paintBush, fence: paintFence, sign: paintSign,
  barrel: paintBarrel, cart: paintCart, bench: paintBench, rock: paintRock, mushroom: paintMushroom,
  balloon: paintBalloon, kite: paintKite, haystack: paintHaystack, pumpkin: paintPumpkin,
  starfish: paintStarfish, shell: paintShell,
};

export function paintObject(c, o) {
  const fn = PAINTERS[o.kind];
  if (!fn) return;
  c.save(); c.translate(o.x, o.y); c.scale((o.flip ? -1 : 1) * o.s, o.s);
  fn(c, o); c.restore();
}
export function paintCloud(c, x, y, s, color) {
  c.fillStyle = color;
  ell(c, x, y, 34 * s, 15 * s); c.fill(); ell(c, x - 24 * s, y + 5 * s, 24 * s, 11 * s); c.fill();
  ell(c, x + 25 * s, y + 5 * s, 26 * s, 12 * s); c.fill(); ell(c, x + 2 * s, y - 10 * s, 24 * s, 14 * s); c.fill();
}
