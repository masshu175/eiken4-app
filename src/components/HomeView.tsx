import { useState } from 'react';
import {
  BookOpenText,
  CheckCircle2,
  ChevronRight,
  Flame,
  Headphones,
  ListOrdered,
  MessageCircle,
  RotateCcw,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { PARTS } from '../data';
import type { PartId, PartInfo } from '../types/quiz';
import { DAILY_GOAL_QUESTIONS, type StudySummary } from '../utils/stats';

export interface StartSessionRequest {
  mode: PartId | 'mix' | 'review';
  label: string;
  count?: number;
  prioritizeWeakOrUnanswered?: boolean;
}

interface HomeViewProps {
  summary: StudySummary;
  onStartSession: (req: StartSessionRequest) => void;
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

export function HomeView({ summary, onStartSession }: HomeViewProps) {
  const [selectedPart, setSelectedPart] = useState<PartInfo | null>(null);

  const remainingForGoal = Math.max(0, DAILY_GOAL_QUESTIONS - summary.todayCount);
  const selectedPartSummary = selectedPart
    ? summary.partSummaries[selectedPart.id]
    : null;

  return (
    <div className="stack-md">
      <header className="home-header">
        <div className="brand-wrap">
          <div className="brand-badge">4級</div>
          <div>
            <h1 className="brand-title">英検4級チャレンジ</h1>
            <p className="brand-sub">大問1〜4＋リスニング対策</p>
          </div>
        </div>
        <div
          className={`streak-pill ${summary.currentStreak > 0 ? 'active' : ''}`}
          title="連続学習日数"
        >
          <Flame size={16} />
          <span>{summary.currentStreak}日連続</span>
        </div>
      </header>

      <section className="hero-goal-card" aria-label="今日の学習目標">
        <div className="hero-top">
          <div>
            <div className="hero-label">
              <Target size={15} />
              <span>今日の目標（1日10問）</span>
            </div>
            <div className="hero-count">
              {summary.todayCount} <span>/ {DAILY_GOAL_QUESTIONS} 問</span>
            </div>
          </div>
          <div className="hero-accuracy-chip">
            <small>総合正答率</small>
            <strong>
              {summary.overallAccuracy !== null ? `${summary.overallAccuracy}%` : '--'}
            </strong>
          </div>
        </div>
        <div className="progress-track" role="progressbar" aria-valuenow={summary.todayGoalProgress} aria-valuemin={0} aria-valuemax={100}>
          <div
            className="progress-fill"
            style={{ width: `${summary.todayGoalProgress}%` }}
          />
        </div>
        <p className="hero-hint">
          {remainingForGoal === 0
            ? '今日の目標クリア！この調子でどんどん解いてみよう！'
            : `目標まであと ${remainingForGoal} 問！スキマ時間でチャレンジしよう。`}
        </p>
      </section>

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
            <span>にがて復習（{summary.weakQuestionCount}）</span>
          </button>
        )}
      </section>

      <div className="section-heading">
        <span>パート別トレーニング</span>
        <small>タップして出題数を選ぶ</small>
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
                  <h2 className="part-title">{part.label}</h2>
                  <p className="part-subtitle">{part.subtitle}</p>
                </div>
                <ChevronRight size={20} color="#94a3b8" />
              </div>

              <p className="part-desc">{part.description}</p>

              <div className="part-meta-row">
                <span>
                  挑戦 {stat.attemptedUnique}/{stat.totalQuestions}問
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
                  正答率 {stat.accuracy !== null ? `${stat.accuracy}%` : '--'}
                </span>
              </div>
            </button>
          );
        })}
      </section>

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
                    {selectedPart.label}
                  </h2>
                  <p className="part-subtitle">{selectedPart.subtitle}</p>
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
                <span>サクッと5問チャレンジ（未解答・にがて優先）</span>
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
                <span>全{selectedPartSummary.totalQuestions}問まとめて挑戦</span>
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
