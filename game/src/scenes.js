// scenes.js — what can be clicked in each scene, where Miri stands to use it, and
// what happens when she does. Hotspots are story-shaped: every puzzle step follows
// Bram's drill (key, tea, oil, cloth, light), so puzzles are solved from the story
// the letter and the characters tell, never by combining everything with everything.

import {
  BELL_LINES, BOAT_LINES, BRAM_AFTER_LINES, BRAM_FIRST_LINES, BRAM_PLAIN_AFTER_LINES,
  BRAM_TEA_LINES, CAT_AFTER_LINES, CAT_FED_LINES, CAT_FIRST_LINES, CRANK_EARLY_LINES,
  CRATES_LINES, DOOR_LOCKED_LINES, DOOR_OPEN_LINES, ENDING_LINES, ITEM_TEXT,
  KETTLE_AGAIN_LINES, KETTLE_LINES, LAMP_NEEDS_OIL_LINES, LAMP_OILED_LINES,
  LENS_CLEAN_LINES, LENS_DIRTY_LINES, LETTER_LINES,
} from './story.js';
import { giveItem, hasItem, removeItem, say } from './state.js';

function line(who, text) {
  return [{ who, text }];
}

function useHint(item, target) {
  return line('Miri', `The ${ITEM_TEXT[item].name} doesn't go with the ${target}. The drill, Miri. The drill.`);
}

