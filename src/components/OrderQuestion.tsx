import { useMemo, useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { useSound } from '../context/SoundContext';
import type { OrderQuestion as OrderQuestionType } from '../types/quiz';
import { buildShuffledWordTiles, type WordTile } from '../utils/shuffle';
import { playTapSound } from '../utils/sound';
import { RubyText } from './RubyText';

interface OrderQuestionProps {
  question: OrderQuestionType;
  isSubmitted: boolean;
  onSubmit: (isCorrect: boolean, userSentence: string) => void;
}

export function OrderQuestion({
  question,
  isSubmitted,
  onSubmit,
}: OrderQuestionProps) {
  const bankTiles = useMemo(
    () => buildShuffledWordTiles(question.words),
    [question.id, question.words],
  );
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const { soundEnabled } = useSound();

  const selectedTiles: WordTile[] = selectedIds
    .map((id) => bankTiles.find((tile) => tile.id === id))
    .filter((tile): tile is WordTile => Boolean(tile));

  const isComplete = selectedIds.length === question.words.length;

  const handleToggleBankTile = (tileId: number) => {
    if (isSubmitted) return;
    if (selectedIds.includes(tileId)) return;
    playTapSound(soundEnabled);
    setSelectedIds((prev) => [...prev, tileId]);
  };

  const handleRemoveSelected = (tileId: number) => {
    if (isSubmitted) return;
    playTapSound(soundEnabled);
    setSelectedIds((prev) => prev.filter((id) => id !== tileId));
  };

  const handleReset = () => {
    if (isSubmitted) return;
    setSelectedIds([]);
  };

  const handleCheck = () => {
    if (!isComplete || isSubmitted) return;
    const joinedWords = selectedTiles.map((t) => t.text).join(' ');
    const expectedWords = question.words.join(' ');
    const isCorrect = joinedWords === expectedWords;

    const parts = [question.prefix, joinedWords, question.suffix]
      .filter(Boolean)
      .join(' ')
      .replace(/\s+\./g, '.')
      .replace(/\s+\?/g, '?');

    onSubmit(isCorrect, parts);
  };

  return (
    <div className="stack-md">
      <div className="order-jp-box">
        <RubyText text={question.japanesePrompt} />
      </div>

      <div
        className={`order-answer-box ${isComplete ? 'complete' : ''}`}
        aria-label="解答スロット"
      >
        {question.prefix && (
          <span className="order-fixed-text">{question.prefix}</span>
        )}

        {selectedTiles.length === 0 ? (
          <span style={{ color: '#94a3b8', fontSize: '0.86rem', fontWeight: 600 }}>
            <RubyText text="下の語句をタップして並べよう" />
          </span>
        ) : (
          selectedTiles.map((tile) => (
            <button
              key={tile.id}
              type="button"
              className="word-chip placed"
              disabled={isSubmitted}
              onClick={() => handleRemoveSelected(tile.id)}
            >
              {tile.text}
            </button>
          ))
        )}

        {question.suffix && (
          <span className="order-fixed-text">{question.suffix}</span>
        )}
      </div>

      <div className="word-bank" aria-label="語句候補">
        {bankTiles.map((tile) => {
          const isUsed = selectedIds.includes(tile.id);
          return (
            <button
              key={tile.id}
              type="button"
              className={`word-chip ${isUsed ? 'used-placeholder' : ''}`}
              disabled={isUsed || isSubmitted}
              onClick={() => handleToggleBankTile(tile.id)}
            >
              {tile.text}
            </button>
          );
        })}
      </div>

      {!isSubmitted && (
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="button"
            className="btn btn-ghost"
            style={{ flex: 0.42 }}
            onClick={handleReset}
            disabled={selectedIds.length === 0}
          >
            <RotateCcw size={17} />
            <span>やり直す</span>
          </button>
          <button
            type="button"
            className="btn btn-primary"
            style={{ flex: 0.58 }}
            onClick={handleCheck}
            disabled={!isComplete}
          >
            <Check size={18} />
            <span>答え合わせ</span>
          </button>
        </div>
      )}
    </div>
  );
}
