// characters.js — drawing the cast, each readable by silhouette alone:
// Miri in her teal keeper's coat and long orange scarf, Bram tall and stooped with
// his white beard and cap, and Miso the round harbour cat with one torn ear.
// Everything is drawn with canvas paths — no image files, so the game is fully
// self-contained and works offline from its own folder.

import { PALETTE } from './config.js';

function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

/** Miri, the apprentice keeper. `bob` is a 0..1 walk-cycle phase; she faces `facing`. */
export function drawMiri(ctx, x, y, facing, bob, holdingLamp) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing, 1);
  const lift = Math.sin(bob * Math.PI * 2) * 4;
  // Shadow
  ctx.fillStyle = 'rgba(20,24,36,0.30)';
  ellipse(ctx, 0, 4, 40, 9);
  // Legs and boots (they swap with the walk cycle)
  ctx.fillStyle = '#31435f';
  const legSwing = Math.sin(bob * Math.PI * 2) * 12;
  roundRect(ctx, -16 + legSwing * 0.5, -52, 13, 46, 5); ctx.fill();
  roundRect(ctx, 4 - legSwing * 0.5, -52, 13, 46, 5); ctx.fill();
  ctx.fillStyle = PALETTE.woodDark;
  roundRect(ctx, -19 + legSwing * 0.5, -12, 20, 10, 4); ctx.fill();
  roundRect(ctx, 2 - legSwing * 0.5, -12, 20, 10, 4); ctx.fill();
  // Teal coat — a clear A-line silhouette
  ctx.fillStyle = PALETTE.teal;
  ctx.beginPath();
  ctx.moveTo(-13, -148 + lift * 0.3);
  ctx.lineTo(13, -148 + lift * 0.3);
  ctx.lineTo(30, -50);
  ctx.quadraticCurveTo(0, -40, -30, -50);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = PALETTE.tealDark;
  roundRect(ctx, -30, -58, 60, 10, 5); ctx.fill();
  // Brass buttons
  ctx.fillStyle = PALETTE.brass;
  ellipse(ctx, 0, -128 + lift * 0.3, 4, 4);
  ellipse(ctx, 0, -106 + lift * 0.3, 4, 4);
  ellipse(ctx, 0, -84 + lift * 0.3, 4, 4);
  // Arm, swinging a little as she walks
  ctx.strokeStyle = PALETTE.tealDark;
  ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(10, -140 + lift * 0.3);
  ctx.quadraticCurveTo(30, -112, 26 + legSwing * 0.4, -88);
  ctx.stroke();
  // The long orange scarf streams behind her — her signature shape
  ctx.strokeStyle = PALETTE.scarf;
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(-6, -152 + lift * 0.3);
  ctx.quadraticCurveTo(-38, -146 + Math.sin(bob * Math.PI * 2 + 1) * 5, -58, -128);
  ctx.stroke();
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(-6, -146 + lift * 0.3);
  ctx.quadraticCurveTo(-32, -132, -46, -112);
  ctx.stroke();
  // Head: warm skin, dark bob haircut with a fringe, one determined eye visible
  ctx.fillStyle = '#f2c094';
  ellipse(ctx, 0, -172 + lift * 0.3, 21, 24);
  ctx.fillStyle = '#3a2a20';
  ctx.beginPath();
  ctx.arc(0, -178 + lift * 0.3, 22, Math.PI * 0.95, Math.PI * 2.05);
  ctx.lineTo(22, -160 + lift * 0.3);
  ctx.quadraticCurveTo(0, -170 + lift * 0.3, -22, -160 + lift * 0.3);
  ctx.closePath(); ctx.fill();
  roundRect(ctx, -23, -186 + lift * 0.3, 9, 34, 4); ctx.fill();
  ctx.fillStyle = '#1d2433';
  ellipse(ctx, 8, -170 + lift * 0.3, 3, 4.4);
  ctx.fillStyle = '#c96f4a';
  ellipse(ctx, 13, -160 + lift * 0.3, 4.5, 3);
  // The little storm lantern she always carries
  if (holdingLamp) {
    ctx.strokeStyle = PALETTE.brassDark; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(26, -90); ctx.lineTo(34, -76); ctx.stroke();
    ctx.fillStyle = PALETTE.brass;
    roundRect(ctx, 26, -78, 17, 22, 3); ctx.fill();
    ctx.fillStyle = PALETTE.lampGlow;
    roundRect(ctx, 29.5, -74, 10, 13, 2); ctx.fill();
  }
  ctx.restore();
}

