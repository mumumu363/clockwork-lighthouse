// input.js — pointer and keyboard input, translated into stage coordinates.
// Clicks are queued as plain events the game loop in main.js consumes, so a click
// that lands between two frames is never lost and never counted twice.

export function createInput(canvas, toStage) {
  const clicks = [];
  let mouse = null;
  const keys = new Set();

  canvas.addEventListener('pointermove', (event) => {
    mouse = toStage(event.clientX, event.clientY);
  });
  canvas.addEventListener('pointerdown', (event) => {
    const at = toStage(event.clientX, event.clientY);
    mouse = at;
    clicks.push(at);
  });
  canvas.addEventListener('pointerleave', () => {
    mouse = null;
  });
  window.addEventListener('keydown', (event) => {
    keys.add(event.code);
    if (['ArrowLeft', 'ArrowRight', 'Space'].includes(event.code)) event.preventDefault();
    clicks.push({ key: event.code });
  });
  window.addEventListener('keyup', (event) => {
    keys.delete(event.code);
  });
  window.addEventListener('blur', () => keys.clear());

  return {
    /** Every queued click (stage point) or key press ({key}) since the last call. */
    takeEvents() {
      return clicks.splice(0, clicks.length);
    },
    /** The pointer's stage position, or null when it is off the canvas. */
    pointer() {
      return mouse;
    },
    /** -1, 0 or 1 from the held arrow / A,D keys, for walking without a mouse. */
    keyboardDirection() {
      return (keys.has('ArrowRight') || keys.has('KeyD') ? 1 : 0)
        - (keys.has('ArrowLeft') || keys.has('KeyA') ? 1 : 0);
    },
    restartPressed() {
      return keys.has('KeyR');
    },
  };
}