export const SCENES = {
  cottage: {
    title: 'The Keeper\'s Cottage',
    subtitle: 'One hour to dusk',
    hotspots: [
      {
        id: 'door', label: 'Cottage Door', x: 70, y: 380, w: 110, h: 200, walkX: 190,
        act(state) {
          state.scene = 'harbor';
          state.miri.x = 120; state.miri.targetX = 120;
          if (!state.flags.bramMet) say(state, line('Miri', 'The harbour, and Bram by the crates, most likely. Mind the gulls — they charge rent.'));
        },
      },
      {
        id: 'letter', label: 'Letter on the Desk', x: 640, y: 386, w: 130, h: 44, walkX: 640,
        act(state) {
          state.flags.letterRead = true;
          say(state, LETTER_LINES);
        },
      },
      {
        id: 'key', label: 'Brass Key', x: 716, y: 372, w: 52, h: 30, walkX: 716,
        hidden: (state) => state.flags.keyTaken,
        act(state) {
          state.flags.keyTaken = true;
          giveItem(state, 'key');
          say(state, line('Miri', 'The brass key. Step one of the drill, in the pocket. It\'s heavier than it looks — doors respect it.'));
        },
      },
      {
        id: 'kettle', label: 'Kettle', x: 410, y: 430, w: 96, h: 70, walkX: 410,
        act(state, item) {
          if (item) { say(state, useHint(item, 'kettle')); return; }
          if (state.flags.teaTaken) { say(state, KETTLE_AGAIN_LINES); return; }
          state.flags.teaTaken = true;
          giveItem(state, 'tea');
          say(state, KETTLE_LINES);
        },
      },
      {
        id: 'tin', label: 'Biscuit Tin', x: 951, y: 528, w: 62, h: 36, walkX: 920,
        hidden: (state) => state.flags.biscuitTaken,
        act(state) {
          state.flags.biscuitTaken = true;
          giveItem(state, 'biscuit');
          say(state, line('Miri', 'One fish biscuit. For emergencies — and Miso considers everything an emergency.'));
        },
      },
      {
        id: 'cat', label: 'Miso the Cat', x: 1088, y: 548, w: 90, h: 70, walkX: 990,
        act(state, item) {
          if (item === 'biscuit') {
            removeItem(state, 'biscuit');
            state.flags.catFed = true;
            say(state, CAT_FED_LINES);
            return;
          }
          if (item) { say(state, useHint(item, 'cat')); return; }
          if (state.flags.catFed) { say(state, CAT_AFTER_LINES); return; }
          if (!state.flags.catMet) { state.flags.catMet = true; say(state, CAT_FIRST_LINES); return; }
          say(state, line('Miso', 'Mrrp. (She is sitting on the warm rug AND the moral high ground.)'));
        },
      },
      {
        id: 'chart', label: 'Sea Chart', x: 575, y: 158, w: 210, h: 128, walkX: 575,
        act(state) {
          say(state, line('Miri', state.flags.letterRead
            ? 'The Widow\'s Reef, crossed out in Bram\'s red pencil. Tonight the mail boat threads it — if our light is lit.'
            : 'Bram\'s chart of the Widow\'s Reef. The red route is the mail boat\'s — tonight\'s, at dusk.'));
        },
      },
      {
        id: 'hearth', label: 'Hearth', x: 1097, y: 430, w: 180, h: 130, walkX: 960,
        act(state) {
          say(state, line('Miri', 'The hearth\'s been lit since before I was born, Bram says. Some lights we keep without thinking. The big one takes the drill.'));
        },
      },
    ],
  },

  harbor: {
    title: 'The Harbour at Dusk',
    subtitle: 'The mail boat is coming',
    hotspots: [
      {
        id: 'cottageDoor', label: 'Back to the Cottage', x: 60, y: 470, w: 90, h: 80, walkX: 130,
        act(state) {
          state.scene = 'cottage';
          state.miri.x = 240; state.miri.targetX = 240;
        },
      },
      {
        id: 'boat', label: 'Rowboat Gullwing', x: 196, y: 478, w: 220, h: 60, walkX: 220,
        act(state, item) {
          if (item) { say(state, useHint(item, 'boat')); return; }
          say(state, BOAT_LINES);
        },
      },
      {
        id: 'crates', label: 'Crates & Barrels', x: 520, y: 452, w: 190, h: 90, walkX: 540,
        act(state, item) {
          if (item) { say(state, useHint(item, 'crates')); return; }
          say(state, CRATES_LINES);
        },
      },
      {
        id: 'bell', label: 'Tide Bell', x: 753, y: 400, w: 70, h: 60, walkX: 753,
        act(state) {
          say(state, BELL_LINES);
        },
      },
      {
        id: 'bram', label: 'Bram, the Keeper', x: 838, y: 470, w: 96, h: 150, walkX: 790,
        act(state, item) {
          if (item === 'tea') {
            removeItem(state, 'tea');
            state.flags.teaGiven = true;
            giveItem(state, 'oilcan');
            giveItem(state, 'cloth');
            say(state, BRAM_TEA_LINES);
            return;
          }
          if (item) { say(state, useHint(item, 'keeper')); return; }
          if (state.flags.teaGiven) {
            say(state, state.flags.catFed ? BRAM_AFTER_LINES : BRAM_PLAIN_AFTER_LINES);
            return;
          }
          if (!state.flags.bramMet) { state.flags.bramMet = true; say(state, BRAM_FIRST_LINES); return; }
          say(state, line('Bram', 'Cold hands, lass. The drill starts warm — kettle\'s in the cottage, same as always.'));
        },
      },
      {
        id: 'towerDoor', label: 'Lighthouse Door', x: 1011, y: 478, w: 84, h: 140, walkX: 990,
        act(state, item) {
          if (state.flags.doorOpen) {
            state.scene = 'lampRoom';
            state.miri.x = 220; state.miri.targetX = 220;
            return;
          }
          if (item === 'key' || (!item && hasItem(state, 'key'))) {
            state.flags.doorOpen = true;
            say(state, DOOR_OPEN_LINES);
            return;
          }
          if (item) { say(state, useHint(item, 'door')); return; }
          state.flags.doorTried = true;
          say(state, DOOR_LOCKED_LINES);
        },
      },
    ],
  },

  lampRoom: {
    title: 'The Lamp Room',
    subtitle: 'Oil, cloth, then light',
    hotspots: [
      {
        id: 'stairs', label: 'Stairs Down', x: 72, y: 440, w: 96, h: 120, walkX: 190,
        act(state) {
          state.scene = 'harbor';
          state.miri.x = 900; state.miri.targetX = 900;
        },
      },
      {
        id: 'lamp', label: 'Lamp & Oil Reservoir', x: 406, y: 420, w: 120, h: 60, walkX: 430,
        act(state, item) {
          if (item === 'oilcan') {
            removeItem(state, 'oilcan');
            state.flags.lampOiled = true;
            say(state, LAMP_OILED_LINES);
            return;
          }
          if (item) { say(state, useHint(item, 'lamp')); return; }
          if (state.flags.lampOiled) { say(state, line('Miri', 'Full and trimmed. The lamp is ready when the lens is.')); return; }
          say(state, LAMP_NEEDS_OIL_LINES);
        },
      },
      {
        id: 'lens', label: 'The Great Lens', x: 640, y: 268, w: 250, h: 300, walkX: 640,
        act(state, item) {
          if (item === 'cloth') {
            removeItem(state, 'cloth');
            state.flags.lensClean = true;
            say(state, LENS_CLEAN_LINES);
            return;
          }
          if (item) { say(state, useHint(item, 'lens')); return; }
          if (state.flags.lensClean) { say(state, line('Miri', 'Clean enough to sign my name in — Bram would make me clean it again for that, so I won\'t.')); return; }
          say(state, LENS_DIRTY_LINES);
        },
      },
      {
        id: 'crank', label: 'Clockwork Crank', x: 940, y: 420, w: 110, h: 80, walkX: 900,
        act(state, item) {
          if (item) { say(state, useHint(item, 'crank')); return; }
          if (state.flags.lampOiled && state.flags.lensClean) {
            state.flags.lampLit = true;
            state.finished = true;
            state.scene = 'ending';
            state.miri.x = 420; state.miri.targetX = 420;
            say(state, ENDING_LINES);
            return;
          }
          say(state, CRANK_EARLY_LINES);
        },
      },
      {
        id: 'drillBook', label: 'Drill Book', x: 230, y: 452, w: 64, h: 34, walkX: 260,
        act(state) {
          say(state, line('Miri', '"Drill: KEY, TEA, OIL, CLOTH, LIGHT. — and feed the cat, she supervises." Even the book knows.'));
        },
      },
    ],
  },

  ending: {
    title: 'The Light Is Lit',
    subtitle: 'The mail boat is safe',
    hotspots: [
      {
        id: 'boatEnd', label: 'The Mail Boat, Safe', x: 540, y: 360, w: 130, h: 40, walkX: 480,
        act(state) {
          say(state, line('Miri', 'Past the reef and answering with her horn. Somewhere on board: letters, tea, and a new chart for Bram\'s wall.'));
        },
      },
      {
        id: 'bramEnd', label: 'Bram', x: 700, y: 500, w: 90, h: 120, walkX: 640,
        act(state) {
          say(state, line('Bram', state.flags.catFed
            ? 'Fed cat, warm keeper, lit lamp. A perfect drill, lass — I taught you, but you remembered.'
            : 'A lit lamp and a warm keeper. A fine drill, lass — I taught you, but you remembered.'));
        },
      },
      {
        id: 'beamEnd', label: 'The Great Beam', x: 1040, y: 110, w: 120, h: 60, walkX: 900,
        act(state) {
          say(state, line('Miri', 'Four seconds out, four seconds home. Ships steer by that rhythm like a song they know by heart.'));
        },
      },
    ],
  },
};

export function visibleHotspots(state) {
  return SCENES[state.scene].hotspots.filter((hotspot) => !hotspot.hidden || !hotspot.hidden(state));
}

export function hotspotAt(state, x, y) {
  const list = visibleHotspots(state);
  for (let i = list.length - 1; i >= 0; i--) {
    const h = list[i];
    if (x >= h.x - h.w / 2 && x <= h.x + h.w / 2 && y >= h.y - h.h / 2 && y <= h.y + h.h / 2) return h;
  }
  return null;
}
