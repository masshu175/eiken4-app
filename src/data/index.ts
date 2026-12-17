import { DIALOGUE_QUESTIONS } from './dialogueQuestions';
import { LISTENING_QUESTIONS } from './listeningQuestions';
import { ORDER_QUESTIONS } from './orderQuestions';
import { PART_MAP, PARTS } from './parts';
import { READING_PASSAGES, READING_QUESTIONS } from './readingPassages';
import { VOCAB_QUESTIONS } from './vocabQuestions';
import type {
  PartId,
  Question,
  QuestionStat,
  ReadingPassage,
  VocabNote,
} from '../types/quiz';
import { shuffleArray } from '../utils/shuffle';

export {
  PARTS,
  PART_MAP,
  VOCAB_QUESTIONS,
  DIALOGUE_QUESTIONS,
  ORDER_QUESTIONS,
  READING_PASSAGES,
  READING_QUESTIONS,
  LISTENING_QUESTIONS,
};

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

  // 長文読解で全問または複数問出すとき、同じパッセージの問題が連続すると読みやすい
  let ordered: Question[];
  if (part === 'reading' && !prioritizeWeakOrUnanswered && (!count || count >= pool.length)) {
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
