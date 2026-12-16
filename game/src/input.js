// Pointer and keyboard input for the twin panels and control buttons.
import { PANEL_WIDTH, PANEL_HEIGHT } from './drawing-helpers.js';

export function panelPointFromEvent(canvas, event) {
  const bounds = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - bounds.left) * (PANEL_WIDTH / bounds.width),
    y: (event.clientY - bounds.top) * (PANEL_HEIGHT / bounds.height),
  };
}

export function attachPanelInput(leftCanvas, rightCanvas, onPanelClick) {
  const bindCanvas = (canvas, panelSide) => {
    canvas.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      const point = panelPointFromEvent(canvas, event);
      onPanelClick(point.x, point.y, panelSide);
    });
  };
  bindCanvas(leftCanvas, 'left');
  bindCanvas(rightCanvas, 'right');
}

export function attachKeyboardInput(handlers) {
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (key === 'h') handlers.onHint();
    else if (key === 'r') handlers.onRestart();
    else if (key === 'm') handlers.onMute();
    else if (key === '1') handlers.onScene(0);
    else if (key === '2') handlers.onScene(1);
    else if (key === '3') handlers.onScene(2);
  });
}

export function attachButtonInput(handlers) {
  document.getElementById('hint-button').addEventListener('click', handlers.onHint);
  document.getElementById('restart-button').addEventListener('click', handlers.onRestart);
  document.getElementById('mute-button').addEventListener('click', handlers.onMute);
  document.getElementById('overlay-primary').addEventListener('click', handlers.onOverlayPrimary);
  document.getElementById('overlay-secondary').addEventListener('click', handlers.onOverlaySecondary);
  document.querySelectorAll('.scene-tab').forEach((tab, index) => {
    tab.addEventListener('click', () => handlers.onScene(index));
  });
}
