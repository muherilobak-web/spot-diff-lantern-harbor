// Game state and the rules for finding, hinting, winning and losing.
import { SCENE_CATALOG, findDifferenceAtPoint } from './differences.js';

export const HINTS_PER_SCENE = 3;
export const WRONG_CLICK_PENALTY_SECONDS = 5;
export const POINTS_PER_FIND = 250;
export const HINT_SCORE_COST = 150;

export function createGameState() {
  return {
    sceneIndex: 0,
    phase: 'playing',
    foundIds: new Set(),
    score: 0,
    scoreAtSceneStart: 0,
    comboStreak: 0,
    lastFindAtMs: 0,
    timeLeftSeconds: SCENE_CATALOG[0].timeLimitSeconds,
    hintsLeft: HINTS_PER_SCENE,
    hintsUsed: 0,
    mistakes: 0,
    hintDifferenceId: null,
    hintUntilMs: 0,
    wrongMark: null,
    shakeUntilMs: 0,
    message: 'Click a difference in either picture.',
    starsEarned: 0,
    timeBonusAwarded: 0,
  };
}

export function currentScene(state) {
  return SCENE_CATALOG[state.sceneIndex];
}

export function remainingCount(state) {
  return currentScene(state).differences.length - state.foundIds.size;
}

export function startScene(state, sceneIndex, carryScore) {
  state.sceneIndex = sceneIndex;
  state.phase = 'playing';
  state.foundIds = new Set();
  if (!carryScore) state.score = 0;
  state.scoreAtSceneStart = state.score;
  state.comboStreak = 0;
  state.lastFindAtMs = 0;
  state.timeLeftSeconds = currentScene(state).timeLimitSeconds;
  state.hintsLeft = HINTS_PER_SCENE;
  state.hintsUsed = 0;
  state.mistakes = 0;
  state.hintDifferenceId = null;
  state.hintUntilMs = 0;
  state.wrongMark = null;
  state.shakeUntilMs = 0;
  state.starsEarned = 0;
  state.timeBonusAwarded = 0;
  state.message = `Find all 12 differences in ${currentScene(state).title}.`;
}

export function restartCurrentScene(state) {
  state.score = state.scoreAtSceneStart;
  startScene(state, state.sceneIndex, true);
}

function awardSceneWin(state) {
  state.phase = 'won';
  state.timeBonusAwarded = Math.round(state.timeLeftSeconds) * 10;
  state.score += state.timeBonusAwarded;
  let stars = 1;
  if (state.mistakes <= 3 && state.hintsUsed <= 1) stars = 2;
  if (state.mistakes === 0 && state.hintsUsed === 0 && state.timeLeftSeconds >= 45) stars = 3;
  state.starsEarned = stars;
  state.message = `Scene complete with ${Math.ceil(state.timeLeftSeconds)} seconds to spare.`;
}

export function registerPanelClick(state, x, y, panelSide, nowMs) {
  if (state.phase !== 'playing') return { outcome: 'ignored' };
  const difference = findDifferenceAtPoint(currentScene(state), x, y);
  if (difference && !state.foundIds.has(difference.id)) {
    state.foundIds.add(difference.id);
    const quickFollowUp = nowMs - state.lastFindAtMs <= 6000 && state.lastFindAtMs > 0;
    state.comboStreak = quickFollowUp ? state.comboStreak + 1 : 1;
    state.lastFindAtMs = nowMs;
    const comboBonus = Math.min(state.comboStreak - 1, 5) * 50;
    state.score += POINTS_PER_FIND + comboBonus;
    if (state.hintDifferenceId === difference.id) state.hintDifferenceId = null;
    state.message = comboBonus > 0
      ? `Found ${difference.label}. Combo x${state.comboStreak}, +${POINTS_PER_FIND + comboBonus}.`
      : `Found ${difference.label}. +${POINTS_PER_FIND}.`;
    if (remainingCount(state) === 0) {
      awardSceneWin(state);
      return { outcome: 'won', difference };
    }
    return { outcome: 'found', difference };
  }
  if (difference && state.foundIds.has(difference.id)) {
    state.message = 'That difference is already marked.';
    return { outcome: 'already-found', difference };
  }
  state.mistakes += 1;
  state.comboStreak = 0;
  state.timeLeftSeconds = Math.max(0, state.timeLeftSeconds - WRONG_CLICK_PENALTY_SECONDS);
  state.wrongMark = { x, y, panelSide, untilMs: nowMs + 750 };
  state.shakeUntilMs = nowMs + 320;
  state.message = `No difference there. Minus ${WRONG_CLICK_PENALTY_SECONDS} seconds.`;
  if (state.timeLeftSeconds <= 0) {
    state.phase = 'lost';
    state.message = 'Time is up. The twins keep their secrets.';
    return { outcome: 'lost' };
  }
  return { outcome: 'wrong' };
}

