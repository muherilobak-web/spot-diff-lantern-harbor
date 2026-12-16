// Scene one: a lighthouse harbor at dusk, painted fresh for each panel.
import {
  PANEL_WIDTH, PANEL_HEIGHT, paintVerticalSky, paintCircle, paintEllipse,
  paintPolygon, strokePolyline, paintSoftGlow, paintLayeredCloud,
  scatterDeterministicStars, paintLitWindow, paintPaperLantern,
  paintSittingCat, fillRoundedRectangle, paintWoodPlanks,
} from './drawing-helpers.js';

export const HARBOR_DIFFERENCES = [
  { id: 'harbor-sun', x: 520, y: 278, radius: 46, label: 'the setting sun' },
  { id: 'harbor-lamp', x: 104, y: 104, radius: 38, label: 'the lighthouse lamp' },
  { id: 'harbor-stripe', x: 104, y: 198, radius: 34, label: 'the lighthouse stripe' },
  { id: 'harbor-gull', x: 238, y: 82, radius: 32, label: 'a gull in the sky' },
  { id: 'harbor-roof', x: 292, y: 264, radius: 40, label: 'the middle roof' },
  { id: 'harbor-window', x: 392, y: 320, radius: 30, label: 'a lit window' },
  { id: 'harbor-smoke', x: 408, y: 230, radius: 34, label: 'chimney smoke' },
  { id: 'harbor-sail', x: 340, y: 360, radius: 44, label: 'the big sail' },
  { id: 'harbor-flag', x: 330, y: 276, radius: 28, label: 'the mast flag' },
  { id: 'harbor-boat-lantern', x: 548, y: 382, radius: 30, label: 'the fishing boat lantern' },
  { id: 'harbor-cat', x: 172, y: 494, radius: 38, label: 'the dock cat' },
  { id: 'harbor-barrel', x: 512, y: 502, radius: 34, label: 'an extra barrel' },
];

function paintHarborGull(ctx, x, y, scale, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 3 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 16 * scale, y);
  ctx.quadraticCurveTo(x - 6 * scale, y - 9 * scale, x, y);
  ctx.quadraticCurveTo(x + 6 * scale, y - 9 * scale, x + 16 * scale, y);
  ctx.stroke();
}

function paintHarborHouse(ctx, x, wallTop, width, wallColor, roofColor) {
  const baseY = 358;
  ctx.fillStyle = wallColor;
  ctx.fillRect(x, wallTop, width, baseY - wallTop);
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.fillRect(x + width - 10, wallTop, 10, baseY - wallTop);
  paintPolygon(ctx, [
    [x - 8, wallTop + 4], [x + width / 2, wallTop - 42], [x + width + 8, wallTop + 4],
  ], roofColor);
  ctx.strokeStyle = 'rgba(0,0,0,0.22)';
  ctx.lineWidth = 2;
  for (let i = 1; i <= 3; i += 1) {
    const yy = wallTop + 4 - i * 10;
    const inset = i * (width / 2 + 8) / 4.4;
    ctx.beginPath();
    ctx.moveTo(x - 8 + inset, yy);
    ctx.lineTo(x + width + 8 - inset, yy);
    ctx.stroke();
  }
  fillRoundedRectangle(ctx, x + width / 2 - 9, baseY - 34, 18, 34, 7, '#4a2f3a');
  paintCircle(ctx, x + width / 2 + 5, baseY - 17, 2.2, '#e8b34b');
}

