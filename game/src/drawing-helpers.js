// Shared canvas painting helpers used by every illustrated scene.
export const PANEL_WIDTH = 616;
export const PANEL_HEIGHT = 552;

export function paintVerticalSky(ctx, stops, height = PANEL_HEIGHT) {
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  for (const [offset, color] of stops) gradient.addColorStop(offset, color);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, PANEL_WIDTH, height);
}

export function traceRoundedRectangle(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function fillRoundedRectangle(ctx, x, y, width, height, radius, color) {
  traceRoundedRectangle(ctx, x, y, width, height, radius);
  ctx.fillStyle = color;
  ctx.fill();
}

export function paintCircle(ctx, x, y, radius, color) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function paintEllipse(ctx, x, y, radiusX, radiusY, color, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, radiusX, radiusY, rotation, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function paintPolygon(ctx, points, color) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function strokePolyline(ctx, points, color, width, cap = 'round') {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i][0], points[i][1]);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.lineJoin = 'round';
  ctx.stroke();
}

export function paintSoftGlow(ctx, x, y, radius, innerColor) {
  const gradient = ctx.createRadialGradient(x, y, 2, x, y, radius);
  gradient.addColorStop(0, innerColor);
  gradient.addColorStop(1, 'rgba(255, 210, 120, 0)');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

export function paintLayeredCloud(ctx, x, y, scale, color, shadowColor) {
  paintEllipse(ctx, x, y + 8 * scale, 58 * scale, 17 * scale, shadowColor);
  paintEllipse(ctx, x - 34 * scale, y + 2 * scale, 34 * scale, 15 * scale, color);
  paintEllipse(ctx, x + 2 * scale, y - 9 * scale, 42 * scale, 21 * scale, color);
  paintEllipse(ctx, x + 40 * scale, y + 3 * scale, 36 * scale, 15 * scale, color);
  fillRoundedRectangle(ctx, x - 58 * scale, y, 116 * scale, 15 * scale, 8 * scale, color);
}

export function paintFourPointStar(ctx, x, y, size, color) {
  paintPolygon(ctx, [
    [x, y - size], [x + size * 0.22, y - size * 0.22], [x + size, y],
    [x + size * 0.22, y + size * 0.22], [x, y + size],
    [x - size * 0.22, y + size * 0.22], [x - size, y],
    [x - size * 0.22, y - size * 0.22],
  ], color);
}

export function scatterDeterministicStars(ctx, seed, count, maxY, color) {
  let value = seed;
  const next = () => {
    value = (value * 1103515245 + 12345) % 2147483648;
    return value / 2147483648;
  };
  for (let i = 0; i < count; i += 1) {
    const x = 12 + next() * (PANEL_WIDTH - 24);
    const y = 10 + next() * maxY;
    const r = 0.8 + next() * 1.7;
    ctx.globalAlpha = 0.35 + next() * 0.65;
    paintCircle(ctx, x, y, r, color);
  }
  ctx.globalAlpha = 1;
}

export function paintLitWindow(ctx, x, y, width, height, lit, frameColor = '#3a2b3f') {
  fillRoundedRectangle(ctx, x - 2, y - 2, width + 4, height + 4, 3, frameColor);
  const gradient = ctx.createLinearGradient(x, y, x, y + height);
  if (lit) {
    gradient.addColorStop(0, '#ffe9a8');
    gradient.addColorStop(1, '#ffb84d');
  } else {
    gradient.addColorStop(0, '#33415e');
    gradient.addColorStop(1, '#1d2740');
  }
  ctx.fillStyle = gradient;
  ctx.fillRect(x, y, width, height);
  ctx.strokeStyle = frameColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + width / 2, y);
  ctx.lineTo(x + width / 2, y + height);
  ctx.moveTo(x, y + height / 2);
  ctx.lineTo(x + width, y + height / 2);
  ctx.stroke();
}

