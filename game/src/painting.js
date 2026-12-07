// painting.js — the painted backgrounds, one painter per scene. Each scene is built
// around a single clear focal point (the desk and hearth in the cottage, the great
// lighthouse door on the harbour, the lens in the lamp room, the beam at the ending),
// with layered colour, warm window light and little lived-in details a second look
// rewards: charts, jars, rope coils, gulls, a chart of the reef.

import { PALETTE } from './config.js';

function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function ellipse(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function line(ctx, x1, y1, x2, y2, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function gradient(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

function plankWall(ctx, x, y, w, h, base, seam) {
  rect(ctx, x, y, w, h, base);
  ctx.strokeStyle = seam;
  ctx.lineWidth = 2;
  for (let px = x + 46; px < x + w; px += 46) {
    ctx.beginPath(); ctx.moveTo(px, y); ctx.lineTo(px, y + h); ctx.stroke();
  }
}

/** A framed sea chart with a reef, a route and a red cross — Bram's whole world in ink. */
function drawSeaChart(ctx, x, y, w, h) {
  rect(ctx, x - 8, y - 8, w + 16, h + 16, PALETTE.woodDark);
  rect(ctx, x, y, w, h, '#e8dcc0');
  ctx.strokeStyle = '#7d94a8'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 14, y + h - 24);
  ctx.bezierCurveTo(x + w * 0.3, y + h - 52, x + w * 0.45, y + 22, x + w * 0.72, y + 30);
  ctx.bezierCurveTo(x + w * 0.85, y + 34, x + w * 0.8, y + h - 30, x + w - 16, y + h - 20);
  ctx.stroke();
  ctx.setLineDash([6, 6]);
  ctx.strokeStyle = '#b8452f';
  ctx.beginPath();
  ctx.moveTo(x + 20, y + h - 18);
  ctx.quadraticCurveTo(x + w * 0.5, y + 10, x + w - 24, y + 26);
  ctx.stroke();
  ctx.setLineDash([]);
  line(ctx, x + w - 34, y + 18, x + w - 18, y + 34, '#b8452f', 4);
  line(ctx, x + w - 18, y + 18, x + w - 34, y + 34, '#b8452f', 4);
  ctx.fillStyle = '#31435f';
  ctx.font = 'italic 15px Georgia, serif';
  ctx.fillText('The Widow\'s Reef', x + 16, y + 26);
}

export function paintCottage(ctx, state, t) {
  // Warm plank walls and a stone floor; the hearth is the focal glow on the right.
  plankWall(ctx, 0, 0, 1280, 560, '#8a5a36', 'rgba(60,36,18,0.35)');
  gradient(ctx, 0, 430, 1280, 190, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(30,16,6,0.35)']]);
  rect(ctx, 0, 548, 1280, 76, '#6e5138');
  for (let x = 20; x < 1280; x += 92) line(ctx, x, 552, x - 26, 620, 'rgba(40,24,10,0.4)', 3);
  // Window on the left: dusk sea beyond, curtains, a plant
  rect(ctx, 86, 92, 238, 264, PALETTE.woodDark);
  gradient(ctx, 100, 106, 210, 236, [[0, '#f6b26e'], [0.55, '#c96f4a'], [1, '#33566b']]);
  rect(ctx, 100, 268, 210, 74, PALETTE.seaDeep);
  ctx.beginPath();
  ctx.moveTo(100, 268);
  for (let x = 100; x <= 310; x += 26) ctx.quadraticCurveTo(x + 13, 258, x + 26, 268);
  ctx.lineTo(310, 342); ctx.lineTo(100, 342); ctx.closePath();
  ctx.fillStyle = '#2b6f79'; ctx.fill();
  ellipse(ctx, 268, 138, 24, 24, '#ffe9b0');
  line(ctx, 205, 106, 205, 342, PALETTE.woodDark, 8);
  line(ctx, 100, 224, 310, 224, PALETTE.woodDark, 8);
  rect(ctx, 92, 92, 30, 264, '#a03d2a');
  rect(ctx, 288, 92, 30, 264, '#a03d2a');
  rect(ctx, 150, 330, 110, 16, PALETTE.woodDark);
  ellipse(ctx, 205, 322, 20, 12, '#b8573f');
  line(ctx, 205, 322, 196, 296, '#3f7a3a', 4);
  line(ctx, 205, 322, 214, 292, '#4c8a44', 4);
  line(ctx, 205, 322, 205, 288, '#3f7a3a', 4);
  // The desk in the middle: chart, letter, lamp, and the brass key catching the light
  drawSeaChart(ctx, 470, 96, 210, 128);
  rect(ctx, 520, 386, 330, 26, PALETTE.wood);
  rect(ctx, 540, 412, 22, 138, PALETTE.woodDark);
  rect(ctx, 808, 412, 22, 138, PALETTE.woodDark);
  rect(ctx, 540, 470, 290, 16, PALETTE.woodDark);
  // Papers and the letter on the desk
  ctx.save();
  ctx.translate(640, 398); ctx.rotate(-0.06);
  rect(ctx, -64, -26, 128, 44, '#f2e7cb');
  ctx.strokeStyle = '#9aa5b1'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-52, -12 + i * 12); ctx.lineTo(50, -12 + i * 12); ctx.stroke(); }
  ctx.restore();
  // Desk lamp with a warm pool of light
  line(ctx, 792, 386, 812, 322, PALETTE.brassDark, 7);
  ctx.fillStyle = PALETTE.tealDark;
  ctx.beginPath(); ctx.moveTo(788, 322); ctx.lineTo(838, 322); ctx.lineTo(826, 292); ctx.lineTo(800, 292); ctx.closePath(); ctx.fill();
  const glow = ctx.createRadialGradient(812, 330, 8, 812, 330, 120);
  glow.addColorStop(0, 'rgba(255,216,115,0.5)'); glow.addColorStop(1, 'rgba(255,216,115,0)');
  ctx.fillStyle = glow; ctx.fillRect(690, 210, 250, 220);
  // Shelf of jars and books above the desk
  rect(ctx, 452, 268, 300, 12, PALETTE.woodDark);
  const jarColors = ['#c96f4a', '#7d94a8', '#a8b56b', '#d9a441'];
  jarColors.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.roundRect(472 + i * 44, 226, 30, 42, 6); ctx.fill();
    rect(ctx, 478 + i * 44, 218, 18, 9, PALETTE.woodDark);
  });
  const bookColors = ['#7a3030', '#31435f', '#14655e', '#8a6d2f'];
  bookColors.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.fillRect(664 + i * 20, 224, 15, 44);
  });
  // Kettle on its little stove, left of the desk, gently steaming
  rect(ctx, 356, 430, 108, 120, '#3c414d');
  rect(ctx, 366, 420, 88, 14, '#2c303a');
  ellipse(ctx, 410, 512, 26, 10, '#e2703a');
  ctx.fillStyle = '#22262f';
  ctx.beginPath(); ctx.ellipse(410, 448, 42, 34, 0, 0, Math.PI * 2); ctx.fill();
  line(ctx, 376, 436, 356, 414, '#22262f', 9);
  ctx.beginPath(); ctx.arc(410, 404, 16, Math.PI, 0); ctx.strokeStyle = '#22262f'; ctx.lineWidth = 6; ctx.stroke();
  ctx.strokeStyle = 'rgba(245,248,250,0.6)'; ctx.lineWidth = 4;
  const steam = Math.sin(t * 2.4) * 6;
  ctx.beginPath(); ctx.moveTo(362, 402); ctx.quadraticCurveTo(354 + steam, 372, 364, 344); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(376, 400); ctx.quadraticCurveTo(384 + steam, 376, 376, 352); ctx.stroke();
  // The hearth on the right: stone, mantel, fire, Bram's chair and a sleeping rug
  rect(ctx, 966, 178, 262, 372, '#7e8593');
  for (let y = 210; y < 540; y += 44) line(ctx, 966, y, 1228, y, 'rgba(40,44,56,0.35)', 3);
  for (let x = 1010; x < 1228; x += 62) line(ctx, x, 178, x, 550, 'rgba(40,44,56,0.22)', 3);
  rect(ctx, 946, 158, 302, 24, PALETTE.woodDark);
  rect(ctx, 1014, 330, 166, 220, '#2c2620');
  const fire = ctx.createRadialGradient(1097, 470, 10, 1097, 470, 130);
  fire.addColorStop(0, 'rgba(255,190,90,0.85)'); fire.addColorStop(1, 'rgba(255,120,40,0)');
  ctx.fillStyle = fire; ctx.fillRect(980, 330, 240, 220);
  ctx.fillStyle = '#e2703a';
  ctx.beginPath();
  ctx.moveTo(1052, 540);
  ctx.quadraticCurveTo(1046, 462 + Math.sin(t * 7) * 7, 1090, 428);
  ctx.quadraticCurveTo(1118, 470, 1106, 540);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f2c94c';
  ctx.beginPath();
  ctx.moveTo(1072, 540);
  ctx.quadraticCurveTo(1074, 486 + Math.sin(t * 9 + 2) * 6, 1096, 462);
  ctx.quadraticCurveTo(1110, 496, 1100, 540);
  ctx.closePath(); ctx.fill();
  line(ctx, 1036, 544, 1160, 528, '#4a2f18', 13);
  line(ctx, 1044, 528, 1152, 546, '#54331d', 11);
  // Clock and a portrait of a younger Bram on the mantel
  ellipse(ctx, 1030, 128, 26, 26, PALETTE.brass);
  ellipse(ctx, 1030, 128, 20, 20, '#f6ead2');
  line(ctx, 1030, 128, 1030, 114, '#1d2433', 3);
  line(ctx, 1030, 128, 1042, 134, '#1d2433', 3);
  rect(ctx, 1150, 92, 62, 66, PALETTE.woodDark);
  rect(ctx, 1158, 100, 46, 50, '#7d94a8');
  ellipse(ctx, 1181, 124, 10, 12, '#eec39a');
  rect(ctx, 1168, 136, 26, 14, '#c9973f');
  // Biscuit tin on the rug by the hearth — Miso's throne room
  ellipse(ctx, 1088, 586, 120, 26, '#8a3b2e');
  ellipse(ctx, 1088, 586, 92, 18, '#a34a38');
  if (!state.flags.biscuitTaken) {
    ctx.fillStyle = '#c8ccd4';
    ctx.beginPath(); ctx.roundRect(920, 520, 62, 36, 8); ctx.fill();
    rect(ctx, 920, 514, 62, 12, '#9aa1ad');
    ctx.fillStyle = '#8a5a28';
    ctx.font = 'bold 13px Trebuchet MS, sans-serif';
    ctx.fillText('FISH', 938, 546);
  }
  // The cottage door, far left, to the harbour
  rect(ctx, 16, 218, 108, 332, PALETTE.wood);
  rect(ctx, 28, 234, 84, 140, '#8a5a36');
  rect(ctx, 28, 392, 84, 140, '#8a5a36');
  ellipse(ctx, 108, 392, 7, 7, PALETTE.brass);
  ctx.fillStyle = '#f6ead2';
  ctx.font = 'bold 14px Trebuchet MS, sans-serif';
  ctx.fillText('TO THE HARBOUR →', 8, 204);
}

