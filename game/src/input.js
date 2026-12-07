// The Clockmaker's Last Letter — mouse input: hover glow and clicks.
// Hit-testing is plain rectangle math on the canvas, so a click lands on
// the same hotspot the glow showed, at any window size.
import { HOTSPOTS } from './config.js';
import { clickHotspot } from './world.js';

/** The hotspot id at canvas point (x, y), or null. */
export function hotspotAt(x, y) {
  for (const [id, hs] of Object.entries(HOTSPOTS)) {
    if (x >= hs.x && x <= hs.x + hs.w && y >= hs.y && y <= hs.y + hs.h) return id;
  }
  return null;
}

/**
 * Wire the canvas to a world and a redraw callback. Returns the current
 * hovered hotspot id, read by the painter each frame.
 */
export function bindInput(canvas, world, onChange) {
  const state = { hover: null };
  function toCanvas(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    };
  }
  canvas.addEventListener('mousemove', (event) => {
    const p = toCanvas(event);
    const hit = hotspotAt(p.x, p.y);
    if (hit !== state.hover) {
      state.hover = hit;
      canvas.style.cursor = hit ? 'pointer' : 'default';
      onChange();
    }
  });
  canvas.addEventListener('mouseleave', () => {
    state.hover = null;
    canvas.style.cursor = 'default';
    onChange();
  });
  canvas.addEventListener('click', (event) => {
    const p = toCanvas(event);
    const hit = hotspotAt(p.x, p.y);
    if (hit) {
      clickHotspot(world, hit);
      onChange();
    }
  });
  return state;
}