/** Bram, the old keeper: tall, stooped, white beard, flat cap, pipe. Faces left. */
export function drawBram(ctx, x, y, t) {
  ctx.save();
  ctx.translate(x, y);
  const breathe = Math.sin(t * 1.4) * 2;
  ctx.fillStyle = 'rgba(20,24,36,0.30)';
  ellipse(ctx, 0, 4, 44, 9);
  // Legs in oilskin trousers
  ctx.fillStyle = '#4a4238';
  roundRect(ctx, -20, -58, 15, 52, 5); ctx.fill();
  roundRect(ctx, 6, -58, 15, 52, 5); ctx.fill();
  ctx.fillStyle = '#2e2a24';
  roundRect(ctx, -24, -12, 22, 10, 4); ctx.fill();
  roundRect(ctx, 4, -12, 22, 10, 4); ctx.fill();
  // Long mustard oilskin coat, stooped shoulders
  ctx.fillStyle = '#c9973f';
  ctx.beginPath();
  ctx.moveTo(-16, -168 + breathe);
  ctx.quadraticCurveTo(24, -176 + breathe, 26, -150 + breathe);
  ctx.lineTo(34, -54);
  ctx.quadraticCurveTo(0, -44, -34, -54);
  ctx.lineTo(-28, -146 + breathe);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#a87c2e';
  roundRect(ctx, -34, -62, 68, 9, 4); ctx.fill();
  // Arm resting on his stick
  ctx.strokeStyle = '#a87c2e'; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-20, -150 + breathe); ctx.quadraticCurveTo(-40, -116, -38, -84); ctx.stroke();
  ctx.strokeStyle = PALETTE.woodDark; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-40, -88); ctx.lineTo(-44, -4); ctx.stroke();
  // Head with the great white beard and flat cap
  ctx.fillStyle = '#eec39a';
  ellipse(ctx, -4, -188 + breathe, 20, 22);
  ctx.fillStyle = '#eef0ea';
  ctx.beginPath();
  ctx.moveTo(-22, -178 + breathe);
  ctx.quadraticCurveTo(-26, -128 + breathe, -6, -120 + breathe);
  ctx.quadraticCurveTo(16, -128 + breathe, 14, -178 + breathe);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#31435f';
  ctx.beginPath();
  ctx.ellipse(-4, -206 + breathe, 24, 9, -0.06, 0, Math.PI * 2); ctx.fill();
  roundRect(ctx, -30, -210 + breathe, 34, 7, 3); ctx.fill();
  ctx.fillStyle = '#1d2433';
  ellipse(ctx, -13, -190 + breathe, 2.8, 3.8);
  // Pipe, with a curl of smoke
  ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-20, -168 + breathe); ctx.lineTo(-30, -162 + breathe); ctx.stroke();
  ctx.strokeStyle = 'rgba(240,244,248,0.55)'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-32, -168 + breathe);
  ctx.quadraticCurveTo(-40, -186 + breathe, -30 + Math.sin(t * 2) * 4, -204 + breathe);
  ctx.stroke();
  ctx.restore();
}

