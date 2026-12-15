// Postcard 3: The Observatory Library.
// `alt` paints the right-hand twin; each difference branches on it at the
// hotspot coordinates listed in differences.js.

import {
  PANEL_W, PANEL_H, seededRandom, circle, ellipse, polygon, strokeLine,
  verticalGradient, glow, sparkle, drawPlant, drawBook, fillRounded,
  roundedRect,
} from "./draw-helpers.js";

function paintRoom(ctx) {
  ctx.fillStyle = verticalGradient(ctx, 0, PANEL_H, [
    [0, "#173a3e"], [0.6, "#1e4a4a"], [1, "#16322f"],
  ]);
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  // Wall panelling lines.
  ctx.strokeStyle = "rgba(120,200,180,0.13)";
  ctx.lineWidth = 2;
  for (let x = 30; x < PANEL_W; x += 74) strokeLine(ctx, x, 0, x, 470, "rgba(120,200,180,0.10)", 2);
  // Floorboards and a round rug.
  ctx.fillStyle = "#4a3428";
  ctx.fillRect(0, 472, PANEL_W, PANEL_H - 472);
  ctx.strokeStyle = "rgba(30,18,12,0.6)";
  for (let x = 10; x < PANEL_W; x += 52) strokeLine(ctx, x, 474, x - 14, PANEL_H, "rgba(30,18,12,0.5)", 2);
  ellipse(ctx, 300, 522, 190, 30, "#7d3a4e");
  ellipse(ctx, 300, 522, 158, 23, "#96506a");
  ellipse(ctx, 300, 522, 110, 15, "#7d3a4e");
  drawStarRug(ctx);
  // Warm lamplight wash.
  glow(ctx, 300, 250, 360, "rgba(255,190,110,0.13)");
}

function drawStarRug(ctx) {
  ctx.fillStyle = "#f2d06b";
  for (const [x, y] of [[210, 520], [300, 514], [390, 520], [255, 530], [345, 530]]) {
    sparkle(ctx, x, y, 7, "#f2d06b", 0.85);
  }
}

function paintWindow(ctx, alt) {
  // Tall arched window onto the night sky, left of centre.
  const x = 52, y = 36, w = 168, h = 216;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + 70);
  ctx.quadraticCurveTo(x, y, x + w / 2, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + 70);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = verticalGradient(ctx, y, y + h, [[0, "#141a42"], [1, "#33406e"]]);
  ctx.fillRect(x, y, w, h);
  const rnd = seededRandom(2024);
  for (let i = 0; i < 60; i++) {
    sparkle(ctx, x + rnd() * w, y + rnd() * h, 1.4 + rnd() * 2.2, "#ffe9c4", 0.4 + rnd() * 0.6);
  }
  // The named constellation; its brightest star goes out. (difference)
  const stars = [[84, 66], [108, 88], [128, 92], [150, 76], [172, 104], [196, 88]];
  ctx.strokeStyle = "rgba(180,205,255,0.65)";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  stars.forEach(([sx, sy], i) => (i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy)));
  ctx.stroke();
  stars.forEach(([sx, sy], i) => {
    if (i === 2 && alt) {
      circle(ctx, sx, sy, 2, "rgba(160,170,210,0.5)");
    } else {
      sparkle(ctx, sx, sy, i === 2 ? 11 : 7, "#fff3c4");
      circle(ctx, sx, sy, 2.6, "#ffffff");
    }
  });
  // Moon and rooftops through the glass.
  glow(ctx, 188, 150, 40, "rgba(255,240,200,0.5)");
  circle(ctx, 188, 150, 16, "#f7ead0");
  circle(ctx, 196, 144, 13, "#232c58");
  polygon(ctx, [[x, y + h], [x + 50, y + h - 42], [x + 104, y + h - 18], [x + 150, y + h - 48], [x + w, y + h - 24], [x + w, y + h]], "#10142e");
  for (const [wx, wy] of [[84, 222], [150, 232], [196, 218]]) {
    fillRounded(ctx, wx, wy, 9, 12, 2, "#ffd76a");
  }
  ctx.restore();
  // Frame and mullions.
  ctx.strokeStyle = "#8a5a34";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + 70);
  ctx.quadraticCurveTo(x, y, x + w / 2, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + 70);
  ctx.lineTo(x + w, y + h);
  ctx.stroke();
  strokeLine(ctx, x + w / 2, y + 6, x + w / 2, y + h, "#8a5a34", 6);
  strokeLine(ctx, x, y + 118, x + w, y + 118, "#8a5a34", 6);
  ctx.fillStyle = "#6b4426";
  ctx.fillRect(x - 10, y + h, w + 20, 10);
  // Curtain swags.
  polygon(ctx, [[x - 4, y + 8], [x + 44, y + 8], [x + 16, y + 96], [x - 2, y + 120]], "#7d3a5e");
  polygon(ctx, [[x + w + 4, y + 8], [x + w - 44, y + 8], [x + w - 16, y + 96], [x + w + 2, y + 120]], "#7d3a5e");
}

