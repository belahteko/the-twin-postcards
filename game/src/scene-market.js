// Postcard 2: The Night Market.
// `alt` paints the right-hand twin; each difference branches on it at the
// hotspot coordinates listed in differences.js.

import {
  PANEL_W, PANEL_H, seededRandom, circle, ellipse, polygon, strokeLine,
  verticalGradient, glow, sparkle, drawCat, catEyes, drawLantern,
  fillRounded, drawStar,
} from "./draw-helpers.js";

function paintBackdrop(ctx) {
  ctx.fillStyle = verticalGradient(ctx, 0, PANEL_H, [
    [0, "#241a3e"], [0.55, "#3d2350"], [1, "#2a1c40"],
  ]);
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  // Distant rooftops and a sliver of sky between them.
  polygon(ctx, [[0, 120], [70, 78], [150, 120]], "#1c1432");
  polygon(ctx, [[400, 116], [490, 66], [590, 116]], "#1c1432");
  ctx.fillStyle = "#1c1432";
  ctx.fillRect(0, 116, 150, 60);
  ctx.fillRect(400, 112, 190, 64);
  const rnd = seededRandom(987);
  for (let i = 0; i < 46; i++) {
    sparkle(ctx, 150 + rnd() * 250, rnd() * 90, 1.5 + rnd() * 2, "#ffe9c4", 0.4 + rnd() * 0.55);
  }
  glow(ctx, 322, 42, 44, "rgba(255,240,200,0.45)");
  circle(ctx, 322, 42, 17, "#f7ead0");
  circle(ctx, 331, 36, 14, "#2c1f4c");
  // Tiny lit windows in the far houses.
  for (const [x, y] of [[34, 138], [78, 150], [448, 136], [512, 148], [552, 132]]) {
    fillRounded(ctx, x, y, 11, 14, 2, "#ffd76a");
  }
  // Cobblestone ground.
  ctx.fillStyle = "#33224a";
  ctx.fillRect(0, 470, PANEL_W, PANEL_H - 470);
  const rnd2 = seededRandom(42);
  for (let i = 0; i < 70; i++) {
    const x = rnd2() * PANEL_W;
    const y = 478 + rnd2() * 70;
    ellipse(ctx, x, y, 16 + rnd2() * 14, 5 + rnd2() * 3, "rgba(120,96,160,0.35)");
  }
  glow(ctx, 295, 300, 330, "rgba(255,170,90,0.16)");
}

function paintLanternStrings(ctx, alt) {
  // Two sagging strings: lanterns above, bunting below.
  const stringY = (t, base, sag) => base + Math.sin(t * Math.PI) * sag;
  ctx.strokeStyle = "rgba(20,14,36,0.9)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-6, 52);
  ctx.quadraticCurveTo(295, 128, 596, 46);
  ctx.stroke();
  const lanternColors = ["#e8546a", "#f2a65e", "#e8c84a", "#5fb8a6", "#e8546a", "#f2a65e", "#e8c84a"];
  for (let i = 0; i < 7; i++) {
    const t = 0.06 + i * 0.147;
    const x = -6 + t * 602;
    const y = stringY(t, 50, 38) + 26;
    strokeLine(ctx, x, y - 26, x, y - 14, "rgba(20,14,36,0.9)", 2);
    // The sixth lantern changes colour on the twin. (difference at 470,96)
    const isDiff = i === 5;
    const body = isDiff && alt ? "#7a5fd0" : lanternColors[i];
    drawLantern(ctx, x, y, 17, body, "rgba(120,50,40,0.55)");
  }
  // Bunting string; one flag changes colour. (difference at 252,118)
  ctx.beginPath();
  ctx.moveTo(-6, 96);
  ctx.quadraticCurveTo(295, 168, 596, 92);
  ctx.stroke();
  const flagColors = ["#e8546a", "#f2d06b", "#5fb8a6", "#7a9ad0", "#e8863a", "#c86ab8"];
  for (let i = 0; i < 13; i++) {
    const t = 0.035 + i * 0.078;
    const x = -6 + t * 602;
    const y = stringY(t, 94, 34);
    const isDiff = i === 5;
    const color = isDiff && alt ? "#3f7fbf" : flagColors[i % flagColors.length];
    polygon(ctx, [[x - 13, y], [x + 13, y - 1], [x, y + 26]], color);
  }
}

