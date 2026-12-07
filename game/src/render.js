// The Clockmaker's Last Letter — the painted workshop, drawn on one canvas.
// Everything is painted here with gradients and shapes: the rainy window,
// the wall of clocks, the desk and its drawer, the grandfather clock with
// its swinging pendulum, and Pip the apprentice. No image file is loaded,
// so the game plays offline from its own files. `hover` is the hotspot id
// under the mouse, or null; it gets a warm glow and a label.
import { HOTSPOTS, VIEW } from './config.js';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function clockFace(ctx, x, y, r, hour, minute, lit) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  const face = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
  face.addColorStop(0, lit ? '#fff6d8' : '#f3e6c0');
  face.addColorStop(1, lit ? '#e8c97a' : '#c9a95e');
  ctx.fillStyle = face;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#5a3d1e';
  ctx.stroke();
  ctx.fillStyle = '#3a2a12';
  ctx.font = `bold ${Math.max(9, r * 0.28)}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const numerals = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.fillText(numerals[i], x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72 + 1);
  }
  const ha = (((hour % 12) + minute / 60) / 12) * Math.PI * 2 - Math.PI / 2;
  const ma = (minute / 60) * Math.PI * 2 - Math.PI / 2;
  ctx.strokeStyle = '#2a1c08';
  ctx.lineWidth = Math.max(2, r * 0.08);
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ha) * r * 0.45, y + Math.sin(ha) * r * 0.45); ctx.stroke();
  ctx.lineWidth = Math.max(1.5, r * 0.05);
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ma) * r * 0.68, y + Math.sin(ma) * r * 0.68); ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, Math.max(2, r * 0.07), 0, Math.PI * 2); ctx.fillStyle = '#2a1c08'; ctx.fill();
  ctx.restore();
}

function drawKey(ctx, x, y, s, glow) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  if (glow) { ctx.shadowColor = '#ffd76a'; ctx.shadowBlur = 18; }
  ctx.strokeStyle = '#d9a83c';
  ctx.fillStyle = '#e8c25e';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 11); ctx.lineTo(0, 40); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 32); ctx.lineTo(12, 32); ctx.lineTo(12, 38); ctx.lineTo(0, 38); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 40); ctx.lineTo(12, 40); ctx.stroke();
  ctx.restore();
}

function drawLamp(ctx, x, y, s, lit) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  if (lit) {
    const glow = ctx.createRadialGradient(0, -26, 4, 0, -26, 70);
    glow.addColorStop(0, 'rgba(255, 214, 110, 0.55)');
    glow.addColorStop(1, 'rgba(255, 214, 110, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(0, -26, 70, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#3d5a4a';
  ctx.beginPath(); ctx.ellipse(0, 0, 22, 12, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#54765f';
  ctx.fillRect(-4, -26, 8, 28);
  ctx.fillStyle = '#cfe8d8';
  ctx.beginPath(); ctx.ellipse(0, -26, 9, 15, 0, 0, Math.PI * 2); ctx.fill();
  if (lit) {
    ctx.fillStyle = '#ffdf7e';
    ctx.beginPath(); ctx.ellipse(0, -26, 4, 9, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

// Pip the apprentice: teal cloak, brass-buttoned waistcoat, cap, round face.
function drawPip(ctx, x, y, s, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const sway = Math.sin(t / 900) * 2;
  ctx.fillStyle = '#2e6f6a';
  ctx.beginPath();
  ctx.moveTo(-26, 62); ctx.quadraticCurveTo(-30 + sway, -10, -14, -34);
  ctx.lineTo(14, -34); ctx.quadraticCurveTo(30 + sway, -10, 26, 62);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c9a25e';
  for (const by of [-18, -2, 14]) { ctx.beginPath(); ctx.arc(0, by, 2.4, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#f0c9a0';
  ctx.beginPath(); ctx.arc(0, -48, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7a4a22';
  ctx.beginPath(); ctx.arc(0, -56, 15, Math.PI, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2e6f6a';
  ctx.beginPath(); ctx.ellipse(0, -62, 17, 6, 0, Math.PI, Math.PI * 2); ctx.fill();
  ctx.fillRect(-17, -64, 34, 5);
  ctx.fillStyle = '#2a1c08';
  ctx.beginPath(); ctx.arc(-5, -49, 1.8, 0, Math.PI * 2); ctx.arc(5, -49, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#7a4a22';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, -43, 4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.strokeStyle = '#f0c9a0';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-14, -28); ctx.lineTo(-30, -6 + sway); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(14, -28); ctx.lineTo(30, -6 - sway); ctx.stroke();
  ctx.restore();
}

export function drawScene(ctx, world, hover, t) {
  const { w, h } = VIEW;
  // Wall and floor.
  const wall = ctx.createLinearGradient(0, 0, 0, 560);
  wall.addColorStop(0, '#4a3220');
  wall.addColorStop(1, '#332312');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, w, 560);
  const floor = ctx.createLinearGradient(0, 560, 0, h);
  floor.addColorStop(0, '#5d4026');
  floor.addColorStop(1, '#3a2614');
  ctx.fillStyle = floor;
  ctx.fillRect(0, 560, w, h - 560);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let y = 600; y < h; y += 46) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

  // Arched window: rainy dusk, moon, rooftops.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(60, 380); ctx.lineTo(60, 160); ctx.quadraticCurveTo(180, 40, 300, 160); ctx.lineTo(300, 380); ctx.closePath();
  const sky = ctx.createLinearGradient(0, 60, 0, 380);
  sky.addColorStop(0, '#2c2a55');
  sky.addColorStop(0.6, '#6b4a6e');
  sky.addColorStop(1, '#c98a5a');
  ctx.fillStyle = sky;
  ctx.fill();
  ctx.clip();
  ctx.fillStyle = '#f4ead0';
  ctx.beginPath(); ctx.arc(238, 118, 26, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(244,234,208,0.25)';
  ctx.beginPath(); ctx.arc(238, 118, 40, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#241a30';
  ctx.beginPath(); ctx.moveTo(60, 380); ctx.lineTo(60, 330); ctx.lineTo(130, 300); ctx.lineTo(180, 340); ctx.lineTo(250, 305); ctx.lineTo(300, 345); ctx.lineTo(300, 380); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(200,220,255,0.5)';
  ctx.lineWidth = 2;
  const rainSeed = 7;
  for (let i = 0; i < 46; i += 1) {
    const rx = 70 + ((i * 53 + rainSeed * 17) % 220);
    const ry = 70 + ((i * 91 + Math.floor(t / 28) * 7) % 300);
    ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 5, ry + 16); ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = '#6b4a26';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(60, 380); ctx.lineTo(60, 160); ctx.quadraticCurveTo(180, 40, 300, 160); ctx.lineTo(300, 380); ctx.closePath();
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(180, 62); ctx.lineTo(180, 380); ctx.moveTo(60, 230); ctx.lineTo(300, 230); ctx.stroke();

  // Shelf of small clocks above the desk.
  ctx.fillStyle = '#2a1a0c';
  ctx.fillRect(420, 96, 420, 14);
  clockFace(ctx, 470, 66, 26, 10, 9, false);
  clockFace(ctx, 580, 62, 30, 4, 44, false);
  clockFace(ctx, 700, 66, 26, 8, 20, false);
  clockFace(ctx, 800, 62, 22, 11, 55, false);

  // Brass key on its peg by the window (gone once taken).
  ctx.fillStyle = '#8a6a30';
  ctx.beginPath(); ctx.arc(354, 132, 5, 0, Math.PI * 2); ctx.fill();
  if (!world.hasKey) drawKey(ctx, 354, 166, 1, hover === 'key');

  // The desk: top, legs, drawer, papers, inkwell.
  ctx.fillStyle = '#4a2f18';
  ctx.fillRect(380, 500, 480, 18);
  ctx.fillStyle = '#3a2412';
  ctx.fillRect(396, 518, 20, 120);
  ctx.fillRect(824, 518, 20, 120);
  ctx.fillStyle = '#5d4026';
  roundRect(ctx, 552, 516, 156, 84, 6);
  ctx.fill();
  ctx.strokeStyle = '#2a1a0c';
  ctx.lineWidth = 3;
  roundRect(ctx, 552, 516, 156, 84, 6);
  ctx.stroke();
  if (world.drawerOpen) {
    ctx.fillStyle = '#241408';
    ctx.fillRect(560, 524, 140, 60);
    ctx.fillStyle = '#f3e6c0';
    ctx.save();
    ctx.translate(630, 554);
    ctx.rotate(-0.12);
    ctx.fillRect(-34, -12, 68, 24);
    ctx.strokeStyle = '#7a6a4a';
    ctx.lineWidth = 1;
    for (let i = -6; i <= 6; i += 6) { ctx.beginPath(); ctx.moveTo(-28, i); ctx.lineTo(28, i); ctx.stroke(); }
    ctx.restore();
  }
  ctx.fillStyle = '#c9a25e';
  ctx.beginPath(); ctx.arc(630, 558, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f3e6c0';
  ctx.save(); ctx.translate(450, 492); ctx.rotate(-0.06); ctx.fillRect(0, 0, 76, 18); ctx.restore();
  ctx.save(); ctx.translate(742, 490); ctx.rotate(0.09); ctx.fillRect(0, 0, 70, 16); ctx.restore();
  ctx.fillStyle = '#1c2733';
  ctx.beginPath(); ctx.ellipse(812, 496, 12, 9, 0, 0, Math.PI * 2); ctx.fill();
  // The lamp, once found, stands lit on the desk.
  if (world.hasLamp) drawLamp(ctx, 500, 488, 1, world.clockLit);

  // Grandfather clock, right wall, pendulum swinging.
  const lit = world.clockLit || world.won;
  if (lit) {
    const glow = ctx.createRadialGradient(982, 300, 20, 982, 300, 260);
    glow.addColorStop(0, 'rgba(255, 214, 110, 0.28)');
    glow.addColorStop(1, 'rgba(255, 214, 110, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(720, 60, 560, 600);
  }
  ctx.fillStyle = '#3a2412';
  roundRect(ctx, 884, 92, 196, 528, 10);
  ctx.fill();
  ctx.strokeStyle = '#6b4a26';
  ctx.lineWidth = 4;
  roundRect(ctx, 884, 92, 196, 528, 10);
  ctx.stroke();
  ctx.fillStyle = '#2a1a0c';
  roundRect(ctx, 912, 118, 140, 140, 70);
  ctx.fill();
  clockFace(ctx, 982, 188, 62, world.won ? 12 : 11, world.won ? 0 : 58, lit);
  ctx.fillStyle = '#241408';
  ctx.fillRect(922, 280, 120, 240);
  ctx.strokeStyle = '#c9a25e';
  ctx.lineWidth = 3;
  ctx.strokeRect(922, 280, 120, 240);
  const swing = Math.sin(t / 650) * 0.35;
  ctx.strokeStyle = '#d9b45e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(982, 290);
  ctx.lineTo(982 + Math.sin(swing) * 52, 290 + Math.cos(swing) * 120);
  ctx.stroke();
  ctx.fillStyle = '#d9b45e';
  ctx.beginPath(); ctx.arc(982 + Math.sin(swing) * 52, 290 + Math.cos(swing) * 120, 16, 0, Math.PI * 2); ctx.fill();
  // Secret drawer springs open once the clock is wound.
  if (world.won) {
    ctx.fillStyle = '#f3e6c0';
    ctx.save();
    ctx.translate(982, 560);
    ctx.rotate(0.05);
    ctx.fillRect(-52, -14, 104, 28);
    ctx.strokeStyle = '#7a6a4a';
    ctx.lineWidth = 1;
    for (let i = -7; i <= 7; i += 7) { ctx.beginPath(); ctx.moveTo(-44, i); ctx.lineTo(44, i); ctx.stroke(); }
    ctx.restore();
  }

  // Pip, standing by the clock.
  drawPip(ctx, 1156, 580, 1, t);

  // Candle on the floor by the desk, and a rug.
  ctx.fillStyle = '#7a2a3a';
  ctx.beginPath(); ctx.ellipse(630, 700, 210, 26, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c9a25e';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(630, 700, 180, 20, 0, 0, Math.PI * 2); ctx.stroke();

  // Hover glow on the hotspot under the mouse.
  if (hover && HOTSPOTS[hover]) {
    const hs = HOTSPOTS[hover];
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 214, 110, 0.9)';
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 6]);
    ctx.lineDashOffset = -t / 40;
    roundRect(ctx, hs.x - 6, hs.y - 6, hs.w + 12, hs.h + 12, 10);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#ffe9ad';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(hs.label, hs.x + hs.w / 2, hs.y - 12);
    ctx.restore();
  }
}