function paintSaturnMobile(ctx, alt) {
  // Hanging planet mobile; Saturn's ring vanishes on the twin. (difference)
  strokeLine(ctx, 492, 0, 492, 84, "rgba(240,230,210,0.75)", 2);
  strokeLine(ctx, 420, 0, 420, 52, "rgba(240,230,210,0.6)", 1.6);
  strokeLine(ctx, 548, 0, 548, 58, "rgba(240,230,210,0.6)", 1.6);
  glow(ctx, 492, 110, 54, "rgba(255,210,140,0.4)");
  if (!alt) {
    ctx.strokeStyle = "#e8c88a";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.ellipse(492, 110, 40, 12, -0.32, 0, Math.PI * 2);
    ctx.stroke();
  }
  circle(ctx, 492, 110, 24, "#e0a86a");
  ctx.save();
  ctx.beginPath();
  ctx.arc(492, 110, 24, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = "#c98a52";
  ctx.fillRect(468, 100, 48, 7);
  ctx.fillRect(468, 114, 48, 6);
  ctx.fillStyle = "rgba(255,240,210,0.55)";
  ctx.fillRect(468, 92, 48, 5);
  ctx.restore();
  if (!alt) {
    ctx.strokeStyle = "#f2d8a0";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(492, 110, 40, 12, -0.32, 0.15, Math.PI - 0.4);
    ctx.stroke();
  }
  // Companion planets: a teal marble and a small red one.
  circle(ctx, 420, 66, 13, "#4aa8a0");
  ellipse(ctx, 415, 61, 6, 4, "rgba(255,255,255,0.5)", -0.5);
  circle(ctx, 548, 70, 10, "#c86a5a");
  ellipse(ctx, 544, 66, 4.5, 3, "rgba(255,255,255,0.5)", -0.5);
  sparkle(ctx, 452, 96, 6, "#ffe9c4", 0.9);
  sparkle(ctx, 536, 128, 5, "#ffe9c4", 0.8);
}

function paintWallClock(ctx, alt) {
  // Round wall clock; its time changes. (difference at 420,168)
  circle(ctx, 420, 168, 30, "#f2e6cc");
  ctx.strokeStyle = "#8a5a34";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(420, 168, 30, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 420 + Math.cos(a) * 23, 168 + Math.sin(a) * 23, 2, "#5a4030");
  }
  const hour = alt ? 3.2 : 10.15;
  const minute = alt ? 12 : 47;
  const ha = -Math.PI / 2 + (hour / 12) * Math.PI * 2;
  const ma = -Math.PI / 2 + (minute / 60) * Math.PI * 2;
  strokeLine(ctx, 420, 168, 420 + Math.cos(ha) * 15, 168 + Math.sin(ha) * 15, "#33304f", 4.5);
  strokeLine(ctx, 420, 168, 420 + Math.cos(ma) * 22, 168 + Math.sin(ma) * 22, "#33304f", 3);
  circle(ctx, 420, 168, 3.4, "#b8404a");
  // Framed star chart beside it.
  fillRounded(ctx, 272, 66, 92, 70, 4, "#e8dcc0");
  ctx.strokeStyle = "#8a5a34";
  ctx.lineWidth = 5;
  ctx.strokeRect(272, 66, 92, 70);
  const chart = [[292, 92], [314, 80], [332, 98], [348, 84]];
  ctx.strokeStyle = "rgba(70,90,150,0.8)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  chart.forEach(([sx, sy], i) => (i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy)));
  ctx.stroke();
  for (const [sx, sy] of chart) sparkle(ctx, sx, sy, 6, "#4a5a9a");
  circle(ctx, 318, 118, 9, "none");
  ctx.strokeStyle = "#b8863a";
  ctx.beginPath();
  ctx.arc(318, 118, 9, 0, Math.PI * 2);
  ctx.stroke();
}

