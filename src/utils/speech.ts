import type { ListeningScriptLine } from '../types/quiz';

export type SpeechRate = 0.75 | 1.0 | 1.15;

let activeSessionToken = 0;
let activeTimerId: number | null = null;

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

function selectEnglishVoice(): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  return (
    voices.find((v) => v.lang === 'en-US' && v.localService) ??
    voices.find((v) => v.lang === 'en-US') ??
    voices.find((v) => v.lang.startsWith('en-')) ??
    voices.find((v) => v.lang.toLowerCase().startsWith('en')) ??
    null
  );
}

function getPitchForSpeaker(speaker: ListeningScriptLine['speaker']): number {
  switch (speaker) {
    case 'A':
      return 1.08;
    case 'B':
      return 0.92;
    case 'Question':
      return 1.0;
    case 'Narrator':
    default:
      return 1.0;
  }
}

export function stopSpeech(): void {
  activeSessionToken += 1;
  if (activeTimerId !== null && typeof window !== 'undefined') {
    window.clearTimeout(activeTimerId);
    activeTimerId = null;
  }
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function speakText(
  text: string,
  rate: SpeechRate = 1.0,
  callbacks?: {
    onStart?: () => void;
    onEnd?: () => void;
    onError?: () => void;
  },
): void {
  if (!isSpeechSupported()) {
    callbacks?.onError?.();
    return;
  }

  stopSpeech();
  const token = activeSessionToken;

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = rate;
  const voice = selectEnglishVoice();
  if (voice) {
    utterance.voice = voice;
  }

  utterance.onstart = () => {
    if (token !== activeSessionToken) return;
    callbacks?.onStart?.();
  };
  utterance.onend = () => {
    if (token !== activeSessionToken) return;
    callbacks?.onEnd?.();
  };
  utterance.onerror = () => {
    if (token !== activeSessionToken) return;
    callbacks?.onError?.();
  };

  window.speechSynthesis.speak(utterance);
}

export function speakSequence(
  lines: ListeningScriptLine[],
  rate: SpeechRate = 1.0,
  callbacks?: {
    onLineStart?: (index: number) => void;
    onComplete?: () => void;
    onError?: () => void;
  },
): void {
  if (!isSpeechSupported() || lines.length === 0) {
    callbacks?.onError?.();
    return;
  }

  stopSpeech();
  const token = activeSessionToken;

  const playNext = (index: number) => {
    if (token !== activeSessionToken) return;
    if (index >= lines.length) {
      callbacks?.onComplete?.();
      return;
    }

    const line = lines[index];
    const utterance = new SpeechSynthesisUtterance(line.text);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    utterance.pitch = getPitchForSpeaker(line.speaker);

    const voice = selectEnglishVoice();
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onstart = () => {
      if (token !== activeSessionToken) return;
      callbacks?.onLineStart?.(index);
    };

    utterance.onend = () => {
      if (token !== activeSessionToken) return;
      const pauseMs = line.speaker === 'Question' ? 250 : 350;
      activeTimerId = window.setTimeout(() => {
        activeTimerId = null;
        playNext(index + 1);
      }, pauseMs);
    };

    utterance.onerror = () => {
      if (token !== activeSessionToken) return;
      callbacks?.onError?.();
    };

    window.speechSynthesis.speak(utterance);
  };

  playNext(0);
}
