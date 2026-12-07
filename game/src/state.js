// state.js — the game's memory: where Miri is, what she carries, and what everyone
// remembers. NPCs read these flags, so Bram and Miso genuinely remember what the
// player did (the tea, the biscuit, the tried door) and answer differently for it.

export function createState() {
  return {
    scene: 'cottage',
    // Miri's position on the stage (logical pixels) and where she is walking to.
    miri: { x: 430, y: 618, targetX: 430, facing: 1, walking: false },
    // Inventory: item ids in the order they were picked up.
    inventory: [],
    selected: null,
    // Story flags — the world's long-term memory.
    flags: {
      letterRead: false,
      keyTaken: false,
      biscuitTaken: false,
      teaTaken: false,
      catMet: false,
      catFed: false,
      bramMet: false,
      teaGiven: false,
      doorTried: false,
      doorOpen: false,
      lampOiled: false,
      lensClean: false,
      lampLit: false,
    },
    // The dialogue queue: lines still to show, and the line on screen now.
    dialogue: [],
    currentLine: null,
    // The action waiting for Miri to finish walking to its hotspot.
    pendingAction: null,
    hover: null,
    finished: false,
    startedAt: Date.now(),
  };
}

export function hasItem(state, item) {
  return state.inventory.includes(item);
}

export function giveItem(state, item) {
  if (!state.inventory.includes(item)) state.inventory.push(item);
}

export function removeItem(state, item) {
  state.inventory = state.inventory.filter((held) => held !== item);
  if (state.selected === item) state.selected = null;
}

/** Queue a set of dialogue lines; the first one appears at once if none is showing. */
export function say(state, lines) {
  for (const line of lines) state.dialogue.push(line);
  if (!state.currentLine) advanceDialogue(state);
}

export function advanceDialogue(state) {
  state.currentLine = state.dialogue.length > 0 ? state.dialogue.shift() : null;
}

/** Is the story waiting on the player to click through dialogue? */
export function isTalking(state) {
  return state.currentLine !== null;
}