function paintBookshelf(ctx, alt) {
  const x = 34, y = 268, w = 138;
  ctx.fillStyle = "#5a3a26";
  ctx.fillRect(x, y, w, 208);
  ctx.fillStyle = "#6b4426";
  ctx.fillRect(x - 5, y - 8, w + 10, 12);
  const shelfYs = [y + 62, y + 126, y + 190];
  const palette = ["#a84a5e", "#3f7f8a", "#c8863a", "#5a7a4a", "#7a5a9a", "#b85a3a", "#4a6a9a"];
  const rnd = seededRandom(777);
  shelfYs.forEach((shelfY, shelf) => {
    let bx = x + 9;
    while (bx < x + w - 22) {
      const bw = 11 + rnd() * 7;
      const bh = 40 + rnd() * 14;
      // One spine on the middle shelf changes colour. (difference at 96,368)
      const isDiff = shelf === 1 && Math.abs(bx + bw / 2 - 96) < 9;
      const color = isDiff ? (alt ? "#3fd0c8" : "#d84f6a") : palette[Math.floor(rnd() * palette.length)];
      drawBook(ctx, bx, shelfY - bh, bw, bh, color, "#f2d8a0");
      bx += bw + 2.5;
    }
    ctx.fillStyle = "#6b4426";
    ctx.fillRect(x + 4, shelfY, w - 8, 8);
  });
  // A leaning book and a small potted succulent on top.
  ctx.save();
  ctx.translate(x + w - 16, y + 62);
  ctx.rotate(0.24);
  drawBook(ctx, -7, -46, 14, 46, "#c8863a", "#f2d8a0");
  ctx.restore();
  drawPlant(ctx, x + 26, y - 34, 0.55, "#4a9a72", "#b85a3a");
}

function paintTelescope(ctx, alt) {
  // Brass telescope on a tripod, aimed at the window.
  // Its decorative band changes colour. (difference at 356,300)
  ctx.save();
  ctx.translate(356, 300);
  ctx.rotate(-0.62);
  const tube = ctx.createLinearGradient(0, -20, 0, 20);
  tube.addColorStop(0, "#e8c88a");
  tube.addColorStop(0.5, "#b8863a");
  tube.addColorStop(1, "#8a5f26");
  ctx.fillStyle = tube;
  fillRounded(ctx, -118, -17, 196, 34, 12, tube);
  fillRounded(ctx, 66, -21, 26, 42, 8, "#6b4426");
  circle(ctx, 92, 0, 15, "#9ad6e8");
  circle(ctx, 92, 0, 10, "#4a7a9a");
  ellipse(ctx, 88, -5, 5, 3.4, "rgba(255,255,255,0.8)", -0.5);
  fillRounded(ctx, -136, -11, 22, 22, 6, "#6b4426");
  // Bands along the tube; the middle one is the difference.
  ctx.fillStyle = "#6b4426";
  ctx.fillRect(-96, -18, 10, 36);
  ctx.fillStyle = alt ? "#3fd0c8" : "#c84a5e";
  ctx.fillRect(-6, -19, 13, 38);
  ctx.fillStyle = "#6b4426";
  ctx.fillRect(44, -18, 10, 36);
  ctx.restore();
  // Mount and tripod legs.
  circle(ctx, 356, 312, 13, "#6b4426");
  circle(ctx, 356, 312, 6, "#b8863a");
  ctx.strokeStyle = "#5a3a26";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  for (const [lx, ly] of [[306, 452], [362, 458], [412, 448]]) {
    ctx.beginPath();
    ctx.moveTo(356, 320);
    ctx.lineTo(lx, ly);
    ctx.stroke();
  }
  strokeLine(ctx, 326, 402, 392, 398, "#6b4426", 5);
}

