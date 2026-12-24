/**
 * Lightweight zero-asset Web Audio API sound effects synthesizer for "Ashe & Fortune".
 * Fully wrapped in try/catch so Web Audio issues can never disrupt combat or UI rendering.
 */

let audioCtx: AudioContext | null = null;
let soundEnabled = true;

export function setSoundEnabled(enabled: boolean): void {
  soundEnabled = enabled;
}

export function isSoundEnabled(): boolean {
  return soundEnabled;
}

function getContext(): AudioContext | null {
  if (!soundEnabled || typeof window === 'undefined') return null;

  try {
    if (!audioCtx || audioCtx.state === 'closed') {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function playTone(
  ctx: AudioContext,
  options: {
    type: OscillatorType;
    freqStart: number;
    freqEnd?: number;
    duration: number;
    delay?: number;
    gain?: number;
  },
): void {
  try {
    const duration = Math.max(0.02, options.duration);
    const delay = Math.max(0, options.delay ?? 0);
    const now = ctx.currentTime + delay;
    const startFreq = Math.max(20, options.freqStart);

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = options.type;
    osc.frequency.setValueAtTime(startFreq, now);
    if (typeof options.freqEnd === 'number' && Number.isFinite(options.freqEnd)) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(20, options.freqEnd),
        now + duration,
      );
    }

    const peakGain = Math.max(0.001, options.gain ?? 0.12);
    const attackEnd = now + Math.min(0.01, duration * 0.4);
    gainNode.gain.setValueAtTime(0.0001, now);
    gainNode.gain.linearRampToValueAtTime(peakGain, attackEnd);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Never allow Web Audio scheduling errors to propagate
  }
}

function safePlay(fn: (ctx: AudioContext) => void): void {
  try {
    const ctx = getContext();
    if (!ctx) return;
    fn(ctx);
  } catch {
    // Ignore audio errors
  }
}

/** Short muted impact thud */
export function playHit(): void {
  safePlay((ctx) => {
    playTone(ctx, {
      type: 'triangle',
      freqStart: 165,
      freqEnd: 58,
      duration: 0.085,
      gain: 0.14,
    });
  });
}

/** Sharper, higher critical strike accent */
export function playCrit(): void {
  safePlay((ctx) => {
    playTone(ctx, {
      type: 'sawtooth',
      freqStart: 520,
      freqEnd: 880,
      duration: 0.08,
      gain: 0.1,
    });
    playTone(ctx, {
      type: 'triangle',
      freqStart: 980,
      freqEnd: 660,
      duration: 0.13,
      delay: 0.04,
      gain: 0.12,
    });
  });
}

/** Metallic shield clang on full block (0 dmg) */
export function playBlock(): void {
  safePlay((ctx) => {
    playTone(ctx, {
      type: 'square',
      freqStart: 640,
      freqEnd: 420,
      duration: 0.09,
      gain: 0.06,
    });
    playTone(ctx, {
      type: 'triangle',
      freqStart: 1120,
      freqEnd: 890,
      duration: 0.14,
      delay: 0.015,
      gain: 0.09,
    });
  });
}

/** Short shimmering elemental accent on Elemental Bonus */
export function playElemental(): void {
  safePlay((ctx) => {
    playTone(ctx, {
      type: 'sine',
      freqStart: 587,
      freqEnd: 1174,
      duration: 0.14,
      gain: 0.09,
    });
    playTone(ctx, {
      type: 'triangle',
      freqStart: 880,
      freqEnd: 1320,
      duration: 0.12,
      delay: 0.05,
      gain: 0.07,
    });
  });
}

/** Pleasant rising gulp/chime when consuming a potion or food */
export function playPotion(): void {
  safePlay((ctx) => {
    playTone(ctx, {
      type: 'sine',
      freqStart: 392,
      freqEnd: 587,
      duration: 0.1,
      gain: 0.11,
    });
    playTone(ctx, {
      type: 'sine',
      freqStart: 587,
      freqEnd: 784,
      duration: 0.13,
      delay: 0.08,
      gain: 0.11,
    });
  });
}

/** Alchemical sparkle chord when clicking MIX */
export function playMix(): void {
  safePlay((ctx) => {
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((freq, idx) => {
      playTone(ctx, {
        type: 'triangle',
        freqStart: freq,
        freqEnd: freq * 1.03,
        duration: 0.16,
        delay: idx * 0.055,
        gain: 0.09,
      });
    });
  });
}

/** Uplifting RPG arpeggio on Level Up */
export function playLevelUp(): void {
  safePlay((ctx) => {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      playTone(ctx, {
        type: 'triangle',
        freqStart: freq,
        duration: 0.22,
        delay: idx * 0.085,
        gain: 0.11,
      });
    });
  });
}

/** Short warm RPG major victory chord */
export function playVictory(): void {
  safePlay((ctx) => {
    const chord = [523.25, 659.25, 783.99];
    chord.forEach((freq, idx) => {
      playTone(ctx, {
        type: 'triangle',
        freqStart: freq,
        duration: 0.34,
        delay: idx * 0.04,
        gain: 0.09,
      });
    });
  });
}

/** Subtle muted knock when interacting with a locked slot in combat */
export function playError(): void {
  safePlay((ctx) => {
    playTone(ctx, {
      type: 'sine',
      freqStart: 155,
      freqEnd: 110,
      duration: 0.08,
      gain: 0.11,
    });
    playTone(ctx, {
      type: 'sine',
      freqStart: 120,
      freqEnd: 85,
      duration: 0.09,
      delay: 0.06,
      gain: 0.1,
    });
  });
}
