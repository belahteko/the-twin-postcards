// Tiny WebAudio bleeps, synthesised on the fly — no audio files needed.

let audioContext = null;

function ensureContext() {
  if (typeof window === "undefined") return null;
  if (!audioContext) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioContext = new AC();
  }
  if (audioContext.state === "suspended") audioContext.resume();
  return audioContext;
}

function tone(freq, startOffset, duration, type = "sine", volume = 0.16) {
  const ctx = ensureContext();
  if (!ctx) return;
  const t0 = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(volume, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.05);
}

// A bright two-note chime, rising with the player's streak.
export function playFindSound(streak = 1) {
  const base = 660 + Math.min(6, streak) * 45;
  tone(base, 0, 0.22, "sine", 0.18);
  tone(base * 1.5, 0.09, 0.3, "sine", 0.16);
  tone(base * 2, 0.18, 0.34, "triangle", 0.1);
}

export function playWrongSound() {
  tone(196, 0, 0.24, "square", 0.07);
  tone(147, 0.1, 0.3, "square", 0.07);
}

export function playHintSound() {
  tone(880, 0, 0.16, "triangle", 0.12);
  tone(1174, 0.12, 0.24, "triangle", 0.12);
}

export function playWinSound() {
  [523, 659, 784, 1046].forEach((freq, i) => tone(freq, i * 0.13, 0.42, "triangle", 0.16));
  tone(1318, 0.55, 0.6, "sine", 0.14);
}

export function playLoseSound() {
  [392, 330, 262].forEach((freq, i) => tone(freq, i * 0.18, 0.4, "triangle", 0.13));
}

export function playTickSound() {
  tone(1180, 0, 0.06, "sine", 0.06);
}
