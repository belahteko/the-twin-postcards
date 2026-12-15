// Small canvas drawing helpers shared by every postcard scene.
// All scenes draw in "panel space": a 590 x 556 picture, origin top-left.

export const PANEL_W = 590;
export const PANEL_H = 556;

// Deterministic pseudo-random so both panels share identical decoration.
export function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function fillRounded(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  roundedRect(ctx, x, y, w, h, r);
  ctx.fill();
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rotation = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fill();
}

export function polygon(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function strokeLine(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function verticalGradient(ctx, y0, y1, stops) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}

// A soft radial glow (lanterns, moon, lamp light).
export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

// Four-point sparkle used for stars and find-celebrations.
export function sparkle(ctx, x, y, r, color, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fill();
  ctx.restore();
}

// A sitting cat silhouette, reused (with different coats) in every scene.
export function drawCat(ctx, x, y, scale, coat, belly) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ellipse(ctx, 0, 0, 17, 13, coat); // haunches
  ellipse(ctx, 2, -14, 11, 15, coat); // chest
  circle(ctx, 3, -32, 10.5, coat); // head
  polygon(ctx, [[-6, -38], [-4, -50], [2, -41]], coat); // ear L
  polygon(ctx, [[7, -41], [13, -50], [14, -37]], coat); // ear R
  ellipse(ctx, 3, -10, 6, 10, belly); // chest patch
  // Tail curling round the front.
  ctx.strokeStyle = coat;
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-14, 6);
  ctx.quadraticCurveTo(-26, 14, -6, 15);
  ctx.quadraticCurveTo(10, 16, 18, 10);
  ctx.stroke();
  ctx.restore();
}

export function catEyes(ctx, x, y, scale, open, color = "#ffd76a") {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  if (open) {
    circle(ctx, -1, -33, 1.9, color);
    circle(ctx, 7, -33, 1.9, color);
  } else {
    strokeLine(ctx, -3.5, -33, 1.5, -33, color, 1.6);
    strokeLine(ctx, 4.5, -33, 9.5, -33, color, 1.6);
  }
  ctx.restore();
}

// Wooden crate with cross brace.
export function drawCrate(ctx, x, y, size, wood, edge) {
  ctx.fillStyle = wood;
  ctx.fillRect(x, y, size, size);
  ctx.strokeStyle = edge;
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 1.5, y + 1.5, size - 3, size - 3);
  strokeLine(ctx, x + 3, y + 3, x + size - 3, y + size - 3, edge, 2.5);
  strokeLine(ctx, x + size - 3, y + 3, x + 3, y + size - 3, edge, 2.5);
}

// Hanging paper lantern with ribs and a tassel.
export function drawLantern(ctx, x, y, r, body, rib) {
  glow(ctx, x, y, r * 2.6, "rgba(255,190,90,0.35)");
  ellipse(ctx, x, y, r, r * 0.82, body);
  ctx.strokeStyle = rib;
  ctx.lineWidth = 1.4;
  for (const f of [-0.62, -0.32, 0, 0.32, 0.62]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(1.5, r * Math.abs(f) || 1.5), r * 0.82, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = "#8a5a2b";
  ctx.fillRect(x - r * 0.34, y - r * 0.95, r * 0.68, 5);
  ctx.fillRect(x - r * 0.34, y + r * 0.8, r * 0.68, 5);
  strokeLine(ctx, x, y + r * 0.85 + 4, x, y + r * 1.35, "#e8b34b", 2.5);
}

// Book with a coloured spine, for shelves.
export function drawBook(ctx, x, y, w, h, color, band) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = band;
  ctx.fillRect(x, y + h * 0.16, w, 3);
  ctx.fillRect(x, y + h * 0.78, w, 3);
}

// Leafy potted plant: pot plus a fan of leaves.
export function drawPlant(ctx, x, y, scale, leaf, pot, flowerColor = null, flowers = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  polygon(ctx, [[-16, 0], [16, 0], [11, 26], [-11, 26]], pot);
  ctx.fillStyle = pot;
  ctx.fillRect(-18, -6, 36, 8);
  const rnd = seededRandom(77);
  for (let i = 0; i < 11; i++) {
    const angle = -Math.PI / 2 + (i - 5) * 0.24;
    const len = 34 + rnd() * 22;
    const tipX = Math.cos(angle) * len;
    const tipY = -6 + Math.sin(angle) * len;
    ctx.strokeStyle = leaf;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.quadraticCurveTo(tipX * 0.5, tipY * 0.7, tipX, tipY);
    ctx.stroke();
    ellipse(ctx, tipX, tipY, 8, 4.5, leaf, angle);
  }
  if (flowerColor) {
    const spots = [[-20, -38], [14, -46], [0, -58], [24, -30], [-28, -24]];
    for (let i = 0; i < flowers && i < spots.length; i++) {
      const [fx, fy] = spots[i];
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * Math.PI * 2;
        circle(ctx, fx + Math.cos(a) * 5, fy + Math.sin(a) * 5, 4.6, flowerColor);
      }
      circle(ctx, fx, fy, 3.4, "#ffe08a");
    }
  }
  ctx.restore();
}

// Five-point star path filled with color.
export function drawStar(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}