/** Miso the harbour cat: round, grey, one torn ear, tail that answers the mouse. */
export function drawMiso(ctx, x, y, t, fed) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(20,24,36,0.28)';
  ellipse(ctx, 0, 3, 30, 7);
  // Tail curling slowly
  ctx.strokeStyle = '#6d7686'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(24, -12);
  ctx.quadraticCurveTo(44, -20, 40 + Math.sin(t * 2.2) * 5, -40);
  ctx.stroke();
  // Round body
  ctx.fillStyle = '#7c8698';
  ellipse(ctx, 0, -24, 30, 24);
  ctx.fillStyle = '#98a2b4';
  ellipse(ctx, -4, -18, 17, 13);
  // Head
  ctx.fillStyle = '#7c8698';
  ellipse(ctx, -14, -52, 19, 16);
  // Ears: one whole, one torn
  ctx.beginPath(); ctx.moveTo(-28, -62); ctx.lineTo(-24, -78); ctx.lineTo(-14, -66); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-4, -66); ctx.lineTo(2, -76); ctx.lineTo(6, -64); ctx.lineTo(1, -62); ctx.closePath(); ctx.fill();
  // Face: closed happy eyes when fed, watchful dots before
  ctx.strokeStyle = '#232a38'; ctx.lineWidth = 2.4;
  if (fed) {
    ctx.beginPath(); ctx.arc(-21, -52, 4, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    ctx.beginPath(); ctx.arc(-8, -52, 4, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  } else {
    ctx.fillStyle = '#232a38';
    ellipse(ctx, -21, -52, 2.4, 3.2);
    ellipse(ctx, -8, -52, 2.4, 3.2);
  }
  ctx.fillStyle = '#d98a94';
  ctx.beginPath(); ctx.moveTo(-16, -46); ctx.lineTo(-12, -46); ctx.lineTo(-14, -42.5); ctx.closePath(); ctx.fill();
  ctx.restore();
}

/** Small painted icons for the inventory strip, one per item id. */
export function drawItemIcon(ctx, item, x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  const s = size / 48;
  ctx.scale(s, s);
  ctx.lineWidth = 3;
  if (item === 'key') {
    ctx.strokeStyle = PALETTE.brass; ctx.fillStyle = PALETTE.brass;
    ctx.beginPath(); ctx.arc(-8, -8, 10, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-1, -1); ctx.lineTo(16, 16); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(9, 9); ctx.lineTo(16, 4); ctx.moveTo(13, 13); ctx.lineTo(20, 8); ctx.stroke();
  } else if (item === 'biscuit') {
    ctx.fillStyle = '#d9a05f';
    ctx.beginPath();
    ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-16, -12, -4, -10);
    ctx.lineTo(8, -14); ctx.lineTo(6, -4); ctx.lineTo(18, 2); ctx.lineTo(6, 6);
    ctx.quadraticCurveTo(0, 14, -8, 8); ctx.quadraticCurveTo(-16, 10, -16, 0);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#8a5a28';
    ellipse(ctx, -4, -2, 2.4, 2.4);
  } else if (item === 'tea') {
    ctx.fillStyle = '#b8452f';
    roundRect(ctx, -16, -8, 26, 20, 4); ctx.fill();
    ctx.strokeStyle = '#b8452f';
    ctx.beginPath(); ctx.arc(14, 2, 7, -Math.PI / 2, Math.PI / 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-6, -14); ctx.quadraticCurveTo(-9, -20, -5, -25); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(3, -14); ctx.quadraticCurveTo(0, -20, 4, -25); ctx.stroke();
  } else if (item === 'oilcan') {
    ctx.fillStyle = '#3f6d8e';
    roundRect(ctx, -12, -6, 24, 22, 4); ctx.fill();
    ctx.beginPath(); ctx.moveTo(10, -6); ctx.lineTo(20, -20); ctx.lineTo(24, -17); ctx.lineTo(15, -3); ctx.closePath(); ctx.fill();
    ctx.fillStyle = PALETTE.brass;
    roundRect(ctx, -8, -14, 14, 8, 3); ctx.fill();
    ctx.fillStyle = PALETTE.lampGlow;
    ellipse(ctx, 0, 5, 5, 7);
  } else if (item === 'cloth') {
    ctx.fillStyle = '#e9e2cf';
    ctx.beginPath();
    ctx.moveTo(-16, -12); ctx.quadraticCurveTo(0, -18, 16, -12);
    ctx.quadraticCurveTo(12, 2, 16, 14); ctx.quadraticCurveTo(0, 8, -16, 14);
    ctx.quadraticCurveTo(-11, 0, -16, -12);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#b9ac8d'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-10, -6); ctx.quadraticCurveTo(0, -10, 10, -6); ctx.stroke();
  }
  ctx.restore();
}
