// The Clockmaker's Last Letter — the game's rules, with no DOM in them.
// A click on a hotspot moves the story forward one step; the painter and
// the page only show what this state says. The chain is short on purpose:
// key -> drawer -> lamp -> clock (lit) -> clock (wound) -> the letter.
import { DIALOGUE } from './config.js';

export const ITEM_KEY = 'key';
export const ITEM_LAMP = 'lamp';

export function createWorld() {
  return {
    hasKey: false,
    hasLamp: false,
    drawerOpen: false,
    clockLit: false,
    clockWound: false,
    won: false,
    started: false,
    selected: null,
    dialogue: DIALOGUE.intro,
    moves: 0,
  };
}

/** The hint Pip gives right now, from how far the chain has got. */
export function currentHint(world) {
  if (world.won) return DIALOGUE.hintDone;
  if (world.clockLit) return DIALOGUE.hintClock;
  if (world.hasLamp) return DIALOGUE.hintLamp;
  if (world.hasKey) return DIALOGUE.hintDrawer;
  return DIALOGUE.hintKey;
}

function say(world, line) {
  world.dialogue = line;
  world.moves += 1;
}

/**
 * Answer a click on a hotspot (`key`, `drawer`, `clock` or `pip`).
 * Returns the line spoken, so the page and the tests see the same words.
 */
export function clickHotspot(world, id) {
  if (id === 'key') {
    if (world.hasKey) { say(world, DIALOGUE.keyAgain); return world.dialogue; }
    world.hasKey = true;
    world.selected = ITEM_KEY;
    say(world, DIALOGUE.keyFound);
    return world.dialogue;
  }
  if (id === 'drawer') {
    if (!world.hasKey) { say(world, DIALOGUE.drawerLocked); return world.dialogue; }
    if (world.drawerOpen) { say(world, DIALOGUE.drawerEmpty); return world.dialogue; }
    world.drawerOpen = true;
    world.hasLamp = true;
    world.selected = ITEM_LAMP;
    say(world, DIALOGUE.drawerOpen);
    return world.dialogue;
  }
  if (id === 'clock') {
    if (world.won) { say(world, DIALOGUE.clockDone); return world.dialogue; }
    if (!world.hasLamp) { say(world, DIALOGUE.clockDark); return world.dialogue; }
    if (!world.clockLit) {
      world.clockLit = true;
      say(world, DIALOGUE.clockLit);
      return world.dialogue;
    }
    if (!world.hasKey) { say(world, DIALOGUE.hintClock); return world.dialogue; }
    world.clockWound = true;
    world.won = true;
    say(world, DIALOGUE.clockWound);
    return world.dialogue;
  }
  if (id === 'pip') {
    say(world, currentHint(world));
    return world.dialogue;
  }
  return world.dialogue;
}

/** Tap an inventory slot: select that object, or put it away. */
export function clickItem(world, item) {
  const owned = (item === ITEM_KEY && world.hasKey) || (item === ITEM_LAMP && world.hasLamp);
  if (!owned) return world.dialogue;
  world.selected = world.selected === item ? null : item;
  world.dialogue =
    world.selected === ITEM_KEY
      ? 'The brass key, warm from my pocket. It fits the drawer — and the clock.'
      : world.selected === ITEM_LAMP
        ? 'The oil lamp, lit and steady. It shows what the dark was hiding.'
        : currentHint(world);
  world.moves += 1;
  return world.dialogue;
}

/** True once the letter has been found: the game is complete. */
export function isWon(world) {
  return world.won;
}
