// The Clockmaker's Last Letter — boot, loop and screens.
// The page is plain static files: the canvas paints the workshop, the
// dialogue bar and the inventory strip are DOM below it, and the title and
// win screens are DOM overlays. ?shot=start|key|play|end stages a scene
// for screenshots; without it the player starts at the title screen.
import { GAME_NAME, GAME_TAGLINE, LETTER_TEXT } from './config.js';
import { clickItem, createWorld } from './world.js';
import { drawScene } from './render.js';
import { bindInput } from './input.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const dialogueEl = document.getElementById('dialogue');
const speakerEl = document.getElementById('speaker');
const lineEl = document.getElementById('line');
const inventoryEl = document.getElementById('inventory');
const titleEl = document.getElementById('title');
const winEl = document.getElementById('win');
const winLetterEl = document.getElementById('win-letter');

const world = createWorld();
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
let screen = 'title';

const input = bindInput(canvas, world, sync);
window.__game = { world, get screen() { return screen; } };

function sync() {
  const line = world.dialogue;
  const colon = line.indexOf(':');
  if (colon > 0 && colon < 12) {
    speakerEl.textContent = line.slice(0, colon);
    lineEl.textContent = line.slice(colon + 1).trim();
  } else {
    speakerEl.textContent = '—';
    lineEl.textContent = line;
  }
  dialogueEl.classList.toggle('hidden', screen === 'title' || screen === 'win');
  inventoryEl.classList.toggle('hidden', screen === 'title');
  inventoryEl.querySelector('[data-item="key"]').classList.toggle('owned', world.hasKey);
  inventoryEl.querySelector('[data-item="key"]').classList.toggle('selected', world.selected === 'key');
  inventoryEl.querySelector('[data-item="lamp"]').classList.toggle('owned', world.hasLamp);
  inventoryEl.querySelector('[data-item="lamp"]').classList.toggle('selected', world.selected === 'lamp');
  titleEl.classList.toggle('hidden', screen !== 'title');
  winEl.classList.toggle('hidden', screen !== 'win');
  if (screen === 'win') winLetterEl.textContent = LETTER_TEXT;
}

inventoryEl.addEventListener('click', (event) => {
  const slot = event.target.closest('[data-item]');
  if (!slot) return;
  clickItem(world, slot.dataset.item);
  sync();
});

document.getElementById('begin').addEventListener('click', () => {
  world.started = true;
  screen = 'play';
  sync();
});
document.getElementById('again').addEventListener('click', () => {
  const fresh = createWorld();
  Object.assign(world, fresh);
  world.started = true;
  screen = 'play';
  sync();
});

// Keyboard play, matching the two buttons for players who prefer keys:
// Enter begins from the title screen, R restarts from the win screen.
window.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && screen === 'title') {
    world.started = true;
    screen = 'play';
    sync();
  } else if ((event.key === 'r' || event.key === 'R') && screen === 'win') {
    const fresh = createWorld();
    Object.assign(world, fresh);
    world.started = true;
    screen = 'play';
    sync();
  }
});

if (shot) {
  const staged = stageShot(shot, world);
  screen = staged.screen;
} else {
  screen = 'title';
}
sync();

function frame(t) {
  drawScene(ctx, world, input.hover, t);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// A visible tripwire for the screenshot pass: any script error lands in
// the page title, so a headless check can see it without a console.
window.addEventListener('error', (event) => {
  document.title = `ERROR: ${event.message}`;
});
