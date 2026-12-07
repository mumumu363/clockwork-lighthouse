// render.js — everything that turns state into pixels each frame: the painted scene,
// the cast in their places, the hotspot glints and hover label, the dialogue box,
// the inventory strip and the custom cursor label. Drawing only — no game rules here.

import { FONT, GAME_TITLE, PALETTE, STAGE } from './config.js';
import { PAINTERS } from './painting.js';
import { drawBram, drawItemIcon, drawMiri, drawMiso } from './characters.js';
import { SCENES, visibleHotspots } from './scenes.js';
import { HINTS, ITEM_TEXT } from './story.js';
import { isTalking } from './state.js';

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  const view = { scale: 1, x: 0, y: 0 };

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    const width = Math.round(window.innerWidth * ratio);
    const height = Math.round(window.innerHeight * ratio);
    canvas.width = width;
    canvas.height = height;
    view.scale = Math.min(width / STAGE.width, height / STAGE.height);
    view.x = (width - STAGE.width * view.scale) / 2;
    view.y = (height - STAGE.height * view.scale) / 2;
  }
  window.addEventListener('resize', resize);
  resize();

  /** Convert a pointer position in page pixels to stage coordinates. */
  function toStage(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const ratioX = canvas.width / rect.width;
    const ratioY = canvas.height / rect.height;
    return {
      x: ((clientX - rect.left) * ratioX - view.x) / view.scale,
      y: ((clientY - rect.top) * ratioY - view.y) / view.scale,
    };
  }

  function text(value, x, y, size, color, align = 'left', weight = 'normal') {
    ctx.fillStyle = color;
    ctx.font = `${weight} ${size}px ${FONT}`;
    ctx.textAlign = align;
    ctx.fillText(value, x, y);
    ctx.textAlign = 'left';
  }

  function wrap(value, maxWidth, size, weight = 'normal') {
    ctx.font = `${weight} ${size}px ${FONT}`;
    const words = value.split(' ');
    const lines = [];
    let current = '';
    for (const word of words) {
      const trial = current ? `${current} ${word}` : word;
      if (ctx.measureText(trial).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else current = trial;
    }
    if (current) lines.push(current);
    return lines;
  }

  function drawHotspotGlints(state, t) {
    for (const hotspot of visibleHotspots(state)) {
      const cx = hotspot.x;
      const cy = hotspot.y - hotspot.h / 2 - 10;
      const pulse = 0.6 + Math.sin(t * 3 + hotspot.x) * 0.4;
      ctx.save();
      ctx.globalAlpha = 0.55 + pulse * 0.4;
      ctx.fillStyle = PALETTE.lampGlow;
      ctx.translate(cx, cy);
      ctx.rotate(Math.PI / 4);
      const s = 5 + pulse * 2;
      ctx.fillRect(-s / 2, -s / 2, s, s);
      ctx.restore();
      if (state.hover === hotspot) {
        ctx.save();
        ctx.strokeStyle = 'rgba(255,216,115,0.95)';
        ctx.lineWidth = 3;
        ctx.setLineDash([10, 7]);
        ctx.strokeRect(hotspot.x - hotspot.w / 2, hotspot.y - hotspot.h / 2, hotspot.w, hotspot.h);
        ctx.restore();
      }
    }
  }

  function drawCast(state, t, bob) {
    const floor = STAGE.floorY;
    if (state.scene === 'cottage') {
      drawMiso(ctx, 1096, 592, t, state.flags.catFed);
      if (!state.flags.keyTaken) {
        // The brass key on the desk, catching the lamp light
        ctx.save();
        ctx.translate(716, 380);
        ctx.rotate(-0.4);
        ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(-8, 0, 7, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-2, 4); ctx.lineTo(14, 14); ctx.stroke();
        ctx.restore();
      }
    }
    if (state.scene === 'harbor') drawBram(ctx, 850, floor, t);
    if (state.scene === 'ending') {
      drawBram(ctx, 706, floor, t);
      drawMiso(ctx, 286, 606, t, state.flags.catFed);
    }
    const miri = state.miri;
    drawMiri(ctx, miri.x, floor, miri.facing, miri.walking ? bob : 0, state.scene === 'lampRoom');
  }

  function drawDialogue(state) {
    if (!isTalking(state)) return;
    const line = state.currentLine;
    // Dialogue rides at the TOP of the stage, adventure-game style, so the cast and
    // the painted scene stay fully visible underneath while anyone is talking.
    ctx.fillStyle = 'rgba(24,28,42,0.92)';
    ctx.beginPath(); ctx.roundRect(105, 86, 865, 132, 14); ctx.fill();
    ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(105, 86, 865, 132, 14); ctx.stroke();
    const speakerColor = line.who === 'Miri' ? '#7fd4c9' : line.who === 'Bram' ? '#f2c94c' : line.who === 'Miso' ? '#c3cad6' : '#e8a2a2';
    text(line.who.toUpperCase(), 137, 122, 19, speakerColor, 'left', 'bold');
    const lines = wrap(line.text, 800, 25);
    lines.forEach((part, i) => text(part, 137, 158 + i * 30, 25, PALETTE.cream));
    const blink = Math.floor(performance.now() / 500) % 2 === 0;
    if (blink) text('▼ click', 940, 204, 15, PALETTE.brass, 'right');
  }

  function drawInventory(state) {
    ctx.fillStyle = '#171c28';
    ctx.fillRect(0, STAGE.uiTop, STAGE.width, STAGE.height - STAGE.uiTop);
    ctx.fillStyle = PALETTE.brassDark;
    ctx.fillRect(0, STAGE.uiTop, STAGE.width, 3);
    text(GAME_TITLE, 22, 660, 20, PALETTE.paper, 'left', 'bold');
    text(SCENES[state.scene].title, 22, 688, 16, '#9fb4c7');
    // Slots, centred: up to six, each a framed square with the item's painted icon
    const slot = 62;
    const gap = 12;
    const total = 6 * slot + 5 * gap;
    const startX = (STAGE.width - total) / 2 + 60;
    for (let i = 0; i < 6; i++) {
      const x = startX + i * (slot + gap);
      const y = STAGE.uiTop + 17;
      const item = state.inventory[i];
      ctx.fillStyle = item && state.selected === item ? '#3d3423' : '#232a3a';
      ctx.beginPath(); ctx.roundRect(x, y, slot, slot, 9); ctx.fill();
      ctx.strokeStyle = item && state.selected === item ? PALETTE.brass : '#46536c';
      ctx.lineWidth = item && state.selected === item ? 3 : 2;
      ctx.beginPath(); ctx.roundRect(x, y, slot, slot, 9); ctx.stroke();
      if (item) {
        drawItemIcon(ctx, item, x + slot / 2, y + slot / 2, 44);
        state.inventorySlots = state.inventorySlots || [];
        state.inventorySlots[i] = { item, x, y, w: slot, h: slot };
      }
    }
    // The selected item's name and story, right of the slots
    if (state.selected && ITEM_TEXT[state.selected]) {
      text(ITEM_TEXT[state.selected].name, 1010, 662, 18, PALETTE.lampGlow, 'left', 'bold');
      const blurb = wrap(ITEM_TEXT[state.selected].blurb, 250, 13.5);
      blurb.slice(0, 3).forEach((part, i) => text(part, 1010, 684 + i * 16, 13.5, '#c8d2de'));
    } else {
      const hint = wrap(HINTS[state.scene], 250, 13.5);
      hint.slice(0, 4).forEach((part, i) => text(part, 1010, 662 + i * 16, 13.5, '#8fa2b5'));
    }
  }

  function drawSceneBanner(state) {
    ctx.fillStyle = 'rgba(24,28,42,0.72)';
    ctx.beginPath(); ctx.roundRect(18, 16, 330, 56, 10); ctx.fill();
    text(SCENES[state.scene].title, 34, 44, 20, PALETTE.paper, 'left', 'bold');
    text(SCENES[state.scene].subtitle, 34, 66, 14, '#b9c8d8');
  }

  function drawEndingPanel(state, t) {
    if (!state.finished || isTalking(state)) return;
    ctx.fillStyle = 'rgba(16,22,38,0.88)';
    ctx.beginPath(); ctx.roundRect(390, 196, 500, 240, 18); ctx.fill();
    ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(390, 196, 500, 240, 18); ctx.stroke();
    text('THE END', 640, 272, 52, PALETTE.lampGlow, 'center', 'bold');
    text('The Clockwork Lighthouse is lit,', 640, 322, 22, PALETTE.cream, 'center');
    text('and the mail boat is safe past the reef.', 640, 352, 22, PALETTE.cream, 'center');
    text(state.flags.catFed ? 'Miso was fed. Bram was warmed. A perfect drill.' : 'Bram was warmed. A fine drill.', 640, 392, 17, '#9fb4c7', 'center');
    text('Click anywhere to read the evening again — R restarts', 640, 420, 14, '#8fa2b5', 'center');
  }

  function drawCursorLabel(state, mouse) {
    if (!mouse || !state.hover || isTalking(state)) return;
    const label = state.selected
      ? `Use ${ITEM_TEXT[state.selected].name} with ${state.hover.label}`
      : state.hover.label;
    ctx.font = `bold 17px ${FONT}`;
    const width = ctx.measureText(label).width + 26;
    const x = Math.min(mouse.x + 18, STAGE.width - width - 8);
    const y = Math.max(mouse.y - 44, 8);
    ctx.fillStyle = 'rgba(24,28,42,0.92)';
    ctx.beginPath(); ctx.roundRect(x, y, width, 32, 8); ctx.fill();
    ctx.strokeStyle = PALETTE.brass; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(x, y, width, 32, 8); ctx.stroke();
    text(label, x + 13, y + 22, 17, PALETTE.cream, 'left', 'bold');
  }

  function draw(state, t, bob, mouse) {
    ctx.fillStyle = '#10141f';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(view.x, view.y);
    ctx.scale(view.scale, view.scale);
    PAINTERS[state.scene](ctx, state, t);
    drawHotspotGlints(state, t);
    drawCast(state, t, bob);
    drawSceneBanner(state);
    drawDialogue(state);
    drawInventory(state);
    drawEndingPanel(state, t);
    drawCursorLabel(state, mouse);
    ctx.restore();
  }

  return { draw, toStage, resize };
}