function paintSign(ctx, alt) {
  // Hanging wooden sign over the fruit stall; its emblem changes. (difference)
  strokeLine(ctx, 84, 104, 84, 122, "#2a1c40", 3);
  strokeLine(ctx, 132, 104, 132, 122, "#2a1c40", 3);
  fillRounded(ctx, 62, 120, 92, 58, 9, "#7d4a34");
  ctx.strokeStyle = "#f2d06b";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(68, 126, 80, 46);
  if (alt) {
    // Crescent moon emblem.
    circle(ctx, 108, 149, 15, "#f2d06b");
    circle(ctx, 117, 143, 12.5, "#7d4a34");
  } else {
    drawStar(ctx, 108, 149, 16, "#f2d06b");
  }
  circle(ctx, 76, 134, 2.5, "#f2d06b");
  circle(ctx, 140, 134, 2.5, "#f2d06b");
}

function awning(ctx, x, y, w, colors, altStripeIndex = -1, altColor = null) {
  const stripes = 8;
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    const color = i === altStripeIndex && altColor ? altColor : colors[i % colors.length];
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x + i * sw, y);
    ctx.lineTo(x + (i + 1) * sw, y);
    ctx.lineTo(x + (i + 1) * sw + 8, y + 40);
    ctx.lineTo(x + i * sw + 8, y + 40);
    ctx.closePath();
    ctx.fill();
    // Scalloped valance.
    ctx.beginPath();
    ctx.arc(x + i * sw + sw / 2 + 8, y + 40, sw / 2, 0, Math.PI);
    ctx.fill();
  }
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.fillRect(x, y + 44, w + 14, 8);
}

function stallFrame(ctx, x, w, counterY) {
  ctx.fillStyle = "#5a3a2e";
  ctx.fillRect(x + 4, 196, 8, counterY - 196 + 96);
  ctx.fillRect(x + w - 12, 196, 8, counterY - 196 + 96);
  // Counter with plank front.
  ctx.fillStyle = "#7d5240";
  ctx.fillRect(x - 4, counterY, w + 8, 16);
  ctx.fillStyle = "#654231";
  ctx.fillRect(x, counterY + 16, w, 86);
  ctx.strokeStyle = "rgba(40,24,18,0.6)";
  ctx.lineWidth = 2;
  for (let px = x + 26; px < x + w; px += 26) strokeLine(ctx, px, counterY + 18, px, counterY + 100, "rgba(40,24,18,0.5)", 2);
  // Hanging scale / lamp inside the stall.
  glow(ctx, x + w / 2, counterY - 66, 66, "rgba(255,200,110,0.4)");
}

function fruitPile(ctx, cx, cy, color, leafColor) {
  const rows = [5, 4, 3];
  rows.forEach((count, row) => {
    for (let i = 0; i < count; i++) {
      const x = cx + (i - (count - 1) / 2) * 27;
      const y = cy - row * 21;
      circle(ctx, x, y, 14.5, color);
      circle(ctx, x - 4.5, y - 5, 4.2, "rgba(255,255,255,0.5)");
      ellipse(ctx, x + 4, y - 14, 6, 3, leafColor, -0.5);
    }
  });
  // Crate under the pile.
  ctx.fillStyle = "#96633f";
  ctx.fillRect(cx - 74, cy + 12, 148, 18);
  ctx.strokeStyle = "#654231";
  ctx.lineWidth = 2;
  ctx.strokeRect(cx - 74, cy + 12, 148, 18);
}

