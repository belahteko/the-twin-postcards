// Everything around the postcards: header HUD with the big remaining
// counter, timer bar, progress dots, hint button, footer, markers on the
// panels, hint ring, wrong-click flash and the win / lose / pause cards.

import { PANEL_W, PANEL_H, circle, fillRounded, sparkle, drawStar } from "./draw-helpers.js";
import { STAGE_W, STAGE_H, PANEL_X, PANEL_Y, HINT_BUTTON, SCENE_BUTTONS } from "./layout.js";
import { currentScene, currentDifferences, remainingCount, starsFor } from "./game-state.js";

const INK = "#f6ecd6";
const GOLD = "#ffd76a";
const CORAL = "#ff8a6a";

export function drawStageBackdrop(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, STAGE_H);
  g.addColorStop(0, "#1d1836");
  g.addColorStop(0.55, "#2a2148");
  g.addColorStop(1, "#1a1430");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  // Faint paper grain dots.
  ctx.fillStyle = "rgba(246,236,214,0.05)";
  for (let x = 12; x < STAGE_W; x += 26) {
    for (let y = 10; y < STAGE_H; y += 26) {
      if ((x + y) % 52 === 22) ctx.fillRect(x, y, 2, 2);
    }
  }
}

function drawProgressDots(ctx, game, x, y) {
  const total = currentDifferences(game).length;
  for (let i = 0; i < total; i++) {
    const cx = x + i * 30;
    const found = i < game.foundIds.size;
    circle(ctx, cx, y, 10.5, found ? "#5fd68a" : "rgba(246,236,214,0.16)");
    ctx.strokeStyle = found ? "#b8f2cc" : "rgba(246,236,214,0.45)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, y, 10.5, 0, Math.PI * 2);
    ctx.stroke();
    if (found) {
      ctx.strokeStyle = "#173a24";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(cx - 4.5, y);
      ctx.lineTo(cx - 1, y + 4);
      ctx.lineTo(cx + 5, y - 4.5);
      ctx.stroke();
    }
  }
}

function drawTimerBar(ctx, game) {
  const scene = currentScene(game);
  const share = Math.max(0, game.secondsLeft / scene.seconds);
  const x = 28, y = 110, w = 1224, h = 12;
  fillRounded(ctx, x, y, w, h, 7, "rgba(246,236,214,0.14)");
  const urgent = game.secondsLeft <= 30 && game.phase === "playing";
  const color = urgent ? "#ff5a5a" : share > 0.4 ? "#5fd68a" : "#ffb84a";
  if (share > 0) fillRounded(ctx, x, y, Math.max(h, w * share), h, 7, color);
  ctx.strokeStyle = "rgba(246,236,214,0.35)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 7);
  ctx.stroke();
}

export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function drawHeader(ctx, game, now) {
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = GOLD;
  ctx.font = "bold 37px Georgia, 'Times New Roman', serif";
  ctx.fillText("The Twin Postcards", 28, 46);
  ctx.fillStyle = INK;
  ctx.font = "600 21px Georgia, serif";
  ctx.fillText(currentScene(game).name, 30, 76);

  // The big remaining counter, centre stage.
  const left = remainingCount(game);
  const pulse = game.phase === "playing" && left <= 3 ? 1 + Math.sin(now / 160) * 0.05 : 1;
  ctx.save();
  ctx.translate(640, 52);
  ctx.scale(pulse, pulse);
  fillRounded(ctx, -118, -38, 236, 68, 16, left === 0 ? "#2e7d4f" : "#b8404a");
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(-118, -38, 236, 68, 16);
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.font = left === 0 ? "bold 33px Georgia, serif" : "bold 44px Georgia, serif";
  ctx.fillText(left === 0 ? "ALL FOUND!" : `${left} LEFT`, 0, 13);
  ctx.restore();
  drawProgressDots(ctx, game, 506, 95);

  // Score, streak, clock.
  ctx.textAlign = "right";
  ctx.fillStyle = INK;
  ctx.font = "bold 24px Georgia, serif";
  ctx.fillText(`Score ${game.score}`, 1108, 44);
  ctx.font = "600 19px Georgia, serif";
  ctx.fillStyle = game.streak >= 3 ? CORAL : "rgba(246,236,214,0.75)";
  ctx.fillText(game.streak >= 2 ? `Streak x${game.streak} 🔥` : `Best streak x${Math.max(1, game.bestStreak)}`, 1108, 72);
  const urgent = game.secondsLeft <= 30 && game.phase === "playing";
  ctx.fillStyle = urgent && Math.floor(now / 400) % 2 === 0 ? "#ff5a5a" : INK;
  ctx.font = "bold 30px Georgia, serif";
  ctx.textAlign = "left";
  ctx.fillText(`⏱ ${formatClock(game.secondsLeft)}`, 876, 48);

  // Scene picker 1 / 2 / 3.
  ctx.font = "600 16px Georgia, serif";
  ctx.fillStyle = "rgba(246,236,214,0.75)";
  ctx.fillText("Postcard", 876, 80);
  SCENE_BUTTONS.forEach((btn, i) => {
    const active = i === game.sceneIndex;
    fillRounded(ctx, btn.x, btn.y, btn.w, btn.h, 8, active ? GOLD : "rgba(246,236,214,0.14)");
    ctx.fillStyle = active ? "#3a2a10" : INK;
    ctx.font = "bold 17px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(game.completedScenes.has(i) ? `${i + 1}✓` : `${i + 1}`, btn.x + btn.w / 2, btn.y + 17);
  });

  // Hint button with remaining count.
  const hb = HINT_BUTTON;
  const hintReady = game.hintsLeft > 0 && game.phase === "playing";
  fillRounded(ctx, hb.x, hb.y, hb.w, hb.h, 13, hintReady ? "#3f7fbf" : "rgba(246,236,214,0.16)");
  ctx.strokeStyle = hintReady ? "#b8dcff" : "rgba(246,236,214,0.3)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(hb.x, hb.y, hb.w, hb.h, 13);
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 21px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(`💡 Hint ×${game.hintsLeft}`, hb.x + hb.w / 2, hb.y + 34);

  drawTimerBar(ctx, game);
}

