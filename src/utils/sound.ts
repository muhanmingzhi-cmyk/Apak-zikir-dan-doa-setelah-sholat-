let audioCtx: AudioContext | null = null;
let activeSpeechCleanup: (() => void) | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextCtor =
      window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioContextCtor) {
      audioCtx = new AudioContextCtor();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq: number, startOffset: number, duration: number, type: OscillatorType = 'sine', gainVal = 0.08) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);

  gain.gain.setValueAtTime(0.001, ctx.currentTime + startOffset);
  gain.gain.exponentialRampToValueAtTime(gainVal, ctx.currentTime + startOffset + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startOffset + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(ctx.currentTime + startOffset);
  osc.stop(ctx.currentTime + startOffset + duration + 0.02);
}

export function playSound(kind: 'tap' | 'success' | 'error' | 'celebrate', muted: boolean) {
  if (muted) return;
  try {
    if (kind === 'tap') {
      playTone(540, 0, 0.09, 'sine', 0.06);
    } else if (kind === 'success') {
      playTone(523.25, 0, 0.14, 'triangle', 0.09);
      playTone(659.25, 0.09, 0.14, 'triangle', 0.09);
      playTone(783.99, 0.18, 0.24, 'triangle', 0.1);
    } else if (kind === 'error') {
      playTone(260, 0, 0.14, 'sine', 0.07);
      playTone(210, 0.11, 0.2, 'sine', 0.07);
    } else if (kind === 'celebrate') {
      playTone(523.25, 0, 0.14, 'triangle', 0.09);
      playTone(659.25, 0.1, 0.14, 'triangle', 0.09);
      playTone(783.99, 0.2, 0.14, 'triangle', 0.09);
      playTone(1046.5, 0.32, 0.36, 'triangle', 0.11);
    }
  } catch {
    // Ignore audio context errors on restricted devices
  }
}

export interface SpeakCallbacks {
  onStart?: () => void;
  onEnd?: () => void;
}

export function speakText(text: string, muted: boolean, callbacks?: SpeakCallbacks | (() => void)) {
  const cb: SpeakCallbacks =
    typeof callbacks === 'function' ? { onEnd: callbacks } : callbacks ?? {};

  stopSpeaking();

  const estimatedMs = Math.min(14000, Math.max(1800, text.length * 72));
  let finished = false;
  let fallbackTimer: ReturnType<typeof globalThis.setTimeout> | null = null;

  const finish = () => {
    if (finished) return;
    finished = true;
    if (fallbackTimer !== null) {
      globalThis.clearTimeout(fallbackTimer);
      fallbackTimer = null;
    }
    if (activeSpeechCleanup === finish) {
      activeSpeechCleanup = null;
    }
    cb.onEnd?.();
  };

  if (muted) {
    // Even if muted, animate briefly so user sees Kya react to the card they tapped
    cb.onStart?.();
    activeSpeechCleanup = finish;
    fallbackTimer = globalThis.setTimeout(finish, 1600);
    return;
  }

  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    cb.onStart?.();
    activeSpeechCleanup = finish;
    fallbackTimer = globalThis.setTimeout(finish, estimatedMs);
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = 0.88;
    utterance.pitch = 1.08;

    cb.onStart?.();
    activeSpeechCleanup = finish;
    fallbackTimer = globalThis.setTimeout(finish, estimatedMs);

    utterance.onend = finish;
    utterance.onerror = finish;
    window.speechSynthesis.speak(utterance);
  } catch {
    finish();
  }
}

export function stopSpeaking() {
  if (activeSpeechCleanup) {
    const cleanup = activeSpeechCleanup;
    activeSpeechCleanup = null;
    cleanup();
  }
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore
  }
}