function paintOwl(ctx, alt) {
  // Owl on a wall perch with a stack of atlases; eyes open or shut.
  ctx.fillStyle = "#5a3a26";
  ctx.fillRect(470, 306, 96, 9);
  polygon(ctx, [[486, 315], [500, 315], [486, 332]], "#4a2f20");
  polygon(ctx, [[540, 315], [554, 315], [554, 332]], "#4a2f20");
  // Atlas stack.
  fillRounded(ctx, 472, 288, 44, 18, 3, "#7a4a9a");
  fillRounded(ctx, 476, 272, 38, 17, 3, "#3f7f8a");
  // Body, belly, wings.
  ellipse(ctx, 540, 264, 27, 38, "#8a6a4a");
  ellipse(ctx, 540, 278, 18, 27, "#e8d8b8");
  ellipse(ctx, 516, 266, 10, 27, "#75552f", 0.22);
  ellipse(ctx, 564, 266, 10, 27, "#75552f", -0.22);
  // Belly scallops.
  ctx.strokeStyle = "rgba(138,106,74,0.7)";
  ctx.lineWidth = 2;
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      ctx.beginPath();
      ctx.arc(528 + col * 12, 262 + row * 13, 6, 0.15, Math.PI - 0.15);
      ctx.stroke();
    }
  }
  // Ear tufts and face discs.
  polygon(ctx, [[518, 234], [522, 216], [534, 230]], "#8a6a4a");
  polygon(ctx, [[546, 230], [558, 216], [562, 234]], "#8a6a4a");
  circle(ctx, 528, 244, 13, "#f2e6cc");
  circle(ctx, 552, 244, 13, "#f2e6cc");
  if (alt) {
    ctx.strokeStyle = "#5a4030";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(528, 242, 7, 0.2, Math.PI - 0.2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(552, 242, 7, 0.2, Math.PI - 0.2);
    ctx.stroke();
    ctx.fillStyle = "#cfc4f0";
    ctx.font = "bold 15px Georgia, serif";
    ctx.textAlign = "left";
    ctx.fillText("z", 570, 222);
  } else {
    circle(ctx, 528, 244, 6.5, "#33304f");
    circle(ctx, 552, 244, 6.5, "#33304f");
    circle(ctx, 530, 241.5, 2.2, "#ffffff");
    circle(ctx, 554, 241.5, 2.2, "#ffffff");
  }
  polygon(ctx, [[534, 254], [546, 254], [540, 263]], "#e8863a");
  // Feet gripping the perch.
  ctx.strokeStyle = "#e8863a";
  ctx.lineWidth = 3.5;
  for (const fx of [528, 552]) {
    strokeLine(ctx, fx - 6, 304, fx - 6, 310, "#e8863a", 3.5);
    strokeLine(ctx, fx + 5, 304, fx + 5, 310, "#e8863a", 3.5);
  }
}