export function spendHint(state, nowMs) {
  if (state.phase !== 'playing') return null;
  if (state.hintsLeft <= 0) {
    state.message = 'No hints left in this scene.';
    return null;
  }
  const target = currentScene(state).differences.find(
    (difference) => !state.foundIds.has(difference.id),
  );
  if (!target) return null;
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(state.scoreAtSceneStart, state.score - HINT_SCORE_COST);
  state.hintDifferenceId = target.id;
  state.hintUntilMs = nowMs + 2800;
  state.message = `Hint: look near ${target.label} in the left picture.`;
  return target;
}

export function advanceClock(state, elapsedSeconds) {
  if (state.phase !== 'playing') return false;
  state.timeLeftSeconds = Math.max(0, state.timeLeftSeconds - elapsedSeconds);
  if (state.timeLeftSeconds <= 0) {
    state.phase = 'lost';
    state.message = 'Time is up. The twins keep their secrets.';
    return true;
  }
  return false;
}

export function prepareScreenshotState(state, shotName) {
  // Honest mid-game states for the store screenshots, reached through the
  // same found-set the click rules use.
  // Found sets are chosen by hand: the most conspicuous changes are already
  // ringed and spread across the panel, the subtler ones still hide.
  const plans = {
    play: {
      sceneIndex: 0, timeLeft: 128, score: 1450, hintsLeft: 2, mistakes: 1,
      foundIds: ['harbor-lamp', 'harbor-sun', 'harbor-smoke', 'harbor-sail', 'harbor-cat'],
    },
    market: {
      sceneIndex: 1, timeLeft: 104, score: 1100, hintsLeft: 2, mistakes: 0,
      foundIds: ['market-lantern', 'market-sign', 'market-balloons', 'market-cat'],
      comboStreak: 3,
      hintDifferenceId: 'market-basket',
      message: 'Hint: check the bicycle basket (left).',
    },
    station: {
      sceneIndex: 2, timeLeft: 86, score: 1750, hintsLeft: 1, mistakes: 2,
      foundIds: [
        'station-sun', 'station-sign', 'station-smoke',
        'station-stripe', 'station-deer', 'station-suitcases',
      ],
    },
    win: {
      sceneIndex: 0, timeLeft: 74, score: 3740, hintsLeft: 3, mistakes: 0,
      foundIds: null,
    },
  };
  const plan = plans[shotName];
  if (!plan) return false;
  startScene(state, plan.sceneIndex, false);
  const scene = currentScene(state);
  const foundIds = plan.foundIds ?? scene.differences.map((difference) => difference.id);
  for (const differenceId of foundIds) state.foundIds.add(differenceId);
  state.timeLeftSeconds = plan.timeLeft;
  state.score = plan.score;
  state.hintsLeft = plan.hintsLeft;
  state.hintsUsed = HINTS_PER_SCENE - plan.hintsLeft;
  state.mistakes = plan.mistakes;
  state.comboStreak = plan.comboStreak ?? 0;
  if (plan.hintDifferenceId) {
    state.hintDifferenceId = plan.hintDifferenceId;
    state.hintUntilMs = performance.now() + 600000;
  }
  if (shotName === 'win') {
    state.phase = 'won';
    state.starsEarned = 3;
    state.timeBonusAwarded = 740;
    state.message = 'Scene complete with 74 seconds to spare.';
  } else {
    state.message = plan.message
      ?? `${remainingCount(state)} differences still hide in ${scene.title}.`;
  }
  return true;
}
