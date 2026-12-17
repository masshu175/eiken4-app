import type { PartInfo } from '../types/quiz';

export const PARTS: PartInfo[] = [
  {
    id: 'vocab',
    label: '大問1・短文の語句補充',
    shortLabel: '大問1 語句補充',
    subtitle: '単語・熟語・基本文法（全15問）',
    description: '空所に当てはまる最適な語句を4つから選びます。',
    accentColor: '#2563EB',
    softBg: '#EFF6FF',
  },
  {
    id: 'dialogue',
    label: '大問2・会話文の空所補充',
    shortLabel: '大問2 会話文',
    subtitle: '自然なやりとり（全10問）',
    description: '会話の流れに合う自然な返答や質問を選びます。',
    accentColor: '#0EA5E9',
    softBg: '#F0F9FF',
  },
  {
    id: 'order',
    label: '大問3・日本文付き語句整序',
    shortLabel: '大問3 語句整序',
    subtitle: '単語を並べて文を完成（全10問）',
    description: '日本文の意味に合うように5つの語句をタップで並べ替えます。',
    accentColor: '#F59E0B',
    softBg: '#FFFBEB',
  },
  {
    id: 'reading',
    label: '大問4・長文読解',
    shortLabel: '大問4 長文読解',
    subtitle: '掲示・メール・物語（全9問）',
    description: '身近な掲示やメール、短いお話を読んで質問に答えます。',
    accentColor: '#10B981',
    softBg: '#ECFDF5',
  },
  {
    id: 'listening',
    label: 'リスニング',
    shortLabel: 'リスニング',
    subtitle: '音声を聞いて答える（全12問）',
    description: '英語の音声を聞いて、正しい応答や内容を選びます。',
    accentColor: '#8B5CF6',
    softBg: '#F5F3FF',
  },
];

export const PART_MAP: Record<PartInfo['id'], PartInfo> = PARTS.reduce(
  (acc, part) => {
    acc[part.id] = part;
    return acc;
  },
  {} as Record<PartInfo['id'], PartInfo>,
);
