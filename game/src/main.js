// The Twin Postcards — boot, render loop and panel compositing.
// Two near-identical procedural postcards sit side by side; the player
// marks the 10 differences before the clock runs out.

import { PANEL_W, PANEL_H } from "./draw-helpers.js";
import { STAGE_W, STAGE_H, PANEL_X, PANEL_Y } from "./layout.js";
import { createGame, tickClock, currentScene } from "./game-state.js";
import { drawHarborScene } from "./scene-harbor.js";
import { drawMarketScene } from "./scene-market.js";
import { drawObservatoryScene } from "./scene-observatory.js";
import {
  drawStageBackdrop, drawHeader, drawFooter, drawPanelFrame,
  drawFoundMarkers, drawHintRing, drawWrongFlash, drawReticle, drawEndCard,
} from "./hud.js";
import { attachInput } from "./input.js";
import { applyShotMode } from "./shots.js";
import { playTickSound, playLoseSound } from "./audio.js";

const SCENE_PAINTERS = {
  harbor: drawHarborScene,
  market: drawMarketScene,
  observatory: drawObservatoryScene,
};

const canvas = document.getElementById("game");
const statusLine = document.getElementById("status");
const ctx = canvas.getContext("2d");
canvas.width = STAGE_W;
canvas.height = STAGE_H;

const game = createGame();
const shotName = new URLSearchParams(location.search).get("shot");
const frozenForShot = applyShotMode(game, shotName, performance.now());

// Pre-render both postcards once per scene: the art is static, only the
// markers, rings and HUD move.
const panelCanvases = [document.createElement("canvas"), document.createElement("canvas")];
let renderedSceneKey = null;

function renderPanelsIfNeeded() {
  const key = currentScene(game).key;
  if (key === renderedSceneKey) return;
  renderedSceneKey = key;
  panelCanvases.forEach((panelCanvas, panel) => {
    panelCanvas.width = PANEL_W;
    panelCanvas.height = PANEL_H;
    const pctx = panelCanvas.getContext("2d");
    SCENE_PAINTERS[key](pctx, panel === 1);
  });
}

function fitCanvasToWindow() {
  const scale = Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H);
  canvas.style.width = `${Math.floor(STAGE_W * scale)}px`;
  canvas.style.height = `${Math.floor(STAGE_H * scale)}px`;
}
window.addEventListener("resize", fitCanvasToWindow);
fitCanvasToWindow();

function toStageCoords(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * STAGE_W,
    y: ((event.clientY - rect.top) / rect.height) * STAGE_H,
  };
}
attachInput(canvas, game, toStageCoords);

let lastFrameAt = performance.now();
let lastWholeSecond = Math.ceil(game.secondsLeft);
let announcedPhase = game.phase;

function frame(now) {
  const deltaSeconds = Math.min(0.1, (now - lastFrameAt) / 1000);
  lastFrameAt = now;
  if (!frozenForShot) {
    tickClock(game, deltaSeconds);
    const whole = Math.ceil(game.secondsLeft);
    if (whole !== lastWholeSecond) {
      lastWholeSecond = whole;
      if (game.phase === "playing" && whole <= 10 && whole > 0) playTickSound();
    }
    if (game.phase !== announcedPhase) {
      announcedPhase = game.phase;
      if (game.phase === "lost") playLoseSound();
      statusLine.textContent = game.message;
    }
  }

  renderPanelsIfNeeded();
  drawStageBackdrop(ctx);

  // Screen shake after a wrong click.
  ctx.save();
  if (now < game.shakeUntil && !frozenForShot) {
    const strength = (game.shakeUntil - now) / 320;
    ctx.translate(Math.sin(now / 18) * 5 * strength, Math.cos(now / 23) * 3 * strength);
  }
  for (let panel = 0; panel < 2; panel++) {
    drawPanelFrame(ctx, panel, panel === 0 ? "— the original —" : "— the twin —");
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(PANEL_X[panel], PANEL_Y, PANEL_W, PANEL_H, 6);
    ctx.clip();
    ctx.drawImage(panelCanvases[panel], PANEL_X[panel], PANEL_Y);
    ctx.restore();
  }
  drawHintRing(ctx, game, now);
  drawFoundMarkers(ctx, game, now);
  drawWrongFlash(ctx, game, now);
  drawReticle(ctx, game);
  ctx.restore();

  drawHeader(ctx, game, now);
  drawFooter(ctx, game, now);
  drawEndCard(ctx, game);

  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