function paintLighthouse(ctx, isRightPanel) {
  // Light beam first so the tower sits cleanly on top of it.
  const beamColor = isRightPanel ? 'rgba(120, 230, 225, 0.20)' : 'rgba(255, 214, 130, 0.26)';
  paintPolygon(ctx, [[118, 96], [420, 168], [420, 238], [118, 116]], beamColor);
  paintPolygon(ctx, [[118, 100], [360, 176], [360, 222], [118, 112]], beamColor);

  // Rocky point.
  paintPolygon(ctx, [[18, 392], [58, 348], [112, 340], [168, 366], [188, 396], [150, 410], [40, 410]], '#3d3350');
  paintPolygon(ctx, [[58, 348], [112, 340], [132, 372], [76, 382]], '#55456b');
  paintEllipse(ctx, 60, 404, 46, 8, 'rgba(255,190,140,0.25)');
  paintEllipse(ctx, 150, 408, 40, 7, 'rgba(255,190,140,0.18)');

  // Tapered striped tower, clipped so the bands follow the taper.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(72, 356);
  ctx.lineTo(84, 128);
  ctx.lineTo(124, 128);
  ctx.lineTo(136, 356);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = '#f3e6d4';
  ctx.fillRect(66, 124, 76, 236);
  const bands = [
    [150, '#c94f4f'], [190, isRightPanel ? '#2e8b8b' : '#c94f4f'],
    [232, '#c94f4f'], [274, '#c94f4f'], [316, '#c94f4f'],
  ];
  for (const [bandY, color] of bands) {
    ctx.fillStyle = color;
    ctx.fillRect(66, bandY, 76, 26);
  }
  ctx.fillStyle = 'rgba(70,40,80,0.18)';
  ctx.fillRect(116, 124, 26, 236);
  ctx.restore();
  strokePolyline(ctx, [[72, 356], [84, 128]], '#4a3350', 3);
  strokePolyline(ctx, [[136, 356], [124, 128]], '#4a3350', 3);
  paintLitWindow(ctx, 97, 244, 14, 20, true);
  fillRoundedRectangle(ctx, 94, 318, 20, 38, 9, '#4a2f3a');

  // Gallery, lamp room and cap.
  fillRoundedRectangle(ctx, 74, 120, 60, 10, 3, '#33304f');
  for (let i = 0; i < 6; i += 1) {
    strokePolyline(ctx, [[80 + i * 10, 120], [80 + i * 10, 108]], '#33304f', 2.4);
  }
  const lampColor = isRightPanel ? '#8ff0e4' : '#ffd76a';
  paintSoftGlow(ctx, 104, 104, 52, isRightPanel ? 'rgba(120,240,225,0.5)' : 'rgba(255,205,100,0.55)');
  fillRoundedRectangle(ctx, 86, 84, 36, 40, 4, '#2e2a4a');
  fillRoundedRectangle(ctx, 90, 88, 28, 32, 3, lampColor);
  strokePolyline(ctx, [[104, 88], [104, 120]], '#2e2a4a', 3);
  paintPolygon(ctx, [[80, 86], [104, 58], [128, 86]], '#8c3b4a');
  paintCircle(ctx, 104, 56, 5, '#e8b34b');
}

function paintSailboat(ctx, isRightPanel, bob) {
  const mastX = 314;
  const hullY = 428 + bob;
  paintEllipse(ctx, 322, hullY + 30, 78, 9, 'rgba(30,20,60,0.35)');
  // Rigging behind the sails.
  strokePolyline(ctx, [[mastX, 270 + bob], [258, hullY]], 'rgba(40,30,60,0.7)', 2);
  strokePolyline(ctx, [[mastX, 270 + bob], [392, hullY]], 'rgba(40,30,60,0.7)', 2);
  // Fore sail.
  paintPolygon(ctx, [[mastX - 6, 292 + bob], [mastX - 6, 414 + bob], [262, 414 + bob]], '#e9dcc8');
  // Main sail: plain cream on the left, teal-banded on the right.
  paintPolygon(ctx, [[mastX + 6, 288 + bob], [mastX + 6, 414 + bob], [386, 414 + bob]],
    isRightPanel ? '#7fc4bd' : '#f6ecd8');
  if (isRightPanel) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(mastX + 6, 288 + bob);
    ctx.lineTo(mastX + 6, 414 + bob);
    ctx.lineTo(386, 414 + bob);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = '#2e8b8b';
    for (const stripeY of [322, 356, 390]) ctx.fillRect(mastX, stripeY + bob, 90, 15);
    ctx.restore();
  } else {
    strokePolyline(ctx, [[mastX + 8, 340 + bob], [356, 414 + bob]], 'rgba(160,120,90,0.45)', 2);
    strokePolyline(ctx, [[mastX + 8, 378 + bob], [372, 414 + bob]], 'rgba(160,120,90,0.45)', 2);
  }
  strokePolyline(ctx, [[mastX, 266 + bob], [mastX, hullY + 4]], '#5a4030', 5);
  strokePolyline(ctx, [[mastX, 416 + bob], [390, 416 + bob]], '#5a4030', 4);
  // Mast flag: red swallowtail versus gold pennant.
  if (isRightPanel) {
    paintPolygon(ctx, [[mastX, 266 + bob], [mastX + 34, 273 + bob], [mastX, 282 + bob]], '#e8b34b');
  } else {
    paintPolygon(ctx, [
      [mastX, 266 + bob], [mastX + 30, 268 + bob], [mastX + 22, 275 + bob],
      [mastX + 30, 282 + bob], [mastX, 284 + bob],
    ], '#c94f4f');
  }
  // Hull with a painted stripe and portholes.
  paintPolygon(ctx, [
    [252, hullY], [398, hullY], [378, hullY + 26], [276, hullY + 26],
  ], '#7a4238');
  ctx.fillStyle = '#e8b34b';
  ctx.fillRect(258, hullY + 5, 134, 6);
  for (const portX of [292, 322, 352]) paintCircle(ctx, portX, hullY + 18, 4.5, '#ffe9a8');
  paintCircle(ctx, 300, hullY - 8, 7, '#f0c8a0');
  fillRoundedRectangle(ctx, 292, hullY - 3, 16, 14, 5, '#2e6b7a');
}

