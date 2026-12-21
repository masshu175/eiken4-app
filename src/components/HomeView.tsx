import { useState } from 'react';
import {
  BookOpenText,
  CheckCircle2,
  ChevronRight,
  Flame,
  Headphones,
  Layers,
  ListOrdered,
  MessageCircle,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useRuby } from '../context/RubyContext';
import { useSound } from '../context/SoundContext';
import { PARTS, QUESTION_SETS, type SetSessionScope } from '../data';
import type { PartId, PartInfo, QuestionSetBundle, QuizMode } from '../types/quiz';
import {
  BADGE_DEFINITIONS,
  getHomeMascotSpeech,
  type LevelInfo,
} from '../utils/motivation';
import { DAILY_GOAL_QUESTIONS, type StudySummary } from '../utils/stats';
import { MascotAvatar } from './MascotAvatar';
import { RubyText } from './RubyText';
import { StarStampBar } from './StarStampBar';

export interface StartSessionRequest {
  mode: QuizMode;
  label: string;
  count?: number;
  prioritizeWeakOrUnanswered?: boolean;
  setNumber?: number;
  setScope?: SetSessionScope;
}

interface HomeViewProps {
  summary: StudySummary;
  levelInfo: LevelInfo;
  unlockedBadgeIds: string[];
  onStartSession: (req: StartSessionRequest) => void;
  onOpenBadges: () => void;
}

function PartIcon({ partId, color }: { partId: PartId; color: string }) {
  const props = { size: 22, color };
  switch (partId) {
    case 'vocab':
      return <Sparkles {...props} />;
    case 'dialogue':
      return <MessageCircle {...props} />;
    case 'order':
      return <ListOrdered {...props} />;
    case 'reading':
      return <BookOpenText {...props} />;
    case 'listening':
      return <Headphones {...props} />;
  }
}

