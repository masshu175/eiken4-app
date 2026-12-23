import type {
  ListeningSubType,
  PartId,
  Question,
  QuizMode,
  StudyState,
} from '../types/quiz';
import { calcAttemptXp, calcSessionBonusXp } from './motivation';

export const DAILY_GOAL_QUESTIONS = 10;

export const PART_ORDER: PartId[] = [
  'vocab',
  'dialogue',
  'order',
  'reading',
  'listening',
];

export function toDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function shiftDateKey(dateKey: string, deltaDays: number): string {
  const [year, month, day] = dateKey.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() + deltaDays);
  return toDateKey(date);
}

export function recordAttempt(
  state: StudyState,
  question: Pick<Question, 'id' | 'part'>,
  isCorrect: boolean,
  now: Date = new Date(),
): StudyState {
  const answeredAt = now.toISOString();
  const dateKey = toDateKey(now);
  const prevStat = state.questionStats[question.id];

  const nextStat = {
    attempts: (prevStat?.attempts ?? 0) + 1,
    correct: (prevStat?.correct ?? 0) + (isCorrect ? 1 : 0),
    lastCorrect: isCorrect,
    lastAnsweredAt: answeredAt,
  };

  const nextCombo = isCorrect ? (state.currentCombo ?? 0) + 1 : 0;
  const nextBestCombo = Math.max(state.bestCombo ?? 0, nextCombo);
  const gainedXp = calcAttemptXp(isCorrect, nextCombo);

  return {
    ...state,
    questionStats: {
      ...state.questionStats,
      [question.id]: nextStat,
    },
    attempts: [
      ...state.attempts.slice(-499),
      {
        questionId: question.id,
        part: question.part,
        isCorrect,
        answeredAt,
        dateKey,
      },
    ],
    dailyCounts: {
      ...state.dailyCounts,
      [dateKey]: (state.dailyCounts[dateKey] ?? 0) + 1,
    },
    xp: (state.xp ?? 0) + gainedXp,
    currentCombo: nextCombo,
    bestCombo: nextBestCombo,
  };
}

export function recordSession(
  state: StudyState,
  mode: QuizMode,
  label: string,
  totalCount: number,
  correctCount: number,
  now: Date = new Date(),
): StudyState {
  const completedAt = now.toISOString();
  const dateKey = toDateKey(now);
  const id = `session_${now.getTime()}_${Math.random().toString(36).slice(2, 7)}`;

  const bonusXp = calcSessionBonusXp(totalCount, correctCount);

  return {
    ...state,
    sessions: [
      {
        id,
        mode,
        label,
        totalCount,
        correctCount,
        completedAt,
        dateKey,
      },
      ...state.sessions.slice(0, 49),
    ],
    xp: (state.xp ?? 0) + bonusXp,
  };
}

export interface PartSummary {
  part: PartId;
  totalQuestions: number;
  attemptedUnique: number;
  masteredUnique: number;
  totalAttempts: number;
  correctAttempts: number;
  accuracy: number | null;
}

export interface SetSummary {
  setNumber: number;
  totalQuestions: number;
  readingCount: number;
  listeningCount: number;
  attemptedUnique: number;
  masteredUnique: number;
  weakOrUnansweredCount: number;
  totalAttempts: number;
  correctAttempts: number;
  accuracy: number | null;
}

export interface ListeningMockSummary {
  mockNumber: number;
  totalQuestions: number;
  responseCount: number;
  dialogueCount: number;
  monologueCount: number;
  attemptedUnique: number;
  masteredUnique: number;
  weakOrUnansweredCount: number;
  totalAttempts: number;
  correctAttempts: number;
  accuracy: number | null;
}

export interface ListeningSubTypeSummary {
  subType: ListeningSubType;
  totalQuestions: number;
  attemptedUnique: number;
  totalAttempts: number;
  correctAttempts: number;
  accuracy: number | null;
}

export interface DailyBarItem {
  dateKey: string;
  label: string;
  count: number;
  isToday: boolean;
}

export interface StudySummary {
  totalAttempts: number;
  totalCorrect: number;
  overallAccuracy: number | null;
  todayCount: number;
  todayGoalProgress: number;
  studiedToday: boolean;
  currentStreak: number;
  longestStreak: number;
  weakQuestionCount: number;
  unansweredCount: number;
  partSummaries: Record<PartId, PartSummary>;
  setSummaries: Record<number, SetSummary>;
  listeningMockSummaries: Record<number, ListeningMockSummary>;
  listeningSubTypeSummaries: Record<ListeningSubType, ListeningSubTypeSummary>;
  last7Days: DailyBarItem[];
}

