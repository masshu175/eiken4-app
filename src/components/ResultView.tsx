import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Home,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import { PART_MAP } from '../data';
import { isSpeechSupported, speakText } from '../utils/speech';
import type { QuizAnswerEntry } from './QuizView';
import { RubyText } from './RubyText';

interface ResultViewProps {
  sessionLabel: string;
  entries: QuizAnswerEntry[];
  onRetry: () => void;
  onGoHome: () => void;
}

export function ResultView({
  sessionLabel,
  entries,
  onRetry,
  onGoHome,
}: ResultViewProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const total = entries.length;
  const correctCount = entries.filter((e) => e.isCorrect).length;
  const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const speechAvailable = isSpeechSupported();

  const message =
    pct === 100
      ? 'パーフェクト！すごい集中力です！'
      : pct >= 80
        ? 'すばらしい！合格ラインにしっかり届いています！'
        : pct >= 60
          ? 'いい調子！間違えた問題を見直すとさらに伸びます。'
          : 'ナイスチャレンジ！解説を読んでコツをつかもう！';

  return (
    <div className="stack-lg">
      <section className="result-hero">
        <div
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '18px',
            background: '#dbeafe',
            color: '#2563eb',
            display: 'grid',
            placeItems: 'center',
            margin: '0 auto',
          }}
        >
          <Award size={30} />
        </div>
        <div
          style={{
            fontSize: '0.84rem',
            fontWeight: 700,
            color: '#475569',
            marginTop: '10px',
          }}
        >
          <RubyText text={`${sessionLabel} おつかれさまでした！`} />
        </div>
        <div className="result-score">
          {correctCount} / {total} 問
        </div>
        <div style={{ fontSize: '1rem', fontWeight: 800, color: '#0284c7' }}>
          <RubyText text={`正答率 ${pct}%`} />
        </div>
        <p
          style={{
            margin: '10px 0 0',
            fontSize: '0.9rem',
            fontWeight: 700,
            color: '#1e293b',
          }}
        >
          <RubyText text={message} />
        </p>
      </section>

      <div style={{ display: 'flex', gap: '10px' }}>
        <button
          type="button"
          className="btn btn-secondary"
          style={{ flex: 1 }}
          onClick={onRetry}
        >
          <RotateCcw size={18} />
          <span>もういちど</span>
        </button>
        <button
          type="button"
          className="btn btn-primary"
          style={{ flex: 1 }}
          onClick={onGoHome}
        >
          <Home size={18} />
          <span>ホームへ</span>
        </button>
      </div>

      <section className="stack-sm">
        <div className="section-heading">
          <span>今回のふりかえり</span>
          <small>
            <RubyText text="タップで解説を確認" />
          </small>
        </div>

        {entries.map((entry, idx) => {
          const isOpen = expandedId === entry.question.id;
          const partInfo = PART_MAP[entry.question.part];
          const answerText =
            entry.question.part === 'order'
              ? entry.question.correctSentence
              : entry.question.choices[entry.question.correctIndex];

          return (
            <div
              key={`${entry.question.id}_${idx}`}
              className="stack-sm"
              style={{ gap: '6px' }}
            >
              <button
                type="button"
                className="review-row"
                onClick={() =>
                  setExpandedId((prev) =>
                    prev === entry.question.id ? null : entry.question.id,
                  )
                }
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    minWidth: 0,
                  }}
                >
                  {entry.isCorrect ? (
                    <CheckCircle2
                      size={20}
                      color="#10b981"
                      style={{ flexShrink: 0 }}
                    />
                  ) : (
                    <XCircle size={20} color="#ef4444" style={{ flexShrink: 0 }} />
                  )}
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 800,
                        color: partInfo.accentColor,
                      }}
                    >
                      <RubyText text={`Q${idx + 1}・${partInfo.shortLabel}`} />
                    </div>
                    <div
                      style={{
                        fontSize: '0.88rem',
                        fontWeight: 700,
                        color: '#0f172a',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {answerText}
                    </div>
                  </div>
                </div>
                {isOpen ? (
                  <ChevronUp size={18} color="#64748b" />
                ) : (
                  <ChevronDown size={18} color="#64748b" />
                )}
              </button>

              {isOpen && (
                <div className="card stack-sm" style={{ padding: '14px' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <strong style={{ fontSize: '0.88rem', color: '#1e3a8a' }}>
                      {entry.question.audioSentence}
                    </strong>
                    {speechAvailable && (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        style={{ minHeight: '32px', padding: '4px 10px' }}
                        onClick={() => speakText(entry.question.audioSentence)}
                      >
                        <Volume2 size={14} />
                      </button>
                    )}
                  </div>
                  <div style={{ fontSize: '0.84rem', color: '#475569' }}>
                    <RubyText text={entry.question.translation} />
                  </div>
                  <div
                    style={{
                      fontSize: '0.85rem',
                      color: '#0f172a',
                      background: '#f8fafc',
                      padding: '10px',
                      borderRadius: '10px',
                    }}
                  >
                    <RubyText text={entry.question.explanation} />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