export function paintPaperLantern(ctx, x, y, radius, bodyColor, ribColor) {
  paintSoftGlow(ctx, x, y, radius * 2.5, 'rgba(255, 190, 90, 0.34)');
  strokePolyline(ctx, [[x, y - radius - 12], [x, y - radius + 2]], '#2c2138', 2);
  paintEllipse(ctx, x, y, radius * 0.82, radius, bodyColor);
  ctx.strokeStyle = ribColor;
  ctx.lineWidth = 1.6;
  for (const bend of [-0.52, -0.26, 0, 0.26, 0.52]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(2, radius * 0.82 * Math.abs(bend) + 2), radius * 0.97, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  fillRoundedRectangle(ctx, x - radius * 0.34, y - radius - 4, radius * 0.68, 6, 2, '#7a3b2e');
  fillRoundedRectangle(ctx, x - radius * 0.34, y + radius - 2, radius * 0.68, 6, 2, '#7a3b2e');
  strokePolyline(ctx, [[x, y + radius + 4], [x, y + radius + 16]], '#e8b34b', 3);
  paintCircle(ctx, x, y + radius + 19, 3.5, '#e8b34b');
}

export function paintSittingCat(ctx, x, y, scale, furColor, accentColor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  // Tail curling around the paws.
  ctx.strokeStyle = furColor;
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(16, 18);
  ctx.quadraticCurveTo(42, 20, 38, -4);
  ctx.stroke();
  paintEllipse(ctx, 0, 4, 21, 24, furColor);
  paintEllipse(ctx, -3, 12, 13, 16, accentColor);
  paintCircle(ctx, 0, -24, 16, furColor);
  paintPolygon(ctx, [[-14, -34], [-11, -50], [-2, -38]], furColor);
  paintPolygon(ctx, [[14, -34], [11, -50], [2, -38]], furColor);
  paintPolygon(ctx, [[-11, -37], [-10, -45], [-5, -38]], '#e8a0a8');
  paintPolygon(ctx, [[11, -37], [10, -45], [5, -38]], '#e8a0a8');
  paintCircle(ctx, -6, -25, 2.4, '#ffe9a8');
  paintCircle(ctx, 6, -25, 2.4, '#ffe9a8');
  paintPolygon(ctx, [[-2.5, -19], [2.5, -19], [0, -15.5]], '#e88a96');
  strokePolyline(ctx, [[-16, -18], [-26, -20]], 'rgba(255,244,220,0.75)', 1.4);
  strokePolyline(ctx, [[16, -18], [26, -20]], 'rgba(255,244,220,0.75)', 1.4);
  paintEllipse(ctx, -11, 27, 9, 5, furColor);
  paintEllipse(ctx, 11, 27, 9, 5, furColor);
  ctx.restore();
}

export function paintPineTree(ctx, x, baseY, height, trunkColor, foliageColors) {
  fillRoundedRectangle(ctx, x - 4, baseY - height * 0.16, 8, height * 0.18, 3, trunkColor);
  const tiers = 4;
  for (let i = 0; i < tiers; i += 1) {
    const tierBase = baseY - height * 0.1 - i * height * 0.2;
    const halfWidth = height * (0.3 - i * 0.055);
    const tierTop = tierBase - height * 0.34;
    paintPolygon(ctx, [
      [x - halfWidth, tierBase], [x, tierTop], [x + halfWidth, tierBase],
      [x + halfWidth * 0.55, tierBase - height * 0.045],
      [x, tierBase - height * 0.1],
      [x - halfWidth * 0.55, tierBase - height * 0.045],
    ], foliageColors[i % foliageColors.length]);
  }
}

export function paintCenteredLabel(ctx, text, x, y, font, color) {
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}

export function paintWoodPlanks(ctx, x, y, width, height, baseColor, lineColor, plankWidth) {
  ctx.fillStyle = baseColor;
  ctx.fillRect(x, y, width, height);
  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 2;
  for (let px = x + plankWidth; px < x + width; px += plankWidth) {
    ctx.beginPath();
    ctx.moveTo(px, y);
    ctx.lineTo(px - 6, y + height);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(x, y + height * 0.45);
  ctx.lineTo(x + width, y + height * 0.45);
  ctx.stroke();
}