function calculateStreaks(
  dailyCounts: Record<string, number>,
  todayKey: string,
): { currentStreak: number; longestStreak: number; studiedToday: boolean } {
  const activeDates = Object.entries(dailyCounts)
    .filter(([, count]) => count > 0)
    .map(([key]) => key)
    .sort();

  const studiedToday = (dailyCounts[todayKey] ?? 0) > 0;
  if (activeDates.length === 0) {
    return { currentStreak: 0, longestStreak: 0, studiedToday: false };
  }

  let longestStreak = 0;
  let run = 0;
  let prevDateKey: string | null = null;

  for (const key of activeDates) {
    if (prevDateKey && shiftDateKey(prevDateKey, 1) === key) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > longestStreak) {
      longestStreak = run;
    }
    prevDateKey = key;
  }

  const yesterdayKey = shiftDateKey(todayKey, -1);
  let cursor = studiedToday
    ? todayKey
    : (dailyCounts[yesterdayKey] ?? 0) > 0
      ? yesterdayKey
      : null;

  let currentStreak = 0;
  while (cursor && (dailyCounts[cursor] ?? 0) > 0) {
    currentStreak += 1;
    cursor = shiftDateKey(cursor, -1);
  }

  return { currentStreak, longestStreak, studiedToday };
}