function paintDeskAndObjects(ctx, alt) {
  // Writing desk along the bottom-left with mug, papers and ink.
  ctx.fillStyle = "#6b4426";
  ctx.fillRect(36, 502, 216, 14);
  ctx.fillStyle = "#57381f";
  ctx.fillRect(48, 516, 12, 40);
  ctx.fillRect(228, 516, 12, 40);
  fillRounded(ctx, 168, 484, 62, 18, 3, "#f2e6cc"); // open notebook
  strokeLine(ctx, 199, 486, 199, 500, "#c8b898", 2);
  ctx.strokeStyle = "rgba(90,80,120,0.7)";
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 3; i++) {
    strokeLine(ctx, 176, 489 + i * 4.5, 194, 489 + i * 4.5, "rgba(90,80,120,0.7)", 1.6);
    strokeLine(ctx, 205, 489 + i * 4.5, 223, 489 + i * 4.5, "rgba(90,80,120,0.7)", 1.6);
  }
  // The mug changes colour. (difference at 140,500)
  const mug = alt ? "#e8863a" : "#3f7fbf";
  fillRounded(ctx, 126, 482, 28, 22, 5, mug);
  ctx.strokeStyle = mug;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(158, 493, 8, -1.2, 1.2);
  ctx.stroke();
  ellipse(ctx, 140, 484, 12, 3.6, "#5a3a26");
  ctx.strokeStyle = "rgba(240,240,255,0.6)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(136, 476);
  ctx.quadraticCurveTo(131, 466, 137, 458);
  ctx.stroke();
  // Ink bottle and quill.
  fillRounded(ctx, 88, 488, 16, 16, 3, "#2c2c4e");
  ctx.strokeStyle = "#f2e6cc";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(96, 490);
  ctx.quadraticCurveTo(84, 466, 66, 458);
  ctx.stroke();
  ellipse(ctx, 74, 464, 12, 5, "#f6ecd6", -0.7);
  // Globe on its stand; the continent changes shape/colour. (difference)
  ctx.fillStyle = "#6b4426";
  ctx.fillRect(280, 486, 12, 30);
  ellipse(ctx, 286, 520, 30, 8, "#57381f");
  ctx.strokeStyle = "#b8863a";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(286, 452, 38, Math.PI * 0.75, Math.PI * 1.95);
  ctx.stroke();
  circle(ctx, 286, 452, 34, "#4a8ab8");
  ctx.save();
  ctx.beginPath();
  ctx.arc(286, 452, 34, 0, Math.PI * 2);
  ctx.clip();
  if (alt) {
    ellipse(ctx, 272, 438, 17, 13, "#c8863a", 0.4);
    ellipse(ctx, 300, 466, 14, 11, "#c8863a", -0.3);
    ellipse(ctx, 306, 436, 9, 7, "#c8863a", 0.2);
  } else {
    ellipse(ctx, 272, 438, 17, 13, "#5a9a62", 0.4);
    ellipse(ctx, 300, 466, 14, 11, "#5a9a62", -0.3);
    ellipse(ctx, 306, 436, 9, 7, "#5a9a62", 0.2);
  }
  ctx.strokeStyle = "rgba(255,255,255,0.35)";
  ctx.lineWidth = 1.6;
  for (const dy of [-18, 0, 18]) {
    ctx.beginPath();
    ctx.ellipse(286, 452 + dy, 34, 9, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
  ellipse(ctx, 272, 434, 12, 7, "rgba(255,255,255,0.4)", -0.5);
  // Flowering plant; fewer blooms on the twin. (difference)
  ellipse(ctx, 196, 520, 34, 8, "rgba(20,14,10,0.4)");
  drawPlant(ctx, 196, 478, 1.05, "#3f8a62", "#b85a3a", "#e87ab8", alt ? 2 : 5);
  // Side table with candles; one flame goes out. (difference at 460,408)
  ctx.fillStyle = "#57381f";
  ctx.fillRect(414, 452, 92, 12);
  ctx.fillRect(424, 464, 10, 52);
  ctx.fillRect(486, 464, 10, 52);
  const candle = (x, h, lit) => {
    fillRounded(ctx, x - 7, 452 - h, 14, h, 4, "#f2e6cc");
    ellipse(ctx, x, 452 - h, 7, 3, "#e2d2ae");
    if (lit) {
      glow(ctx, x, 440 - h, 34, "rgba(255,200,110,0.65)");
      ellipse(ctx, x, 442 - h, 5, 9, "#ffb84a");
      ellipse(ctx, x, 445 - h, 2.6, 5, "#fff3c4");
    } else {
      ctx.strokeStyle = "rgba(200,200,220,0.7)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, 448 - h);
      ctx.quadraticCurveTo(x - 5, 438 - h, x + 2, 430 - h);
      ctx.stroke();
    }
  };
  candle(434, 34, true);
  candle(460, 46, !alt);
  candle(484, 28, true);
  // Stack of books and reading glasses on the table.
  fillRounded(ctx, 418, 436, 40, 13, 3, "#a84a5e");
  ctx.strokeStyle = "#d8d2e8";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(492, 444, 7, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(508, 444, 7, 0, Math.PI * 2);
  ctx.stroke();
  // Hanging fern from the top-right corner.
  strokeLine(ctx, 560, 0, 560, 34, "rgba(240,230,210,0.7)", 2);
  drawPlant(ctx, 560, 40, 0.8, "#3f8a72", "#7a5a9a");
  // Ladder against the shelf wall, centre-left.
  ctx.strokeStyle = "#8a5f36";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  strokeLine(ctx, 196, 476, 224, 272, "#8a5f36", 7);
  strokeLine(ctx, 232, 476, 260, 272, "#8a5f36", 7);
  ctx.lineWidth = 5;
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    strokeLine(ctx, 200 + t * 26, 448 - t * 152, 236 + t * 26, 448 - t * 152, "#a9744f", 5);
  }
}

export function drawObservatoryScene(ctx, alt) {
  paintRoom(ctx);
  paintWindow(ctx, alt);
  paintWallClock(ctx, alt);
  paintSaturnMobile(ctx, alt);
  paintBookshelf(ctx, alt);
  paintTelescope(ctx, alt);
  paintOwl(ctx, alt);
  paintDeskAndObjects(ctx, alt);
}