export function paintHarbor(ctx, state, t) {
  // Dusk sky over the harbour; the lighthouse itself is the focal point, centre-right.
  gradient(ctx, 0, 0, 1280, 624, [[0, '#f7c489'], [0.42, '#e88a5c'], [0.62, '#7d6a8a'], [1, '#33566b']]);
  ellipse(ctx, 210, 120, 46, 46, '#ffedb5');
  const sunGlow = ctx.createRadialGradient(210, 120, 10, 210, 120, 190);
  sunGlow.addColorStop(0, 'rgba(255,220,150,0.65)'); sunGlow.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = sunGlow; ctx.fillRect(0, 0, 420, 320);
  // Gulls
  ctx.strokeStyle = 'rgba(40,50,70,0.7)'; ctx.lineWidth = 3;
  for (const [gx, gy, s] of [[420, 96, 15], [486, 130, 11], [356, 158, 9]]) {
    const flap = Math.sin(t * 3 + gx) * 4;
    ctx.beginPath();
    ctx.moveTo(gx - s, gy + flap); ctx.quadraticCurveTo(gx - s * 0.3, gy - 6, gx, gy);
    ctx.quadraticCurveTo(gx + s * 0.3, gy - 6, gx + s, gy + flap);
    ctx.stroke();
  }
  // Distant headland and the mail boat, small and patient on the horizon
  ctx.fillStyle = '#4a5a74';
  ctx.beginPath();
  ctx.moveTo(0, 372); ctx.quadraticCurveTo(180, 316, 380, 366); ctx.lineTo(380, 400); ctx.lineTo(0, 400); ctx.closePath(); ctx.fill();
  rect(ctx, 566, 370, 74, 16, '#31435f');
  rect(ctx, 592, 352, 30, 18, '#e8e2cf');
  rect(ctx, 606, 326, 6, 28, '#31435f');
  ellipse(ctx, 640, 374, 5, 8, '#ffd873');
  // Sea
  gradient(ctx, 0, 388, 1280, 140, [[0, '#3d7f8c'], [1, '#1d4e5e']]);
  ctx.strokeStyle = 'rgba(255,240,210,0.35)'; ctx.lineWidth = 3;
  for (let i = 0; i < 7; i++) {
    const wy = 404 + i * 17;
    const off = Math.sin(t * 1.6 + i * 1.7) * 14;
    ctx.beginPath();
    for (let x = 20 + off; x < 1240; x += 120) ctx.quadraticCurveTo(x + 30, wy - 5, x + 60, wy);
    ctx.stroke();
  }
  // The quay: stone, posts, rope, crates
  rect(ctx, 0, 522, 1280, 102, '#6d6a63');
  for (let x = 30; x < 1280; x += 110) line(ctx, x, 526, x - 14, 620, 'rgba(30,30,34,0.3)', 3);
  line(ctx, 0, 552, 1280, 552, 'rgba(30,30,34,0.25)', 3);
  for (const px of [90, 330, 1180]) {
    rect(ctx, px, 470, 20, 84, PALETTE.woodDark);
    ellipse(ctx, px + 10, 470, 13, 6, '#6e5138');
  }
  ctx.strokeStyle = '#c9b18a'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(100, 492); ctx.quadraticCurveTo(215, 522, 340, 492); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(350, 492); ctx.quadraticCurveTo(700, 540, 1190, 494); ctx.stroke();
  // Rowboat Gullwing, bobbing at the left
  const bobY = Math.sin(t * 1.8) * 5;
  ctx.save();
  ctx.translate(196, 486 + bobY); ctx.rotate(Math.sin(t * 1.3) * 0.02);
  ctx.fillStyle = '#a34a38';
  ctx.beginPath();
  ctx.moveTo(-118, 0); ctx.lineTo(118, 0); ctx.lineTo(84, 38); ctx.quadraticCurveTo(0, 52, -84, 38); ctx.closePath(); ctx.fill();
  rect(ctx, -118, -10, 236, 12, PALETTE.wood);
  line(ctx, -52, 8, 66, 30, PALETTE.woodDark, 7);
  ctx.fillStyle = '#f6ead2';
  ctx.font = 'bold 16px Trebuchet MS, sans-serif';
  ctx.fillText('GULLWING', -48, 26);
  ctx.restore();
  // Crates and barrels, centre-left
  for (const [cx, cy, s] of [[468, 452, 74], [548, 470, 56], [486, 392, 58]]) {
    rect(ctx, cx, cy, s, s * 0.82, PALETTE.wood);
    line(ctx, cx, cy, cx + s, cy + s * 0.82, PALETTE.woodDark, 4);
    line(ctx, cx + s, cy, cx, cy + s * 0.82, PALETTE.woodDark, 4);
    ctx.strokeStyle = PALETTE.woodDark; ctx.lineWidth = 4; ctx.strokeRect(cx, cy, s, s * 0.82);
  }
  ellipse(ctx, 664, 452, 30, 12, '#6e5138');
  rect(ctx, 636, 452, 56, 66, '#7a4b2a');
  ellipse(ctx, 664, 518, 30, 10, '#54331d');
  line(ctx, 636, 472, 692, 472, PALETTE.woodDark, 4);
  line(ctx, 636, 498, 692, 498, PALETTE.woodDark, 4);
  // The tide bell on its post
  line(ctx, 760, 372, 760, 520, PALETTE.woodDark, 10);
  line(ctx, 716, 372, 806, 372, PALETTE.woodDark, 9);
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.moveTo(748, 380); ctx.quadraticCurveTo(738, 416, 730, 428); ctx.lineTo(776, 428); ctx.quadraticCurveTo(768, 416, 758, 380); ctx.closePath(); ctx.fill();
  ellipse(ctx, 753, 434, 6, 5, PALETTE.brassDark);
  // THE LIGHTHOUSE — tall, striped, with the great door at its base (the focal point)
  const lx = 950;
  ctx.fillStyle = 'rgba(20,24,36,0.25)';
  ellipse(ctx, lx + 90, 560, 190, 20, 'rgba(20,24,36,0.25)');
  ctx.fillStyle = '#e8e2cf';
  ctx.beginPath();
  ctx.moveTo(lx, 548); ctx.lineTo(lx + 26, 130); ctx.lineTo(lx + 154, 130); ctx.lineTo(lx + 180, 548); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#b8452f';
  ctx.beginPath();
  ctx.moveTo(lx + 8, 428); ctx.lineTo(lx + 16, 322); ctx.lineTo(lx + 164, 322); ctx.lineTo(lx + 172, 428); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(lx + 20, 236); ctx.lineTo(lx + 24, 168); ctx.lineTo(lx + 156, 168); ctx.lineTo(lx + 160, 236); ctx.closePath(); ctx.fill();
  // Lamp room and roof
  rect(ctx, lx + 34, 78, 112, 56, '#31435f');
  rect(ctx, lx + 44, 88, 92, 38, state.flags.lampLit ? '#ffd873' : '#9fc4cc');
  ctx.fillStyle = '#22304a';
  ctx.beginPath(); ctx.moveTo(lx + 22, 80); ctx.lineTo(lx + 90, 34); ctx.lineTo(lx + 158, 80); ctx.closePath(); ctx.fill();
  line(ctx, lx + 28, 134, lx + 152, 134, '#22304a', 8);
  // Small round windows up the tower
  for (const wy of [272, 380, 478]) ellipse(ctx, lx + 90, wy, 13, 13, '#31435f');
  // The great door
  const doorGlow = state.flags.doorOpen;
  rect(ctx, lx + 52, 416, 78, 132, doorGlow ? '#5a4028' : PALETTE.woodDark);
  ctx.fillStyle = doorGlow ? '#8a6136' : PALETTE.wood;
  ctx.fillRect(lx + 58, 422, 66, 126);
  line(ctx, lx + 91, 422, lx + 91, 548, PALETTE.woodDark, 4);
  ellipse(ctx, lx + 112, 488, 7, 7, PALETTE.brass);
  if (!doorGlow) {
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath(); ctx.roundRect(lx + 80, 470, 22, 28, 4); ctx.fill();
    ellipse(ctx, lx + 91, 480, 5, 5, PALETTE.woodDark);
  }
  ctx.fillStyle = '#f6ead2';
  ctx.font = 'bold 15px Trebuchet MS, sans-serif';
  ctx.fillText('LIGHTHOUSE', lx + 34, 404);
}

