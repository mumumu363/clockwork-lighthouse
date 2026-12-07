// config.js — every tuning number and colour of The Clockwork Lighthouse in one place.
// The stage is a fixed 1280x720 logical area; render.js scales it to the window, so no
// rule in the game depends on the player's screen size.

export const STAGE = { width: 1280, height: 720, floorY: 618, uiTop: 624 };

/** Miri's walk speed in logical pixels per second: a click answers at once, never a wait. */
export const WALK_SPEED = 460;

/** How close Miri must get to a hotspot before its action fires. */
export const REACH = 26;

export const PALETTE = {
  ink: '#1d2433',
  paper: '#f6ead2',
  cream: '#fff7e0',
  teal: '#14655e',
  tealDark: '#0d423d',
  scarf: '#e2703a',
  brass: '#d9a441',
  brassDark: '#9a6f22',
  lampGlow: '#ffd873',
  night: '#16233d',
  dusk: '#f2a56b',
  sea: '#2b6f79',
  seaDeep: '#1d4e5e',
  wood: '#7a4b2a',
  woodDark: '#54331d',
  stone: '#8b93a3',
  red: '#b8452f',
};

export const FONT = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';

/** The three playable scenes plus the ending, in story order. */
export const SCENE_ORDER = ['cottage', 'harbor', 'lampRoom', 'ending'];

export const GAME_TITLE = 'The Clockwork Lighthouse';
export const GAME_SUBTITLE = 'A tiny point & click adventure in one stormy evening';