export function drawFooter(ctx, game, now) {
  ctx.textAlign = "center";
  const showingMessage = now < game.messageUntil || game.phase !== "playing";
  ctx.fillStyle = showingMessage ? GOLD : "rgba(246,236,214,0.85)";
  ctx.font = "600 23px Georgia, serif";
  ctx.fillText(game.message, STAGE_W / 2, 730);
  ctx.fillStyle = "rgba(246,236,214,0.62)";
  ctx.font = "17px Georgia, serif";
  ctx.fillText(
    "Click either postcard to mark a difference  ·  H hint  ·  Arrow keys + Enter aim & mark  ·  1/2/3 postcard  ·  R restart  ·  P pause",
    STAGE_W / 2, 764,
  );
  ctx.fillStyle = "rgba(246,236,214,0.4)";
  ctx.font = "italic 15px Georgia, serif";
  ctx.fillText("Wrong clicks cost 5 seconds. Find all 10 before the clock runs out!", STAGE_W / 2, 788);
}

// Postcard frame with a soft shadow and a caption tab.
export function drawPanelFrame(ctx, panel, caption) {
  const x = PANEL_X[panel];
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.55)";
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 8;
  fillRounded(ctx, x - 9, PANEL_Y - 9, PANEL_W + 18, PANEL_H + 18, 14, "#f6ecd6");
  ctx.restore();
  ctx.strokeStyle = "#c9b896";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x - 9, PANEL_Y - 9, PANEL_W + 18, PANEL_H + 18, 14);
  ctx.stroke();
  // Caption tab, like handwriting on a postcard border.
  fillRounded(ctx, x + PANEL_W / 2 - 86, PANEL_Y + PANEL_H - 4, 172, 26, 8, "#f6ecd6");
  ctx.fillStyle = "#7a5a3a";
  ctx.font = "italic 600 16px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(caption, x + PANEL_W / 2, PANEL_Y + PANEL_H + 14);
}

