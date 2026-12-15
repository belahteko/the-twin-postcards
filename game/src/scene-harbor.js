// Postcard 1: Harbour at Dusk.
// `alt` paints the right-hand twin: every difference in differences.js is a
// small branch on `alt` at exactly the hotspot coordinates listed there.

import {
  PANEL_W, PANEL_H, seededRandom, circle, ellipse, polygon, strokeLine,
  verticalGradient, glow, sparkle, drawCat, catEyes, drawCrate, fillRounded,
} from "./draw-helpers.js";

function paintSky(ctx, alt) {
  ctx.fillStyle = verticalGradient(ctx, 0, 340, [
    [0, "#2b2a5e"], [0.45, "#6d3f7d"], [0.78, "#d96f5a"], [1, "#f2a65e"],
  ]);
  ctx.fillRect(0, 0, PANEL_W, 345);
  // Early stars in the violet band.
  const rnd = seededRandom(1234);
  for (let i = 0; i < 70; i++) {
    const x = rnd() * PANEL_W;
    const y = rnd() * 170;
    sparkle(ctx, x, y, 1.6 + rnd() * 2.4, "#ffe9c4", 0.35 + rnd() * 0.6);
  }
  // Low sun glow on the horizon.
  glow(ctx, 300, 338, 190, "rgba(255,170,90,0.55)");
  circle(ctx, 300, 340, 34, "#ffd9a0");
  // Layered dusk clouds.
  const cloud = (x, y, s, color) => {
    ellipse(ctx, x, y, 62 * s, 13 * s, color);
    ellipse(ctx, x - 34 * s, y + 5 * s, 40 * s, 10 * s, color);
    ellipse(ctx, x + 38 * s, y + 4 * s, 44 * s, 11 * s, color);
  };
  cloud(150, 66, 1.05, "rgba(74,52,110,0.85)");
  cloud(392, 44, 0.8, "rgba(84,56,116,0.8)");
  cloud(250, 128, 1.25, "rgba(150,80,110,0.55)");
  cloud(80, 168, 0.85, "rgba(190,100,110,0.45)");
  cloud(505, 150, 0.75, "rgba(150,80,110,0.5)");
  // Moon: crescent on the left postcard, full on the right. (difference)
  glow(ctx, 512, 64, 62, "rgba(255,240,200,0.5)");
  circle(ctx, 512, 64, 25, "#f7ead0");
  if (!alt) circle(ctx, 526, 56, 21, "#3a3170");
  circle(ctx, 503, 72, 4, "rgba(210,190,160,0.7)");
  circle(ctx, 518, 52, 3, "rgba(210,190,160,0.6)");
}

function paintGulls(ctx, alt) {
  const gull = (x, y, s) => {
    ctx.strokeStyle = "#f4ead8";
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x - 13 * s, y);
    ctx.quadraticCurveTo(x - 5 * s, y - 8 * s, x, y);
    ctx.quadraticCurveTo(x + 5 * s, y - 8 * s, x + 13 * s, y);
    ctx.stroke();
  };
  gull(238, 74, 0.9);
  gull(348, 66, 0.75);
  gull(392, 104, 1.0);
  gull(196, 116, 0.7);
  if (!alt) gull(296, 92, 1.15); // the gull that flies away (difference)
}

function paintLighthouse(ctx, alt) {
  // Rocky point.
  polygon(ctx, [[18, 392], [70, 348], [128, 352], [168, 396], [150, 420], [30, 420]], "#4a3a5e");
  polygon(ctx, [[44, 392], [84, 362], [120, 368], [140, 398]], "#5d4a72");
  // Tapered tower with painted bands; one band changes colour. (difference)
  const band = alt ? "#2e8f86" : "#d84f4f";
  const towerBand = (y0, y1, color) => {
    const w0 = 30 - (y0 - 150) * 0.045;
    const w1 = 30 - (y1 - 150) * 0.045;
    polygon(ctx, [[92 - w0, y1], [92 - w1, y0], [92 + w1, y0], [92 + w0, y1]], color);
  };
  towerBand(150, 186, "#f3e6cf");
  towerBand(186, 222, band);
  towerBand(222, 258, "#f3e6cf");
  towerBand(258, 294, "#d84f4f");
  towerBand(294, 352, "#f3e6cf");
  // Door and two slit windows.
  fillRounded(ctx, 83, 314, 18, 38, 8, "#5a3a4a");
  fillRounded(ctx, 87, 232, 10, 16, 4, "#ffd76a");
  fillRounded(ctx, 87, 272, 10, 16, 4, "#3a2f55");
  // Gallery, lamp room and roof.
  ctx.fillStyle = "#3a2f55";
  ctx.fillRect(58, 140, 68, 10);
  for (let i = 0; i < 7; i++) ctx.fillRect(60 + i * 10, 128, 3, 13);
  ctx.fillRect(56, 126, 72, 4);
  glow(ctx, 92, 112, 74, "rgba(255,214,120,0.65)");
  fillRounded(ctx, 74, 96, 36, 32, 4, "#ffe3a1");
  ctx.strokeStyle = "#3a2f55";
  ctx.lineWidth = 3;
  ctx.strokeRect(74, 96, 36, 32);
  strokeLine(ctx, 92, 96, 92, 128, "#3a2f55", 3);
  polygon(ctx, [[68, 96], [92, 72], [116, 96]], "#b8404a");
  circle(ctx, 92, 70, 4, "#ffd76a");
  // Light beam sweeping over the water.
  const beam = ctx.createLinearGradient(110, 112, 430, 210);
  beam.addColorStop(0, "rgba(255,225,150,0.34)");
  beam.addColorStop(1, "rgba(255,225,150,0)");
  ctx.fillStyle = beam;
  polygon(ctx, [[108, 100], [440, 176], [440, 246], [108, 126]], beam);
}

