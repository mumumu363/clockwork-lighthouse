// story.js — all of the writing: dialogue lines, narration and item descriptions.
// Keeping the text in one file means the story can be re-read and re-written without
// touching the engine, and the characters' voices stay consistent from scene to scene.
//
// The story: Miri, the lighthouse keeper's apprentice, must light the great lamp before
// the mail boat crosses the reef at dusk. Old Bram, the keeper, has the oil and the lens
// cloth — but Bram never hands anything over to cold hands, so a mug of hot tea comes
// first. Miso the cat guards a biscuit tin and remembers every kindness.

export const INTRO_LINES = [
  { who: 'Miri', text: 'The mail boat crosses the reef at dusk — and our lamp is dark.' },
  { who: 'Miri', text: 'Grandad Bram keeps the oil. First: the brass key, and something hot for his hands.' },
];

export const LETTER_LINES = [
  { who: 'Letter', text: '"Miri — lamp drill, as always: KEY, then TEA for Bram, then OIL and CLOTH, then LIGHT. — B."' },
  { who: 'Miri', text: 'Key, tea, oil, cloth, light. Even his handwriting sounds like a checklist.' },
];

export const KETTLE_LINES = [
  { who: 'Miri', text: 'Still warm. One mug of Bram-grade tea: strong enough to stand a spoon in.' },
];

export const KETTLE_AGAIN_LINES = [
  { who: 'Miri', text: 'One mug is enough. Bram rattles if he has two.' },
];

export const CAT_FIRST_LINES = [
  { who: 'Miso', text: 'Mrrp.' },
  { who: 'Miri', text: 'That is cat for: the biscuit tin is mine now. Everything is hers now, technically.' },
];

export const CAT_FED_LINES = [
  { who: 'Miso', text: 'Purr… purr… (She remembers the biscuit. Cats always remember.)' },
  { who: 'Miri', text: 'See? Kindness is an inventory item too. It just doesn\'t stack.' },
];

export const CAT_AFTER_LINES = [
  { who: 'Miso', text: 'Purr… (Miso is officially off duty and entirely pleased about it.)' },
];

export const BRAM_FIRST_LINES = [
  { who: 'Bram', text: 'Miri, lass. Lamp dark, boat coming, and my hands too cold to pour oil steady.' },
  { who: 'Miri', text: 'Hold on, Grandad. I know the drill. Something hot is on its way.' },
];

export const BRAM_TEA_LINES = [
  { who: 'Bram', text: 'Ahh — tea! And you remembered: no sugar, splash of sea air. Good lass.' },
  { who: 'Bram', text: 'Take the oil can — full — and my lens cloth. Oil the lamp, polish the lens, then give the crank a turn.' },
  { who: 'Miri', text: 'Oil and cloth, received. The reef doesn\'t stand a chance.' },
];

export const BRAM_AFTER_LINES = [
  { who: 'Bram', text: 'Off you go. And Miri — you fed that cat again, didn\'t you? She has the biscuit face.' },
  { who: 'Miri', text: 'She remembers, Grandad. So do you. That\'s why the drill works.' },
];

export const BRAM_PLAIN_AFTER_LINES = [
  { who: 'Bram', text: 'Oil, cloth, crank. In that order, mind — the lens scratches if you rush her.' },
];

export const DOOR_LOCKED_LINES = [
  { who: 'Miri', text: 'Locked. Bram locks everything — including, once, the sea in a bucket.' },
];

export const DOOR_OPEN_LINES = [
  { who: 'Miri', text: 'The brass key turns like it was poured, not cut. Up we go.' },
];

export const BOAT_LINES = [
  { who: 'Miri', text: 'Our rowboat, Gullwing. She leaks exactly one bucket per trip — a feature, Bram says.' },
];

export const CRATES_LINES = [
  { who: 'Miri', text: 'Crates of wicks, rope and tinned peaches. The three food groups of lighthouse life.' },
];

export const BELL_LINES = [
  { who: 'Miri', text: 'The tide bell. One ring for fog, two for home. I\'ll save it for the boat.' },
];

export const LAMP_NEEDS_OIL_LINES = [
  { who: 'Miri', text: 'Bone dry. The lamp wants oil before anything else — drill order matters.' },
];

export const LAMP_OILED_LINES = [
  { who: 'Miri', text: 'Oil in, wick trimmed. Now the lens — a clean lens throws the light twice as far.' },
];

export const LENS_DIRTY_LINES = [
  { who: 'Miri', text: 'Salt film all over the great lens. Lighting it now would just make expensive fog.' },
];

export const LENS_CLEAN_LINES = [
  { who: 'Miri', text: 'Polished until the harbour winks back. Now — the crank.' },
];

export const CRANK_EARLY_LINES = [
  { who: 'Miri', text: 'The crank turns the clockwork that spins the light. Not yet — oil and cloth first.' },
];

export const ENDING_LINES = [
  { who: 'Bram', text: 'There she burns! Steady as a heartbeat. The mail boat just answered with her horn.' },
  { who: 'Miso', text: 'Mrrp. (Translation: all of this was my idea.)' },
  { who: 'Miri', text: 'Key, tea, oil, cloth, light. Same drill tomorrow — and I wouldn\'t change a step of it.' },
];

export const ITEM_TEXT = {
  key: { name: 'Brass Key', blurb: 'Heavy, warm from the desk lamp, and stamped with a tiny lighthouse.' },
  biscuit: { name: 'Fish Biscuit', blurb: 'Salmon-shaped. Miso\'s entire personality, in biscuit form.' },
  tea: { name: 'Mug of Tea', blurb: 'Steaming, strong, no sugar. Exactly how Bram takes it — he will check.' },
  oilcan: { name: 'Oil Can', blurb: 'Full of lamp oil, with Bram\'s wobbly handwriting: "FOR THE LAMP, NOT THE FRYING PAN."' },
  cloth: { name: 'Lens Cloth', blurb: 'Soft as a cloud\'s apology. Reserved for the great lens, never for spectacles.' },
};

export const HINTS = {
  cottage: 'Hint: take the brass key and a biscuit, read the letter, then pour the tea.',
  harbor: 'Hint: give Bram the hot tea. The lighthouse door wants the brass key.',
  lampRoom: 'Hint: oil the lamp, polish the lens with the cloth, then turn the crank.',
  ending: 'The light is lit. Thank you for playing!',
};