// Rings on found differences, drawn on BOTH panels, plus sparkle bursts.
export function drawFoundMarkers(ctx, game, now) {
  for (const diff of currentDifferences(game)) {
    if (!game.foundIds.has(diff.id)) continue;
    for (let panel = 0; panel < 2; panel++) {
      const cx = PANEL_X[panel] + diff.x;
      const cy = PANEL_Y + diff.y;
      ctx.strokeStyle = "rgba(20,40,24,0.55)";
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(cx, cy, 30, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "#5fd68a";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(cx, cy, 30, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "#eafff0";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(cx, cy, 25.5, 0, Math.PI * 2);
      ctx.stroke();
      // Check badge at the ring's shoulder.
      circle(ctx, cx + 22, cy - 22, 11, "#5fd68a");
      ctx.strokeStyle = "#173a24";
      ctx.lineWidth = 3.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(cx + 17.5, cy - 22);
      ctx.lineTo(cx + 21, cy - 18.5);
      ctx.lineTo(cx + 27, cy - 26);
      ctx.stroke();
    }
  }
  // Celebration sparkles for the most recent finds.
  game.findBursts = game.findBursts.filter((b) => now - b.startedAt < 900);
  for (const burst of game.findBursts) {
    const age = (now - burst.startedAt) / 900;
    for (let panel = 0; panel < 2; panel++) {
      const cx = PANEL_X[panel] + burst.x;
      const cy = PANEL_Y + burst.y;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + age * 1.4;
        const r = 18 + age * 42;
        sparkle(ctx, cx + Math.cos(a) * r, cy + Math.sin(a) * r, 8 * (1 - age) + 2, GOLD, 1 - age);
      }
    }
  }
}

// Pulsing quadrant ring for an active hint, on both panels.
export function drawHintRing(ctx, game, now) {
  if (!game.hintTarget || now > game.hintUntil) return;
  const diff = currentDifferences(game).find((d) => d.id === game.hintTarget);
  if (!diff) return;
  const pulse = 0.5 + 0.5 * Math.sin(now / 170);
  for (let panel = 0; panel < 2; panel++) {
    const cx = PANEL_X[panel] + diff.x;
    const cy = PANEL_Y + diff.y;
    ctx.strokeStyle = `rgba(255,215,106,${0.55 + pulse * 0.45})`;
    ctx.lineWidth = 5;
    ctx.setLineDash([16, 11]);
    ctx.lineDashOffset = -now / 28;
    ctx.beginPath();
    ctx.arc(cx, cy, 86 + pulse * 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    sparkle(ctx, cx, cy - 96 - pulse * 8, 11, GOLD, 0.9);
  }
}

// Red X flash where a wrong click landed.
export function drawWrongFlash(ctx, game, now) {
  const flash = game.wrongFlash;
  if (!flash || now > flash.until) return;
  const cx = PANEL_X[flash.panel] + flash.x;
  const cy = PANEL_Y + flash.y;
  const age = 1 - (flash.until - now) / 650;
  ctx.save();
  ctx.globalAlpha = 1 - age * 0.6;
  ctx.strokeStyle = "#ff5a5a";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  const s = 17;
  ctx.beginPath();
  ctx.moveTo(cx - s, cy - s);
  ctx.lineTo(cx + s, cy + s);
  ctx.moveTo(cx + s, cy - s);
  ctx.lineTo(cx - s, cy + s);
  ctx.stroke();
  ctx.fillStyle = "#ff8a8a";
  ctx.font = "bold 24px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("-5s", cx, cy - 30 - age * 16);
  ctx.restore();
}

// Keyboard magnifier reticle.
export function drawReticle(ctx, game) {
  if (!game.reticleVisible || game.phase !== "playing") return;
  const cx = PANEL_X[game.reticle.panel] + game.reticle.x;
  const cy = PANEL_Y + game.reticle.y;
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 30, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 3;
  for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
    ctx.beginPath();
    ctx.moveTo(cx + dx * 36, cy + dy * 36);
    ctx.lineTo(cx + dx * 48, cy + dy * 48);
    ctx.stroke();
  }
  circle(ctx, cx, cy, 3.5, GOLD);
}

function drawCard(ctx, title, lines, accent) {
  ctx.fillStyle = "rgba(16,12,34,0.62)";
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  const w = 560, h = 358, x = (STAGE_W - w) / 2, y = 204;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.6)";
  ctx.shadowBlur = 34;
  ctx.shadowOffsetY = 12;
  fillRounded(ctx, x, y, w, h, 22, "#f6ecd6");
  ctx.restore();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 22);
  ctx.stroke();
  // Postcard stamp in the corner.
  fillRounded(ctx, x + w - 92, y + 22, 64, 78, 4, "#b8dcff");
  ctx.strokeStyle = "#ffffff";
  ctx.setLineDash([4, 4]);
  ctx.lineWidth = 3;
  ctx.strokeRect(x + w - 92, y + 22, 64, 78);
  ctx.setLineDash([]);
  sparkle(ctx, x + w - 60, y + 56, 17, "#3f7fbf");
  ctx.fillStyle = "#7a5a3a";
  ctx.font = "bold 13px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("10¢", x + w - 60, y + 90);
  ctx.fillStyle = "#3a2a4e";
  ctx.font = "bold 44px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(title, STAGE_W / 2 - 26, y + 82);
  ctx.font = "600 23px Georgia, serif";
  ctx.fillStyle = "#5a4a6e";
  lines.forEach((line, i) => ctx.fillText(line, STAGE_W / 2 - 26, y + 138 + i * 38));
  return { x, y, w, h };
}

export function drawEndCard(ctx, game) {
  if (game.phase === "won") {
    const stars = starsFor(game);
    const isLast = game.sceneIndex >= 2;
    drawCard(ctx, "Postcard Complete! 🎉", [
      `All 10 differences found on ${currentScene(game).short}`,
      `Time left ${formatClock(game.secondsLeft)} · Mistakes ${game.mistakes} · Best streak x${game.bestStreak}`,
      `Score ${game.score}   ·   Total ${game.totalScore}`,
      isLast ? "Press 1 to play the set again" : `Press Enter for Postcard ${game.sceneIndex + 2} →`,
    ], "#5fd68a");
    for (let i = 0; i < 3; i++) {
      drawStar(ctx, STAGE_W / 2 - 92 + i * 66, 204 + 306, 27, i < stars ? "#f2b83a" : "#d8cbb2");
    }
  } else if (game.phase === "lost") {
    drawCard(ctx, "Time's Up! ⏱", [
      `${remainingCount(game)} differences stayed hidden on`,
      `${currentScene(game).short}.`,
      `Score ${game.score} · Found ${game.foundIds.size} of 10`,
      "Press R to try this postcard again",
    ], "#ff8a6a");
  } else if (game.phase === "paused") {
    drawCard(ctx, "Paused ☕", [
      "The twin postcards wait for you.",
      `Found ${game.foundIds.size} of 10 · ${formatClock(game.secondsLeft)} left`,
      "Press P to keep hunting",
    ], "#3f7fbf");
  }
}