function paintFishingBoat(ctx, isRightPanel, bob) {
  const hullY = 446 + bob;
  paintEllipse(ctx, 496, hullY + 26, 72, 8, 'rgba(30,20,60,0.35)');
  // Cabin and mast.
  fillRoundedRectangle(ctx, 462, hullY - 42, 52, 44, 5, '#e6d7c2');
  paintPolygon(ctx, [[458, hullY - 40], [488, hullY - 58], [518, hullY - 40]], '#8c4a3a');
  paintLitWindow(ctx, 474, hullY - 34, 16, 18, true);
  paintLitWindow(ctx, 496, hullY - 34, 14, 18, false);
  strokePolyline(ctx, [[540, hullY - 74], [540, hullY]], '#5a4030', 5);
  strokePolyline(ctx, [[540, hullY - 70], [500, hullY - 40]], 'rgba(40,30,60,0.65)', 2);
  // Net draped over the side.
  ctx.strokeStyle = 'rgba(220,230,210,0.55)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    ctx.moveTo(438 + i * 12, hullY + 2);
    ctx.quadraticCurveTo(444 + i * 12, hullY + 22, 452 + i * 12, hullY + 4);
    ctx.stroke();
  }
  paintPolygon(ctx, [
    [428, hullY], [570, hullY], [550, hullY + 24], [450, hullY + 24],
  ], '#2e6b7a');
  ctx.fillStyle = '#f3e6d4';
  ctx.fillRect(434, hullY + 4, 130, 5);
  // Stern lantern: present on the left panel only.
  if (!isRightPanel) {
    paintPaperLantern(ctx, 548, 382 + bob, 16, '#ffd76a', '#c9973a');
  } else {
    strokePolyline(ctx, [[540, hullY - 74], [552, hullY - 64]], '#5a4030', 3);
  }
}

