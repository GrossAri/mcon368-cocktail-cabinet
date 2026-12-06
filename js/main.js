import { CABINET, findGame } from './registry.js';
import { Input } from './core/input.js';
import * as sound from './core/sound.js';

const $ = (id) => document.getElementById(id);
const canvas = $('canvas');
const ctx = canvas.getContext('2d');
const input = new Input();
input.attach(canvas);

const els = {
  menu: $('menu'), stage: $('stage'), list: $('game-list'), play: $('play'), modeSet: $('mode-set'),
  dTitle: $('d-title'), dRules: $('d-rules'), dControls: $('d-controls'),
  hud: $('hud'), overlay: $('overlay'), oTitle: $('o-title'), oText: $('o-text'), oButtons: $('o-buttons'),
  title: $('stage-title'), live: $('live'), help: $('stage-help'),
  screen: $('screen'), embed: $('embed'), touch: $('touch'),
};

let selected = null; // game meta chosen in the menu
let current = null; // { meta, mode, game } — game is null for embedded games
let paused = false;
let lastOverlayKey = '';
let lastMessage = '';

const mode = () => document.querySelector('input[name=mode]:checked').value;
const modeName = (m) => (m === 'flipped' ? 'Flipped' : 'Normal');

// ---- menu -------------------------------------------------------------
function buildMenu() {
  for (const g of CABINET) {
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'card';
    b.dataset.game = g.id;
    b.style.setProperty('--accent', g.accent);
    b.setAttribute('aria-pressed', 'false');
    b.innerHTML = `<strong></strong><span></span>`;
    b.querySelector('strong').textContent = g.title;
    b.querySelector('span').textContent = g.tagline;
    b.addEventListener('click', () => select(g));
    li.append(b);
    els.list.append(li);
  }
  document.querySelectorAll('input[name=mode]').forEach((r) => r.addEventListener('change', () => selected && renderDetails()));
  els.play.addEventListener('click', () => selected && play(selected, mode()));
}

function select(meta) {
  selected = meta;
  els.list.querySelectorAll('.card').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.game === meta.id)));
  els.modeSet.disabled = Boolean(meta.embed);
  els.play.disabled = false;
  renderDetails();
}

// Embedded games describe one set of rules; their own page handles role selection.
const rulesFor = (meta, m) => (meta.embed ? `${meta.rules} ${meta.modeNote}` : meta.rules[m]);
const controlsFor = (meta, m) => (meta.embed ? meta.controls : meta.controls[m]);

function renderDetails() {
  const m = mode();
  els.dTitle.textContent = selected.embed ? selected.title : `${selected.title} — ${modeName(m)} mode`;
  els.dRules.textContent = rulesFor(selected, m);
  els.dControls.replaceChildren(...controlsFor(selected, m).map(([k, v]) => {
    const li = document.createElement('li');
    li.innerHTML = '<b></b> — <span></span>';
    li.querySelector('b').textContent = k;
    li.querySelector('span').textContent = v;
    return li;
  }));
  els.play.textContent = selected.embed ? `Play ${selected.title}` : `Play ${selected.title} (${modeName(m)})`;
}

// ---- stage ------------------------------------------------------------
function play(meta, m) {
  if (meta.embed) m = 'normal';
  current = { meta, mode: m, game: meta.embed ? null : new meta.Game({ mode: m, seed: (Date.now() ^ (Math.random() * 1e9)) >>> 0 }) };
  window.__cabinet = current;
  paused = false;
  lastOverlayKey = '';
  lastMessage = '';
  input.releaseAll();
  els.menu.hidden = true;
  els.stage.hidden = false;
  els.title.textContent = meta.embed ? meta.title : `${meta.title} — ${modeName(m)}`;
  showEmbed(meta);
  els.help.innerHTML = '';
  const h = document.createElement('p');
  h.textContent = rulesFor(meta, m);
  const ul = document.createElement('ul');
  ul.className = 'controls-list';
  for (const [k, v] of controlsFor(meta, m)) {
    const li = document.createElement('li');
    li.innerHTML = '<b></b> — <span></span>';
    li.querySelector('b').textContent = k;
    li.querySelector('span').textContent = v;
    ul.append(li);
  }
  els.help.append(h, ul);
  history.replaceState(null, '', `#${meta.id}/${m}`);
  document.title = `${meta.title} – Cocktail Cabinet`;
  if (meta.embed) els.embed.focus({ preventScroll: true });
  else canvas.focus({ preventScroll: true });
}

// Swap the canvas for the iframe (or back). Clearing src unloads the embedded page,
// which stops its timers, audio and any open peer connection.
function showEmbed(meta) {
  const embedded = Boolean(meta && meta.embed);
  els.screen.hidden = embedded;
  els.hud.hidden = embedded;
  els.touch.hidden = embedded;
  $('b-pause').hidden = embedded;
  $('b-mute').hidden = embedded; // embedded games manage their own sound
  $('b-flip').hidden = embedded;
  els.embed.hidden = !embedded;
  if (embedded) {
    els.embed.title = meta.title;
    els.embed.src = meta.embed;
  } else if (els.embed.getAttribute('src')) {
    els.embed.removeAttribute('src');
    els.embed.src = 'about:blank';
  }
}

function toMenu() {
  current = null;
  showEmbed(null);
  window.__cabinet = null;
  els.stage.hidden = true;
  els.menu.hidden = false;
  history.replaceState(null, '', location.pathname);
  document.title = 'Cocktail Cabinet';
  const card = selected && els.list.querySelector(`[data-game="${selected.id}"]`);
  (card || els.list.querySelector('.card')).focus();
}

function button(label, onClick, primary) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = primary ? 'btn primary' : 'btn';
  b.textContent = label;
  b.addEventListener('click', onClick);
  return b;
}

