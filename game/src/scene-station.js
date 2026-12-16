// Scene three: a little mountain station at dawn, painted fresh for each panel.
import {
  PANEL_WIDTH, PANEL_HEIGHT, paintVerticalSky, paintCircle, paintEllipse,
  paintPolygon, strokePolyline, paintSoftGlow, paintLayeredCloud,
  scatterDeterministicStars, paintLitWindow, fillRoundedRectangle,
  paintPineTree, paintCenteredLabel, paintPaperLantern,
} from './drawing-helpers.js';

export const STATION_DIFFERENCES = [
  { id: 'station-sun', x: 512, y: 92, radius: 40, label: 'the rising sun' },
  { id: 'station-snowcap', x: 148, y: 148, radius: 40, label: 'the snowy peak' },
  { id: 'station-pine', x: 566, y: 282, radius: 38, label: 'a tall pine' },
  { id: 'station-clock', x: 144, y: 258, radius: 32, label: 'the station clock' },
  { id: 'station-sign', x: 144, y: 320, radius: 36, label: 'the station sign' },
  { id: 'station-lamp', x: 282, y: 306, radius: 34, label: 'the platform lamp' },
  { id: 'station-suitcases', x: 232, y: 502, radius: 38, label: 'the suitcase stack' },
  { id: 'station-stripe', x: 522, y: 412, radius: 40, label: 'the carriage stripe' },
  { id: 'station-window', x: 502, y: 368, radius: 30, label: 'a carriage window' },
  { id: 'station-smoke', x: 348, y: 272, radius: 38, label: 'locomotive smoke' },
  { id: 'station-deer', x: 92, y: 498, radius: 40, label: 'the visitor by the tracks' },
  { id: 'station-wire-birds', x: 452, y: 198, radius: 36, label: 'birds on the wire' },
];

function paintSnowPeak(ctx, apexX, apexY, baseY, halfWidth, rockColor, snowDepth) {
  paintPolygon(ctx, [
    [apexX - halfWidth, baseY], [apexX, apexY], [apexX + halfWidth, baseY],
  ], rockColor);
  // Shaded eastern face.
  paintPolygon(ctx, [
    [apexX, apexY], [apexX + halfWidth, baseY], [apexX + halfWidth * 0.25, baseY],
  ], 'rgba(40,40,80,0.28)');
  // Jagged snow cap whose depth changes between panels on the tall peak.
  const capY = apexY + snowDepth;
  const capHalf = halfWidth * (snowDepth / (baseY - apexY)) * 1.02;
  paintPolygon(ctx, [
    [apexX - capHalf, capY], [apexX, apexY], [apexX + capHalf, capY],
    [apexX + capHalf * 0.55, capY - snowDepth * 0.22],
    [apexX + capHalf * 0.18, capY + snowDepth * 0.14],
    [apexX - capHalf * 0.25, capY - snowDepth * 0.18],
    [apexX - capHalf * 0.6, capY + snowDepth * 0.1],
  ], '#f4f0fa');
  // Rock striations.
  ctx.strokeStyle = 'rgba(30,30,66,0.35)';
  ctx.lineWidth = 2.4;
  for (const [dx, dy, len] of [[-52, 96, 44], [30, 120, 52], [-18, 150, 40]]) {
    ctx.beginPath();
    ctx.moveTo(apexX + dx, apexY + dy);
    ctx.lineTo(apexX + dx + len * 0.4, apexY + dy + len);
    ctx.stroke();
  }
}

