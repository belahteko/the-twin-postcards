// Pure game rules for The Twin Postcards: scene flow, marking differences,
// scoring, streaks, hints and the countdown. No drawing happens here, so
// the rules can be exercised from Node tests as well as the browser.

import { SCENE_DIFFERENCES, SCENE_META } from "./differences.js";

export const WRONG_CLICK_SECONDS = 5;
export const POINTS_PER_FIND = 100;

export function createGame() {
  return {
    sceneIndex: 0,
    phase: "playing", // playing | won | lost | paused
    foundIds: new Set(),
    mistakes: 0,
    hintsLeft: SCENE_META[0].hints,
    hintTarget: null, // difference id currently ringed by a hint
    hintUntil: 0,
    secondsLeft: SCENE_META[0].seconds,
    score: 0,
    streak: 0,
    bestStreak: 0,
    lastFindAt: 0,
    message: "Find the 10 differences between the twin postcards!",
    messageUntil: 0,
    wrongFlash: null, // {panel, x, y, until}
    findBursts: [], // {x, y, startedAt} sparkle celebrations, panel space
    reticle: { panel: 0, x: 295, y: 278 },
    reticleVisible: false,
    shakeUntil: 0,
    totalScore: 0,
    completedScenes: new Set(),
  };
}

export function currentScene(game) {
  return SCENE_META[game.sceneIndex];
}

export function currentDifferences(game) {
  return SCENE_DIFFERENCES[currentScene(game).key];
}

export function remainingCount(game) {
  return currentDifferences(game).length - game.foundIds.size;
}

export function startScene(game, sceneIndex, now = 0) {
  game.sceneIndex = Math.max(0, Math.min(SCENE_META.length - 1, sceneIndex));
  game.phase = "playing";
  game.foundIds = new Set();
  game.mistakes = 0;
  game.hintsLeft = currentScene(game).hints;
  game.hintTarget = null;
  game.secondsLeft = currentScene(game).seconds;
  game.streak = 0;
  game.wrongFlash = null;
  game.findBursts = [];
  game.message = `${currentScene(game).short} — ${currentScene(game).blurb}`;
  game.messageUntil = now + 4200;
  return game;
}

// Which unfound difference (if any) sits under a panel-space point?
export function differenceAt(game, x, y) {
  let best = null;
  let bestDistance = Infinity;
  for (const diff of currentDifferences(game)) {
    if (game.foundIds.has(diff.id)) continue;
    const d = Math.hypot(diff.x - x, diff.y - y);
    if (d <= diff.r && d < bestDistance) {
      best = diff;
      bestDistance = d;
    }
  }
  return best;
}

// Mark a point on either panel. Returns "found" | "wrong" | "ignored".
export function markPoint(game, panel, x, y, now = 0) {
  if (game.phase !== "playing") return "ignored";
  const diff = differenceAt(game, x, y);
  if (!diff) {
    game.mistakes += 1;
    game.streak = 0;
    game.secondsLeft = Math.max(0, game.secondsLeft - WRONG_CLICK_SECONDS);
    game.wrongFlash = { panel, x, y, until: now + 650 };
    game.shakeUntil = now + 320;
    game.message = `Not there — minus ${WRONG_CLICK_SECONDS} seconds!`;
    game.messageUntil = now + 1800;
    if (game.secondsLeft <= 0) game.phase = "lost";
    return "wrong";
  }
  game.foundIds.add(diff.id);
  game.streak += 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  const speedBonus = now - game.lastFindAt < 6000 && game.lastFindAt > 0 ? 25 : 0;
  const streakBonus = Math.min(50, (game.streak - 1) * 10);
  const gained = POINTS_PER_FIND + speedBonus + streakBonus;
  game.score += gained;
  game.totalScore += gained;
  game.lastFindAt = now;
  if (game.hintTarget === diff.id) game.hintTarget = null;
  game.findBursts.push({ x: diff.x, y: diff.y, startedAt: now });
  const left = remainingCount(game);
  game.message = left > 0
    ? `${diff.label}. +${gained} · ${left} to go!`
    : `${diff.label}. Postcard complete!`;
  game.messageUntil = now + 2600;
  if (left === 0) {
    game.phase = "won";
    game.completedScenes.add(game.sceneIndex);
    const timeBonus = Math.round(game.secondsLeft) * 2;
    game.score += timeBonus;
    game.totalScore += timeBonus;
  }
  return "found";
}

// Spend a hint: ring the quadrant holding a random unfound difference.
export function useHint(game, now = 0, random = Math.random) {
  if (game.phase !== "playing" || game.hintsLeft <= 0) return null;
  const unfound = currentDifferences(game).filter((d) => !game.foundIds.has(d.id));
  if (unfound.length === 0) return null;
  const pick = unfound[Math.floor(random() * unfound.length)];
  game.hintsLeft -= 1;
  game.hintTarget = pick.id;
  game.hintUntil = now + 3200;
  game.message = "Hint: look inside the pulsing ring…";
  game.messageUntil = now + 2200;
  return pick;
}

export function tickClock(game, deltaSeconds) {
  if (game.phase !== "playing") return;
  game.secondsLeft = Math.max(0, game.secondsLeft - deltaSeconds);
  if (game.secondsLeft <= 0) {
    game.phase = "lost";
    game.message = "Time's up! The postcards keep their secrets… this time.";
  }
}

export function togglePause(game) {
  if (game.phase === "playing") game.phase = "paused";
  else if (game.phase === "paused") game.phase = "playing";
  return game.phase;
}

// Stars for the win card: speed and accuracy both count.
export function starsFor(game) {
  const timeShare = game.secondsLeft / currentScene(game).seconds;
  if (game.mistakes <= 2 && timeShare > 0.35) return 3;
  if (game.mistakes <= 5 && timeShare > 0.15) return 2;
  return 1;
}

export function nextSceneIndex(game) {
  return game.sceneIndex < SCENE_META.length - 1 ? game.sceneIndex + 1 : null;
}