function paintHouses(ctx, alt) {
  const houses = [
    { x: 196, w: 62, h: 92, wall: "#e8b4a0", roof: "#8a4a5e" },
    { x: 262, w: 70, h: 112, wall: "#f0d3a8", roof: "#6d4a7d" },
    { x: 336, w: 66, h: 98, wall: "#d99a8a", roof: "#7d4258" },
    { x: 406, w: 56, h: 84, wall: "#eac9b0", roof: "#5e4a72" },
  ];
  for (const h of houses) {
    const top = 362 - h.h;
    ctx.fillStyle = h.wall;
    ctx.fillRect(h.x, top, h.w, h.h);
    polygon(ctx, [[h.x - 6, top], [h.x + h.w / 2, top - 30], [h.x + h.w + 6, top]], h.roof);
    ctx.fillStyle = "#6b4a5a";
    ctx.fillRect(h.x + h.w - 18, top - 24, 10, 20); // chimney
    // Windows: two columns, mostly lamplit.
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 2; col++) {
        const wx = h.x + 11 + col * (h.w / 2);
        const wy = top + 16 + row * 38;
        const isDiffWindow = Math.abs(wx + 8 - 356) < 4 && Math.abs(wy + 10 - 290) < 4;
        const lit = isDiffWindow ? !alt : (row + col + h.x) % 3 !== 0; // (difference)
        fillRounded(ctx, wx, wy, 16, 21, 3, lit ? "#ffd76a" : "#43365f");
        strokeLine(ctx, wx + 8, wy, wx + 8, wy + 21, "rgba(90,58,74,0.8)", 2);
      }
    }
    fillRounded(ctx, h.x + h.w / 2 - 9, 362 - 34, 18, 34, 7, "#5a3a4a");
  }
  // String of harbour festoon lights between the rooftops.
  ctx.strokeStyle = "rgba(60,44,80,0.9)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(200, 262);
  ctx.quadraticCurveTo(330, 300, 460, 266);
  ctx.stroke();
  const bulbColors = ["#ffd76a", "#ff9a7a", "#9ad6c2", "#f2a6c8"];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const x = 200 + t * 260;
    const y = 262 + Math.sin(t * Math.PI) * 26 + t * 4;
    glow(ctx, x, y + 6, 13, "rgba(255,210,120,0.5)");
    circle(ctx, x, y + 6, 3.6, bulbColors[i % 4]);
  }
}

function paintClockTower(ctx, alt) {
  ctx.fillStyle = "#c98a72";
  ctx.fillRect(464, 178, 56, 184);
  ctx.fillStyle = "#b8785e";
  for (let y = 196; y < 356; y += 22) ctx.fillRect(464, y, 56, 3);
  polygon(ctx, [[456, 182], [492, 128], [528, 182]], "#4a3a6e");
  circle(ctx, 492, 124, 5, "#ffd76a");
  strokeLine(ctx, 492, 124, 492, 108, "#ffd76a", 3);
  polygon(ctx, [[492, 108], [510, 113], [492, 119]], "#d84f4f");
  // Clock face; the hands tell a different time on the twin. (difference)
  circle(ctx, 492, 196, 21, "#f7ead0");
  ctx.strokeStyle = "#4a3a6e";
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(492, 196, 21, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 492 + Math.cos(a) * 16.5, 196 + Math.sin(a) * 16.5, 1.6, "#4a3a6e");
  }
  const hourAngle = alt ? -Math.PI / 2 + (7.5 / 12) * Math.PI * 2 : -Math.PI / 2 + (6 / 12) * Math.PI * 2;
  const minAngle = alt ? -Math.PI / 2 + 0.5 * Math.PI * 2 : -Math.PI / 2;
  strokeLine(ctx, 492, 196, 492 + Math.cos(hourAngle) * 11, 196 + Math.sin(hourAngle) * 11, "#33304f", 3.5);
  strokeLine(ctx, 492, 196, 492 + Math.cos(minAngle) * 16, 196 + Math.sin(minAngle) * 16, "#33304f", 2.5);
  circle(ctx, 492, 196, 2.6, "#b8404a");
  fillRounded(ctx, 482, 246, 20, 30, 9, "#43365f");
  fillRounded(ctx, 482, 300, 20, 30, 9, "#ffd76a");
  fillRounded(ctx, 481, 330, 22, 32, 9, "#5a3a4a");
}