const restart = (m = current.mode) => play(current.meta, m);
const flip = () => restart(current.mode === 'flipped' ? 'normal' : 'flipped');

function setPaused(p) {
  if (!current || !current.game || current.game.state !== 'playing') return;
  paused = p;
  $('b-pause').textContent = p ? 'Resume (P)' : 'Pause (P)';
  if (!p) canvas.focus({ preventScroll: true });
}

function syncOverlay() {
  const g = current.game;
  const key = paused ? 'paused' : g.state === 'over' ? `over:${g.result.outcome}` : g.state;
  if (key === lastOverlayKey) return;
  lastOverlayKey = key;
  els.oButtons.replaceChildren();
  if (key === 'playing') {
    els.overlay.hidden = true;
    return;
  }
  els.overlay.hidden = false;
  if (key === 'ready') {
    els.oTitle.textContent = `${current.meta.title} — ${modeName(current.mode)}`;
    els.oText.textContent = current.meta.rules[current.mode];
    els.oButtons.append(button('Start (Space)', () => { g.start(); canvas.focus(); }, true));
  } else if (key === 'paused') {
    els.oTitle.textContent = 'Paused';
    els.oText.textContent = 'Take your time.';
    els.oButtons.append(button('Resume', () => setPaused(false), true));
  } else {
    els.oTitle.textContent = g.result.outcome === 'win' ? 'You win!' : 'You lose';
    els.oText.textContent = g.result.message;
    els.oButtons.append(
      button('Play again', () => restart(), true),
      button(current.mode === 'flipped' ? 'Play normal' : 'Play flipped', flip),
      button('Menu', toMenu),
    );
    els.live.textContent = `${els.oTitle.textContent} ${g.result.message}`;
  }
  // Delay focusing the primary button on game over so a player still mashing
  // Space/Enter doesn't instantly restart without seeing the result.
  const first = els.oButtons.querySelector('button');
  if (first) setTimeout(() => { if (lastOverlayKey === key) first.focus({ preventScroll: true }); }, key.startsWith('over') ? 900 : 0);
}

function syncHud() {
  const g = current.game;
  els.hud.replaceChildren(...g.hud().map(({ label, value }) => {
    const li = document.createElement('li');
    li.innerHTML = '<span></span><b></b>';
    li.firstChild.textContent = label;
    li.lastChild.textContent = String(value);
    return li;
  }));
  if (g.message && g.message !== lastMessage) els.live.textContent = g.message;
  lastMessage = g.message;
}

// ---- main loop (fixed 60 Hz simulation, rendering every frame) ---------
const STEP = 1000 / 60;
let acc = 0;
let prev = performance.now();
let frame = 0;
function loop(now) {
  acc = Math.min(acc + (now - prev), STEP * 6);
  prev = now;
  if (current && current.game) {
    const g = current.game;
    while (acc >= STEP) {
      acc -= STEP;
      if (!paused) {
        g.step(input);
        input.endTick();
        for (const s of g.sounds) sound.play(s);
        g.sounds.length = 0;
      }
    }
    g.draw(ctx);
    if (frame++ % 4 === 0) syncHud();
    syncOverlay();
  } else acc = 0;
  requestAnimationFrame(loop);
}

// ---- global keys / buttons ------------------------------------------------
// Audio may only start after a user gesture.
for (const ev of ['pointerdown', 'touchend', 'click', 'keydown']) window.addEventListener(ev, sound.unlock, { capture: true });
function syncMute() {
  $('b-mute').textContent = sound.isMuted() ? 'Sound: off (M)' : 'Sound: on (M)';
  $('b-mute').setAttribute('aria-pressed', String(sound.isMuted()));
}
function toggleMute() {
  sound.setMuted(!sound.isMuted());
  syncMute();
  sound.play('point'); // audible check when switching sound on
}
$('b-mute').addEventListener('click', toggleMute);
syncMute();
window.addEventListener('keydown', (e) => {
  if (!current || e.ctrlKey || e.metaKey || e.altKey) return;
  if (!current.game) { if (e.code === 'Escape') toMenu(); return; }
  if (e.code === 'KeyP') setPaused(!paused);
  else if (e.code === 'KeyM') toggleMute();
  else if (e.code === 'KeyR' && !e.repeat) restart();
  else if (e.code === 'Escape') toMenu();
});
$('b-pause').addEventListener('click', () => setPaused(!paused));
$('b-restart').addEventListener('click', () => restart());
$('b-flip').addEventListener('click', flip);
$('b-menu').addEventListener('click', toMenu);
document.addEventListener('visibilitychange', () => { if (document.hidden) setPaused(true); });

// touch buttons feed the same Input object as the keyboard
document.querySelectorAll('#touch [data-key]').forEach((b) => {
  const k = b.dataset.key;
  b.addEventListener('pointerdown', (e) => { e.preventDefault(); input.press(k); });
  const up = () => input.release(k);
  b.addEventListener('pointerup', up);
  b.addEventListener('pointerleave', up);
  b.addEventListener('pointercancel', up);
});

// #game/mode deep links (also reacts to the hash changing while the page is open)
function openFromHash() {
  const m = location.hash.match(/^#(\w+)\/(normal|flipped)$/);
  const meta = m && findGame(m[1]);
  if (!meta) return;
  if (current && current.meta.id === meta.id && current.mode === m[2]) return;
  select(meta);
  document.querySelector(`input[name=mode][value=${m[2]}]`).checked = true;
  renderDetails();
  play(meta, m[2]);
}
window.addEventListener('hashchange', openFromHash);

buildMenu();
openFromHash();
requestAnimationFrame(loop);
