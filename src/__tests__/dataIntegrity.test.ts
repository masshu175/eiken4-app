import { describe, expect, it } from 'vitest';
import {
  ALL_QUESTIONS,
  DIALOGUE_QUESTIONS,
  LISTENING_QUESTIONS,
  ORDER_QUESTIONS,
  PASSAGE_MAP,
  READING_QUESTIONS,
  VOCAB_QUESTIONS,
} from '../data';
import { buildShuffledWordTiles } from '../utils/shuffle';

describe('Eiken Grade 4 question bank integrity', () => {
  it('contains 56 questions across all 5 parts with unique IDs', () => {
    expect(VOCAB_QUESTIONS).toHaveLength(15);
    expect(DIALOGUE_QUESTIONS).toHaveLength(10);
    expect(ORDER_QUESTIONS).toHaveLength(10);
    expect(READING_QUESTIONS).toHaveLength(9);
    expect(LISTENING_QUESTIONS).toHaveLength(12);
    expect(ALL_QUESTIONS).toHaveLength(56);

    const ids = ALL_QUESTIONS.map((q) => q.id);
    expect(new Set(ids).size).toBe(ALL_QUESTIONS.length);
  });

  it('provides non-empty explanation, translation, audioSentence, and vocabNotes for every question', () => {
    for (const q of ALL_QUESTIONS) {
      expect(q.explanation.trim().length).toBeGreaterThan(0);
      expect(q.translation.trim().length).toBeGreaterThan(0);
      expect(q.audioSentence.trim().length).toBeGreaterThan(0);
      expect(q.vocabNotes.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('has valid choice indexes for all multiple-choice questions', () => {
    for (const q of ALL_QUESTIONS) {
      if (q.part === 'order') continue;
      expect(q.choices.length).toBeGreaterThanOrEqual(3);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.choices.length);
    }
  });

  it('ensures every Part 3 order question has 5 words and shuffles away from the original order', () => {
    for (const q of ORDER_QUESTIONS) {
      expect(q.words).toHaveLength(5);
      const assembled = [q.prefix, q.words.join(' '), q.suffix]
        .filter(Boolean)
        .join(' ')
        .replace(/\s+\./g, '.')
        .replace(/\s+\?/g, '?');
      expect(assembled).toBe(q.correctSentence);

      const tiles = buildShuffledWordTiles(q.words);
      expect(tiles).toHaveLength(5);
      expect(tiles.map((t) => t.text)).not.toEqual(q.words);
    }
  });

  it('ensures every Part 4 reading question references an existing passage and quote', () => {
    for (const q of READING_QUESTIONS) {
      const passage = PASSAGE_MAP[q.passageId];
      expect(passage).toBeDefined();
      const fullText = passage.paragraphs.join(' ');
      expect(fullText).toContain(q.evidenceQuote);
    }
  });

  it('ensures every listening question has at least one script line', () => {
    for (const q of LISTENING_QUESTIONS) {
      expect(q.script.length).toBeGreaterThanOrEqual(1);
      for (const line of q.script) {
        expect(line.text.trim().length).toBeGreaterThan(0);
      }
    }
  });
});
