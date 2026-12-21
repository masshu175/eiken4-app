import type { StudyState } from '../types/quiz';
import type { StudySummary } from './stats';

export const XP_PER_CORRECT = 10;
export const XP_PER_TRY = 3;
export const XP_SESSION_COMPLETE = 15;
export const XP_SESSION_PERFECT = 25;

export function calcAttemptXp(isCorrect: boolean, nextCombo: number): number {
  if (!isCorrect) return XP_PER_TRY;
  const comboBonus = nextCombo >= 2 ? Math.min(10, (nextCombo - 1) * 2) : 0;
  return XP_PER_CORRECT + comboBonus;
}

export function calcSessionBonusXp(
  totalCount: number,
  correctCount: number,
): number {
  if (totalCount <= 0) return 0;
  const isPerfect = totalCount >= 3 && correctCount === totalCount;
  return XP_SESSION_COMPLETE + (isPerfect ? XP_SESSION_PERFECT : 0);
}

/**
 * 既存データ（xp未保存時代）からの後方互換XP算出
 */
export function getEffectiveXp(
  state: StudyState,
  summary: Pick<StudySummary, 'totalAttempts' | 'totalCorrect'>,
): number {
  if (typeof state.xp === 'number' && state.xp >= 0) {
    return state.xp;
  }
  const wrongCount = Math.max(0, summary.totalAttempts - summary.totalCorrect);
  return (
    summary.totalCorrect * XP_PER_CORRECT +
    wrongCount * XP_PER_TRY +
    state.sessions.length * XP_SESSION_COMPLETE
  );
}

export function getXpRequiredForLevel(level: number): number {
  if (level <= 1) return 30;
  if (level === 2) return 50;
  if (level === 3) return 70;
  if (level === 4) return 90;
  return 100 + (level - 5) * 20;
}

export type MascotStage = 1 | 2 | 3 | 4 | 5;

export interface LevelInfo {
  level: number;
  totalXp: number;
  currentLevelXp: number;
  nextLevelXp: number;
  remainingXp: number;
  progressPct: number;
  title: string;
  stage: MascotStage;
  itemName: string;
}

export function getStageMeta(level: number): {
  stage: MascotStage;
  title: string;
  itemName: string;
} {
  if (level >= 12) {
    return {
      stage: 5,
      title: '4きゅうレジェンド',
      itemName: 'おうかんと星マント',
    };
  }
  if (level >= 8) {
    return {
      stage: 4,
      title: 'えいごマスター',
      itemName: 'きらきらおうかん',
    };
  }
  if (level >= 5) {
    return {
      stage: 3,
      title: 'えいけんチャレンジャー',
      itemName: 'はかせメガネ',
    };
  }
  if (level >= 3) {
    return {
      stage: 2,
      title: 'たんごハンター',
      itemName: 'ぼうけんバンダナ',
    };
  }
  return {
    stage: 1,
    title: 'えいごたまご',
    itemName: 'たまごぼうし',
  };
}

export function getLevelInfo(totalXp: number): LevelInfo {
  const safeXp = Math.max(0, Math.floor(totalXp));
  let level = 1;
  let remaining = safeXp;
  let need = getXpRequiredForLevel(level);

  while (remaining >= need) {
    remaining -= need;
    level += 1;
    need = getXpRequiredForLevel(level);
  }

  const meta = getStageMeta(level);
  return {
    level,
    totalXp: safeXp,
    currentLevelXp: remaining,
    nextLevelXp: need,
    remainingXp: need - remaining,
    progressPct: Math.min(100, Math.round((remaining / need) * 100)),
    title: meta.title,
    stage: meta.stage,
    itemName: meta.itemName,
  };
}

