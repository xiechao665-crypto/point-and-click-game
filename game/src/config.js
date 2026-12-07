// The Clockmaker's Last Letter — tuning and layout for the workshop scene.
// Canvas is 1280x800. Hotspots are rectangles in canvas pixels; the painter
// draws each one so it reads as a usable object, never as a bare outline.
export const VIEW = { w: 1280, h: 800 };

export const HOTSPOTS = {
  // Brass key on its peg beside the window.
  key: { x: 318, y: 118, w: 72, h: 96, label: 'Brass key' },
  // The desk drawer, centre of the desk.
  drawer: { x: 552, y: 516, w: 156, h: 84, label: 'Desk drawer' },
  // The grandfather clock against the right wall.
  clock: { x: 884, y: 92, w: 196, h: 528, label: 'Grandfather clock' },
  // Pip, the apprentice, standing by the clock.
  pip: { x: 1108, y: 372, w: 96, h: 268, label: 'Pip the apprentice' },
};

export const DIALOGUE = {
  intro: 'Pip: The last letter is locked in the desk, and the old clock stopped at midnight. Find the key, light the lamp, wind the clock.',
  keyFound: 'Pip: A brass key! It fits the desk drawer — I would bet my best gear on it.',
  keyAgain: 'The peg is empty now. The key is safe in my pocket.',
  drawerLocked: 'The drawer will not budge. It needs a small brass key.',
  drawerOpen: 'Pip: The drawer clicks open — an oil lamp, and a letter folded beneath it!',
  drawerEmpty: 'Only dust and a folded letter now. The lamp is already in my hand.',
  clockDark: 'Too dark inside the clock to see the works. I need light first.',
  clockLit: 'The lamplight finds the gears — and a little winding keyhole, bright as a star.',
  clockWound: 'The clock strikes twelve… a hidden drawer springs open. The last letter is yours.',
  clockDone: 'The clock ticks again, steady as a heartbeat. The letter is read.',
  hintKey: 'Pip: Something brass glints by the window. Keys always hang where the light falls.',
  hintDrawer: 'Pip: The drawer is locked, but that brass key looks about the right size.',
  hintLamp: 'Pip: The clock is dark inside. That lamp from the drawer would show the gears.',
  hintClock: 'Pip: The keyhole is waiting. Wind it with the brass key — gently, now.',
  hintDone: 'Pip: We did it. Master Elias would have smiled at that chime.',
};

export const LETTER_TEXT =
  'Dear Mara — the shop is yours now. Keep the clocks wound, and the light lit. — Elias';

export const GAME_NAME = "The Clockmaker's Last Letter";
export const GAME_TAGLINE = 'A point and click mystery in one rainy workshop';
