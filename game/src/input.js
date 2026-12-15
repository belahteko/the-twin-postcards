// Mouse and keyboard controls: click either postcard to mark, H for a
// hint, arrows + Enter for keyboard play, 1/2/3 scene select, R restart,
// P pause, Enter advances after a win.

import { stageToPanel, pointInRect, HINT_BUTTON, SCENE_BUTTONS } from "./layout.js";
import { PANEL_W, PANEL_H } from "./draw-helpers.js";
import { markPoint, useHint, startScene, togglePause, nextSceneIndex } from "./game-state.js";
import { playFindSound, playWrongSound, playHintSound, playWinSound } from "./audio.js";

export function attachInput(canvas, game, toStageCoords) {
  function handleMark(panel, x, y) {
    const result = markPoint(game, panel, x, y, performance.now());
    if (result === "found") {
      if (game.phase === "won") playWinSound();
      else playFindSound(game.streak);
    } else if (result === "wrong") {
      playWrongSound();
    }
    return result;
  }

  function handleHint() {
    if (useHint(game, performance.now())) playHintSound();
  }

  canvas.addEventListener("pointerdown", (event) => {
    const { x, y } = toStageCoords(event);
    if (pointInRect(x, y, HINT_BUTTON)) {
      handleHint();
      return;
    }
    for (let i = 0; i < SCENE_BUTTONS.length; i++) {
      if (pointInRect(x, y, SCENE_BUTTONS[i])) {
        startScene(game, i, performance.now());
        return;
      }
    }
    const hit = stageToPanel(x, y);
    if (hit) {
      game.reticle = { panel: hit.panel, x: hit.x, y: hit.y };
      handleMark(hit.panel, hit.x, hit.y);
    }
  });

  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    const step = event.shiftKey ? 42 : 16;
    if (key === "h") handleHint();
    else if (key === "r") startScene(game, game.sceneIndex, performance.now());
    else if (key === "p") togglePause(game);
    else if (key === "1" || key === "2" || key === "3") {
      startScene(game, Number(key) - 1, performance.now());
    } else if (key === "enter") {
      if (game.phase === "won") {
        const next = nextSceneIndex(game);
        startScene(game, next === null ? 0 : next, performance.now());
      } else if (game.reticleVisible) {
        handleMark(game.reticle.panel, game.reticle.x, game.reticle.y);
      }
    } else if (key.startsWith("arrow")) {
      event.preventDefault();
      game.reticleVisible = true;
      if (key === "arrowleft") {
        game.reticle.x -= step;
        if (game.reticle.x < 0 && game.reticle.panel === 1) {
          game.reticle.panel = 0;
          game.reticle.x = PANEL_W - 8;
        }
      }
      if (key === "arrowright") {
        game.reticle.x += step;
        if (game.reticle.x > PANEL_W && game.reticle.panel === 0) {
          game.reticle.panel = 1;
          game.reticle.x = 8;
        }
      }
      if (key === "arrowup") game.reticle.y -= step;
      if (key === "arrowdown") game.reticle.y += step;
      game.reticle.x = Math.max(4, Math.min(PANEL_W - 4, game.reticle.x));
      game.reticle.y = Math.max(4, Math.min(PANEL_H - 4, game.reticle.y));
    }
  });

  return { handleMark, handleHint };
}