function paintSea(ctx) {
  ctx.fillStyle = verticalGradient(ctx, 345, 478, [
    [0, "#7d5a8a"], [0.35, "#4a4a86"], [1, "#2e3468"],
  ]);
  ctx.fillRect(0, 345, PANEL_W, 135);
  // Sun path glitter.
  const rnd = seededRandom(555);
  for (let i = 0; i < 90; i++) {
    const y = 352 + rnd() * 118;
    const spread = 26 + (y - 345) * 0.85;
    const x = 300 + (rnd() - 0.5) * 2 * spread;
    const w = 6 + rnd() * 20;
    ctx.fillStyle = `rgba(255,${180 + Math.floor(rnd() * 50)},120,${0.25 + rnd() * 0.5})`;
    ctx.fillRect(x - w / 2, y, w, 2.4);
  }
  // Gentle wave strokes elsewhere.
  ctx.strokeStyle = "rgba(190,200,240,0.35)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 26; i++) {
    const x = rnd() * PANEL_W;
    const y = 356 + rnd() * 112;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 12, y - 4, x + 26, y);
    ctx.stroke();
  }
}

function paintBoats(ctx, alt) {
  // Little fishing boat, left; its mast flag changes colour. (difference)
  strokeLine(ctx, 138, 318, 138, 398, "#5a4038", 4);
  polygon(ctx, [[138, 322], [164, 330], [138, 340]], alt ? "#3f7fbf" : "#d84f4f");
  polygon(ctx, [[140, 346], [140, 394], [172, 394]], "#f0e2c8");
  polygon(ctx, [[136, 352], [136, 394], [112, 394]], "#e2cfae");
  polygon(ctx, [[92, 398], [186, 398], [170, 422], [108, 422]], "#7d4a4a");
  ctx.fillStyle = "#f0d3a8";
  ctx.fillRect(92, 398, 94, 6);
  ellipse(ctx, 140, 428, 52, 6, "rgba(20,24,60,0.45)");
  // Big sailing boat centre; its mainsail changes colour. (difference)
  strokeLine(ctx, 222, 318, 222, 430, "#4a342e", 5);
  polygon(ctx, [[222, 318], [248, 326], [222, 336]], "#ffd76a");
  polygon(ctx, [[228, 330], [228, 424], [288, 424]], alt ? "#e8863a" : "#f6ecd6");
  polygon(ctx, [[216, 338], [216, 424], [168, 424]], "#e8dcc0");
  ctx.strokeStyle = "rgba(120,90,70,0.55)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(228, 362);
  ctx.lineTo(262, 424);
  ctx.moveTo(228, 394);
  ctx.lineTo(276, 424);
  ctx.stroke();
  polygon(ctx, [[158, 430], [300, 430], [278, 456], [182, 456]], "#3f5a72");
  ctx.fillStyle = "#d84f4f";
  ctx.fillRect(158, 430, 142, 7);
  for (let i = 0; i < 4; i++) circle(ctx, 196 + i * 26, 446, 4.5, "#ffd76a");
  ellipse(ctx, 230, 462, 76, 7, "rgba(20,24,60,0.45)");
  // Rowboat right with a fisherman silhouette.
  polygon(ctx, [[392, 436], [478, 436], [462, 456], [408, 456]], "#6d4a3a");
  ctx.fillStyle = "#8a5f46";
  ctx.fillRect(392, 436, 86, 6);
  circle(ctx, 432, 408, 9, "#33304f");
  polygon(ctx, [[420, 402], [444, 402], [432, 392]], "#d8a24a"); // straw hat
  polygon(ctx, [[424, 416], [442, 416], [446, 438], [420, 438]], "#33304f");
  strokeLine(ctx, 442, 422, 486, 398, "#5a4038", 3); // fishing rod
  strokeLine(ctx, 486, 398, 486, 432, "rgba(240,240,255,0.7)", 1.4);
  ellipse(ctx, 436, 462, 48, 6, "rgba(20,24,60,0.45)");
  // Buoy bobbing near the pier.
  polygon(ctx, [[330, 452], [344, 452], [340, 470], [334, 470]], "#d84f4f");
  ctx.fillStyle = "#f6ecd6";
  ctx.fillRect(332, 458, 10, 5);
}