export function computeStudySummary(
  state: StudyState,
  allQuestions: readonly Question[],
  todayKey: string = toDateKey(),
): StudySummary {
  const partMap = {} as Record<PartId, PartSummary>;
  const setMap: Record<number, SetSummary> = {};
  const listeningMockMap: Record<number, ListeningMockSummary> = {};
  const listeningSubMap: Record<ListeningSubType, ListeningSubTypeSummary> = {
    response: {
      subType: 'response',
      totalQuestions: 0,
      attemptedUnique: 0,
      totalAttempts: 0,
      correctAttempts: 0,
      accuracy: null,
    },
    dialogue_qa: {
      subType: 'dialogue_qa',
      totalQuestions: 0,
      attemptedUnique: 0,
      totalAttempts: 0,
      correctAttempts: 0,
      accuracy: null,
    },
    monologue_qa: {
      subType: 'monologue_qa',
      totalQuestions: 0,
      attemptedUnique: 0,
      totalAttempts: 0,
      correctAttempts: 0,
      accuracy: null,
    },
  };

  for (const part of PART_ORDER) {
    partMap[part] = {
      part,
      totalQuestions: 0,
      attemptedUnique: 0,
      masteredUnique: 0,
      totalAttempts: 0,
      correctAttempts: 0,
      accuracy: null,
    };
  }

  let totalAttempts = 0;
  let totalCorrect = 0;
  let weakQuestionCount = 0;
  let unansweredCount = 0;

  for (const q of allQuestions) {
    const summary = partMap[q.part];
    summary.totalQuestions += 1;

    let setSummary: SetSummary | undefined;
    if (typeof q.setNumber === 'number') {
      const setNo = q.setNumber;
      if (!setMap[setNo]) {
        setMap[setNo] = {
          setNumber: setNo,
          totalQuestions: 0,
          readingCount: 0,
          listeningCount: 0,
          attemptedUnique: 0,
          masteredUnique: 0,
          weakOrUnansweredCount: 0,
          totalAttempts: 0,
          correctAttempts: 0,
          accuracy: null,
        };
      }
      setSummary = setMap[setNo];
      setSummary.totalQuestions += 1;
      if (q.part === 'listening') {
        setSummary.listeningCount += 1;
      } else {
        setSummary.readingCount += 1;
      }
    }

    let mockSummary: ListeningMockSummary | undefined;
    let subSummary: ListeningSubTypeSummary | undefined;
    if (q.part === 'listening') {
      subSummary = listeningSubMap[q.subType];
      subSummary.totalQuestions += 1;

      if (typeof q.listeningMockNumber === 'number') {
        const mockNo = q.listeningMockNumber;
        if (!listeningMockMap[mockNo]) {
          listeningMockMap[mockNo] = {
            mockNumber: mockNo,
            totalQuestions: 0,
            responseCount: 0,
            dialogueCount: 0,
            monologueCount: 0,
            attemptedUnique: 0,
            masteredUnique: 0,
            weakOrUnansweredCount: 0,
            totalAttempts: 0,
            correctAttempts: 0,
            accuracy: null,
          };
        }
        mockSummary = listeningMockMap[mockNo];
        mockSummary.totalQuestions += 1;
        if (q.subType === 'response') mockSummary.responseCount += 1;
        else if (q.subType === 'dialogue_qa') mockSummary.dialogueCount += 1;
        else mockSummary.monologueCount += 1;
      }
    }

    const stat = state.questionStats[q.id];
    if (!stat || stat.attempts === 0) {
      unansweredCount += 1;
      if (setSummary) setSummary.weakOrUnansweredCount += 1;
      if (mockSummary) mockSummary.weakOrUnansweredCount += 1;
      continue;
    }

    summary.attemptedUnique += 1;
    if (setSummary) setSummary.attemptedUnique += 1;
    if (mockSummary) mockSummary.attemptedUnique += 1;
    if (subSummary) subSummary.attemptedUnique += 1;

    if (stat.lastCorrect) {
      summary.masteredUnique += 1;
      if (setSummary) setSummary.masteredUnique += 1;
      if (mockSummary) mockSummary.masteredUnique += 1;
    } else {
      weakQuestionCount += 1;
      if (setSummary) setSummary.weakOrUnansweredCount += 1;
      if (mockSummary) mockSummary.weakOrUnansweredCount += 1;
    }

    summary.totalAttempts += stat.attempts;
    summary.correctAttempts += stat.correct;
    if (setSummary) {
      setSummary.totalAttempts += stat.attempts;
      setSummary.correctAttempts += stat.correct;
    }
    if (mockSummary) {
      mockSummary.totalAttempts += stat.attempts;
      mockSummary.correctAttempts += stat.correct;
    }
    if (subSummary) {
      subSummary.totalAttempts += stat.attempts;
      subSummary.correctAttempts += stat.correct;
    }
    totalAttempts += stat.attempts;
    totalCorrect += stat.correct;
  }

  for (const part of PART_ORDER) {
    const summary = partMap[part];
    summary.accuracy =
      summary.totalAttempts > 0
        ? Math.round((summary.correctAttempts / summary.totalAttempts) * 100)
        : null;
  }

  for (const setSummary of Object.values(setMap)) {
    setSummary.accuracy =
      setSummary.totalAttempts > 0
        ? Math.round((setSummary.correctAttempts / setSummary.totalAttempts) * 100)
        : null;
  }

  for (const mockSummary of Object.values(listeningMockMap)) {
    mockSummary.accuracy =
      mockSummary.totalAttempts > 0
        ? Math.round(
            (mockSummary.correctAttempts / mockSummary.totalAttempts) * 100,
          )
        : null;
  }

  for (const subSummary of Object.values(listeningSubMap)) {
    subSummary.accuracy =
      subSummary.totalAttempts > 0
        ? Math.round((subSummary.correctAttempts / subSummary.totalAttempts) * 100)
        : null;
  }

  const todayCount = state.dailyCounts[todayKey] ?? 0;
  const todayGoalProgress = Math.min(
    100,
    Math.round((todayCount / DAILY_GOAL_QUESTIONS) * 100),
  );

  const { currentStreak, longestStreak, studiedToday } = calculateStreaks(
    state.dailyCounts,
    todayKey,
  );

  const last7Days: DailyBarItem[] = [];
  for (let offset = -6; offset <= 0; offset += 1) {
    const key = shiftDateKey(todayKey, offset);
    const [, month, day] = key.split('-').map(Number);
    last7Days.push({
      dateKey: key,
      label: `${month}/${day}`,
      count: state.dailyCounts[key] ?? 0,
      isToday: offset === 0,
    });
  }

  return {
    totalAttempts,
    totalCorrect,
    overallAccuracy:
      totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : null,
    todayCount,
    todayGoalProgress,
    studiedToday,
    currentStreak,
    longestStreak,
    weakQuestionCount,
    unansweredCount,
    partSummaries: partMap,
    setSummaries: setMap,
    listeningMockSummaries: listeningMockMap,
    listeningSubTypeSummaries: listeningSubMap,
    last7Days,
  };
}
