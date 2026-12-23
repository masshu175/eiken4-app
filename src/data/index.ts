import { DIALOGUE_QUESTIONS as SET1_DIALOGUE } from './dialogueQuestions';
import { LISTENING_QUESTIONS as SET1_LISTENING } from './listeningQuestions';
import { LISTENING_MOCK_1 } from './listening/mock1';
import { LISTENING_MOCK_2 } from './listening/mock2';
import { LISTENING_MOCK_3 } from './listening/mock3';
import { ORDER_QUESTIONS as SET1_ORDER } from './orderQuestions';
import { PART_MAP, PARTS } from './parts';
import {
  READING_PASSAGES as SET1_PASSAGES,
  READING_QUESTIONS as SET1_READING,
} from './readingPassages';
import { VOCAB_QUESTIONS as SET1_VOCAB } from './vocabQuestions';
import { SET_2 } from './sets/set2';
import { SET_3 } from './sets/set3';
import { SET_4 } from './sets/set4';
import { SET_5 } from './sets/set5';
import { SET_6 } from './sets/set6';
import type {
  DialogueQuestion,
  ListeningMockBundle,
  ListeningQuestion,
  ListeningSubType,
  OrderQuestion,
  PartId,
  Question,
  QuestionSetBundle,
  QuestionStat,
  ReadingPassage,
  ReadingQuestion,
  VocabNote,
  VocabQuestion,
} from '../types/quiz';
import { shuffleArray } from '../utils/shuffle';

export const SET_1: QuestionSetBundle = {
  info: {
    setNumber: 1,
    title: '第1回',
    subtitle: '基本表現・日常会話・身近な話題',
  },
  vocab: SET1_VOCAB.map((q) => ({ ...q, setNumber: 1 })),
  dialogue: SET1_DIALOGUE.map((q) => ({ ...q, setNumber: 1 })),
  order: SET1_ORDER.map((q) => ({ ...q, setNumber: 1 })),
  passages: SET1_PASSAGES,
  reading: SET1_READING.map((q) => ({ ...q, setNumber: 1 })),
  listening: SET1_LISTENING.map((q) => ({ ...q, setNumber: 1 })),
};

export const QUESTION_SETS: QuestionSetBundle[] = [
  SET_1,
  SET_2,
  SET_3,
  SET_4,
  SET_5,
  SET_6,
];

export const LISTENING_MOCKS: ListeningMockBundle[] = [
  LISTENING_MOCK_1,
  LISTENING_MOCK_2,
  LISTENING_MOCK_3,
];

export interface ListeningSubTypeInfo {
  subType: ListeningSubType;
  label: string;
  shortLabel: string;
  description: string;
}

export const LISTENING_SUBTYPE_INFOS: ListeningSubTypeInfo[] = [
  {
    subType: 'response',
    label: '第1部・会話の応答',
    shortLabel: '第1部 応答',
    description: '会話を聞いて、つづく返事を3つから選ぶ',
  },
  {
    subType: 'dialogue_qa',
    label: '第2部・会話の質問',
    shortLabel: '第2部 会話',
    description: '2人の会話と質問を聞いて4つから選ぶ',
  },
  {
    subType: 'monologue_qa',
    label: '第3部・短い話',
    shortLabel: '第3部 短い話',
    description: 'お知らせや短い話を聞いて4つから選ぶ',
  },
];

export const VOCAB_QUESTIONS: VocabQuestion[] = QUESTION_SETS.flatMap(
  (s) => s.vocab,
);
export const DIALOGUE_QUESTIONS: DialogueQuestion[] = QUESTION_SETS.flatMap(
  (s) => s.dialogue,
);
export const ORDER_QUESTIONS: OrderQuestion[] = QUESTION_SETS.flatMap(
  (s) => s.order,
);
export const READING_PASSAGES: ReadingPassage[] = QUESTION_SETS.flatMap(
  (s) => s.passages,
);
export const READING_QUESTIONS: ReadingQuestion[] = QUESTION_SETS.flatMap(
  (s) => s.reading,
);
export const LISTENING_QUESTIONS: ListeningQuestion[] = [
  ...QUESTION_SETS.flatMap((s) => s.listening),
  ...LISTENING_MOCKS.flatMap((m) => m.questions),
];