export interface BadgeDefinition {
  id: string;
  emoji: string;
  name: string;
  description: string;
  check: (state: StudyState, summary: StudySummary) => boolean;
}

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'first_step',
    emoji: '🥚',
    name: 'はじめの一歩',
    description: 'はじめて1もん解いた！',
    check: (_s, summary) => summary.totalAttempts >= 1,
  },
  {
    id: 'first_star',
    emoji: '⭐',
    name: 'せいかいスター',
    description: 'はじめて正解した！',
    check: (_s, summary) => summary.totalCorrect >= 1,
  },
  {
    id: 'combo_3',
    emoji: '🔥',
    name: '3れんぞくコンボ',
    description: '3もんつづけて正解した！',
    check: (state) => (state.bestCombo ?? 0) >= 3,
  },
  {
    id: 'combo_5',
    emoji: '⚡',
    name: '5れんぞくコンボ',
    description: '5もんつづけて正解した！',
    check: (state) => (state.bestCombo ?? 0) >= 5,
  },
  {
    id: 'daily_goal',
    emoji: '🎯',
    name: 'きょうの目標クリア',
    description: '1日に10もん解いた！',
    check: (state, summary) =>
      summary.todayCount >= 10 ||
      Object.values(state.dailyCounts).some((c) => c >= 10),
  },
  {
    id: 'perfect_session',
    emoji: '👑',
    name: 'パーフェクト！',
    description: '1回のチャレンジで満点をとった！',
    check: (state) =>
      state.sessions.some(
        (s) => s.totalCount >= 3 && s.correctCount === s.totalCount,
      ),
  },
  {
    id: 'vocab_5',
    emoji: '✨',
    name: 'ことば名人',
    description: '大問1を5もん正解した！',
    check: (_s, summary) => summary.partSummaries.vocab.correctAttempts >= 5,
  },
  {
    id: 'order_5',
    emoji: '🧩',
    name: 'ならべかえ名人',
    description: '大問3を5もん正解した！',
    check: (_s, summary) => summary.partSummaries.order.correctAttempts >= 5,
  },
  {
    id: 'reading_5',
    emoji: '📖',
    name: '長文マスター',
    description: '大問4を5もん正解した！',
    check: (_s, summary) => summary.partSummaries.reading.correctAttempts >= 5,
  },
  {
    id: 'listening_5',
    emoji: '🎧',
    name: 'リスニング達人',
    description: 'リスニングを5もん正解した！',
    check: (_s, summary) => summary.partSummaries.listening.correctAttempts >= 5,
  },
  {
    id: 'streak_3',
    emoji: '📅',
    name: '3日れんぞく',
    description: '3日つづけて勉強した！',
    check: (_s, summary) => summary.longestStreak >= 3,
  },
  {
    id: 'total_100',
    emoji: '🌟',
    name: '100もんチャレンジャー',
    description: '合計100もん解いた！',
    check: (_s, summary) => summary.totalAttempts >= 100,
  },
];

export function evaluateUnlockedBadgeIds(
  state: StudyState,
  summary: StudySummary,
): string[] {
  const unlocked = new Set<string>(state.unlockedBadgeIds ?? []);
  for (const badge of BADGE_DEFINITIONS) {
    if (badge.check(state, summary)) {
      unlocked.add(badge.id);
    }
  }
  return BADGE_DEFINITIONS.map((b) => b.id).filter((id) => unlocked.has(id));
}

export function getHomeMascotSpeech(
  summary: StudySummary,
  levelInfo: LevelInfo,
): string {
  if (summary.totalAttempts === 0) {
    return 'こんにちは！ぼくはふくまる。まずは1もんだけチャレンジしてみよう！';
  }
  if (summary.todayCount >= 10) {
    return `すごいよ！きょうの星10こぜんぶピカピカ！Lv.${levelInfo.level}の力だね！`;
  }
  if (summary.todayCount >= 7) {
    return `あと${10 - summary.todayCount}もんで、きょうの星がぜんぶ光るよ！もうすこし！`;
  }
  if (summary.currentStreak >= 3) {
    return `${summary.currentStreak}日つづけてえらいね！きょうもいっしょにがんばろう！`;
  }
  if (summary.todayCount > 0) {
    return `いい調子だよ！つぎのレベルまであと${levelInfo.remainingXp} XP！`;
  }
  return 'おかえり！きょうも5もんミックスからウォーミングアップしよう！';
}

export function getAnswerCheer(
  isCorrect: boolean,
  combo: number,
  earnedXp: number,
): string {
  if (isCorrect) {
    if (combo >= 5) {
      return `すごい！${combo}れんぞく正解フィーバー！（+${earnedXp} XP）`;
    }
    if (combo >= 3) {
      return `絶好調！${combo}れんぞく正解だよ！（+${earnedXp} XP）`;
    }
    if (combo === 2) {
      return `やったね！2れんぞく正解！（+${earnedXp} XP）`;
    }
    return `せいかい！よくできたね！（+${earnedXp} XP）`;
  }
  return `おしい！ナイスチャレンジ！ここで覚えればバッチリ（+${earnedXp} XP）`;
}
