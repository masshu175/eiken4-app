import type { StudyState } from '../types/quiz';

export const STORAGE_KEY = 'eiken4_study_state_v1';

export function createInitialStudyState(): StudyState {
  return {
    version: 1,
    questionStats: {},
    attempts: [],
    sessions: [],
    dailyCounts: {},
    xp: 0,
    currentCombo: 0,
    bestCombo: 0,
    unlockedBadgeIds: [],
  };
}

function getDefaultStorage(): Storage | undefined {
  if (typeof window === 'undefined') return undefined;
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

export function loadStudyState(storage: Storage | undefined = getDefaultStorage()): StudyState {
  if (!storage) return createInitialStudyState();

  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return createInitialStudyState();
    const parsed = JSON.parse(raw) as Partial<StudyState> | null;
    if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) {
      return createInitialStudyState();
    }

    return {
      version: 1,
      questionStats:
        parsed.questionStats && typeof parsed.questionStats === 'object'
          ? parsed.questionStats
          : {},
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      dailyCounts:
        parsed.dailyCounts && typeof parsed.dailyCounts === 'object'
          ? parsed.dailyCounts
          : {},
      xp: typeof parsed.xp === 'number' ? parsed.xp : undefined,
      currentCombo:
        typeof parsed.currentCombo === 'number' ? parsed.currentCombo : 0,
      bestCombo: typeof parsed.bestCombo === 'number' ? parsed.bestCombo : 0,
      unlockedBadgeIds: Array.isArray(parsed.unlockedBadgeIds)
        ? parsed.unlockedBadgeIds.filter((x): x is string => typeof x === 'string')
        : [],
    };
  } catch {
    return createInitialStudyState();
  }
}

export function saveStudyState(
  state: StudyState,
  storage: Storage | undefined = getDefaultStorage(),
): void {
  if (!storage) return;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ストレージ容量超過等のエラー時はアプリ動作を止めない
  }
}

export function resetStudyState(
  storage: Storage | undefined = getDefaultStorage(),
): StudyState {
  const initial = createInitialStudyState();
  if (storage) {
    try {
      storage.removeItem(STORAGE_KEY);
    } catch {
      // 無視
    }
  }
  return initial;
}
