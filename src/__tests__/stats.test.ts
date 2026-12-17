import { describe, expect, it } from 'vitest';
import { ALL_QUESTIONS } from '../data';
import {
  computeStudySummary,
  recordAttempt,
  recordSession,
  toDateKey,
} from '../utils/stats';
import {
  createInitialStudyState,
  loadStudyState,
  resetStudyState,
  saveStudyState,
  STORAGE_KEY,
} from '../utils/storage';

describe('study stats and streak calculations', () => {
  it('computes overall accuracy, part accuracy, and last 7 days correctly', () => {
    let state = createInitialStudyState();
    const day1 = new Date(2026, 11, 16, 10, 0, 0);
    const day2 = new Date(2026, 11, 17, 15, 30, 0);

    state = recordAttempt(state, ALL_QUESTIONS[0], true, day1);
    state = recordAttempt(state, ALL_QUESTIONS[1], false, day2);
    state = recordAttempt(state, ALL_QUESTIONS[1], true, day2);
    state = recordSession(state, 'vocab', '大問1', 2, 1, day2);

    const summary = computeStudySummary(state, ALL_QUESTIONS, toDateKey(day2));
    expect(summary.totalAttempts).toBe(3);
    expect(summary.totalCorrect).toBe(2);
    expect(summary.overallAccuracy).toBe(67);
    expect(summary.todayCount).toBe(2);
    expect(summary.currentStreak).toBe(2);
    expect(summary.longestStreak).toBe(2);
    expect(summary.studiedToday).toBe(true);
    expect(summary.partSummaries.vocab.attemptedUnique).toBe(2);
    expect(summary.partSummaries.vocab.accuracy).toBe(67);
    expect(summary.setSummaries[1].attemptedUnique).toBe(2);
    expect(summary.setSummaries[1].accuracy).toBe(67);
    expect(summary.setSummaries[2].totalQuestions).toBe(50);
    expect(summary.last7Days).toHaveLength(7);
    expect(summary.last7Days[6].count).toBe(2);
    expect(summary.last7Days[5].count).toBe(1);
  });

  it('preserves streak when user studied yesterday but not yet today', () => {
    let state = createInitialStudyState();
    state = recordAttempt(state, ALL_QUESTIONS[0], true, new Date(2026, 11, 15, 9, 0));
    state = recordAttempt(state, ALL_QUESTIONS[1], true, new Date(2026, 11, 16, 9, 0));

    const summary = computeStudySummary(state, ALL_QUESTIONS, '2026-12-17');
    expect(summary.studiedToday).toBe(false);
    expect(summary.currentStreak).toBe(2);
    expect(summary.longestStreak).toBe(2);
  });

  it('resets currentStreak to 0 when a day was missed, while keeping longestStreak', () => {
    let state = createInitialStudyState();
    state = recordAttempt(state, ALL_QUESTIONS[0], true, new Date(2026, 11, 12, 9, 0));
    state = recordAttempt(state, ALL_QUESTIONS[1], true, new Date(2026, 11, 13, 9, 0));
    state = recordAttempt(state, ALL_QUESTIONS[2], true, new Date(2026, 11, 14, 9, 0));

    const summary = computeStudySummary(state, ALL_QUESTIONS, '2026-12-17');
    expect(summary.currentStreak).toBe(0);
    expect(summary.longestStreak).toBe(3);
  });
});

describe('localStorage persistence', () => {
  it('saves, loads, handles corrupted JSON, and resets safely', () => {
    window.localStorage.clear();
    let state = createInitialStudyState();
    state = recordAttempt(state, ALL_QUESTIONS[0], true, new Date(2026, 11, 17, 12, 0));
    saveStudyState(state);

    const loaded = loadStudyState();
    expect(loaded.questionStats[ALL_QUESTIONS[0].id]?.correct).toBe(1);

    window.localStorage.setItem(STORAGE_KEY, '{broken-json');
    const fallback = loadStudyState();
    expect(fallback.attempts).toEqual([]);

    const cleared = resetStudyState();
    expect(cleared.attempts).toEqual([]);
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();
  });
});