export { PARTS, PART_MAP };

export const ALL_QUESTIONS: Question[] = [
  ...VOCAB_QUESTIONS,
  ...DIALOGUE_QUESTIONS,
  ...ORDER_QUESTIONS,
  ...READING_QUESTIONS,
  ...LISTENING_QUESTIONS,
];

export const PASSAGE_MAP: Record<string, ReadingPassage> = READING_PASSAGES.reduce(
  (acc, passage) => {
    acc[passage.id] = passage;
    return acc;
  },
  {} as Record<string, ReadingPassage>,
);

export function getPassageById(passageId: string): ReadingPassage | undefined {
  return PASSAGE_MAP[passageId];
}

export function getQuestionsByPart(part: PartId): Question[] {
  return ALL_QUESTIONS.filter((q) => q.part === part);
}

export function getQuestionsBySet(setNumber: number): Question[] {
  const bundle = QUESTION_SETS.find((s) => s.info.setNumber === setNumber);
  if (!bundle) return [];
  return [
    ...bundle.vocab,
    ...bundle.dialogue,
    ...bundle.order,
    ...bundle.reading,
    ...bundle.listening,
  ];
}

export type SetSessionScope =
  | 'all'
  | 'reading_only'
  | 'listening_only'
  | 'weak_or_unanswered';

export function buildSetSessionQuestions(
  setNumber: number,
  options: {
    scope?: SetSessionScope;
    questionStats?: Record<string, QuestionStat>;
  } = {},
): Question[] {
  const bundle = QUESTION_SETS.find((s) => s.info.setNumber === setNumber);
  if (!bundle) return [];

  const { scope = 'all', questionStats = {} } = options;
  const readingParts: Question[] = [
    ...bundle.vocab,
    ...bundle.dialogue,
    ...bundle.order,
    ...bundle.reading,
  ];

  if (scope === 'reading_only') {
    return readingParts;
  }
  if (scope === 'listening_only') {
    return [...bundle.listening];
  }

  const allInSet: Question[] = [...readingParts, ...bundle.listening];

  if (scope === 'weak_or_unanswered') {
    const filtered = allInSet.filter((q) => {
      const stat = questionStats[q.id];
      return !stat || stat.attempts === 0 || !stat.lastCorrect;
    });
    return filtered.length > 0 ? filtered : allInSet;
  }

  return allInSet;
}

export type ListeningMockScope =
  | 'all'
  | 'response'
  | 'dialogue_qa'
  | 'monologue_qa'
  | 'weak_or_unanswered';

export function buildListeningMockQuestions(
  mockNumber: number,
  options: {
    scope?: ListeningMockScope;
    questionStats?: Record<string, QuestionStat>;
  } = {},
): ListeningQuestion[] {
  const bundle = LISTENING_MOCKS.find((m) => m.mockNumber === mockNumber);
  if (!bundle) return [];

  const { scope = 'all', questionStats = {} } = options;

  if (
    scope === 'response' ||
    scope === 'dialogue_qa' ||
    scope === 'monologue_qa'
  ) {
    return bundle.questions.filter((q) => q.subType === scope);
  }

  if (scope === 'weak_or_unanswered') {
    const filtered = bundle.questions.filter((q) => {
      const stat = questionStats[q.id];
      return !stat || stat.attempts === 0 || !stat.lastCorrect;
    });
    return filtered.length > 0 ? filtered : [...bundle.questions];
  }

  return [...bundle.questions];
}

