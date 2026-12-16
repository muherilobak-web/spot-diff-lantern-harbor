// Pulsing found-rings, the blinking hint circle and the wrong-click cross.
import { currentScene } from './state.js';

export function drawFoundMarkers(ctx, state, timeMs) {
  const scene = currentScene(state);
  for (const difference of scene.differences) {
    if (!state.foundIds.has(difference.id)) continue;
    const pulse = 1 + Math.sin(timeMs / 420 + difference.x * 0.02) * 0.06;
    const ringRadius = Math.max(24, difference.radius * 0.82) * pulse;
    ctx.save();
    ctx.shadowColor = 'rgba(255, 190, 70, 0.9)';
    ctx.shadowBlur = 14;
    ctx.strokeStyle = '#ffd76a';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(difference.x, difference.y, ringRadius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(difference.x, difference.y, ringRadius - 5, 0, Math.PI * 2);
    ctx.stroke();
    // Small check badge on the ring's upper right.
    const badgeX = difference.x + ringRadius * 0.72;
    const badgeY = difference.y - ringRadius * 0.72;
    ctx.beginPath();
    ctx.arc(badgeX, badgeY, 11, 0, Math.PI * 2);
    ctx.fillStyle = '#2e9e6e';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(badgeX - 5, badgeY);
    ctx.lineTo(badgeX - 1.5, badgeY + 4);
    ctx.lineTo(badgeX + 5.5, badgeY - 4.5);
    ctx.stroke();
    ctx.restore();
  }
}

export function drawHintMarker(ctx, state, timeMs, panelSide) {
  if (panelSide !== 'left') return;
  if (!state.hintDifferenceId || timeMs > state.hintUntilMs) return;
  const target = currentScene(state).differences.find(
    (difference) => difference.id === state.hintDifferenceId,
  );
  if (!target) return;
  const blink = 0.55 + Math.abs(Math.sin(timeMs / 180)) * 0.45;
  ctx.save();
  ctx.globalAlpha = blink;
  ctx.strokeStyle = '#7af0e0';
  ctx.lineWidth = 5;
  ctx.setLineDash([12, 9]);
  ctx.lineDashOffset = -timeMs / 28;
  ctx.beginPath();
  ctx.arc(target.x, target.y, Math.max(34, target.radius + 8), 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function drawWrongMark(ctx, state, timeMs, panelSide) {
  const mark = state.wrongMark;
  if (!mark || mark.panelSide !== panelSide || timeMs > mark.untilMs) return;
  const fade = Math.min(1, (mark.untilMs - timeMs) / 300);
  ctx.save();
  ctx.globalAlpha = fade;
  ctx.strokeStyle = '#ff4d4d';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(255, 60, 60, 0.8)';
  ctx.shadowBlur = 10;
  const arm = 17;
  ctx.beginPath();
  ctx.moveTo(mark.x - arm, mark.y - arm);
  ctx.lineTo(mark.x + arm, mark.y + arm);
  ctx.moveTo(mark.x + arm, mark.y - arm);
  ctx.lineTo(mark.x - arm, mark.y + arm);
  ctx.stroke();
  ctx.restore();
}
