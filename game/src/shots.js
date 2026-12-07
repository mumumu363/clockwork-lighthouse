// shots.js — stages the four screenshot scenes. Each one is the real game in a
// real story state (never a mock-up): the cover shows the cottage with the key and
// biscuit already in the inventory strip and Miri mid-conversation, the harbour
// shot shows Bram, the tea in hand and the lighthouse door, the lamp room shot
// shows the great lens with the oil can and cloth ready, and the last shot is the
// ending itself, beam lit, with the cast together on the quay.

import { giveItem, say } from './state.js';
import { BRAM_FIRST_LINES, ENDING_LINES, INTRO_LINES, LENS_DIRTY_LINES } from './story.js';

export function stageShot(name, state) {
  if (name === 'cottage') {
    state.scene = 'cottage';
    state.miri.x = 268;
    state.miri.targetX = 268;
    giveItem(state, 'key');
    giveItem(state, 'biscuit');
    state.flags.keyTaken = true;
    state.flags.biscuitTaken = true;
    state.flags.letterRead = true;
    say(state, [INTRO_LINES[0]]);
    state.shotMouse = { x: 410, y: 420 };
    state.hover = null;
  } else if (name === 'harbor') {
    state.scene = 'harbor';
    state.miri.x = 620;
    state.miri.targetX = 620;
    state.miri.facing = 1;
    giveItem(state, 'key');
    giveItem(state, 'tea');
    state.flags.keyTaken = true;
    state.flags.teaTaken = true;
    state.flags.bramMet = true;
    say(state, [BRAM_FIRST_LINES[0]]);
    state.shotMouse = { x: 850, y: 430 };
  } else if (name === 'lamp') {
    state.scene = 'lampRoom';
    state.miri.x = 252;
    state.miri.targetX = 252;
    giveItem(state, 'oilcan');
    giveItem(state, 'cloth');
    state.flags.doorOpen = true;
    state.flags.teaGiven = true;
    say(state, [LENS_DIRTY_LINES[0]]);
    state.shotMouse = { x: 640, y: 240 };
  } else if (name === 'ending') {
    state.scene = 'ending';
    state.miri.x = 430;
    state.miri.targetX = 430;
    giveItem(state, 'key');
    giveItem(state, 'cloth');
    state.flags.lampLit = true;
    state.flags.catFed = true;
    state.flags.teaGiven = true;
    state.finished = true;
    say(state, [ENDING_LINES[0]]);
    state.shotMouse = { x: 560, y: 350 };
  }
  return state;
}
