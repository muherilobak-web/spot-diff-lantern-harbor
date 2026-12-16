// Boot, render loop and wiring between state, scenes, HUD and input.
import { PANEL_WIDTH, PANEL_HEIGHT } from './drawing-helpers.js';
import {
  createGameState, currentScene, startScene, restartCurrentScene,
  registerPanelClick, spendHint, advanceClock, prepareScreenshotState,
} from './state.js';
import { SCENE_CATALOG } from './differences.js';
import { createSoundBank } from './audio.js';
import { drawFoundMarkers, drawHintMarker, drawWrongMark } from './markers.js';
import { collectHudElements, renderHud } from './hud.js';
import { attachPanelInput, attachKeyboardInput, attachButtonInput } from './input.js';

const state = createGameState();
const soundBank = createSoundBank();
const hudElements = collectHudElements();
const leftCanvas = document.getElementById('panel-left');
const rightCanvas = document.getElementById('panel-right');
const leftContext = leftCanvas.getContext('2d');
const rightContext = rightCanvas.getContext('2d');

const shotName = new URLSearchParams(window.location.search).get('shot');
const screenshotMode = shotName ? prepareScreenshotState(state, shotName) : false;

function drawPanel(context, isRightPanel, panelSide, timeMs) {
  context.save();
  if (timeMs < state.shakeUntilMs) {
    const shake = Math.sin(timeMs / 24) * 5;
    context.translate(shake, 0);
  }
  currentScene(state).drawScene(context, isRightPanel, timeMs);
  drawFoundMarkers(context, state, timeMs);
  drawHintMarker(context, state, timeMs, panelSide);
  drawWrongMark(context, state, timeMs, panelSide);
  context.restore();
}

let lastFrameMs = performance.now();
function renderFrame(nowMs) {
  const elapsedSeconds = Math.min(0.25, (nowMs - lastFrameMs) / 1000);
  lastFrameMs = nowMs;
  if (!screenshotMode) {
    const justLost = advanceClock(state, elapsedSeconds);
    if (justLost) soundBank.playLose();
  }
  drawPanel(leftContext, false, 'left', nowMs);
  drawPanel(rightContext, true, 'right', nowMs);
  renderHud(hudElements, state);
  window.requestAnimationFrame(renderFrame);
}

function handlePanelClick(x, y, panelSide) {
  soundBank.unlock();
  const result = registerPanelClick(state, x, y, panelSide, performance.now());
  if (result.outcome === 'found') soundBank.playFound(state.comboStreak);
  else if (result.outcome === 'won') soundBank.playWin();
  else if (result.outcome === 'wrong') soundBank.playWrong();
  else if (result.outcome === 'lost') soundBank.playLose();
}

function handleHint() {
  soundBank.unlock();
  if (spendHint(state, performance.now())) soundBank.playHint();
}

function handleRestart() {
  soundBank.unlock();
  restartCurrentScene(state);
}

function handleMute() {
  const nowMuted = soundBank.toggleMuted();
  hudElements.muteButton.textContent = nowMuted ? 'Sound: Off' : 'Sound: On';
  hudElements.muteButton.setAttribute('aria-pressed', nowMuted ? 'true' : 'false');
}

function handleSceneChoice(sceneIndex) {
  soundBank.unlock();
  if (sceneIndex === state.sceneIndex && state.phase === 'playing') return;
  startScene(state, sceneIndex, false);
}

function handleOverlayPrimary() {
  soundBank.unlock();
  if (state.phase === 'won') {
    if (state.sceneIndex >= SCENE_CATALOG.length - 1) {
      startScene(state, 0, false);
    } else {
      startScene(state, state.sceneIndex + 1, true);
    }
  } else {
    restartCurrentScene(state);
  }
}

function handleOverlaySecondary() {
  soundBank.unlock();
  if (state.phase === 'lost') startScene(state, 0, false);
  else restartCurrentScene(state);
}

leftCanvas.width = PANEL_WIDTH;
leftCanvas.height = PANEL_HEIGHT;
rightCanvas.width = PANEL_WIDTH;
rightCanvas.height = PANEL_HEIGHT;
attachPanelInput(leftCanvas, rightCanvas, handlePanelClick);
attachKeyboardInput({
  onHint: handleHint,
  onRestart: handleRestart,
  onMute: handleMute,
  onScene: handleSceneChoice,
});
attachButtonInput({
  onHint: handleHint,
  onRestart: handleRestart,
  onMute: handleMute,
  onOverlayPrimary: handleOverlayPrimary,
  onOverlaySecondary: handleOverlaySecondary,
});
renderHud(hudElements, state);
window.requestAnimationFrame(renderFrame);
