const SOUND_STORAGE_KEY = 'eiken4_sound_enabled_v1';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;

  try {
    if (!audioCtx) {
      audioCtx = new AudioCtx();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

export function loadSoundEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(SOUND_STORAGE_KEY);
    if (raw === 'false') return false;
    return true;
  } catch {
    return true;
  }
}

export function saveSoundEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SOUND_STORAGE_KEY, String(enabled));
  } catch {
    // 無視
  }
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume: number = 0.14,
): void {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/** 正解時の明るいピンポーン（コンボで少し音程が上がって楽しい） */
export function playCorrectSound(combo: number = 1, enabled: boolean = true): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const semitoneBoost = Math.min(5, Math.max(0, combo - 1));
  const multiplier = Math.pow(2, semitoneBoost / 12);
  playTone(ctx, 587.33 * multiplier, 0, 0.14, 'triangle', 0.16); // D5
  playTone(ctx, 880.0 * multiplier, 0.09, 0.28, 'triangle', 0.18); // A5
}

/** 不正解時のやさしい「ぽんっ」（怖くない丸い音） */
export function playWrongSound(enabled: boolean = true): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  playTone(ctx, 311.13, 0, 0.14, 'sine', 0.12); // Eb4
  playTone(ctx, 261.63, 0.1, 0.22, 'sine', 0.12); // C4
}

/** クリア・レベルアップ・バッジ獲得時のファンファーレ */
export function playFanfareSound(enabled: boolean = true): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
  notes.forEach((freq, idx) => {
    playTone(ctx, freq, idx * 0.09, idx === notes.length - 1 ? 0.42 : 0.16, 'triangle', 0.16);
  });
}

/** チップをタップしたときの軽い音 */
export function playTapSound(enabled: boolean = true): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  playTone(ctx, 520, 0, 0.055, 'sine', 0.07);
}
