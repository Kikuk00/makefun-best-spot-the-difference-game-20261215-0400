// audio.js — synthesized WebAudio sounds, no files. Starts on first user gesture.
export class SoundBank {
  constructor() { this.ctx = null; this.muted = false; }
  ensure() {
    if (!this.ctx) {
      try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { this.ctx = null; }
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }
  tone(freq, at, dur, type = 'sine', vol = 0.16) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + at;
    const osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(t0); osc.stop(t0 + dur + 0.05);
  }
  find(combo = 1) {
    const base = 523 * Math.pow(2, Math.min(combo - 1, 7) / 12);
    [1, 1.25, 1.5, 2].forEach((m, i) => this.tone(base * m, i * 0.07, 0.32, 'triangle', 0.18));
  }
  wrong() { this.tone(150, 0, 0.24, 'sawtooth', 0.11); this.tone(110, 0.05, 0.26, 'sawtooth', 0.1); }
  hint() { [880, 1174, 1568].forEach((f, i) => this.tone(f, i * 0.09, 0.4, 'sine', 0.1)); }
  click() { this.tone(660, 0, 0.08, 'triangle', 0.08); }
  tick() { this.tone(1050, 0, 0.06, 'square', 0.045); }
  win() { [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => this.tone(f, i * 0.13, 0.5, 'triangle', 0.17)); }
  timeup() { [392, 330, 262].forEach((f, i) => this.tone(f, i * 0.18, 0.42, 'triangle', 0.14)); }
}
