// Scene two: a lantern-lit night market row, painted fresh for each panel.
import {
  PANEL_WIDTH, PANEL_HEIGHT, paintVerticalSky, paintCircle, paintEllipse,
  paintPolygon, strokePolyline, paintSoftGlow, scatterDeterministicStars,
  paintLitWindow, paintPaperLantern, paintSittingCat, fillRoundedRectangle,
  paintFourPointStar, paintCenteredLabel,
} from './drawing-helpers.js';

export const MARKET_DIFFERENCES = [
  { id: 'market-moon', x: 528, y: 68, radius: 38, label: 'the moon' },
  { id: 'market-star', x: 118, y: 62, radius: 30, label: 'a bright star' },
  { id: 'market-lantern', x: 308, y: 124, radius: 34, label: 'the middle lantern' },
  { id: 'market-awning', x: 112, y: 228, radius: 42, label: 'the fruit stall awning' },
  { id: 'market-fruit', x: 112, y: 356, radius: 38, label: 'the fruit pile' },
  { id: 'market-sign', x: 308, y: 270, radius: 34, label: 'the noodle stall sign' },
  { id: 'market-steam', x: 308, y: 334, radius: 34, label: 'steam over the pot' },
  { id: 'market-candy', x: 504, y: 356, radius: 38, label: 'the candy jars' },
  { id: 'market-balloons', x: 552, y: 252, radius: 38, label: 'the balloon bunch' },
  { id: 'market-basket', x: 96, y: 478, radius: 36, label: 'the bicycle basket' },
  { id: 'market-cat', x: 252, y: 502, radius: 36, label: 'the market cat' },
  { id: 'market-hat', x: 424, y: 440, radius: 34, label: "a shopper's hat" },
];

function paintStripedAwning(ctx, x, y, width, stripeColor, creamColor) {
  const stripeWidth = width / 8;
  for (let i = 0; i < 8; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? stripeColor : creamColor;
    ctx.beginPath();
    ctx.moveTo(x + i * stripeWidth, y + 34);
    ctx.lineTo(x + i * stripeWidth + 14, y);
    ctx.lineTo(x + (i + 1) * stripeWidth + 14, y);
    ctx.lineTo(x + (i + 1) * stripeWidth, y + 34);
    ctx.closePath();
    ctx.fill();
  }
  // Scalloped front edge.
  for (let i = 0; i < 8; i += 1) {
    paintEllipse(ctx, x + i * stripeWidth + stripeWidth / 2, y + 36, stripeWidth / 2, 9,
      i % 2 === 0 ? stripeColor : creamColor);
  }
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.fillRect(x, y + 40, width, 6);
}

function paintStallShell(ctx, x, width, awningColor, signText, signColor) {
  // Warm interior glow behind the goods.
  const glow = ctx.createLinearGradient(0, 246, 0, 470);
  glow.addColorStop(0, '#5a3550');
  glow.addColorStop(1, '#3a2440');
  ctx.fillStyle = glow;
  ctx.fillRect(x + 6, 246, width - 12, 224);
  // Side posts and counter.
  fillRoundedRectangle(ctx, x, 240, 10, 232, 3, '#4c3428');
  fillRoundedRectangle(ctx, x + width - 10, 240, 10, 232, 3, '#4c3428');
  fillRoundedRectangle(ctx, x - 4, 404, width + 8, 16, 4, '#8f6547');
  ctx.fillStyle = '#6e4a34';
  ctx.fillRect(x + 2, 420, width - 4, 52);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let px = x + 26; px < x + width - 10; px += 26) {
    ctx.beginPath();
    ctx.moveTo(px, 422);
    ctx.lineTo(px, 470);
    ctx.stroke();
  }
  paintStripedAwning(ctx, x - 8, 202, width + 16, awningColor, '#f3e2c8');
  // Bulbs strung under the awning.
  ctx.strokeStyle = 'rgba(30,20,40,0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 8, 252);
  ctx.quadraticCurveTo(x + width / 2, 268, x + width - 8, 252);
  ctx.stroke();
  for (let i = 0; i < 5; i += 1) {
    const bulbX = x + 24 + i * (width - 48) / 4;
    const bulbY = 258 + Math.sin(i / 4 * Math.PI) * 7;
    paintSoftGlow(ctx, bulbX, bulbY + 6, 20, 'rgba(255,205,110,0.5)');
    paintCircle(ctx, bulbX, bulbY + 6, 5, '#ffd76a');
  }
  // Painted name board on the counter front.
  fillRoundedRectangle(ctx, x + width / 2 - 52, 430, 104, 30, 6, signColor);
  paintCenteredLabel(ctx, signText, x + width / 2, 446, 'bold 17px Verdana, sans-serif', '#fff3da');
}