function paintStationBuilding(ctx, isRightPanel) {
  // Walls with horizontal siding.
  ctx.fillStyle = '#e8dcc4';
  ctx.fillRect(48, 292, 192, 160);
  ctx.strokeStyle = 'rgba(150,120,90,0.4)';
  ctx.lineWidth = 2;
  for (let sidingY = 306; sidingY < 452; sidingY += 14) {
    ctx.beginPath();
    ctx.moveTo(48, sidingY);
    ctx.lineTo(240, sidingY);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(90,60,60,0.16)';
  ctx.fillRect(222, 292, 18, 160);
  // Gable and snowy roof.
  paintPolygon(ctx, [[48, 296], [144, 222], [240, 296]], '#c9b490');
  paintPolygon(ctx, [[30, 300], [144, 208], [258, 300], [240, 300], [144, 224], [48, 300]], '#7a3b4a');
  paintPolygon(ctx, [[30, 300], [144, 208], [258, 300], [246, 300], [144, 218], [42, 300]], '#f4f0fa');
  // Chimney with a curl of smoke in both panels.
  fillRoundedRectangle(ctx, 196, 222, 18, 40, 2, '#8a5a52');
  fillRoundedRectangle(ctx, 193, 216, 24, 9, 2, '#6e463f');
  paintCircle(ctx, 205, 206, 8, 'rgba(244,240,250,0.8)');
  paintCircle(ctx, 214, 192, 11, 'rgba(244,240,250,0.55)');
  paintCircle(ctx, 226, 178, 14, 'rgba(244,240,250,0.35)');

  // Clock in the gable: the hands tell a different time in each panel.
  paintCircle(ctx, 144, 258, 27, '#33304f');
  paintCircle(ctx, 144, 258, 23, '#fff6e0');
  for (let tick = 0; tick < 12; tick += 1) {
    const angle = tick * Math.PI / 6;
    paintCircle(ctx, 144 + Math.sin(angle) * 18, 258 - Math.cos(angle) * 18, tick % 3 === 0 ? 2.4 : 1.4, '#33304f');
  }
  const hourAngle = isRightPanel ? (10.15 / 12) * Math.PI * 2 : (6.0 / 12) * Math.PI * 2;
  const minuteAngle = isRightPanel ? (9 / 60) * Math.PI * 2 : (0 / 60) * Math.PI * 2;
  strokePolyline(ctx, [
    [144, 258],
    [144 + Math.sin(hourAngle) * 12, 258 - Math.cos(hourAngle) * 12],
  ], '#33304f', 4);
  strokePolyline(ctx, [
    [144, 258],
    [144 + Math.sin(minuteAngle) * 18, 258 - Math.cos(minuteAngle) * 18],
  ], '#b84a3a', 3);
  paintCircle(ctx, 144, 258, 3.2, '#33304f');

  // Name board across the wall, recolored between panels.
  fillRoundedRectangle(ctx, 64, 306, 160, 30, 6, isRightPanel ? '#b84a3a' : '#2e7a7a');
  ctx.strokeStyle = '#ffe9a8';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(68, 310, 152, 22);
  paintCenteredLabel(ctx, 'PINE PASS', 144, 322, 'bold 19px Verdana, sans-serif', '#fff6e0');

  // Door, windows and a hanging lantern by the entrance.
  fillRoundedRectangle(ctx, 128, 378, 34, 74, 8, '#5a3a4a');
  paintLitWindow(ctx, 136, 388, 18, 22, true);
  paintCircle(ctx, 156, 420, 2.6, '#e8b34b');
  paintLitWindow(ctx, 66, 356, 30, 40, true);
  paintLitWindow(ctx, 192, 356, 30, 40, true);
  for (const boxX of [64, 190]) {
    fillRoundedRectangle(ctx, boxX, 398, 34, 9, 2, '#6e4a34');
    for (let i = 0; i < 5; i += 1) {
      paintCircle(ctx, boxX + 5 + i * 7, 396, 3.4, i % 2 ? '#ff8ab0' : '#ffd76a');
    }
  }
  paintPaperLantern(ctx, 182, 392, 13, '#ffb84d', '#c97e2e');
  // Timetable board.
  fillRoundedRectangle(ctx, 66, 412, 42, 34, 3, '#33304f');
  ctx.strokeStyle = '#cfd4e8';
  ctx.lineWidth = 2;
  for (let row = 0; row < 3; row += 1) {
    ctx.beginPath();
    ctx.moveTo(72, 421 + row * 9);
    ctx.lineTo(102 - row * 8, 421 + row * 9);
    ctx.stroke();
  }
}

function paintTrainWheel(ctx, x, y, radius, color) {
  paintCircle(ctx, x, y, radius, color);
  paintCircle(ctx, x, y, radius * 0.72, '#3a3350');
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  for (let spoke = 0; spoke < 4; spoke += 1) {
    const angle = spoke * Math.PI / 4;
    ctx.beginPath();
    ctx.moveTo(x - Math.cos(angle) * radius * 0.68, y - Math.sin(angle) * radius * 0.68);
    ctx.lineTo(x + Math.cos(angle) * radius * 0.68, y + Math.sin(angle) * radius * 0.68);
    ctx.stroke();
  }
  paintCircle(ctx, x, y, radius * 0.24, '#e8b34b');
}

function paintMountainTrain(ctx, isRightPanel, timeMs) {
  // Locomotive smoke: a tall plume in one panel, a single puff in the other.
  const drift = Math.sin(timeMs / 900) * 3;
  if (isRightPanel) {
    paintCircle(ctx, 348, 292, 13, 'rgba(244,240,250,0.9)');
    paintCircle(ctx, 340 + drift, 270, 17, 'rgba(244,240,250,0.75)');
    paintCircle(ctx, 330 + drift, 246, 21, 'rgba(244,240,250,0.55)');
    paintCircle(ctx, 316 + drift, 222, 25, 'rgba(244,240,250,0.36)');
  } else {
    paintCircle(ctx, 348, 294, 11, 'rgba(244,240,250,0.75)');
  }
  // Carriage first so the locomotive overlaps its front edge.
  fillRoundedRectangle(ctx, 438, 336, 168, 104, 10, '#3a6ea8');
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fillRect(438, 336, 168, 14);
  paintPolygon(ctx, [[432, 340], [452, 318], [592, 318], [612, 340]], '#2b4a72');
  fillRoundedRectangle(ctx, 448, 312, 148, 10, 5, '#f4f0fa');
  // Carriage windows; the second one is dark in the right panel.
  const windowXs = [456, 492, 528, 564];
  windowXs.forEach((winX, index) => {
    const lit = !(isRightPanel && index === 1);
    paintLitWindow(ctx, winX, 352, 26, 32, lit, '#24405e');
    if (lit && index === 2) {
      paintCircle(ctx, winX + 13, 372, 7, '#f0c8a0');
      paintEllipse(ctx, winX + 13, 384, 9, 6, '#b84a6e');
    }
  });
  // Painted stripe along the carriage, recolored between panels.
  ctx.fillStyle = isRightPanel ? '#2ec4b8' : '#e85d4d';
  ctx.fillRect(438, 404, 168, 16);
  ctx.fillStyle = '#ffd76a';
  ctx.fillRect(438, 400, 168, 4);
  ctx.fillRect(438, 420, 168, 4);
  paintCenteredLabel(ctx, 'DAWN LINE', 522, 432, 'bold 13px Verdana, sans-serif', '#dbe8fa');
  paintTrainWheel(ctx, 478, 458, 19, '#8a3b3b');
  paintTrainWheel(ctx, 562, 458, 19, '#8a3b3b');

  // Locomotive boiler, cab and chimney.
  fillRoundedRectangle(ctx, 388, 322, 58, 118, 8, '#2e7a6e');
  paintPolygon(ctx, [[382, 328], [417, 302], [452, 328]], '#245e54');
  paintLitWindow(ctx, 402, 338, 30, 34, true, '#1e4a42');
  paintCircle(ctx, 417, 360, 8, '#f0c8a0');
  paintEllipse(ctx, 417, 350, 10, 6, '#33304f');
  fillRoundedRectangle(ctx, 312, 356, 84, 52, 24, '#c94f4f');
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.fillRect(320, 362, 68, 10);
  ctx.fillStyle = '#8a3535';
  for (const bandX of [336, 362]) ctx.fillRect(bandX, 356, 7, 52);
  fillRoundedRectangle(ctx, 338, 312, 20, 48, 4, '#33304f');
  paintPolygon(ctx, [[332, 316], [364, 316], [356, 300], [340, 300]], '#33304f');
  paintEllipse(ctx, 348, 300, 13, 5, '#4a4570');
  paintCircle(ctx, 378, 348, 13, '#e8b34b');
  paintEllipse(ctx, 378, 340, 13, 7, '#f0c84d');
  // Headlamp and cowcatcher.
  paintSoftGlow(ctx, 312, 382, 34, 'rgba(255,220,140,0.55)');
  paintCircle(ctx, 312, 382, 11, '#ffd76a');
  paintCircle(ctx, 312, 382, 6, '#fff6d8');
  paintPolygon(ctx, [[306, 440], [344, 440], [306, 472]], '#8a5a3a');
  ctx.strokeStyle = '#6e4630';
  ctx.lineWidth = 3;
  for (let slat = 0; slat < 4; slat += 1) {
    ctx.beginPath();
    ctx.moveTo(310 + slat * 8, 442);
    ctx.lineTo(310, 466 - slat * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#33304f';
  ctx.fillRect(308, 430, 140, 14);
  paintTrainWheel(ctx, 340, 462, 17, '#8a3b3b');
  paintTrainWheel(ctx, 386, 456, 23, '#8a3b3b');
  paintTrainWheel(ctx, 428, 462, 17, '#8a3b3b');
  strokePolyline(ctx, [[340, 462], [428, 462]], '#c9c9d4', 4);
}

function paintDeer(ctx, x, y) {
  paintEllipse(ctx, x, y + 42, 42, 7, 'rgba(60,50,90,0.25)');
  // Legs.
  ctx.strokeStyle = '#8a5f43';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  for (const [legX, bend] of [[-24, -3], [-14, 3], [18, -3], [28, 3]]) {
    ctx.beginPath();
    ctx.moveTo(x + legX, y + 12);
    ctx.lineTo(x + legX + bend, y + 40);
    ctx.stroke();
  }
  paintEllipse(ctx, x, y, 38, 21, '#a8744e');
  paintEllipse(ctx, x - 4, y + 7, 26, 13, '#c08a5c');
  for (const [spotX, spotY] of [[-20, -8], [-4, -13], [12, -7], [22, 2], [-14, 3]]) {
    paintCircle(ctx, x + spotX, y + spotY, 3.4, '#f0ddc4');
  }
  // Neck, head and antlers.
  strokePolyline(ctx, [[x + 30, y - 8], [x + 46, y - 34]], '#a8744e', 15);
  paintEllipse(ctx, x + 52, y - 40, 15, 10, '#b8845a', -0.4);
  paintEllipse(ctx, x + 64, y - 34, 8, 6, '#c99a6e', -0.4);
  paintCircle(ctx, x + 70, y - 36, 3.4, '#33304f');
  paintCircle(ctx, x + 50, y - 44, 2.8, '#26223c');
  paintEllipse(ctx, x + 40, y - 50, 9, 4.5, '#a8744e', -0.7);
  ctx.strokeStyle = '#e2d0ae';
  ctx.lineWidth = 3.4;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x + 46 + side * 4, y - 50);
    ctx.quadraticCurveTo(x + 42 + side * 10, y - 68, x + 50 + side * 14, y - 78);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + 44 + side * 7, y - 62);
    ctx.lineTo(x + 34 + side * 12, y - 70);
    ctx.stroke();
  }
  paintPolygon(ctx, [[x - 38, y - 12], [x - 48, y - 2], [x - 36, y + 4]], '#f0ddc4');
}

