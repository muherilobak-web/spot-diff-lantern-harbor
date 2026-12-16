// Heads-up display: big remaining counter, timer, score, dots and overlay.
import { currentScene, remainingCount } from './state.js';
import { SCENE_CATALOG } from './differences.js';

export function formatClock(totalSeconds) {
  const whole = Math.max(0, Math.ceil(totalSeconds));
  const minutes = Math.floor(whole / 60);
  const seconds = whole % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export function collectHudElements() {
  return {
    remainingNumber: document.getElementById('remaining-number'),
    timerNumber: document.getElementById('timer-number'),
    timerCard: document.getElementById('timer-card'),
    scoreNumber: document.getElementById('score-number'),
    hintsNumber: document.getElementById('hints-number'),
    sceneTitle: document.getElementById('scene-title'),
    sceneSubtitle: document.getElementById('scene-subtitle'),
    progressDots: document.getElementById('progress-dots'),
    messageLine: document.getElementById('message-line'),
    comboBadge: document.getElementById('combo-badge'),
    sceneTabs: [...document.querySelectorAll('.scene-tab')],
    overlay: document.getElementById('overlay'),
    overlayTitle: document.getElementById('overlay-title'),
    overlayStars: document.getElementById('overlay-stars'),
    overlayText: document.getElementById('overlay-text'),
    overlayPrimary: document.getElementById('overlay-primary'),
    overlaySecondary: document.getElementById('overlay-secondary'),
    muteButton: document.getElementById('mute-button'),
  };
}

export function renderHud(elements, state) {
  const scene = currentScene(state);
  const remaining = remainingCount(state);
  elements.remainingNumber.textContent = String(remaining);
  elements.timerNumber.textContent = formatClock(state.timeLeftSeconds);
  elements.timerCard.classList.toggle('timer-danger', state.timeLeftSeconds < 30 && state.phase === 'playing');
  elements.scoreNumber.textContent = state.score.toLocaleString('en-US');
  elements.hintsNumber.textContent = String(state.hintsLeft);
  elements.sceneTitle.textContent = `Scene ${state.sceneIndex + 1} · ${scene.title}`;
  elements.sceneSubtitle.textContent = scene.subtitle;
  elements.messageLine.textContent = state.message;
  elements.comboBadge.textContent = state.comboStreak >= 2 ? `COMBO x${state.comboStreak}` : '';
  elements.comboBadge.classList.toggle('combo-visible', state.comboStreak >= 2);

  if (elements.progressDots.childElementCount !== scene.differences.length) {
    elements.progressDots.replaceChildren();
    for (let i = 0; i < scene.differences.length; i += 1) {
      const dot = document.createElement('span');
      dot.className = 'progress-dot';
      elements.progressDots.appendChild(dot);
    }
  }
  [...elements.progressDots.children].forEach((dot, index) => {
    dot.classList.toggle('dot-found', index < state.foundIds.size);
  });

  elements.sceneTabs.forEach((tab, index) => {
    tab.classList.toggle('tab-active', index === state.sceneIndex);
    tab.setAttribute('aria-pressed', index === state.sceneIndex ? 'true' : 'false');
  });

  if (state.phase === 'won') {
    const isLastScene = state.sceneIndex === SCENE_CATALOG.length - 1;
    elements.overlayTitle.textContent = isLastScene ? 'All Twins Solved!' : 'Scene Complete!';
    elements.overlayStars.textContent = '★★★'.slice(0, state.starsEarned) + '☆☆☆'.slice(0, 3 - state.starsEarned);
    elements.overlayText.textContent =
      `All 12 differences found. Time bonus +${state.timeBonusAwarded}, ` +
      `${state.mistakes} wrong click${state.mistakes === 1 ? '' : 's'}, ` +
      `${state.hintsUsed} hint${state.hintsUsed === 1 ? '' : 's'} used. Score ${state.score.toLocaleString('en-US')}.`;
    elements.overlayPrimary.textContent = isLastScene ? 'Play Again from Scene 1' : 'Next Scene';
    elements.overlaySecondary.textContent = 'Replay Scene';
    elements.overlay.classList.add('overlay-visible');
  } else if (state.phase === 'lost') {
    elements.overlayTitle.textContent = 'Time Up!';
    elements.overlayStars.textContent = '☆☆☆';
    elements.overlayText.textContent =
      `${remaining} difference${remaining === 1 ? '' : 's'} stayed hidden in ${scene.title}. ` +
      'Wrong clicks cost 5 seconds, so click only when you are sure.';
    elements.overlayPrimary.textContent = 'Try Again';
    elements.overlaySecondary.textContent = 'Scene 1';
    elements.overlay.classList.add('overlay-visible');
  } else {
    elements.overlay.classList.remove('overlay-visible');
  }
}