export function HomeView({
  summary,
  levelInfo,
  unlockedBadgeIds,
  onStartSession,
  onOpenBadges,
}: HomeViewProps) {
  const [selectedPart, setSelectedPart] = useState<PartInfo | null>(null);
  const [selectedSet, setSelectedSet] = useState<QuestionSetBundle | null>(null);
  const { showRuby, toggleRuby } = useRuby();
  const { soundEnabled, toggleSound } = useSound();

  const remainingForGoal = Math.max(0, DAILY_GOAL_QUESTIONS - summary.todayCount);
  const selectedPartSummary = selectedPart
    ? summary.partSummaries[selectedPart.id]
    : null;
  const selectedSetSummary = selectedSet
    ? summary.setSummaries[selectedSet.info.setNumber]
    : null;

  const mascotSpeech = getHomeMascotSpeech(summary, levelInfo);

  return (
    <div className="stack-md">
      <header className="home-header">
        <div className="brand-wrap">
          <div className="brand-badge">4級</div>
          <div>
            <h1 className="brand-title">
              <RubyText text="英検4級チャレンジ" />
            </h1>
            <p className="brand-sub">
              <RubyText text={`全${QUESTION_SETS.length}回・大問1〜4＋リスニング`} />
            </p>
          </div>
        </div>
        <div className="header-badges">
          <div
            className={`streak-pill ${summary.currentStreak > 0 ? 'active' : ''}`}
            title="連続学習日数"
          >
            <Flame size={15} />
            <span>
              <RubyText text={`${summary.currentStreak}日連続`} />
            </span>
          </div>
          <div className="header-toggles-row">
            <button
              type="button"
              className={`sound-toggle-btn ${soundEnabled ? 'active' : ''}`}
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? '効果音オン' : '効果音オフ'}
              title={soundEnabled ? '効果音 ON' : '効果音 OFF'}
            >
              {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            </button>
            <button
              type="button"
              className={`ruby-toggle-btn ${showRuby ? 'active' : ''}`}
              onClick={toggleRuby}
              aria-pressed={showRuby}
              title="フリガナの表示を切り替えます"
            >
              <span>ふりがな {showRuby ? 'ON' : 'OFF'}</span>
            </button>
          </div>
        </div>
      </header>

      <section className="mascot-card" aria-label="おうえんキャラ ふくまる">
        <div className="mascot-top">
          <MascotAvatar
            stage={levelInfo.stage}
            mood={summary.todayCount >= DAILY_GOAL_QUESTIONS ? 'happy' : 'normal'}
            size={72}
          />
          <div className="mascot-meta">
            <div className="level-row">
              <span className="level-pill">Lv.{levelInfo.level}</span>
              <span className="title-badge">
                <RubyText text={levelInfo.title} />
              </span>
            </div>
            <div
              className="xp-bar-track"
              role="progressbar"
              aria-valuenow={levelInfo.progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="xp-bar-fill"
                style={{ width: `${levelInfo.progressPct}%` }}
              />
            </div>
            <div className="xp-caption">
              <span>
                <RubyText text={`アイテム：${levelInfo.itemName}`} />
              </span>
              <span>あと {levelInfo.remainingXp} XP</span>
            </div>
          </div>
        </div>
        <div className="speech-bubble">
          <RubyText text={mascotSpeech} />
        </div>
      </section>

      <section className="hero-goal-card" aria-label="今日の学習目標">
        <div className="hero-top">
          <div>
            <div className="hero-label">
              <Target size={15} />
              <span>
                <RubyText text="きょうのスター目標（1日10問）" />
              </span>
            </div>
            <div className="hero-count">
              {summary.todayCount} <span>/ {DAILY_GOAL_QUESTIONS} 問</span>
            </div>
          </div>
          <div className="hero-accuracy-chip">
            <small>
              <RubyText text="総合正答率" />
            </small>
            <strong>
              {summary.overallAccuracy !== null ? `${summary.overallAccuracy}%` : '--'}
            </strong>
          </div>
        </div>

        <StarStampBar todayCount={summary.todayCount} />

        <p className="hero-hint">
          <RubyText
            text={
              remainingForGoal === 0
                ? 'きょうの星ぜんぶクリア！すごいぞ！もっとチャレンジしよう！'
                : `あと ${remainingForGoal} 問で星がぜんぶ光るよ！スキマ時間でやってみよう。`
            }
          />
        </p>
      </section>

      <button
        type="button"
        className="badge-shortcut-btn"
        onClick={onOpenBadges}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          <Trophy size={18} color="#d97706" />
          <span>
            <RubyText
              text={`ごほうびバッジ ${unlockedBadgeIds.length} / ${BADGE_DEFINITIONS.length} こゲット！`}
            />
          </span>
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '2px', fontSize: '0.78rem' }}>
          <span>みる</span>
          <ChevronRight size={16} />
        </span>
      </button>

      <section
        className={`quick-actions-grid ${
          summary.weakQuestionCount > 0 ? 'two-col' : ''
        }`}
      >
        <button
          type="button"
          className="btn btn-primary"
          onClick={() =>
            onStartSession({
              mode: 'mix',
              label: 'おまかせ5問ミックス',
              count: 5,
            })
          }
        >
          <Sparkles size={19} />
          <span>おまかせ5問ミックス</span>
        </button>

        {summary.weakQuestionCount > 0 && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() =>
              onStartSession({
                mode: 'review',
                label: 'にがて復習モード',
                count: 10,
              })
            }
          >
            <RotateCcw size={18} />
            <span>
              <RubyText text={`にがて復習（${summary.weakQuestionCount}）`} />
            </span>
          </button>
        )}
      </section>

      <div className="section-heading">
        <span>
          <RubyText text={`回別チャレンジ（全${QUESTION_SETS.length}回）`} />
        </span>
        <small>
          <RubyText text="本番形式でまとめて解く" />
        </small>
      </div>

      <section className="set-grid" aria-label="回別一覧">
        {QUESTION_SETS.map((bundle) => {
          const stat = summary.setSummaries[bundle.info.setNumber];
          const total = stat?.totalQuestions ?? 0;
          const attempted = stat?.attemptedUnique ?? 0;
          const progressPct = total > 0 ? Math.round((attempted / total) * 100) : 0;

          return (
            <button
              key={bundle.info.setNumber}
              type="button"
              className="set-card"
              onClick={() => setSelectedSet(bundle)}
            >
              <div className="set-card-head">
                <span className="set-badge">
                  <Layers size={13} />
                  {bundle.info.title}
                </span>
                <span className="set-acc">
                  {stat?.accuracy !== null && stat?.accuracy !== undefined
                    ? `${stat.accuracy}%`
                    : '--'}
                </span>
              </div>
              <p className="set-subtitle">
                <RubyText text={bundle.info.subtitle} />
              </p>
              <div className="mini-progress-track">
                <div
                  className="mini-progress-fill"
                  style={{
                    width: `${progressPct}%`,
                    backgroundColor: '#2563eb',
                  }}
                />
              </div>
              <div className="set-foot">
                <span>
                  <RubyText text={`挑戦 ${attempted}/${total}問`} />
                </span>
                <ChevronRight size={15} color="#94a3b8" />
              </div>
            </button>
          );
        })}
      </section>

      <div className="section-heading">
        <span>パート別トレーニング</span>
        <small>
          <RubyText text="にがてなパートを集中対策" />
        </small>
      </div>

      <section className="stack-sm" aria-label="パート一覧">
        {PARTS.map((part) => {
          const stat = summary.partSummaries[part.id];
          const progressPct =
            stat.totalQuestions > 0
              ? Math.round((stat.attemptedUnique / stat.totalQuestions) * 100)
              : 0;

          return (
            <button
              key={part.id}
              type="button"
              className="part-card"
              onClick={() => setSelectedPart(part)}
            >
              <div className="part-card-top">
                <div
                  className="part-icon-box"
                  style={{ backgroundColor: part.softBg }}
                >
                  <PartIcon partId={part.id} color={part.accentColor} />
                </div>
                <div className="part-info">
                  <h2 className="part-title">
                    <RubyText text={part.label} />
                  </h2>
                  <p className="part-subtitle">
                    <RubyText text={`${part.subtitle}（全${stat.totalQuestions}問）`} />
                  </p>
                </div>
                <ChevronRight size={20} color="#94a3b8" />
              </div>

              <p className="part-desc">
                <RubyText text={part.description} />
              </p>

              <div className="part-meta-row">
                <span>
                  <RubyText text={`挑戦 ${stat.attemptedUnique}/${stat.totalQuestions}問`} />
                </span>
                <div className="mini-progress-track">
                  <div
                    className="mini-progress-fill"
                    style={{
                      width: `${progressPct}%`,
                      backgroundColor: part.accentColor,
                    }}
                  />
                </div>
                <span>
                  <RubyText
                    text={`正答率 ${stat.accuracy !== null ? `${stat.accuracy}%` : '--'}`}
                  />
                </span>
              </div>
            </button>
          );
        })}
      </section>

      {selectedSet && selectedSetSummary && (
        <div
          className="sheet-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="set-sheet-title"
          onClick={() => setSelectedSet(null)}
        >
          <div className="sheet-panel stack-md" onClick={(e) => e.stopPropagation()}>
            <div className="home-header">
              <div className="brand-wrap">
                <div
                  className="part-icon-box"
                  style={{ backgroundColor: '#eff6ff', color: '#2563eb' }}
                >
                  <Layers size={22} />
                </div>
                <div>
                  <h2 id="set-sheet-title" className="part-title">
                    {selectedSet.info.title} チャレンジ
                  </h2>
                  <p className="part-subtitle">
                    <RubyText text={selectedSet.info.subtitle} />
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="icon-circle-btn"
                aria-label="閉じる"
                onClick={() => setSelectedSet(null)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="stack-sm">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  const bundle = selectedSet;
                  setSelectedSet(null);
                  onStartSession({
                    mode: 'set',
                    setNumber: bundle.info.setNumber,
                    setScope: 'all',
                    label: `${bundle.info.title}・全問（${selectedSetSummary.totalQuestions}問）`,
                  });
                }}
              >
                <CheckCircle2 size={18} />
                <span>
                  <RubyText
                    text={`全問チャレンジ（大問1〜4＋リスニング・${selectedSetSummary.totalQuestions}問）`}
                  />
                </span>
              </button>

              {selectedSetSummary.weakOrUnansweredCount > 0 &&
                selectedSetSummary.weakOrUnansweredCount <
                  selectedSetSummary.totalQuestions && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      const bundle = selectedSet;
                      setSelectedSet(null);
                      onStartSession({
                        mode: 'set',
                        setNumber: bundle.info.setNumber,
                        setScope: 'weak_or_unanswered',
                        label: `${bundle.info.title}・未解答とにがて`,
                      });
                    }}
                  >
                    <RotateCcw size={17} />
                    <span>
                      <RubyText
                        text={`未解答・にがて問題だけ（残り${selectedSetSummary.weakOrUnansweredCount}問）`}
                      />
                    </span>
                  </button>
                )}

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  const bundle = selectedSet;
                  setSelectedSet(null);
                  onStartSession({
                    mode: 'set',
                    setNumber: bundle.info.setNumber,
                    setScope: 'reading_only',
                    label: `${bundle.info.title}・リーディング（${selectedSetSummary.readingCount}問）`,
                  });
                }}
              >
                <BookOpenText size={18} />
                <span>
                  リーディングのみ（大問1〜4・{selectedSetSummary.readingCount}問）
                </span>
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  const bundle = selectedSet;
                  setSelectedSet(null);
                  onStartSession({
                    mode: 'set',
                    setNumber: bundle.info.setNumber,
                    setScope: 'listening_only',
                    label: `${bundle.info.title}・リスニング（${selectedSetSummary.listeningCount}問）`,
                  });
                }}
              >
                <Headphones size={18} />
                <span>
                  リスニングのみ（{selectedSetSummary.listeningCount}問）
                </span>
              </button>

              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setSelectedSet(null)}
              >
                キャンセル
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedPart && selectedPartSummary && (
        <div
          className="sheet-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="part-sheet-title"
          onClick={() => setSelectedPart(null)}
        >
          <div className="sheet-panel stack-md" onClick={(e) => e.stopPropagation()}>
            <div className="home-header">
              <div className="brand-wrap">
                <div
                  className="part-icon-box"
                  style={{ backgroundColor: selectedPart.softBg }}
                >
                  <PartIcon
                    partId={selectedPart.id}
                    color={selectedPart.accentColor}
                  />
                </div>
                <div>
                  <h2 id="part-sheet-title" className="part-title">
                    <RubyText text={selectedPart.label} />
                  </h2>
                  <p className="part-subtitle">
                    <RubyText
                      text={`${selectedPart.subtitle}（全${selectedPartSummary.totalQuestions}問）`}
                    />
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="icon-circle-btn"
                aria-label="閉じる"
                onClick={() => setSelectedPart(null)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="stack-sm">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  const part = selectedPart;
                  setSelectedPart(null);
                  onStartSession({
                    mode: part.id,
                    label: `${part.shortLabel}（5問）`,
                    count: 5,
                    prioritizeWeakOrUnanswered: true,
                  });
                }}
              >
                <Sparkles size={18} />
                <span>
                  <RubyText text="サクッと5問チャレンジ（未解答・にがて優先）" />
                </span>
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  const part = selectedPart;
                  setSelectedPart(null);
                  onStartSession({
                    mode: part.id,
                    label: `${part.shortLabel}（10問）`,
                    count: 10,
                    prioritizeWeakOrUnanswered: true,
                  });
                }}
              >
                <Target size={18} />
                <span>
                  <RubyText text="しっかり10問チャレンジ（未解答・にがて優先）" />
                </span>
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  const part = selectedPart;
                  setSelectedPart(null);
                  onStartSession({
                    mode: part.id,
                    label: `${part.shortLabel}（全${selectedPartSummary.totalQuestions}問）`,
                    prioritizeWeakOrUnanswered: false,
                  });
                }}
              >
                <CheckCircle2 size={18} />
                <span>
                  <RubyText text={`全${selectedPartSummary.totalQuestions}問まとめて挑戦`} />
                </span>
              </button>

              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setSelectedPart(null)}
              >
                キャンセル
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