function paintRabbit(ctx, x, y) {
  paintEllipse(ctx, x, y + 42, 34, 6, 'rgba(60,50,90,0.25)');
  paintEllipse(ctx, x, y + 16, 27, 21, '#b8b4c8');
  paintEllipse(ctx, x + 4, y + 24, 17, 13, '#e8e4f2');
  paintCircle(ctx, x + 24, y - 2, 16, '#c4c0d4');
  // Long ears with pink linings.
  for (const earTilt of [-0.22, 0.18]) {
    ctx.save();
    ctx.translate(x + 20, y - 14);
    ctx.rotate(earTilt);
    paintEllipse(ctx, 0, -24, 7, 26, '#b8b4c8');
    paintEllipse(ctx, 0, -24, 3.6, 19, '#f0b8c8');
    ctx.restore();
  }
  paintCircle(ctx, x + 29, y - 5, 2.8, '#26223c');
  paintPolygon(ctx, [[x + 37, y + 1], [x + 41, y + 1], [x + 39, y + 5]], '#e88aa8');
  paintEllipse(ctx, x + 16, y + 38, 13, 5.5, '#a8a4bc');
  paintEllipse(ctx, x - 14, y + 38, 12, 5.5, '#a8a4bc');
  paintCircle(ctx, x - 27, y + 10, 8, '#f4f0fa');
}

