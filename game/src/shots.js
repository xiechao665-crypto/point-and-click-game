// The screenshot scenes behind ?shot=start|key|play|end. Each one plays the
// real rules forward from a fresh world, so a frame is what a short game
// really looks like: the same scene a player reaches by clicking.
import { clickHotspot, createWorld } from './world.js';

/**
 * Set `world` to the named scene and return the screen to show over it.
 * start: the title screen, nothing taken yet.
 * key: the brass key just picked up, Pip's line about the drawer.
 * play: drawer open, lamp in hand, the clock still dark inside.
 * end: the clock wound, the letter found, the win screen.
 */
export function stageShot(name, world) {
  const fresh = createWorld();
  Object.assign(world, fresh);
  world.started = true;
  if (name === 'key') {
    clickHotspot(world, 'key');
    return { screen: 'play', best: world.moves };
  }
  if (name === 'play') {
    clickHotspot(world, 'key');
    clickHotspot(world, 'drawer');
    return { screen: 'play', best: world.moves };
  }
  if (name === 'end') {
    clickHotspot(world, 'key');
    clickHotspot(world, 'drawer');
    clickHotspot(world, 'clock');
    clickHotspot(world, 'clock');
    return { screen: 'win', best: world.moves };
  }
  world.started = false;
  return { screen: 'title', best: 0 };
}