export function buildListeningSubTypeQuestions(
  subType: ListeningSubType,
  options: SessionBuildOptions = {},
): ListeningQuestion[] {
  const pool = LISTENING_QUESTIONS.filter((q) => q.subType === subType);
  const { count, prioritizeWeakOrUnanswered = true, questionStats = {} } = options;
  const ordered = prioritizeWeakOrUnanswered
    ? (sortByPriority(pool, questionStats) as ListeningQuestion[])
    : shuffleArray(pool);

  if (typeof count === 'number' && count > 0 && count < ordered.length) {
    return ordered.slice(0, count);
  }
  return ordered;
}

export interface SessionBuildOptions {
  count?: number;
  prioritizeWeakOrUnanswered?: boolean;
  questionStats?: Record<string, QuestionStat>;
}

function sortByPriority(
  questions: Question[],
  stats: Record<string, QuestionStat>,
): Question[] {
  const wrongLast: Question[] = [];
  const unanswered: Question[] = [];
  const mastered: Question[] = [];

  for (const q of questions) {
    const stat = stats[q.id];
    if (!stat || stat.attempts === 0) {
      unanswered.push(q);
    } else if (!stat.lastCorrect) {
      wrongLast.push(q);
    } else {
      mastered.push(q);
    }
  }

  return [
    ...shuffleArray(wrongLast),
    ...shuffleArray(unanswered),
    ...shuffleArray(mastered),
  ];
}

export function buildPartSessionQuestions(
  part: PartId,
  options: SessionBuildOptions = {},
): Question[] {
  const pool = getQuestionsByPart(part);
  const { count, prioritizeWeakOrUnanswered = false, questionStats = {} } = options;

  let ordered: Question[];
  if (
    part === 'reading' &&
    !prioritizeWeakOrUnanswered &&
    (!count || count >= pool.length)
  ) {
    ordered = [...pool];
  } else if (prioritizeWeakOrUnanswered) {
    ordered = sortByPriority(pool, questionStats);
  } else {
    ordered = shuffleArray(pool);
  }

  if (typeof count === 'number' && count > 0 && count < ordered.length) {
    return ordered.slice(0, count);
  }
  return ordered;
}

export function buildMixSessionQuestions(
  count: number = 5,
  questionStats: Record<string, QuestionStat> = {},
): Question[] {
  const parts: PartId[] = ['vocab', 'dialogue', 'order', 'reading', 'listening'];
  const picked: Question[] = [];
  const pickedIds = new Set<string>();

  for (const part of parts) {
    if (picked.length >= count) break;
    const candidates = sortByPriority(getQuestionsByPart(part), questionStats);
    if (candidates.length > 0) {
      picked.push(candidates[0]);
      pickedIds.add(candidates[0].id);
    }
  }

  if (picked.length < count) {
    const remaining = sortByPriority(
      ALL_QUESTIONS.filter((q) => !pickedIds.has(q.id)),
      questionStats,
    );
    picked.push(...remaining.slice(0, count - picked.length));
  }

  return picked;
}

export function buildWeakReviewQuestions(
  questionStats: Record<string, QuestionStat>,
  maxCount: number = 10,
): Question[] {
  const weak = ALL_QUESTIONS.filter((q) => {
    const stat = questionStats[q.id];
    return stat && stat.attempts > 0 && !stat.lastCorrect;
  });

  if (weak.length > 0) {
    return shuffleArray(weak).slice(0, maxCount);
  }

  const unanswered = ALL_QUESTIONS.filter((q) => {
    const stat = questionStats[q.id];
    return !stat || stat.attempts === 0;
  });

  return shuffleArray(unanswered).slice(0, maxCount);
}

export interface VocabDirectoryEntry extends VocabNote {
  questionId: string;
  part: PartId;
}

export function getAllVocabEntries(): VocabDirectoryEntry[] {
  const seen = new Set<string>();
  const entries: VocabDirectoryEntry[] = [];

  for (const q of ALL_QUESTIONS) {
    for (const note of q.vocabNotes) {
      const key = note.word.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        entries.push({
          ...note,
          questionId: q.id,
          part: q.part,
        });
      }
    }
  }

  return entries;
}
