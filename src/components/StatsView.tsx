import { useState } from 'react';
import {
  Award,
  Calendar,
  Flame,
  Headphones,
  Layers,
  Trash2,
  Trophy,
} from 'lucide-react';
import { LISTENING_MOCKS, PARTS, QUESTION_SETS } from '../data';
import type { StudyState } from '../types/quiz';
import { BADGE_DEFINITIONS, type LevelInfo } from '../utils/motivation';
import type { StudySummary } from '../utils/stats';
import { BadgeGrid } from './BadgeGrid';
import { MascotAvatar } from './MascotAvatar';
import { RubyText } from './RubyText';

interface StatsViewProps {
  state: StudyState;
  summary: StudySummary;
  levelInfo: LevelInfo;
  unlockedBadgeIds: string[];
  onResetAll: () => void;
}

export function StatsView({
  state,
  summary,
  levelInfo,
  unlockedBadgeIds,
  onResetAll,
}: StatsViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const maxDailyCount = Math.max(
    5,
    ...summary.last7Days.map((item) => item.count),
  );

  return (
    <div className="stack-md">
      <header className="home-header">
        <div>
          <h1 className="brand-title">
            <RubyText text="学習のきろく・ごほうび" />
          </h1>
          <p className="brand-sub">毎日のつみかさねとバッジをチェックしよう</p>
        </div>
      </header>

      <section className="mascot-card" aria-label="ふくまるの成長">
        <div className="mascot-top">
          <MascotAvatar stage={levelInfo.stage} mood="happy" size={68} />
          <div className="mascot-meta">
            <div className="level-row">
              <span className="level-pill">Lv.{levelInfo.level}</span>
              <span className="title-badge">
                <RubyText text={levelInfo.title} />
              </span>
            </div>
            <div className="xp-bar-track">
              <div
                className="xp-bar-fill"
                style={{ width: `${levelInfo.progressPct}%` }}
              />
            </div>
            <div className="xp-caption">
              <span>合計 {levelInfo.totalXp} XP</span>
              <span>つぎまであと {levelInfo.remainingXp} XP</span>
            </div>
          </div>
        </div>
      </section>

      <section className="card stack-sm">
        <div className="section-heading" style={{ marginTop: 0 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Trophy size={16} color="#d97706" />
            <span>ごほうびバッジ</span>
          </span>
          <small>
            {unlockedBadgeIds.length} / {BADGE_DEFINITIONS.length}
          </small>
        </div>
        <BadgeGrid unlockedBadgeIds={unlockedBadgeIds} />
      </section>

      <section className="stat-grid-3" aria-label="学習サマリー">
        <div className="stat-mini-card">
          <small>
            <RubyText text="総合正答率" />
          </small>
          <strong style={{ color: '#2563eb' }}>
            {summary.overallAccuracy !== null ? `${summary.overallAccuracy}%` : '--'}
          </strong>
        </div>
        <div className="stat-mini-card">
          <small>
            <RubyText text="解いた問題数" />
          </small>
          <strong>{summary.totalAttempts}問</strong>
        </div>
        <div className="stat-mini-card">
          <small>
            <RubyText text="連続学習" />
          </small>
          <strong style={{ color: '#ea580c' }}>{summary.currentStreak}日</strong>
        </div>
      </section>

      <section
        className="card"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: '#fff7ed',
              color: '#ea580c',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <Flame size={22} />
          </div>
          <div>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#64748b' }}>
              <RubyText text="最長連続記録" />
            </div>
            <div style={{ fontSize: '1.05rem', fontWeight: 900 }}>
              <RubyText text={`${summary.longestStreak} 日連続`} />
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748b' }}>
            <RubyText text="最大コンボ" />
          </div>
          <div style={{ fontSize: '1rem', fontWeight: 800, color: '#ea580c' }}>
            {state.bestCombo ?? 0} れんぞく
          </div>
        </div>
      </section>

      <section className="card">
        <div className="section-heading" style={{ marginTop: 0 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Calendar size={16} color="#2563eb" />
            <RubyText text="直近7日間の学習数" />
          </span>
          <small>問数</small>
        </div>

        <div className="bar-chart" role="img" aria-label="直近7日間の解答数グラフ">
          {summary.last7Days.map((item) => {
            const heightPct =
              item.count > 0
                ? Math.max(12, Math.round((item.count / maxDailyCount) * 100))
                : 6;
            return (
              <div key={item.dateKey} className="bar-col">
                <span className="bar-count">{item.count > 0 ? item.count : ''}</span>
                <div className="bar-track">
                  <div
                    className={`bar-fill ${item.isToday ? 'today' : ''}`}
                    style={{ height: `${heightPct}%` }}
                  />
                </div>
                <span className="bar-label">{item.isToday ? '今日' : item.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="card stack-sm">
        <div className="section-heading" style={{ marginTop: 0 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Headphones size={16} color="#7c3aed" />
            <RubyText text="リスニング本番模試の進捗・正答率" />
          </span>
        </div>

        {LISTENING_MOCKS.map((mock) => {
          const stat = summary.listeningMockSummaries[mock.mockNumber];
          const total = stat?.totalQuestions ?? mock.questions.length;
          const attempted = stat?.attemptedUnique ?? 0;
          const progressPct = total > 0 ? Math.round((attempted / total) * 100) : 0;
          return (
            <div key={mock.mockNumber} style={{ paddingTop: '6px' }}>
              <div
                className="part-meta-row"
                style={{ marginBottom: '5px', color: '#0f172a' }}
              >
                <span>
                  <RubyText text={mock.title} />
                </span>
                <span>
                  <RubyText
                    text={`挑戦 ${attempted}/${total}問 ・ 正答率 ${
                      stat?.accuracy !== null && stat?.accuracy !== undefined
                        ? `${stat.accuracy}%`
                        : '--'
                    }`}
                  />
                </span>
              </div>
              <div className="mini-progress-track" style={{ height: '9px' }}>
                <div
                  className="mini-progress-fill"
                  style={{
                    width: `${progressPct}%`,
                    backgroundColor: '#8b5cf6',
                  }}
                />
              </div>
            </div>
          );
        })}
      </section>

      <section className="card stack-sm">
        <div className="section-heading" style={{ marginTop: 0 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Layers size={16} color="#2563eb" />
            <RubyText text="回別の進捗・正答率" />
          </span>
        </div>

        {QUESTION_SETS.map((bundle) => {
          const stat = summary.setSummaries[bundle.info.setNumber];
          const total = stat?.totalQuestions ?? 0;
          const attempted = stat?.attemptedUnique ?? 0;
          const progressPct = total > 0 ? Math.round((attempted / total) * 100) : 0;
          return (
            <div key={bundle.info.setNumber} style={{ paddingTop: '6px' }}>
              <div
                className="part-meta-row"
                style={{ marginBottom: '5px', color: '#0f172a' }}
              >
                <span>{bundle.info.title}</span>
                <span>
                  <RubyText
                    text={`挑戦 ${attempted}/${total}問 ・ 正答率 ${
                      stat?.accuracy !== null && stat?.accuracy !== undefined
                        ? `${stat.accuracy}%`
                        : '--'
                    }`}
                  />
                </span>
              </div>
              <div className="mini-progress-track" style={{ height: '9px' }}>
                <div
                  className="mini-progress-fill"
                  style={{
                    width: `${progressPct}%`,
                    backgroundColor: '#2563eb',
                  }}
                />
              </div>
            </div>
          );
        })}
      </section>

      <section className="card stack-sm">
        <div className="section-heading" style={{ marginTop: 0 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Award size={16} color="#2563eb" />
            <RubyText text="パート別の正答率・進捗" />
          </span>
        </div>

        {PARTS.map((part) => {
          const stat = summary.partSummaries[part.id];
          const progressPct =
            stat.totalQuestions > 0
              ? Math.round((stat.attemptedUnique / stat.totalQuestions) * 100)
              : 0;
          return (
            <div key={part.id} style={{ paddingTop: '6px' }}>
              <div
                className="part-meta-row"
                style={{ marginBottom: '5px', color: '#0f172a' }}
              >
                <span>
                  <RubyText text={part.shortLabel} />
                </span>
                <span>
                  <RubyText
                    text={`挑戦 ${stat.attemptedUnique}/${stat.totalQuestions}問 ・ 正答率 ${
                      stat.accuracy !== null ? `${stat.accuracy}%` : '--'
                    }`}
                  />
                </span>
              </div>
              <div className="mini-progress-track" style={{ height: '9px' }}>
                <div
                  className="mini-progress-fill"
                  style={{
                    width: `${progressPct}%`,
                    backgroundColor: part.accentColor,
                  }}
                />
              </div>
            </div>
          );
        })}
      </section>

      <section className="card stack-sm">
        <div className="section-heading" style={{ marginTop: 0 }}>
          <span>
            <RubyText text="最近のチャレンジ履歴" />
          </span>
          <small>
            <RubyText text={`${state.sessions.length}件`} />
          </small>
        </div>

        {state.sessions.length === 0 ? (
          <p style={{ margin: 0, fontSize: '0.86rem', color: '#64748b' }}>
            <RubyText text="まだ完了したチャレンジがありません。ホームから問題を解いてみよう！" />
          </p>
        ) : (
          <div className="stack-sm">
            {state.sessions.slice(0, 10).map((session) => {
              const rate =
                session.totalCount > 0
                  ? Math.round((session.correctCount / session.totalCount) * 100)
                  : 0;
              return (
                <div
                  key={session.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 12px',
                    background: '#f8fafc',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 800 }}>
                      <RubyText text={session.label} />
                    </div>
                    <div
                      style={{
                        fontSize: '0.75rem',
                        color: '#64748b',
                        fontWeight: 600,
                      }}
                    >
                      {session.dateKey}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div
                      style={{
                        fontSize: '0.92rem',
                        fontWeight: 800,
                        color: '#2563eb',
                      }}
                    >
                      {session.correctCount}/{session.totalCount}問
                    </div>
                    <div
                      style={{
                        fontSize: '0.74rem',
                        color: '#475569',
                        fontWeight: 700,
                      }}
                    >
                      {rate}%
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section className="card stack-sm">
        {!confirmReset ? (
          <button
            type="button"
            className="btn btn-danger-outline"
            onClick={() => setConfirmReset(true)}
          >
            <Trash2 size={17} />
            <span>
              <RubyText text="学習データをリセットする" />
            </span>
          </button>
        ) : (
          <div className="stack-sm">
            <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#991b1b' }}>
              <RubyText text="これまでの解答数・連続日数・履歴がすべて消去されます。よろしいですか？" />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="button"
                className="btn btn-ghost"
                style={{ flex: 1 }}
                onClick={() => setConfirmReset(false)}
              >
                やめる
              </button>
              <button
                type="button"
                className="btn btn-danger-outline"
                style={{ flex: 1 }}
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
              >
                <RubyText text="リセット確定" />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
