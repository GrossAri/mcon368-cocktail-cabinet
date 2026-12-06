// Tiny Web Audio sound effects: no files, no network. Games call game.sfx(name);
// the shell drains game.sounds after each tick and plays them here.
const TONES = {
  hit:    { f: 520, f2: 520, d: 0.05, type: 'square', v: 0.12 },
  bounce: { f: 330, f2: 330, d: 0.05, type: 'square', v: 0.10 },
  break:  { f: 700, f2: 300, d: 0.09, type: 'square', v: 0.10 },
  shoot:  { f: 900, f2: 300, d: 0.08, type: 'sawtooth', v: 0.06 },
  boom:   { f: 160, f2: 40, d: 0.30, type: 'sawtooth', v: 0.16, noise: true },
  eat:    { f: 600, f2: 900, d: 0.08, type: 'triangle', v: 0.14 },
  flap:   { f: 380, f2: 560, d: 0.06, type: 'triangle', v: 0.10 },
  place:  { f: 260, f2: 220, d: 0.06, type: 'triangle', v: 0.12 },
  point:  { f: 660, f2: 990, d: 0.15, type: 'triangle', v: 0.14 },
  lose:   { f: 300, f2: 90, d: 0.45, type: 'sawtooth', v: 0.14 },
  win:    { f: 520, f2: 1040, d: 0.45, type: 'triangle', v: 0.16 },
};
const KEY = 'cabinet.muted';
let ctx = null;
let muted = false;
try { muted = localStorage.getItem(KEY) === '1'; } catch { /* storage blocked: default on */ }

export const isMuted = () => muted;
export function setMuted(m) {
  muted = m;
  try { localStorage.setItem(KEY, m ? '1' : '0'); } catch { /* ignore */ }
}
// Browsers only allow audio after a user gesture; call this from one.
// Firefox and Safari start a new context 'suspended' even inside a gesture, and iOS
// also needs a sound started during the gesture, so play one silent sample here.
export function unlock() {
  const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
  if (!AC) return;
  try {
    if (!ctx) {
      ctx = new AC();
      const src = ctx.createBufferSource();
      src.buffer = ctx.createBuffer(1, 1, 22050);
      src.connect(ctx.destination);
      src.start(0);
    }
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
  } catch { /* audio unavailable: games stay silent */ }
}
export function play(name) {
  const t = TONES[name];
  if (!t || muted || !ctx || ctx.state === 'closed') return;
  if (ctx.state !== 'running') ctx.resume().catch(() => {}); // a suspended context plays once resumed
  const now = ctx.currentTime;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(t.v, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + t.d);
  gain.connect(ctx.destination);
  const osc = ctx.createOscillator();
  osc.type = t.type;
  osc.frequency.setValueAtTime(t.f, now);
  osc.frequency.exponentialRampToValueAtTime(t.f2, now + t.d);
  osc.connect(gain);
  osc.start(now);
  osc.stop(now + t.d + 0.02);
}