function paintFruitCrates(ctx, isRightPanel) {
  // Shelf of produce on the left stall.
  fillRoundedRectangle(ctx, 44, 382, 136, 10, 3, '#8f6547');
  const crateWithFruit = (x, y, colors) => {
    fillRoundedRectangle(ctx, x, y, 58, 26, 3, '#9a6b42');
    ctx.strokeStyle = '#6e4a2c';
    ctx.lineWidth = 2.4;
    ctx.strokeRect(x + 3, y + 3, 52, 20);
    const spots = [[12, -4], [28, -8], [44, -4], [20, -14], [36, -14]];
    spots.forEach(([dx, dy], i) => {
      paintCircle(ctx, x + dx, y + dy, 10, colors[i % colors.length]);
      paintEllipse(ctx, x + dx + 4, y + dy - 9, 5, 3, '#4a7a4a', -0.6);
    });
  };
  // Middle crate: oranges in one panel, green apples in the other.
  crateWithFruit(44, 356, ['#c94f6e', '#e86a8a']);
  crateWithFruit(83, 356, isRightPanel ? ['#8fce5a', '#6ab84a'] : ['#f08a2e', '#ffb84d']);
  crateWithFruit(122, 356, ['#ffd76a', '#f0c84d']);
  // Hanging bananas and a scale on the counter.
  ctx.strokeStyle = '#f0d24d';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.moveTo(64 + i * 9, 292);
    ctx.quadraticCurveTo(58 + i * 9, 318, 72 + i * 9, 326);
    ctx.stroke();
  }
  strokePolyline(ctx, [[150, 404], [150, 366]], '#c9c9d4', 4);
  paintEllipse(ctx, 150, 364, 24, 6, '#e8e8f0');
  paintCircle(ctx, 142, 356, 8, '#f08a2e');
  paintCircle(ctx, 158, 356, 8, '#c94f6e');
  // Melons stacked beside the counter.
  paintEllipse(ctx, 58, 396, 17, 13, '#4a8a5a');
  paintEllipse(ctx, 88, 398, 15, 12, '#57a068');
  ctx.strokeStyle = 'rgba(30,70,40,0.6)';
  ctx.lineWidth = 2;
  for (const melonX of [58, 88]) {
    ctx.beginPath();
    ctx.ellipse(melonX, melonX === 58 ? 396 : 398, 8, 11, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function paintNoodleStall(ctx, isRightPanel, timeMs) {
  // Hanging sign: gold star board versus teal moon board.
  strokePolyline(ctx, [[292, 246], [292, 256]], '#2c2138', 3);
  strokePolyline(ctx, [[324, 246], [324, 256]], '#2c2138', 3);
  fillRoundedRectangle(ctx, 276, 254, 64, 34, 8, isRightPanel ? '#2e7a7a' : '#b84a5a');
  ctx.strokeStyle = '#e8b34b';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(280, 258, 56, 26);
  if (isRightPanel) {
    paintCircle(ctx, 308, 271, 10, '#ffe9a8');
    paintCircle(ctx, 313, 267, 8.5, '#2e7a7a');
  } else {
    paintFourPointStar(ctx, 308, 271, 12, '#ffd76a');
  }
  // Big steaming pot.
  const steamDrift = Math.sin(timeMs / 800) * 3;
  ctx.strokeStyle = 'rgba(240,240,250,0.75)';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  const wisps = isRightPanel ? [286, 308, 330] : [308];
  for (const wispX of wisps) {
    ctx.beginPath();
    ctx.moveTo(wispX, 348);
    ctx.quadraticCurveTo(wispX - 9 + steamDrift, 330, wispX + 2, 316);
    ctx.quadraticCurveTo(wispX + 11 + steamDrift, 304, wispX, 294);
    ctx.stroke();
  }
  paintEllipse(ctx, 308, 366, 44, 12, '#8a8a9a');
  ctx.fillStyle = '#5a5a6e';
  ctx.fillRect(264, 366, 88, 34);
  paintEllipse(ctx, 308, 400, 44, 10, '#46465a');
  paintEllipse(ctx, 308, 364, 38, 9, '#e8a84d');
  ctx.strokeStyle = '#f6e2b8';
  ctx.lineWidth = 3;
  for (const noodleX of [288, 304, 320]) {
    ctx.beginPath();
    ctx.moveTo(noodleX, 362);
    ctx.quadraticCurveTo(noodleX + 6, 352, noodleX + 12, 362);
    ctx.stroke();
  }
  // Bowls and skewers on the counter.
  for (const bowlX of [248, 368]) {
    paintPolygon(ctx, [[bowlX - 16, 392], [bowlX + 16, 392], [bowlX + 10, 404], [bowlX - 10, 404]], '#2e7a9e');
    paintEllipse(ctx, bowlX, 392, 16, 4.5, '#f6e2b8');
  }
  for (let i = 0; i < 4; i += 1) {
    const skewerX = 348 + i * 11;
    strokePolyline(ctx, [[skewerX, 404], [skewerX + 4, 362]], '#c9a86a', 2.4);
    paintCircle(ctx, skewerX + 3, 372, 6, i % 2 ? '#c94f4f' : '#e88a4d');
    paintCircle(ctx, skewerX + 2, 384, 6, i % 2 ? '#e88a4d' : '#c94f4f');
  }
  // Jar of chili oil and stacked cups.
  fillRoundedRectangle(ctx, 238, 372, 20, 30, 4, '#c93a2e');
  fillRoundedRectangle(ctx, 240, 366, 16, 8, 2, '#e8b34b');
  for (let i = 0; i < 3; i += 1) {
    fillRoundedRectangle(ctx, 376, 390 - i * 9, 18, 8, 2, '#f3e2c8');
  }
}

function paintCandyStall(ctx, isRightPanel) {
  fillRoundedRectangle(ctx, 436, 382, 144, 10, 3, '#8f6547');
  const jar = (x, colors) => {
    fillRoundedRectangle(ctx, x, 330, 34, 52, 7, 'rgba(220,235,245,0.30)');
    const spots = [[10, 42], [23, 42], [16, 31], [9, 20], [24, 20], [16, 10]];
    spots.forEach(([dx, dy], i) => paintCircle(ctx, x + dx, 330 + dy, 7, colors[i % colors.length]));
    fillRoundedRectangle(ctx, x + 3, 322, 28, 10, 3, '#b84a5a');
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 7, 338);
    ctx.lineTo(x + 7, 372);
    ctx.stroke();
  };
  jar(440, ['#ff8ab0', '#ffd76a']);
  // Middle jar swaps its sweets from pink to blue.
  jar(487, isRightPanel ? ['#5ab8e8', '#8ad4f0'] : ['#ff6a9e', '#ffb0c8']);
  jar(534, ['#9e7ae8', '#c9a8f0']);
  // Lollipop stand and gift boxes.
  for (let i = 0; i < 4; i += 1) {
    const popX = 452 + i * 16;
    strokePolyline(ctx, [[popX, 404], [popX, 372]], '#f3e2c8', 3);
    paintCircle(ctx, popX, 362, 10, ['#ff6a9e', '#ffd76a', '#5ab8e8', '#8fce5a'][i]);
    ctx.strokeStyle = 'rgba(255,255,255,0.8)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(popX, 362, 5.5, 0.4, 4.6);
    ctx.stroke();
  }
  fillRoundedRectangle(ctx, 530, 374, 34, 30, 3, '#2e7a9e');
  ctx.fillStyle = '#ffd76a';
  ctx.fillRect(543, 374, 7, 30);
  ctx.fillRect(530, 386, 34, 6);
  fillRoundedRectangle(ctx, 540, 348, 26, 26, 3, '#b84a8a');
  ctx.fillStyle = '#ffe9a8';
  ctx.fillRect(550, 348, 6, 26);
}

function paintShopper(ctx, x, groundY, coatColor, skinColor, hatColor, withHat) {
  paintEllipse(ctx, x, groundY + 4, 26, 6, 'rgba(0,0,0,0.3)');
  // Legs and coat.
  fillRoundedRectangle(ctx, x - 13, groundY - 34, 10, 36, 4, '#33304f');
  fillRoundedRectangle(ctx, x + 4, groundY - 34, 10, 36, 4, '#2b2846');
  paintPolygon(ctx, [
    [x - 19, groundY - 30], [x - 15, groundY - 86], [x + 15, groundY - 86], [x + 19, groundY - 30],
  ], coatColor);
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(x - 2, groundY - 86, 4, 56);
  // Arm holding a shopping bag.
  strokePolyline(ctx, [[x + 14, groundY - 78], [x + 28, groundY - 52]], coatColor, 10);
  fillRoundedRectangle(ctx, x + 18, groundY - 52, 24, 30, 3, '#e8b34b');
  ctx.strokeStyle = '#b8842e';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(x + 30, groundY - 52, 8, Math.PI, 0);
  ctx.stroke();
  strokePolyline(ctx, [[x - 14, groundY - 78], [x - 24, groundY - 54]], coatColor, 10);
  paintCircle(ctx, x, groundY - 100, 15, skinColor);
  if (withHat) {
    paintEllipse(ctx, x, groundY - 110, 24, 6, hatColor);
    paintEllipse(ctx, x, groundY - 116, 15, 11, hatColor);
    ctx.fillStyle = '#ffd76a';
    ctx.fillRect(x - 15, groundY - 112, 30, 5);
  } else {
    ctx.beginPath();
    ctx.arc(x, groundY - 104, 15, Math.PI, 0);
    ctx.fillStyle = '#3a2b3f';
    ctx.fill();
    paintCircle(ctx, x + 13, groundY - 112, 7, '#3a2b3f');
  }
  paintCircle(ctx, x - 5, groundY - 100, 2, '#2c2138');
  paintCircle(ctx, x + 5, groundY - 100, 2, '#2c2138');
  ctx.strokeStyle = '#b85a6e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, groundY - 94, 5, 0.3, Math.PI - 0.3);
  ctx.stroke();
}

function paintBicycle(ctx, isRightPanel) {
  const wheelY = 520;
  ctx.strokeStyle = '#22223a';
  ctx.lineWidth = 5;
  for (const wheelX of [56, 138]) {
    ctx.beginPath();
    ctx.arc(wheelX, wheelY, 24, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(220,225,240,0.55)';
    ctx.lineWidth = 1.6;
    for (let spoke = 0; spoke < 6; spoke += 1) {
      const angle = spoke * Math.PI / 3;
      ctx.beginPath();
      ctx.moveTo(wheelX, wheelY);
      ctx.lineTo(wheelX + Math.cos(angle) * 22, wheelY + Math.sin(angle) * 22);
      ctx.stroke();
    }
    ctx.strokeStyle = '#22223a';
    ctx.lineWidth = 5;
  }
  strokePolyline(ctx, [[56, wheelY], [92, 486], [132, 488], [138, wheelY]], '#c94f6e', 5);
  strokePolyline(ctx, [[92, 486], [98, wheelY]], '#c94f6e', 5);
  strokePolyline(ctx, [[98, wheelY], [56, wheelY]], '#c94f6e', 4);
  strokePolyline(ctx, [[88, 486], [84, 474]], '#33304f', 5);
  fillRoundedRectangle(ctx, 72, 468, 26, 8, 4, '#5a4030');
  strokePolyline(ctx, [[132, 488], [140, 470]], '#33304f', 5);
  ctx.strokeStyle = '#33304f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(146, 468, 9, Math.PI * 0.6, Math.PI * 1.7);
  ctx.stroke();
  // Front basket: full of flowers in one panel, empty in the other.
  paintPolygon(ctx, [[122, 478], [158, 478], [152, 502], [128, 502]], '#9a6b42');
  ctx.strokeStyle = '#6e4a2c';
  ctx.lineWidth = 2.2;
  for (const weaveX of [132, 140, 148]) {
    ctx.beginPath();
    ctx.moveTo(weaveX, 480);
    ctx.lineTo(weaveX - 2, 500);
    ctx.stroke();
  }
  if (!isRightPanel) {
    const blooms = [[130, 472, '#ff8ab0'], [140, 466, '#ffd76a'], [150, 472, '#ff6a6a'], [136, 476, '#c9a8f0'], [146, 477, '#fff3da']];
    for (const [bloomX, bloomY, color] of blooms) {
      paintCircle(ctx, bloomX, bloomY, 7, color);
      paintCircle(ctx, bloomX, bloomY, 2.6, '#e88a2e');
    }
    paintEllipse(ctx, 124, 478, 8, 4, '#4a8a5a', -0.5);
    paintEllipse(ctx, 156, 478, 8, 4, '#4a8a5a', 0.5);
  }
}

export function drawMarketScene(ctx, isRightPanel, timeMs) {
  paintVerticalSky(ctx, [
    [0, '#141432'], [0.45, '#2b2a5e'], [0.78, '#4a3568'], [1, '#6e4468'],
  ], 300);
  scatterDeterministicStars(ctx, 4242, 90, 190, '#fff3da');
  if (isRightPanel) {
    paintFourPointStar(ctx, 118, 62, 17, '#ffe9a8');
    paintSoftGlow(ctx, 118, 62, 36, 'rgba(255,233,168,0.45)');
  }
  // The moon: a crescent in one panel, full in the other.
  paintSoftGlow(ctx, 528, 68, 62, 'rgba(255,240,200,0.4)');
  paintCircle(ctx, 528, 68, 27, '#f6ecd0');
  if (!isRightPanel) {
    paintCircle(ctx, 543, 58, 24, '#1d1d42');
  } else {
    paintCircle(ctx, 518, 58, 6, '#e2d4ae');
    paintCircle(ctx, 538, 80, 4.5, '#e2d4ae');
    paintCircle(ctx, 540, 52, 3.4, '#e2d4ae');
  }

  // Rooftop silhouettes behind the stalls.
  paintPolygon(ctx, [[0, 232], [0, 168], [70, 138], [150, 168], [230, 146], [320, 176], [410, 142], [500, 170], [616, 150], [616, 232]], '#232046');
  for (const [winX, winY] of [[52, 186], [118, 196], [268, 192], [352, 200], [452, 190], [556, 196]]) {
    paintLitWindow(ctx, winX, winY, 13, 17, true, '#191736');
  }
  paintLitWindow(ctx, 196, 200, 13, 17, false, '#191736');
  paintLitWindow(ctx, 500, 204, 13, 17, false, '#191736');

  // Strings of paper lanterns sweeping across the top.
  const lanternRuns = [
    { from: [-10, 44], control: [150, 128], to: [308, 100] },
    { from: [308, 100], control: [466, 128], to: [626, 44] },
  ];
  for (const run of lanternRuns) {
    ctx.strokeStyle = 'rgba(20,16,40,0.9)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(run.from[0], run.from[1]);
    ctx.quadraticCurveTo(run.control[0], run.control[1], run.to[0], run.to[1]);
    ctx.stroke();
  }
  const stringLanterns = [
    [52, 76, '#ff8a7a'], [128, 102, '#ffd76a'], [206, 112, '#ff9ec4'],
    [410, 112, '#8ad4f0'], [488, 102, '#ffb84d'], [564, 76, '#9eE8a8'],
  ];
  for (const [lx, ly, color] of stringLanterns) {
    paintPaperLantern(ctx, lx, ly, 15, color, 'rgba(90,40,60,0.45)');
  }
  // The big middle lantern changes color between panels.
  paintPaperLantern(ctx, 308, 124, 22,
    isRightPanel ? '#3ec6b8' : '#ff5a5a',
    isRightPanel ? '#1e7a72' : '#b83a3a');

  // The three stalls.
  paintStallShell(ctx, 28, 168, isRightPanel ? '#2e8b8b' : '#c94f4f', 'FRUIT', '#7a3b4a');
  paintStallShell(ctx, 224, 168, '#e88a2e', 'NOODLES', '#8a4a2a');
  paintStallShell(ctx, 420, 168, '#7a5ac9', 'SWEETS', '#4a3a7a');
  paintFruitCrates(ctx, isRightPanel);
  paintNoodleStall(ctx, isRightPanel, timeMs);
  paintCandyStall(ctx, isRightPanel);

  // Balloons tied to the sweets stall corner; one extra in the right panel.
  const balloon = (x, y, color) => {
    paintEllipse(ctx, x, y, 17, 21, color);
    paintEllipse(ctx, x - 6, y - 8, 5, 8, 'rgba(255,255,255,0.45)', -0.4);
    paintPolygon(ctx, [[x - 4, y + 20], [x + 4, y + 20], [x, y + 27]], color);
    ctx.strokeStyle = 'rgba(240,240,250,0.7)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(x, y + 27);
    ctx.quadraticCurveTo(x - 8, y + 52, 574, 330);
    ctx.stroke();
  };
  balloon(540, 262, '#ff6a9e');
  balloon(574, 240, '#5ab8e8');
  if (isRightPanel) balloon(552, 222, '#ffd76a');

  // Cobblestone ground with lantern reflections.
  const ground = ctx.createLinearGradient(0, 470, 0, PANEL_HEIGHT);
  ground.addColorStop(0, '#3a3054');
  ground.addColorStop(1, '#241e40');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 470, PANEL_WIDTH, PANEL_HEIGHT - 470);
  ctx.strokeStyle = 'rgba(190,180,230,0.20)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 3; row += 1) {
    const rowY = 492 + row * 24;
    for (let col = 0; col < 9; col += 1) {
      ctx.beginPath();
      ctx.ellipse(38 + col * 70 + (row % 2) * 34, rowY, 32, 10, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  paintEllipse(ctx, 330, 530, 74, 11, 'rgba(255,170,90,0.16)');
  paintEllipse(ctx, 110, 506, 52, 9, 'rgba(255,140,160,0.13)');

  paintBicycle(ctx, isRightPanel);
  // Shoppers in the foreground.
  paintShopper(ctx, 196, 540, '#2e7a9e', '#f0c8a0', '#c94f4f', false);
  paintShopper(ctx, 424, 552, '#7a4a8c', '#c98a5e', isRightPanel ? '#2e8b8b' : '#c94f4f', true);
  // The market cat changes its coat between panels.
  paintEllipse(ctx, 252, 530, 30, 6, 'rgba(0,0,0,0.3)');
  if (isRightPanel) {
    paintSittingCat(ctx, 252, 504, 0.85, '#8a8a9e', '#c9c9d4');
  } else {
    paintSittingCat(ctx, 252, 504, 0.85, '#e88a3d', '#f6c88a');
  }
  // Stools and a crate of bottles at the right edge.
  fillRoundedRectangle(ctx, 512, 500, 34, 10, 4, '#8f6547');
  fillRoundedRectangle(ctx, 518, 510, 7, 26, 2, '#6e4a34');
  fillRoundedRectangle(ctx, 533, 510, 7, 26, 2, '#6e4a34');
  fillRoundedRectangle(ctx, 556, 506, 44, 34, 3, '#7a5a3a');
  for (let i = 0; i < 3; i += 1) {
    fillRoundedRectangle(ctx, 564 + i * 13, 488, 8, 20, 3, ['#2e8b8b', '#c94f6e', '#e8b34b'][i]);
  }

  const vignette = ctx.createRadialGradient(308, 260, 250, 308, 276, 480);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(12,8,36,0.34)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, PANEL_WIDTH, PANEL_HEIGHT);
}
