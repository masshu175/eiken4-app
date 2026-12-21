import { describe, expect, it } from 'vitest';
import { ALL_QUESTIONS } from '../data';
import {
  BADGE_DEFINITIONS,
  calcAttemptXp,
  calcSessionBonusXp,
  evaluateUnlockedBadgeIds,
  getEffectiveXp,
  getLevelInfo,
} from '../utils/motivation';
import { computeStudySummary, recordAttempt, recordSession } from '../utils/stats';
import { createInitialStudyState } from '../utils/storage';

describe('motivation XP, level, and badge system', () => {
  it('awards XP for both correct answers (with combo bonus) and wrong attempts', () => {
    expect(calcAttemptXp(true, 1)).toBe(10);
    expect(calcAttemptXp(true, 2)).toBe(12);
    expect(calcAttemptXp(true, 3)).toBe(14);
    expect(calcAttemptXp(true, 6)).toBe(20);
    expect(calcAttemptXp(false, 0)).toBe(3);

    expect(calcSessionBonusXp(5, 3)).toBe(15);
    expect(calcSessionBonusXp(5, 5)).toBe(40);
  });

  it('levels up smoothly from Lv.1 to higher mascot stages', () => {
    const lv1 = getLevelInfo(0);
    expect(lv1.level).toBe(1);
    expect(lv1.stage).toBe(1);
    expect(lv1.remainingXp).toBe(30);

    const lv2 = getLevelInfo(30);
    expect(lv2.level).toBe(2);
    expect(lv2.stage).toBe(1);

    const lv3 = getLevelInfo(80);
    expect(lv3.level).toBe(3);
    expect(lv3.stage).toBe(2);

    const lv5 = getLevelInfo(240);
    expect(lv5.level).toBe(5);
    expect(lv5.stage).toBe(3);

    const lv12 = getLevelInfo(1500);
    expect(lv12.level).toBeGreaterThanOrEqual(12);
    expect(lv12.stage).toBe(5);
  });

  it('unlocks badges accurately as the child answers questions', () => {
    let state = createInitialStudyState();
    const now = new Date(2026, 11, 21, 18, 0, 0);

    // 3連続正解 + セッション満点
    state = recordAttempt(state, ALL_QUESTIONS[0], true, now);
    state = recordAttempt(state, ALL_QUESTIONS[1], true, now);
    state = recordAttempt(state, ALL_QUESTIONS[2], true, now);
    state = recordSession(state, 'vocab', '大問1', 3, 3, now);

    const summary = computeStudySummary(state, ALL_QUESTIONS, '2026-12-21');
    const unlocked = evaluateUnlockedBadgeIds(state, summary);

    expect(unlocked).toContain('first_step');
    expect(unlocked).toContain('first_star');
    expect(unlocked).toContain('combo_3');
    expect(unlocked).toContain('perfect_session');
    expect(state.bestCombo).toBe(3);
    expect(getEffectiveXp(state, summary)).toBe(10 + 12 + 14 + 40);
    expect(BADGE_DEFINITIONS).toHaveLength(12);
  });
});
