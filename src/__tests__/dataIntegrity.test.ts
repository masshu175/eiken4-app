import { describe, expect, it } from 'vitest';
import {
  ALL_QUESTIONS,
  buildListeningMockQuestions,
  buildSetSessionQuestions,
  DIALOGUE_QUESTIONS,
  LISTENING_MOCKS,
  LISTENING_QUESTIONS,
  ORDER_QUESTIONS,
  PASSAGE_MAP,
  QUESTION_SETS,
  READING_PASSAGES,
  READING_QUESTIONS,
  VOCAB_QUESTIONS,
} from '../data';
import { buildShuffledWordTiles } from '../utils/shuffle';

describe('Eiken Grade 4 question bank integrity', () => {
  it('contains 6 complete sets (306 questions total) with unique IDs and all 5 parts per set', () => {
    expect(QUESTION_SETS.length).toBeGreaterThanOrEqual(6);
    expect(ALL_QUESTIONS.length).toBe(
      VOCAB_QUESTIONS.length +
        DIALOGUE_QUESTIONS.length +
        ORDER_QUESTIONS.length +
        READING_QUESTIONS.length +
        LISTENING_QUESTIONS.length,
    );
    expect(ALL_QUESTIONS.length).toBeGreaterThanOrEqual(306);

    const ids = ALL_QUESTIONS.map((q) => q.id);
    expect(new Set(ids).size).toBe(ALL_QUESTIONS.length);

    const passageIds = READING_PASSAGES.map((p) => p.id);
    expect(new Set(passageIds).size).toBe(READING_PASSAGES.length);

    for (const bundle of QUESTION_SETS) {
      expect(bundle.vocab.length).toBeGreaterThanOrEqual(10);
      expect(bundle.dialogue.length).toBeGreaterThanOrEqual(8);
      expect(bundle.order.length).toBeGreaterThanOrEqual(8);
      expect(bundle.passages.length).toBeGreaterThanOrEqual(3);
      expect(bundle.reading.length).toBeGreaterThanOrEqual(9);
      expect(bundle.listening.length).toBeGreaterThanOrEqual(10);

      const allInSet = buildSetSessionQuestions(bundle.info.setNumber, {
        scope: 'all',
      });
      for (const q of allInSet) {
        expect(q.setNumber).toBe(bundle.info.setNumber);
      }
    }
  });

  it('provides non-empty explanation, translation, audioSentence, and vocabNotes for every question', () => {
    for (const q of ALL_QUESTIONS) {
      expect(q.explanation.trim().length, q.id).toBeGreaterThan(0);
      expect(q.translation.trim().length, q.id).toBeGreaterThan(0);
      expect(q.audioSentence.trim().length, q.id).toBeGreaterThan(0);
      expect(q.vocabNotes.length, q.id).toBeGreaterThanOrEqual(1);
    }
  });

  it('has valid choice indexes and prompts for all multiple-choice questions', () => {
    for (const q of ALL_QUESTIONS) {
      if (q.part === 'order') continue;
      expect(q.choices.length, q.id).toBeGreaterThanOrEqual(3);
      expect(q.correctIndex, q.id).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex, q.id).toBeLessThan(q.choices.length);

      if (q.part === 'vocab') {
        expect(q.prompt, q.id).toContain('(   )');
      }
      if (q.part === 'dialogue') {
        const joined = q.dialogue.map((line) => line.text).join(' ');
        expect(joined, q.id).toContain('(   )');
      }
    }
  });

  it('ensures every Part 3 order question has 5 words and shuffles away from the original order', () => {
    for (const q of ORDER_QUESTIONS) {
      expect(q.words, q.id).toHaveLength(5);
      const assembled = [q.prefix, q.words.join(' '), q.suffix]
        .filter(Boolean)
        .join(' ')
        .replace(/\s+\./g, '.')
        .replace(/\s+\?/g, '?');
      expect(assembled, q.id).toBe(q.correctSentence);

      const tiles = buildShuffledWordTiles(q.words);
      expect(tiles, q.id).toHaveLength(5);
      expect(tiles.map((t) => t.text), q.id).not.toEqual(q.words);
    }
  });

  it('ensures every Part 4 reading question references an existing passage and exact evidence quote', () => {
    for (const p of READING_PASSAGES) {
      expect(p.paragraphs.length, p.id).toBeGreaterThanOrEqual(1);
      expect(p.translationParagraphs.length, p.id).toBe(p.paragraphs.length);
    }

    for (const q of READING_QUESTIONS) {
      const passage = PASSAGE_MAP[q.passageId];
      expect(passage, q.id).toBeDefined();
      const fullText = passage.paragraphs.join(' ');
      expect(fullText, q.id).toContain(q.evidenceQuote);
    }
  });

  it('ensures every listening question has valid script lines and 3 full 30-question mocks exist', () => {
    expect(LISTENING_MOCKS).toHaveLength(3);
    expect(LISTENING_QUESTIONS.length).toBeGreaterThanOrEqual(152);
    expect(ALL_QUESTIONS.length).toBeGreaterThanOrEqual(396);

    for (const mock of LISTENING_MOCKS) {
      expect(mock.questions).toHaveLength(30);
      expect(
        buildListeningMockQuestions(mock.mockNumber, { scope: 'response' }),
      ).toHaveLength(10);
      expect(
        buildListeningMockQuestions(mock.mockNumber, { scope: 'dialogue_qa' }),
      ).toHaveLength(10);
      expect(
        buildListeningMockQuestions(mock.mockNumber, { scope: 'monologue_qa' }),
      ).toHaveLength(10);
    }

    for (const q of LISTENING_QUESTIONS) {
      expect(q.script.length, q.id).toBeGreaterThanOrEqual(1);
      for (const line of q.script) {
        expect(line.text.trim().length, q.id).toBeGreaterThan(0);
      }
    }
  });
});