export function paintLampRoom(ctx, state, t) {
  // A round stone room; the great lens is the whole picture — centre, huge, glowing.
  gradient(ctx, 0, 0, 1280, 624, [[0, '#3a4356'], [1, '#232a38']]);
  ctx.strokeStyle = 'rgba(160,175,200,0.16)'; ctx.lineWidth = 3;
  for (let y = 60; y < 560; y += 62) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke(); }
  for (let x = 60; x < 1280; x += 120) line(ctx, x, 0, x - 30, 560, 'rgba(160,175,200,0.10)', 3);
  rect(ctx, 0, 540, 1280, 84, '#1b212e');
  for (let x = 16; x < 1280; x += 84) line(ctx, x, 544, x + 40, 620, 'rgba(160,175,200,0.12)', 3);
  // Two small windows showing the dusk and the sea far below
  for (const wx of [120, 1010]) {
    ellipse(ctx, wx + 60, 190, 62, 78, '#0e1624');
    const g = ctx.createLinearGradient(0, 120, 0, 268);
    g.addColorStop(0, '#e88a5c'); g.addColorStop(1, '#33566b');
    ctx.save();
    ctx.beginPath(); ctx.ellipse(wx + 60, 190, 52, 68, 0, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = g; ctx.fillRect(wx, 112, 130, 160);
    rect(ctx, wx, 216, 130, 60, '#1d4e5e');
    ctx.restore();
    ctx.strokeStyle = '#59637a'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.ellipse(wx + 60, 190, 62, 78, 0, 0, Math.PI * 2); ctx.stroke();
    line(ctx, wx + 60, 112, wx + 60, 268, '#59637a', 6);
  }
  // The lens pedestal
  rect(ctx, 540, 470, 200, 90, '#4a5468');
  rect(ctx, 520, 448, 240, 26, '#39435a');
  rect(ctx, 586, 388, 108, 62, '#39435a');
  // THE GREAT LENS — concentric brass rings and prismatic glass, lit or dark
  const lit = state.flags.lampLit;
  const clean = state.flags.lensClean;
  if (lit) {
    const halo = ctx.createRadialGradient(640, 268, 30, 640, 268, 330);
    halo.addColorStop(0, 'rgba(255,216,115,0.75)'); halo.addColorStop(1, 'rgba(255,216,115,0)');
    ctx.fillStyle = halo; ctx.fillRect(280, 0, 720, 580);
  }
  for (let ring = 0; ring < 4; ring++) {
    const r = 148 - ring * 32;
    ctx.fillStyle = lit ? (ring % 2 ? '#ffdf8e' : '#f7c65c') : (clean ? (ring % 2 ? '#bfe0e6' : '#93bfc9') : (ring % 2 ? '#7d99a0' : '#67828a'));
    ctx.beginPath(); ctx.ellipse(640, 268, r * 0.82, r, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = PALETTE.brassDark; ctx.lineWidth = 5; ctx.stroke();
  }
  ellipse(ctx, 640, 268, 34, 44, lit ? '#fff3c4' : '#54707a');
  if (!clean && !lit) {
    // Salt film streaks on the dirty lens
    ctx.strokeStyle = 'rgba(240,246,248,0.5)'; ctx.lineWidth = 7;
    for (const [sx, sy, len] of [[586, 190, 90], [648, 160, 120], [700, 220, 80], [610, 300, 70]]) {
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + 8, sy + len / 2, sx - 4, sy + len); ctx.stroke();
    }
  }
  if (lit) {
    // Light rays fanning out, slowly turning with the clockwork
    ctx.save();
    ctx.translate(640, 268);
    ctx.rotate(Math.sin(t * 0.7) * 0.06);
    ctx.fillStyle = 'rgba(255,224,140,0.20)';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-560, -90); ctx.lineTo(-560, 90); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(560, -90); ctx.lineTo(560, 90); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  // The lamp mechanism at the lens's heart-left: oil reservoir and burner
  rect(ctx, 352, 402, 108, 66, '#31435f');
  ellipse(ctx, 406, 402, 54, 14, '#22304a');
  ctx.fillStyle = state.flags.lampOiled ? '#d9a441' : '#59637a';
  ctx.beginPath(); ctx.ellipse(406, 434, 26, 16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f6ead2';
  ctx.font = 'bold 14px Trebuchet MS, sans-serif';
  ctx.fillText('LAMP & OIL', 356, 388);
  // The clockwork crank on the right, with its gears
  for (const [gx, gy, gr] of [[902, 420, 34], [958, 448, 24], [884, 462, 18]]) {
    ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.stroke();
    for (let tooth = 0; tooth < 6; tooth++) {
      const a = tooth * Math.PI / 3 + t * (lit ? 0.5 : 0);
      line(ctx, gx + Math.cos(a) * gr, gy + Math.sin(a) * gr, gx + Math.cos(a) * (gr + 9), gy + Math.sin(a) * (gr + 9), PALETTE.brass, 6);
    }
  }
  line(ctx, 902, 420, 986, 380, PALETTE.brassDark, 9);
  ellipse(ctx, 992, 376, 12, 12, PALETTE.red);
  ctx.fillStyle = '#f6ead2';
  ctx.font = 'bold 14px Trebuchet MS, sans-serif';
  ctx.fillText('CRANK', 936, 352);
  // Tool shelf: spare wicks, a funnel, Bram's notebook
  rect(ctx, 120, 470, 210, 14, PALETTE.woodDark);
  rect(ctx, 140, 428, 44, 42, '#7d94a8');
  rect(ctx, 200, 438, 60, 32, '#8a3b2e');
  ctx.fillStyle = '#f2e7cb';
  ctx.font = 'italic 12px Georgia, serif';
  ctx.fillText('drill book', 204, 458);
  // The stair door, far left, back down to the harbour
  rect(ctx, 24, 330, 96, 230, PALETTE.woodDark);
  rect(ctx, 32, 340, 80, 220, '#5a4028');
  ellipse(ctx, 100, 452, 6, 6, PALETTE.brass);
  ctx.fillStyle = '#f6ead2';
  ctx.font = 'bold 13px Trebuchet MS, sans-serif';
  ctx.fillText('↓ STAIRS', 30, 318);
}

export function paintEnding(ctx, state, t) {
  // Night. The same harbour, transformed: the beam sweeps the water and the mail
  // boat answers, safe past the reef. A re-read of scene two, in the dark.
  gradient(ctx, 0, 0, 1280, 624, [[0, '#101c33'], [0.6, '#16283f'], [1, '#1d3a4a']]);
  // Stars
  ctx.fillStyle = 'rgba(255,250,230,0.85)';
  for (let i = 0; i < 70; i++) {
    const sx = (i * 173) % 1280;
    const sy = (i * 97) % 240;
    const tw = 1 + ((i * 7) % 3) * 0.6 + Math.sin(t * 2 + i) * 0.4;
    ctx.fillRect(sx, sy, tw, tw);
  }
  ellipse(ctx, 1120, 84, 30, 30, '#f4ecd2');
  ellipse(ctx, 1108, 76, 26, 26, '#101c33');
  // The sweeping beam, turning slowly
  const angle = Math.sin(t * 0.45) * 0.5;
  ctx.save();
  ctx.translate(1040, 118);
  ctx.rotate(angle);
  const beam = ctx.createLinearGradient(0, 0, -880, 0);
  beam.addColorStop(0, 'rgba(255,224,140,0.55)'); beam.addColorStop(1, 'rgba(255,224,140,0)');
  ctx.fillStyle = beam;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-880, -105); ctx.lineTo(-880, 105); ctx.closePath(); ctx.fill();
  ctx.restore();
  // Sea with a path of light
  gradient(ctx, 0, 388, 1280, 140, [[0, '#274b5e'], [1, '#12242f']]);
  ctx.strokeStyle = 'rgba(255,224,140,0.4)'; ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) {
    const wy = 420 + i * 22;
    const off = Math.sin(t * 1.8 + i * 2.1) * 16;
    ctx.beginPath(); ctx.moveTo(760 + off, wy); ctx.lineTo(1010 + off, wy); ctx.stroke();
  }
  // The mail boat, safe, lit windows, mid-harbour
  rect(ctx, 480, 368, 120, 24, '#0e1624');
  rect(ctx, 512, 344, 52, 24, '#1c2c44');
  for (let i = 0; i < 3; i++) rect(ctx, 520 + i * 17, 350, 9, 9, '#ffd873');
  rect(ctx, 556, 318, 5, 28, '#0e1624');
  ellipse(ctx, 566, 316, 4, 6, '#ffd873');
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(600, 392); ctx.quadraticCurveTo(660, 384, 730, 392); ctx.stroke();
  // Quay in shadow
  rect(ctx, 0, 522, 1280, 102, '#232733');
  for (let x = 30; x < 1280; x += 110) line(ctx, x, 526, x - 14, 620, 'rgba(0,0,0,0.4)', 3);
  // The lighthouse, beam lit, on the right — same silhouette as the dusk scene
  const lx = 950;
  ctx.fillStyle = '#cfd6de';
  ctx.beginPath();
  ctx.moveTo(lx, 548); ctx.lineTo(lx + 26, 130); ctx.lineTo(lx + 154, 130); ctx.lineTo(lx + 180, 548); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#7e2f22';
  ctx.beginPath();
  ctx.moveTo(lx + 8, 428); ctx.lineTo(lx + 16, 322); ctx.lineTo(lx + 164, 322); ctx.lineTo(lx + 172, 428); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(lx + 20, 236); ctx.lineTo(lx + 24, 168); ctx.lineTo(lx + 156, 168); ctx.lineTo(lx + 160, 236); ctx.closePath(); ctx.fill();
  rect(ctx, lx + 34, 78, 112, 56, '#22304a');
  rect(ctx, lx + 44, 88, 92, 38, '#ffd873');
  const halo = ctx.createRadialGradient(lx + 90, 110, 6, lx + 90, 110, 90);
  halo.addColorStop(0, 'rgba(255,216,115,0.8)'); halo.addColorStop(1, 'rgba(255,216,115,0)');
  ctx.fillStyle = halo; ctx.fillRect(lx, 20, 190, 190);
  ctx.fillStyle = '#101c33';
  ctx.beginPath(); ctx.moveTo(lx + 22, 80); ctx.lineTo(lx + 90, 34); ctx.lineTo(lx + 158, 80); ctx.closePath(); ctx.fill();
}

export const PAINTERS = {
  cottage: paintCottage,
  harbor: paintHarbor,
  lampRoom: paintLampRoom,
  ending: paintEnding,
};
