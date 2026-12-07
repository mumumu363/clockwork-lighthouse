// main.js — boot and the game loop: the classic point & click verbs.
// Click a hotspot and Miri walks to it at once, then uses it; click an inventory
// item to pick it up in hand, then click a hotspot to use the two together; click
// while someone is talking to hear the next line. Arrow keys (or A/D) walk, E or
// Enter uses the nearest hotspot, and R restarts the evening once it has ended.
//
// ?shot=cottage|harbor|lamp|ending (with &seed=1) stages a fixed scene for the
// maker's screenshots and sets window.__shotReady once it has been painted twice.

import { REACH, STAGE, WALK_SPEED } from './config.js';
import { createState, advanceDialogue, isTalking } from './state.js';
import { hotspotAt, visibleHotspots, SCENES } from './scenes.js';
import { ITEM_TEXT } from './story.js';
import { say } from './state.js';
import { INTRO_LINES } from './story.js';
import { createRenderer } from './render.js';
import { createInput } from './input.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const canvas = document.getElementById('game');
const status = document.getElementById('status');
const renderer = createRenderer(canvas);

function announce(message) {
  if (status) status.textContent = message;
}

/** Which inventory slot (if any) a stage point falls in. */
function inventoryItemAt(state, x, y) {
  if (y < STAGE.uiTop || !state.inventorySlots) return null;
  for (const slot of state.inventorySlots) {
    if (slot && x >= slot.x && x <= slot.x + slot.w && y >= slot.y && y <= slot.y + slot.h) return slot.item;
  }
  return null;
}

function runGame() {
  const state = createState();
  window.__clockworkState = state;
  const input = createInput(canvas, renderer.toStage);
  let bob = 0;
  let last = performance.now();
  say(state, INTRO_LINES);
  announce('The Clockwork Lighthouse. Click to explore; the lamp must be lit by dusk.');

  function handleClick(at) {
    if (at.key) {
      if (at.key === 'KeyR' && state.finished) window.location.reload();
      if ((at.key === 'Enter' || at.key === 'KeyE') && !isTalking(state)) {
        const near = visibleHotspots(state)
          .map((h) => ({ h, d: Math.abs(h.walkX - state.miri.x) }))
          .sort((a, b) => a.d - b.d)[0];
        if (near && near.d < 220) queueAction(near.h);
      }
      return;
    }
    if (isTalking(state)) {
      advanceDialogue(state);
      return;
    }
    const item = inventoryItemAt(state, at.x, at.y);
    if (item) {
      state.selected = state.selected === item ? null : item;
      announce(state.selected ? `${ITEM_TEXT[item].name} in hand. Click somewhere to use it.` : `${ITEM_TEXT[item].name}. ${ITEM_TEXT[item].blurb}`);
      return;
    }
    if (at.y >= STAGE.uiTop) {
      state.selected = null;
      return;
    }
    const hotspot = hotspotAt(state, at.x, at.y);
    if (hotspot) queueAction(hotspot);
    else {
      // Plain floor: walk there, and drop whatever was in hand.
      state.selected = null;
      state.pendingAction = null;
      state.miri.targetX = Math.max(60, Math.min(STAGE.width - 60, at.x));
    }
  }

  function queueAction(hotspot) {
    state.pendingAction = { hotspot, item: state.selected };
    state.selected = null;
    state.miri.targetX = hotspot.walkX;
  }

  function step(dt) {
    const direction = input.keyboardDirection();
    if (direction !== 0 && !isTalking(state)) {
      state.pendingAction = null;
      state.miri.targetX = Math.max(60, Math.min(STAGE.width - 60, state.miri.x + direction * WALK_SPEED * dt));
    }
    const miri = state.miri;
    const dx = miri.targetX - miri.x;
    if (Math.abs(dx) > 4) {
      const move = Math.sign(dx) * Math.min(Math.abs(dx), WALK_SPEED * dt);
      miri.x += move;
      miri.facing = move >= 0 ? 1 : -1;
      miri.walking = true;
      bob = (bob + dt * 2.4) % 1;
    } else {
      miri.walking = false;
      if (state.pendingAction) {
        const { hotspot, item } = state.pendingAction;
        state.pendingAction = null;
        if (Math.abs(hotspot.walkX - miri.x) <= REACH + 30) {
          miri.facing = hotspot.x >= miri.x ? 1 : -1;
          hotspot.act(state, item);
          announce(state.currentLine ? `${state.currentLine.who}: ${state.currentLine.text}` : SCENES[state.scene].title);
        }
      }
    }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    for (const event of input.takeEvents()) handleClick(event);
    step(dt);
    const mouse = input.pointer();
    state.hover = mouse && !isTalking(state) ? hotspotAt(state, mouse.x, mouse.y) : null;
    canvas.style.cursor = state.hover ? 'pointer' : 'default';
    renderer.draw(state, now / 1000, bob, mouse);
  }
  requestAnimationFrame(frame);
}

function runShot(name) {
  const state = createState();
  stageShot(name, state);
  let painted = 0;
  function paint() {
    renderer.draw(state, 1.25, 0, state.shotMouse || null);
    painted += 1;
    if (painted < 3) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

if (shot) runShot(shot);
else runGame();