export function drawStationScene(ctx, isRightPanel, timeMs) {
  paintVerticalSky(ctx, [
    [0, '#8fb8dd'], [0.4, '#c9c8e8'], [0.68, '#f2c4b8'], [1, '#f7d9a8'],
  ], 360);
  scatterDeterministicStars(ctx, 9911, 26, 90, '#ffffff');
  // The rising sun climbs and deepens between panels.
  if (isRightPanel) {
    paintSoftGlow(ctx, 534, 72, 78, 'rgba(255,170,90,0.6)');
    paintCircle(ctx, 534, 72, 34, '#f08a4b');
    paintCircle(ctx, 534, 72, 26, '#ffb84d');
  } else {
    paintSoftGlow(ctx, 492, 112, 62, 'rgba(255,205,140,0.55)');
    paintCircle(ctx, 492, 112, 26, '#ffd9a0');
    paintCircle(ctx, 492, 112, 20, '#ffe9bc');
  }
  paintLayeredCloud(ctx, 120, 78, 0.9, 'rgba(255,240,238,0.92)', 'rgba(200,170,200,0.6)');
  paintLayeredCloud(ctx, 352, 58, 0.75, 'rgba(255,240,238,0.88)', 'rgba(200,170,200,0.55)');
  paintLayeredCloud(ctx, 470, 152, 0.65, 'rgba(255,226,220,0.8)', 'rgba(195,165,200,0.5)');

  // Snowy peaks; the tall left peak loses most of its cap in one panel.
  paintSnowPeak(ctx, 330, 138, 336, 190, '#6e7ab0', 58);
  paintSnowPeak(ctx, 512, 118, 336, 180, '#7d88bc', 52);
  paintSnowPeak(ctx, 148, 104, 340, 205, '#5f6ca4', isRightPanel ? 30 : 74);

  // Pine forest band along the foothills.
  const pineColors = ['#2e5a4a', '#35705a', '#2a5044', '#3d7d64'];
  const backPines = [
    [18, 372, 120], [262, 386, 132], [300, 372, 104], [420, 380, 118], [612, 386, 126],
  ];
  for (const [pineX, pineBase, pineHeight] of backPines) {
    paintPineTree(ctx, pineX, pineBase, pineHeight, '#4c3428', pineColors);
  }
  // One extra tall pine rises behind the carriage in the right panel.
  if (isRightPanel) paintPineTree(ctx, 566, 372, 168, '#4c3428', pineColors);

  // Telegraph poles and sagging wires; extra birds gather in one panel.
  for (const poleX of [22, 594]) {
    strokePolyline(ctx, [[poleX, 452], [poleX, 176]], '#4c3a34', 7);
    strokePolyline(ctx, [[poleX - 18, 190], [poleX + 18, 190]], '#4c3a34', 5);
    strokePolyline(ctx, [[poleX - 14, 212], [poleX + 14, 212]], '#4c3a34', 5);
  }
  ctx.strokeStyle = 'rgba(40,36,66,0.85)';
  ctx.lineWidth = 2.4;
  for (const wireY of [188, 210]) {
    ctx.beginPath();
    ctx.moveTo(22, wireY);
    ctx.quadraticCurveTo(308, wireY + 44, 594, wireY);
    ctx.stroke();
  }
  const wireBird = (x, y) => {
    paintEllipse(ctx, x, y, 8, 6, '#33304f', -0.3);
    paintCircle(ctx, x + 7, y - 5, 4.4, '#33304f');
    paintPolygon(ctx, [[x + 11, y - 5], [x + 17, y - 3], [x + 11, y - 1]], '#e8b34b');
    paintPolygon(ctx, [[x - 7, y + 1], [x - 16, y + 7], [x - 5, y + 6]], '#26223c');
    strokePolyline(ctx, [[x, y + 6], [x, y + 11]], '#33304f', 2);
  };
  wireBird(150, 202);
  wireBird(196, 208);
  if (isRightPanel) {
    wireBird(428, 206);
    wireBird(452, 210);
    wireBird(478, 206);
  }

  // Snowy platform and track bed.
  const ground = ctx.createLinearGradient(0, 452, 0, PANEL_HEIGHT);
  ground.addColorStop(0, '#e9e4f4');
  ground.addColorStop(1, '#c9c4e2');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 452, PANEL_WIDTH, PANEL_HEIGHT - 452);
  ctx.fillStyle = '#8a7a96';
  ctx.fillRect(0, 472, PANEL_WIDTH, 22);
  ctx.fillStyle = '#6e5f7e';
  for (let sleeperX = 8; sleeperX < PANEL_WIDTH; sleeperX += 34) {
    ctx.fillRect(sleeperX, 474, 18, 18);
  }
  ctx.fillStyle = '#d8dce8';
  ctx.fillRect(0, 476, PANEL_WIDTH, 4);
  ctx.fillRect(0, 488, PANEL_WIDTH, 4);
  // Footprints and sparkle in the foreground snow.
  ctx.fillStyle = 'rgba(140,130,180,0.4)';
  for (const [printX, printY] of [[180, 522], [202, 532], [356, 526], [382, 536], [492, 524]]) {
    paintEllipse(ctx, printX, printY, 8, 3.6, 'rgba(140,130,180,0.4)', 0.4);
  }
  paintEllipse(ctx, 420, 516, 90, 10, 'rgba(255,255,255,0.5)');

  paintStationBuilding(ctx, isRightPanel);
  paintMountainTrain(ctx, isRightPanel, timeMs);

  // Platform lamp between the building and the locomotive.
  strokePolyline(ctx, [[282, 452], [282, 318]], '#33304f', 6);
  strokePolyline(ctx, [[282, 320], [296, 312]], '#33304f', 5);
  if (!isRightPanel) {
    paintSoftGlow(ctx, 282, 306, 44, 'rgba(255,214,130,0.65)');
    paintPaperLantern(ctx, 282, 308, 15, '#ffd76a', '#c9973a');
  } else {
    paintPaperLantern(ctx, 282, 308, 15, '#8a93b8', '#5a6288');
  }
  fillRoundedRectangle(ctx, 272, 444, 20, 10, 3, '#26223c');

  // Bench and suitcases waiting on the platform.
  fillRoundedRectangle(ctx, 140, 492, 74, 9, 4, '#7a5238');
  fillRoundedRectangle(ctx, 140, 474, 74, 8, 4, '#8a5f43');
  fillRoundedRectangle(ctx, 148, 501, 8, 24, 2, '#4c3428');
  fillRoundedRectangle(ctx, 198, 501, 8, 24, 2, '#4c3428');
  const suitcase = (x, y, width, height, color, strap) => {
    fillRoundedRectangle(ctx, x, y, width, height, 6, color);
    ctx.fillStyle = strap;
    ctx.fillRect(x + width * 0.22, y, 6, height);
    ctx.fillRect(x + width * 0.68, y, 6, height);
    ctx.strokeStyle = strap;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.arc(x + width / 2, y, 9, Math.PI, 0);
    ctx.stroke();
    fillRoundedRectangle(ctx, x + width - 16, y + 8, 12, 9, 2, '#fff6e0');
  };
  suitcase(206, 494, 54, 36, '#b84a5a', '#7a2f3c');
  if (isRightPanel) suitcase(216, 462, 40, 30, '#2e7a9e', '#1e546e');

  // A deer visits one panel; a rabbit waits in the other.
  if (isRightPanel) {
    paintRabbit(ctx, 92, 488);
  } else {
    paintDeer(ctx, 92, 492);
  }
  // Foreground pines framing the corners.
  paintPineTree(ctx, 8, 552, 150, '#4c3428', pineColors);
  paintPineTree(ctx, 612, 552, 132, '#4c3428', pineColors);

  const vignette = ctx.createRadialGradient(308, 260, 260, 308, 276, 490);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(50,40,90,0.20)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, PANEL_WIDTH, PANEL_HEIGHT);
}
