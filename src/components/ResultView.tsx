import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flame,
  Home,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useSound } from '../context/SoundContext';
import { PART_MAP } from '../data';
import { BADGE_DEFINITIONS, type LevelInfo } from '../utils/motivation';
import { playFanfareSound } from '../utils/sound';
import { isSpeechSupported, speakText } from '../utils/speech';
import { ConfettiBurst } from './ConfettiBurst';
import { MascotAvatar } from './MascotAvatar';
import type { QuizAnswerEntry } from './QuizView';
import { RubyText } from './RubyText';

export interface SessionCelebration {
  earnedXp: number;
  bonusXp: number;
  leveledUp: boolean;
  levelInfo: LevelInfo;
  newlyUnlockedBadgeIds: string[];
  maxSessionCombo: number;
}

interface ResultViewProps {
  sessionLabel: string;
  entries: QuizAnswerEntry[];
  celebration: SessionCelebration;
  onRetry: () => void;
  onGoHome: () => void;
}

export function ResultView({
  sessionLabel,
  entries,
  celebration,
  onRetry,
  onGoHome,
}: ResultViewProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { soundEnabled } = useSound();

  const total = entries.length;
  const correctCount = entries.filter((e) => e.isCorrect).length;
  const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const speechAvailable = isSpeechSupported();

  const shouldCelebrate =
    pct >= 60 ||
    celebration.leveledUp ||
    celebration.newlyUnlockedBadgeIds.length > 0;

  useEffect(() => {
    if (shouldCelebrate) {
      playFanfareSound(soundEnabled);
    }
    // 初回表示時のみ再生
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const newBadges = BADGE_DEFINITIONS.filter((b) =>
    celebration.newlyUnlockedBadgeIds.includes(b.id),
  );

  const message =
    pct === 100
      ? 'パーフェクト！すごい集中力だよ！ふくまるも大よろこび！'
      : pct >= 80
        ? 'すばらしい！合格ラインにしっかり届いているよ！'
        : pct >= 60
          ? 'いい調子！間違えた問題を見直すとさらにパワーアップするよ！'
          : '最後までがんばったね！解説を読んでつぎにつなげよう！';

  return (
    <div className="stack-lg">
      <ConfettiBurst active={shouldCelebrate} seedKey="result" />

      <section className="result-hero">
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <MascotAvatar
            stage={celebration.levelInfo.stage}
            mood={shouldCelebrate ? 'party' : 'cheer'}
            size={84}
          />
        </div>
        <div
          style={{
            fontSize: '0.84rem',
            fontWeight: 700,
            color: '#475569',
            marginTop: '6px',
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

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '8px',
            flexWrap: 'wrap',
            marginTop: '10px',
          }}
        >
          <span className="level-pill">
            <Sparkles size={13} />
            <span>+{celebration.earnedXp} XP ゲット！</span>
          </span>
          {celebration.maxSessionCombo >= 2 && (
            <span className="streak-pill active">
              <Flame size={13} />
              <span>
                <RubyText text={`最大 ${celebration.maxSessionCombo}れんぞく！`} />
              </span>
            </span>
          )}
        </div>

        <p
          style={{
            margin: '12px 0 0',
            fontSize: '0.9rem',
            fontWeight: 700,
            color: '#1e293b',
          }}
        >
          <RubyText text={message} />
        </p>
      </section>

      {celebration.leveledUp && (
        <section className="celebration-card" aria-label="レベルアップ">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 900, fontSize: '1rem' }}>
            <Sparkles size={20} color="#d97706" />
            <span>
              レベルアップ！ Lv.{celebration.levelInfo.level} になったよ！
            </span>
          </div>
          <div style={{ fontSize: '0.86rem', fontWeight: 700 }}>
            <RubyText
              text={`今の称号：「${celebration.levelInfo.title}」（アイテム：${celebration.levelInfo.itemName}）`}
            />
          </div>
        </section>
      )}

      {newBadges.length > 0 && (
        <section className="celebration-card" aria-label="新しくゲットしたバッジ">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 900, fontSize: '0.96rem' }}>
            <Trophy size={19} color="#d97706" />
            <span>
              <RubyText text="新しいごほうびバッジをゲット！" />
            </span>
          </div>
          <div className="stack-sm" style={{ gap: '6px' }}>
            {newBadges.map((badge) => (
              <div key={badge.id} className="new-badge-row">
                <span style={{ fontSize: '1.5rem' }} aria-hidden="true">
                  {badge.emoji}
                </span>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#0f172a' }}>
                    <RubyText text={badge.name} />
                  </div>
                  <div style={{ fontSize: '0.76rem', color: '#475569', fontWeight: 600 }}>
                    <RubyText text={badge.description} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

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