function paintHarborDock(ctx, isRightPanel) {
  paintWoodPlanks(ctx, 0, 482, PANEL_WIDTH, PANEL_HEIGHT - 482, '#6b4632', '#4c2f22', 52);
  ctx.fillStyle = '#7d543c';
  ctx.fillRect(0, 478, PANEL_WIDTH, 10);
  ctx.fillStyle = 'rgba(255,190,130,0.20)';
  ctx.fillRect(0, 478, PANEL_WIDTH, 3);
  // Mooring posts with rope.
  for (const postX of [36, 238, 584]) {
    fillRoundedRectangle(ctx, postX, 452, 13, 52, 4, '#4c3428');
    paintEllipse(ctx, postX + 6, 452, 8, 4, '#6b4a36');
  }
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(42, 466);
  ctx.quadraticCurveTo(140, 488, 244, 466);
  ctx.stroke();
  // Framing lantern posts at both edges.
  for (const postX of [52, 580]) {
    strokePolyline(ctx, [[postX, 482], [postX, 386]], '#3a2b3f', 6);
    strokePolyline(ctx, [[postX, 388], [postX + (postX < 300 ? 26 : -26), 388]], '#3a2b3f', 5);
  }
  paintPaperLantern(ctx, 80, 416, 17, '#ffb84d', '#c97e2e');
  paintPaperLantern(ctx, 552, 416, 17, '#ff8a7a', '#c95a4a');

  // Crates with cross bracing.
  const crate = (x, y, size) => {
    fillRoundedRectangle(ctx, x, y, size, size, 3, '#9a6b42');
    ctx.strokeStyle = '#6e4a2c';
    ctx.lineWidth = 3;
    ctx.strokeRect(x + 3, y + 3, size - 6, size - 6);
    ctx.beginPath();
    ctx.moveTo(x + 3, y + 3);
    ctx.lineTo(x + size - 3, y + size - 3);
    ctx.moveTo(x + size - 3, y + 3);
    ctx.lineTo(x + 3, y + size - 3);
    ctx.stroke();
  };
  crate(404, 496, 44);
  crate(416, 458, 36);
  // Barrels: one on the left panel, a second appears on the right.
  const barrel = (x, y) => {
    paintEllipse(ctx, x, y, 19, 26, '#7d543c');
    ctx.fillStyle = '#8f6547';
    ctx.fillRect(x - 19, y - 26, 38, 52);
    paintEllipse(ctx, x, y - 26, 19, 7, '#a87a52');
    paintEllipse(ctx, x, y + 26, 19, 7, '#5f3f2a');
    ctx.strokeStyle = '#3f2c22';
    ctx.lineWidth = 4;
    for (const bandY of [-14, 2, 18]) {
      ctx.beginPath();
      ctx.moveTo(x - 19, y + bandY);
      ctx.lineTo(x + 19, y + bandY);
      ctx.stroke();
    }
  };
  barrel(472, 502);
  if (isRightPanel) barrel(512, 502);

  // Coiled rope and a bucket near the cat's spot.
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 4;
  for (const r of [16, 11, 6]) {
    ctx.beginPath();
    ctx.ellipse(258, 522, r + 6, r * 0.55, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  paintPolygon(ctx, [[292, 506], [316, 506], [312, 530], [296, 530]], '#2e8b8b');
  paintEllipse(ctx, 304, 506, 12, 4, '#57b8b0');

  if (!isRightPanel) {
    paintEllipse(ctx, 172, 524, 34, 7, 'rgba(0,0,0,0.25)');
    paintSittingCat(ctx, 172, 496, 0.92, '#33304f', '#4a4570');
  }
}

export function drawHarborScene(ctx, isRightPanel, timeMs) {
  const bob = Math.sin(timeMs / 900) * 2.2;
  paintVerticalSky(ctx, [
    [0, '#2b2a5e'], [0.34, '#6b3a6e'], [0.58, '#c65a5e'], [0.78, '#f08a4b'], [1, '#f7b267'],
  ], 360);
  scatterDeterministicStars(ctx, 12345, 46, 120, '#ffe9c9');
  paintLayeredCloud(ctx, 170, 128, 0.95, 'rgba(255,190,160,0.85)', 'rgba(160,90,120,0.55)');
  paintLayeredCloud(ctx, 420, 92, 1.15, 'rgba(255,205,175,0.8)', 'rgba(150,85,120,0.5)');
  paintLayeredCloud(ctx, 548, 168, 0.8, 'rgba(255,180,150,0.75)', 'rgba(150,85,115,0.45)');
  paintLayeredCloud(ctx, 300, 188, 0.7, 'rgba(255,200,165,0.65)', 'rgba(150,85,115,0.4)');

  // The setting sun: broad and pale on the left, smaller and deeper on the right.
  if (isRightPanel) {
    paintSoftGlow(ctx, 520, 278, 74, 'rgba(255,130,70,0.55)');
    paintCircle(ctx, 520, 278, 30, '#e85d3d');
    paintCircle(ctx, 520, 278, 23, '#f07a45');
  } else {
    paintSoftGlow(ctx, 520, 278, 96, 'rgba(255,190,100,0.6)');
    paintCircle(ctx, 520, 278, 42, '#ffb84d');
    paintCircle(ctx, 520, 278, 34, '#ffd76a');
  }

  // Distant headland behind the town.
  paintPolygon(ctx, [[120, 358], [240, 300], [360, 330], [470, 306], [616, 344], [616, 362], [120, 362]], '#4a3560');
  paintPolygon(ctx, [[0, 362], [0, 322], [90, 306], [170, 344], [170, 362]], '#41305a');

  // Harbor houses along the shore.
  paintHarborHouse(ctx, 168, 292, 76, '#8c5a6e', '#5a3a5e');
  paintHarborHouse(ctx, 250, 288, 92, '#c97e5a', isRightPanel ? '#2e7a7a' : '#a84a3a');
  paintHarborHouse(ctx, 350, 296, 84, '#7a6a9e', '#4a3a6e');
  // Chimney on the right-hand house, smoking only in one panel.
  fillRoundedRectangle(ctx, 400, 252, 16, 34, 2, '#6e4a52');
  fillRoundedRectangle(ctx, 397, 246, 22, 9, 2, '#54383f');
  if (isRightPanel) {
    paintCircle(ctx, 408, 236, 10, 'rgba(243,230,244,0.85)');
    paintCircle(ctx, 418, 220, 13, 'rgba(243,230,244,0.7)');
    paintCircle(ctx, 432, 202, 16, 'rgba(243,230,244,0.5)');
    paintCircle(ctx, 450, 186, 19, 'rgba(243,230,244,0.32)');
  }
  paintLitWindow(ctx, 182, 308, 16, 20, true);
  paintLitWindow(ctx, 212, 308, 16, 20, false);
  paintLitWindow(ctx, 266, 306, 16, 20, true);
  paintLitWindow(ctx, 306, 306, 16, 20, true);
  paintLitWindow(ctx, 364, 312, 16, 20, true);
  paintLitWindow(ctx, 392, 312, 16, 20, !isRightPanel);
  // Flower boxes under two windows.
  for (const boxX of [180, 264]) {
    fillRoundedRectangle(ctx, boxX, 330, 20, 8, 2, '#5a4030');
    for (let i = 0; i < 4; i += 1) paintCircle(ctx, boxX + 3 + i * 5, 329, 3, i % 2 ? '#ff8a7a' : '#ffd76a');
  }

  paintLighthouse(ctx, isRightPanel);

  // Sea with sun glitter and drifting wave marks.
  const sea = ctx.createLinearGradient(0, 356, 0, 500);
  sea.addColorStop(0, '#b85a6e');
  sea.addColorStop(0.35, '#6e4a7a');
  sea.addColorStop(1, '#2e3a6e');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 356, PANEL_WIDTH, 140);
  ctx.strokeStyle = 'rgba(255,214,160,0.5)';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  let waveSeed = 777;
  const nextWave = () => {
    waveSeed = (waveSeed * 1103515245 + 12345) % 2147483648;
    return waveSeed / 2147483648;
  };
  for (let i = 0; i < 44; i += 1) {
    const wx = 14 + nextWave() * 580;
    const wy = 366 + nextWave() * 108;
    const len = 14 + nextWave() * 30;
    const shimmer = Math.sin(timeMs / 700 + i * 1.7) * 4;
    ctx.globalAlpha = 0.25 + nextWave() * 0.5;
    ctx.beginPath();
    ctx.moveTo(wx + shimmer, wy);
    ctx.lineTo(wx + shimmer + len, wy);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // Sun reflection column.
  for (let i = 0; i < 9; i += 1) {
    const ry = 366 + i * 13;
    const spread = 12 + i * 5;
    ctx.globalAlpha = 0.55 - i * 0.045;
    fillRoundedRectangle(ctx, 520 - spread + Math.sin(timeMs / 600 + i) * 4, ry, spread * 2, 4, 2, '#ffb84d');
  }
  ctx.globalAlpha = 1;

  paintSailboat(ctx, isRightPanel, bob);
  paintFishingBoat(ctx, isRightPanel, -bob * 0.7);
  paintHarborDock(ctx, isRightPanel);

  // Gulls overhead; one extra bird appears in the right panel.
  paintHarborGull(ctx, 330, 64, 1, 'rgba(43,32,66,0.85)');
  paintHarborGull(ctx, 392, 96, 0.75, 'rgba(43,32,66,0.75)');
  paintHarborGull(ctx, 168, 52, 0.8, 'rgba(43,32,66,0.8)');
  paintHarborGull(ctx, 512, 120, 0.65, 'rgba(43,32,66,0.7)');
  if (isRightPanel) paintHarborGull(ctx, 238, 82, 1.05, 'rgba(43,32,66,0.9)');

  // Warm vignette to unify the panel.
  const vignette = ctx.createRadialGradient(308, 260, 240, 308, 276, 470);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(30,16,50,0.28)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, PANEL_WIDTH, PANEL_HEIGHT);
}
