export type PartId = 'vocab' | 'dialogue' | 'order' | 'reading' | 'listening';

export type QuizMode =
  | PartId
  | 'mix'
  | 'review'
  | 'set'
  | 'listening_mock'
  | 'listening_sub';

export type ListeningSubType = 'response' | 'dialogue_qa' | 'monologue_qa';

export interface VocabNote {
  word: string;
  meaning: string;
  pos?: string;
}

export interface BaseQuestion {
  id: string;
  part: PartId;
  setNumber?: number;
  category: string;
  explanation: string;
  translation: string;
  vocabNotes: VocabNote[];
  audioSentence: string;
}

export interface VocabQuestion extends BaseQuestion {
  part: 'vocab';
  prompt: string;
  choices: string[];
  correctIndex: number;
}

export interface DialogueLine {
  speaker: 'A' | 'B';
  text: string;
}

export interface DialogueQuestion extends BaseQuestion {
  part: 'dialogue';
  dialogue: DialogueLine[];
  choices: string[];
  correctIndex: number;
}

export interface OrderQuestion extends BaseQuestion {
  part: 'order';
  japanesePrompt: string;
  prefix?: string;
  suffix?: string;
  words: string[];
  correctSentence: string;
}

export interface ReadingPassage {
  id: string;
  kind: 'notice' | 'email' | 'story';
  title: string;
  meta?: { label: string; value: string }[];
  paragraphs: string[];
  translationParagraphs: string[];
}

export interface ReadingQuestion extends BaseQuestion {
  part: 'reading';
  passageId: string;
  prompt: string;
  choices: string[];
  correctIndex: number;
  evidenceQuote: string;
}

export interface ListeningScriptLine {
  speaker: 'A' | 'B' | 'Narrator' | 'Question';
  text: string;
}

export interface ListeningQuestion extends BaseQuestion {
  part: 'listening';
  subType: ListeningSubType;
  listeningMockNumber?: number;
  script: ListeningScriptLine[];
  questionText?: string;
  choices: string[];
  correctIndex: number;
}

export interface ListeningMockBundle {
  mockNumber: number;
  title: string;
  subtitle: string;
  questions: ListeningQuestion[];
}

export type Question =
  | VocabQuestion
  | DialogueQuestion
  | OrderQuestion
  | ReadingQuestion
  | ListeningQuestion;

export interface PartInfo {
  id: PartId;
  label: string;
  shortLabel: string;
  subtitle: string;
  description: string;
  accentColor: string;
  softBg: string;
}

export interface AttemptRecord {
  questionId: string;
  part: PartId;
  isCorrect: boolean;
  answeredAt: string;
  dateKey: string;
}

export interface SessionRecord {
  id: string;
  mode: QuizMode;
  label: string;
  totalCount: number;
  correctCount: number;
  completedAt: string;
  dateKey: string;
}

export interface QuestionStat {
  attempts: number;
  correct: number;
  lastCorrect: boolean;
  lastAnsweredAt: string;
}

export interface QuestionSetInfo {
  setNumber: number;
  title: string;
  subtitle: string;
}

export interface QuestionSetBundle {
  info: QuestionSetInfo;
  vocab: VocabQuestion[];
  dialogue: DialogueQuestion[];
  order: OrderQuestion[];
  passages: ReadingPassage[];
  reading: ReadingQuestion[];
  listening: ListeningQuestion[];
}

export interface StudyState {
  version: 1;
  questionStats: Record<string, QuestionStat>;
  attempts: AttemptRecord[];
  sessions: SessionRecord[];
  dailyCounts: Record<string, number>;
  xp?: number;
  currentCombo?: number;
  bestCombo?: number;
  unlockedBadgeIds?: string[];
}
