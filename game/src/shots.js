// Screenshot staging: ?shot=cover|market|observatory|win puts the real
// game into a genuine mid-hunt state (found markers, counter, timer, hint
// ring) so the entry screenshots show actual gameplay, never a mock-up.

import { startScene, markPoint, useHint } from "./game-state.js";
import { SCENE_DIFFERENCES } from "./differences.js";

function findDifferences(game, ids, now) {
  for (const id of ids) {
    const diff = SCENE_DIFFERENCES[["harbor", "market", "observatory"][game.sceneIndex]]
      .find((d) => d.id === id);
    if (diff) markPoint(game, 0, diff.x, diff.y, now);
  }
}

export function applyShotMode(game, shotName, now) {
  if (!shotName) return false;
  if (shotName === "cover") {
    startScene(game, 0, now);
    findDifferences(game, ["moon", "sail", "window", "cat-bell"], now - 4000);
    game.secondsLeft = 104; // 1:44 on the clock, bar a little past half
    game.message = "The pier cat lost its bell. +130 · 6 to go!";
    game.messageUntil = now + 60000;
    // Ring a still-hidden difference as the hint.
    game.hintsLeft = 2;
    game.hintTarget = "clock";
    game.hintUntil = now + 60000;
    game.findBursts = [];
    return true;
  }
  if (shotName === "market") {
    startScene(game, 1, now);
    findDifferences(game, ["sign", "fruit", "basket"], now - 4000);
    game.secondsLeft = 96;
    game.message = "The flower basket emptied. +120 · 7 to go!";
    game.messageUntil = now + 60000;
    game.findBursts = [];
    return true;
  }
  if (shotName === "observatory") {
    startScene(game, 2, now);
    findDifferences(game, ["constellation", "saturn", "owl", "globe", "mug"], now - 4000);
    game.secondsLeft = 71;
    game.message = "The mug changed colour. +140 · 5 to go!";
    game.messageUntil = now + 60000;
    game.hintsLeft = 1;
    game.hintTarget = "candle";
    game.hintUntil = now + 60000;
    game.findBursts = [];
    return true;
  }
  if (shotName === "win") {
    startScene(game, 0, now);
    const all = SCENE_DIFFERENCES.harbor.map((d) => d.id);
    findDifferences(game, all, now - 4000);
    game.secondsLeft = 83;
    game.mistakes = 1;
    game.findBursts = [];
    return true;
  }
  return false;
}

// Used by the live game too: a hint press during play.
export function stageHint(game, now) {
  return useHint(game, now);
}
