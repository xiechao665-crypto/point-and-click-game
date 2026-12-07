// Logic test for The Clockmaker's Last Letter: plays the real rules
// forward and checks every step of the chain, plus the locked/ dark
// failure paths and the screenshot stagings. Run: node test-world.mjs
import { clickHotspot, clickItem, createWorld, currentHint, isWon } from './game/src/world.js';
import { stageShot } from './game/src/shots.js';

let checks = 0;
function check(name, ok) {
  checks += 1;
  if (!ok) { console.error(`FAIL: ${name}`); process.exitCode = 1; }
  else console.log(`ok: ${name}`);
}

const w = createWorld();
check('fresh world has nothing and is not won', !w.hasKey && !w.hasLamp && !isWon(w));
check('fresh dialogue is the intro', w.dialogue.startsWith('Pip: The last letter'));
check('drawer locked before the key', clickHotspot(w, 'drawer').includes('will not budge') && !w.hasLamp);
check('clock dark before the lamp', clickHotspot(w, 'clock').includes('Too dark') && !w.won);
check('hint points at the key first', currentHint(w).includes('brass glints'));
check('key pickup works', clickHotspot(w, 'key').includes('brass key') && w.hasKey);
check('drawer opens with the key and gives the lamp', clickHotspot(w, 'drawer').includes('clicks open') && w.drawerOpen && w.hasLamp);
check('clock lights with the lamp', clickHotspot(w, 'clock').includes('lamplight') && w.clockLit && !w.won);
check('second clock click winds it and wins', clickHotspot(w, 'clock').includes('strikes twelve') && isWon(w));
check('won dialogue after the win', clickHotspot(w, 'clock').includes('ticks again'));
check('inventory select and deselect', clickItem(w, 'key').includes('brass key') && w.selected === 'key' && (clickItem(w, 'key'), w.selected === null));
check('unowned item cannot be selected', (() => { const f = createWorld(); clickItem(f, 'lamp'); return f.selected === null; })());

const sKey = createWorld(); stageShot('key', sKey);
check('shot key: key in hand, lamp not yet', sKey.hasKey && !sKey.hasLamp);
const sPlay = createWorld(); stageShot('play', sPlay);
check('shot play: lamp in hand, clock not lit', sPlay.hasLamp && !sPlay.clockLit && !isWon(sPlay));
const sEnd = createWorld(); stageShot('end', sEnd);
check('shot end: won with the letter', isWon(sEnd) && sEnd.clockWound);
const sStart = createWorld(); stageShot('start', sStart);
check('shot start: fresh world, title screen', !sStart.hasKey && !sStart.started);

console.log(`${checks} checks, exit ${process.exitCode || 0}`);