function paintFruitStall(ctx, alt) {
  awning(ctx, 34, 188, 216, ["#c84a5e", "#f2e2c8"]);
  stallFrame(ctx, 40, 204, 384);
  // Oranges on the left postcard, apples on the right. (difference)
  fruitPile(ctx, 112, 356, "#e8863a", "#4a8a5a");
  fruitPile(ctx, 218, 356, alt ? "#c83a4a" : "#e8863a", "#4a8a5a");
  // Melons and bananas below the counter top edge.
  ellipse(ctx, 76, 404, 22, 15, "#5a9a62");
  ellipse(ctx, 116, 406, 20, 14, "#6fae6a");
  ctx.strokeStyle = "rgba(40,90,50,0.7)";
  ctx.lineWidth = 2;
  for (const mx of [64, 76, 88]) {
    ctx.beginPath();
    ctx.ellipse(76, 404, Math.abs(mx - 76) + 4, 14, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = "#f2d06b";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(196 + i * 9, 396);
    ctx.quadraticCurveTo(206 + i * 9, 418, 224 + i * 7, 420);
    ctx.stroke();
  }
  // Price cards.
  fillRounded(ctx, 92, 318, 34, 22, 3, "#f6ecd6");
  fillRounded(ctx, 200, 318, 34, 22, 3, "#f6ecd6");
  ctx.fillStyle = "#8a4a3a";
  ctx.font = "bold 13px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("3", 109, 334);
  ctx.fillText("5", 217, 334);
}

function paintFishStall(ctx, alt) {
  // Centre stall; one awning stripe changes colour. (difference at 392,216)
  awning(ctx, 268, 196, 196, ["#2e8f86", "#f2e2c8"], alt ? 5 : -1, "#e8546a");
  stallFrame(ctx, 274, 184, 404);
  // Hanging dried fish on a rail; one is missing on the twin. (difference)
  strokeLine(ctx, 288, 256, 448, 256, "#3a2a20", 3.5);
  const fish = (x, y, color) => {
    strokeLine(ctx, x, 256, x, y - 16, "rgba(240,230,210,0.8)", 1.6);
    ellipse(ctx, x, y, 9, 21, color);
    polygon(ctx, [[x - 8, y - 18], [x + 8, y - 18], [x, y - 30]], color);
    circle(ctx, x - 3, y + 12, 2, "#241a3e");
    ctx.strokeStyle = "rgba(36,26,62,0.45)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(x, y + 2, 6.5, 0.3, Math.PI - 0.3);
    ctx.stroke();
  };
  fish(308, 292, "#c8a86a");
  if (!alt) fish(348, 296, "#b8935a");
  fish(388, 292, "#c8a86a");
  fish(426, 296, "#d8b878");
  // Bowls of dried goods on the counter.
  const bowl = (x, color) => {
    ellipse(ctx, x, 398, 27, 11, color);
    polygon(ctx, [[x - 30, 398], [x + 30, 398], [x + 18, 418], [x - 18, 418]], "#8a5a3a");
  };
  bowl(316, "#c84a3a");
  bowl(376, "#e8b34b");
  bowl(430, "#7a9a4a");
  // The stall teapot changes colour. (difference at 322,430)
  const pot = alt ? "#3f7fbf" : "#c84a5e";
  ellipse(ctx, 322, 438, 24, 17, pot);
  polygon(ctx, [[300, 434], [284, 424], [302, 444]], pot);
  ctx.strokeStyle = pot;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(348, 436, 11, -1.1, 1.1);
  ctx.stroke();
  ellipse(ctx, 322, 422, 12, 5, pot);
  circle(ctx, 322, 416, 4.5, "#f2d06b");
  // Steam curls.
  ctx.strokeStyle = "rgba(240,240,255,0.65)";
  ctx.lineWidth = 2.5;
  for (const dx of [-7, 5]) {
    ctx.beginPath();
    ctx.moveTo(322 + dx, 408);
    ctx.quadraticCurveTo(316 + dx, 396, 324 + dx, 386);
    ctx.stroke();
  }
  // Cups beside the teapot.
  fillRounded(ctx, 368, 446, 20, 14, 3, "#f2e2c8");
  fillRounded(ctx, 404, 446, 20, 14, 3, "#f2e2c8");
}

function paintSpiceStall(ctx, alt) {
  awning(ctx, 478, 188, 104, ["#7a4a9a", "#f2e2c8"]);
  stallFrame(ctx, 482, 100, 404);
  // Shelves of spice jars; one jar vanishes on the twin. (difference)
  const jar = (x, y, color) => {
    fillRounded(ctx, x - 13, y - 20, 26, 34, 6, "rgba(220,230,240,0.28)");
    fillRounded(ctx, x - 11, y - 8, 22, 20, 5, color);
    ctx.fillStyle = "#8a5a2b";
    ctx.fillRect(x - 10, y - 26, 20, 7);
  };
  ctx.fillStyle = "#5a3a2e";
  ctx.fillRect(486, 344, 96, 7);
  ctx.fillRect(486, 398, 96, 7);
  jar(504, 330, "#e8863a");
  if (!alt) jar(536, 330, "#c83a4a");
  jar(566, 330, "#e8c84a");
  jar(504, 384, "#7a9a4a");
  jar(536, 384, "#c86ab8");
  jar(566, 384, "#3f9a8a");
  // Sacks of grain at the foot of the stall.
  for (const [x, color] of [[506, "#d8b878"], [548, "#c8a86a"]]) {
    ellipse(ctx, x, 452, 24, 20, color);
    ellipse(ctx, x, 436, 17, 8, "#e8d0a0");
    ctx.strokeStyle = "#8a6a3a";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(x, 444, 20, 6, 0, 0, Math.PI);
    ctx.stroke();
  }
}

function paintForeground(ctx, alt) {
  // Bicycle leaning centre-left.
  const wheel = (x, y) => {
    ctx.strokeStyle = "#d8d2e8";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(x, y, 27, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "rgba(216,210,232,0.55)";
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      strokeLine(ctx, x, y, x + Math.cos(a) * 26, y + Math.sin(a) * 26, "rgba(216,210,232,0.5)", 1.4);
    }
    circle(ctx, x, y, 4, "#8a8296");
  };
  wheel(252, 502);
  wheel(336, 502);
  ctx.strokeStyle = "#c84a5e";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(252, 502);
  ctx.lineTo(292, 462);
  ctx.lineTo(336, 502);
  ctx.moveTo(292, 462);
  ctx.lineTo(326, 458);
  ctx.lineTo(336, 502);
  ctx.moveTo(292, 462);
  ctx.lineTo(296, 502);
  ctx.stroke();
  strokeLine(ctx, 326, 458, 322, 444, "#8a8296", 4);
  strokeLine(ctx, 310, 444, 336, 440, "#33304f", 5); // handlebar
  fillRounded(ctx, 280, 452, 26, 8, 4, "#5a3a2e"); // saddle
  // Basket of bread on the handlebars.
  polygon(ctx, [[330, 452], [366, 452], [358, 478], [338, 478]], "#96633f");
  ellipse(ctx, 344, 450, 13, 7, "#e8c88a", -0.3);
  ellipse(ctx, 358, 448, 12, 7, "#d8b878", 0.3);
  // Flower basket, full or empty. (difference at 96,470)
  polygon(ctx, [[58, 486], [134, 486], [120, 532], [72, 532]], "#8a5a3a");
  ctx.strokeStyle = "#654231";
  ctx.lineWidth = 2.5;
  for (let i = 0; i < 3; i++) strokeLine(ctx, 64, 498 + i * 11, 128, 498 + i * 11, "#654231", 2.5);
  ctx.strokeStyle = "#c9a876";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(96, 486, 34, Math.PI, Math.PI * 2);
  ctx.stroke();
  if (!alt) {
    const blooms = [[72, 462, "#e8546a"], [92, 450, "#f2d06b"], [112, 458, "#c86ab8"], [82, 474, "#f2a65e"], [104, 476, "#e8546a"]];
    for (const [x, y, color] of blooms) {
      strokeLine(ctx, 96, 490, x, y + 6, "#4a8a5a", 3);
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * Math.PI * 2;
        circle(ctx, x + Math.cos(a) * 7, y + Math.sin(a) * 7, 6.5, color);
      }
      circle(ctx, x, y, 4.5, "#fff3c4");
    }
  } else {
    ellipse(ctx, 96, 484, 30, 7, "#5a4030");
  }
  // The market cat on a cushion; awake or asleep. (difference)
  ellipse(ctx, 540, 534, 40, 11, "#7a4a9a");
  ellipse(ctx, 540, 528, 40, 11, "#8a5ab0");
  drawCat(ctx, 540, 508, 1.05, "#e8e0d0", "#ffffff");
  // Ginger patches.
  ellipse(ctx, 528, 492, 8, 11, "#e8863a", 0.4);
  circle(ctx, 552, 478, 6, "#e8863a");
  catEyes(ctx, 540, 508, 1.05, !alt, "#33304f");
  if (alt) {
    ctx.fillStyle = "#cfc4f0";
    ctx.font = "bold 17px Georgia, serif";
    ctx.textAlign = "left";
    ctx.fillText("z", 562, 462);
    ctx.font = "bold 13px Georgia, serif";
    ctx.fillText("z", 574, 448);
  }
  // Scattered fallen petals and a paper bag.
  const rnd = seededRandom(31);
  for (let i = 0; i < 22; i++) {
    ellipse(ctx, 40 + rnd() * 510, 500 + rnd() * 48, 4.5, 2.4, ["#e8546a", "#f2d06b", "#c86ab8"][i % 3], rnd() * 3);
  }
  polygon(ctx, [[432, 500], [462, 500], [466, 536], [428, 536]], "#d8b878");
  polygon(ctx, [[432, 500], [462, 500], [458, 488], [436, 488]], "#c8a86a");
}

export function drawMarketScene(ctx, alt) {
  paintBackdrop(ctx);
  paintFruitStall(ctx, alt);
  paintFishStall(ctx, alt);
  paintSpiceStall(ctx, alt);
  paintSign(ctx, alt);
  paintLanternStrings(ctx, alt);
  paintForeground(ctx, alt);
}