function paintPier(ctx, alt) {
  // Wooden pier deck.
  ctx.fillStyle = "#6b4a3e";
  ctx.fillRect(0, 474, PANEL_W, PANEL_H - 474);
  ctx.fillStyle = "#7d5846";
  ctx.fillRect(0, 474, PANEL_W, 10);
  ctx.strokeStyle = "rgba(46,30,26,0.65)";
  ctx.lineWidth = 2;
  for (let x = 14; x < PANEL_W; x += 42) strokeLine(ctx, x, 486, x - 8, PANEL_H, "rgba(46,30,26,0.5)", 2);
  strokeLine(ctx, 0, 516, PANEL_W, 516, "rgba(46,30,26,0.45)", 2);
  // Mooring posts and rope.
  for (const x of [196, 316]) {
    ctx.fillStyle = "#4f362c";
    ctx.fillRect(x, 452, 12, 34);
    ellipse(ctx, x + 6, 452, 8, 4, "#6b4a3e");
  }
  ctx.strokeStyle = "#c9a876";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(202, 458);
  ctx.quadraticCurveTo(262, 478, 322, 458);
  ctx.stroke();
  // Pier lantern: lit on the left, dark on the right. (difference)
  ctx.fillStyle = "#33304f";
  ctx.fillRect(54, 462, 7, 66);
  ctx.fillRect(42, 524, 32, 6);
  if (!alt) glow(ctx, 58, 452, 58, "rgba(255,205,110,0.75)");
  fillRounded(ctx, 44, 436, 28, 32, 5, alt ? "#4a4468" : "#ffd76a");
  ctx.strokeStyle = "#33304f";
  ctx.lineWidth = 3;
  ctx.strokeRect(44, 436, 28, 32);
  strokeLine(ctx, 58, 436, 58, 468, "#33304f", 2.5);
  polygon(ctx, [[40, 436], [58, 422], [76, 436]], "#33304f");
  // Barrels and coiled rope.
  for (const [x, y] of [[112, 500], [148, 508]]) {
    ctx.fillStyle = "#8a5f46";
    ctx.beginPath();
    ctx.ellipse(x, y + 18, 17, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#5a4038";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(x, y + 8, 15, 5, 0, 0, Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(x, y + 28, 15, 5, 0, 0, Math.PI);
    ctx.stroke();
  }
  ctx.strokeStyle = "#c9a876";
  ctx.lineWidth = 4;
  for (const r of [16, 11, 6]) {
    ctx.beginPath();
    ctx.ellipse(262, 528, r + 6, r * 0.55, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Crates stacked right; the top crate vanishes on the twin. (difference)
  drawCrate(ctx, 486, 498, 46, "#a9744f", "#6b4a3e");
  drawCrate(ctx, 532, 498, 46, "#96633f", "#5f4034");
  if (!alt) drawCrate(ctx, 509, 452, 46, "#b9835a", "#6b4a3e");
  // A gull perched on the bottom crate stays in both.
  ellipse(ctx, 512, 490, 13, 8, "#f4ead8", -0.2);
  circle(ctx, 524, 482, 6, "#f4ead8");
  polygon(ctx, [[529, 482], [538, 485], [529, 487]], "#e8863a");
  circle(ctx, 525, 481, 1.6, "#33304f");
  // The pier cat, with (or without) its golden bell. (difference)
  ellipse(ctx, 434, 532, 34, 7, "rgba(30,20,20,0.4)");
  drawCat(ctx, 434, 508, 1.15, "#6a5a8a", "#e8dcc8");
  catEyes(ctx, 434, 508, 1.15, true);
  ctx.strokeStyle = "#d84f4f";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(437, 478, 9, 0.25, Math.PI - 0.25);
  ctx.stroke();
  if (!alt) {
    circle(ctx, 437, 489, 5.5, "#ffd76a");
    circle(ctx, 435.5, 487.5, 1.8, "#fff3c4");
  }
  // Fish basket near the cat.
  polygon(ctx, [[356, 508], [402, 508], [394, 538], [364, 538]], "#96633f");
  ctx.strokeStyle = "#6b4a3e";
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) strokeLine(ctx, 360, 516 + i * 8, 398, 516 + i * 8, "#6b4a3e", 2);
  ellipse(ctx, 372, 504, 13, 6, "#9fc4d8", -0.4);
  ellipse(ctx, 390, 502, 13, 6, "#7fa8c8", 0.35);
  circle(ctx, 366, 502, 1.8, "#33304f");
}

export function drawHarborScene(ctx, alt) {
  paintSky(ctx, alt);
  paintGulls(ctx, alt);
  paintSea(ctx);
  paintHouses(ctx, alt);
  paintClockTower(ctx, alt);
  paintLighthouse(ctx, alt);
  paintBoats(ctx, alt);
  paintPier(ctx, alt);
}
