import { useMemo, useState } from 'react';
import { BottomNav, type MainTab } from './components/BottomNav';
import { HomeView, type StartSessionRequest } from './components/HomeView';
import { QuizView, type QuizAnswerEntry } from './components/QuizView';
import { ResultView, type SessionCelebration } from './components/ResultView';
import { StatsView } from './components/StatsView';
import { VocabView } from './components/VocabView';
import { RubyProvider } from './context/RubyContext';
import { SoundProvider } from './context/SoundContext';
import {
  ALL_QUESTIONS,
  buildListeningMockQuestions,
  buildListeningSubTypeQuestions,
  buildMixSessionQuestions,
  buildPartSessionQuestions,
  buildSetSessionQuestions,
  buildWeakReviewQuestions,
} from './data';
import type { Question, QuizMode, StudyState } from './types/quiz';
import {
  calcSessionBonusXp,
  evaluateUnlockedBadgeIds,
  getEffectiveXp,
  getLevelInfo,
} from './utils/motivation';
import { computeStudySummary, recordAttempt, recordSession } from './utils/stats';
import { stopSpeech } from './utils/speech';
import { loadStudyState, resetStudyState, saveStudyState } from './utils/storage';

type AppScreen =
  | { kind: 'tab'; tab: MainTab }
  | {
      kind: 'quiz';
      sessionKey: number;
      request: StartSessionRequest;
      questions: Question[];
      startLevel: number;
      startBadgeIds: string[];
      startXp: number;
    }
  | {
      kind: 'result';
      request: StartSessionRequest;
      entries: QuizAnswerEntry[];
      celebration: SessionCelebration;
    };

function buildQuestionsForRequest(
  req: StartSessionRequest,
  state: StudyState,
): Question[] {
  if (req.mode === 'mix') {
    return buildMixSessionQuestions(req.count ?? 5, state.questionStats);
  }
  if (req.mode === 'review') {
    return buildWeakReviewQuestions(state.questionStats, req.count ?? 10);
  }
  if (req.mode === 'set') {
    return buildSetSessionQuestions(req.setNumber ?? 1, {
      scope: req.setScope ?? 'all',
      questionStats: state.questionStats,
    });
  }
  if (req.mode === 'listening_mock') {
    return buildListeningMockQuestions(req.listeningMockNumber ?? 1, {
      scope: req.listeningMockScope ?? 'all',
      questionStats: state.questionStats,
    });
  }
  if (req.mode === 'listening_sub') {
    return buildListeningSubTypeQuestions(req.listeningSubType ?? 'response', {
      count: req.count,
      prioritizeWeakOrUnanswered: req.prioritizeWeakOrUnanswered ?? true,
      questionStats: state.questionStats,
    });
  }
  return buildPartSessionQuestions(req.mode, {
    count: req.count,
    prioritizeWeakOrUnanswered: req.prioritizeWeakOrUnanswered,
    questionStats: state.questionStats,
  });
}

function hydrateInitialStudyState(): StudyState {
  const loaded = loadStudyState();
  const summary = computeStudySummary(loaded, ALL_QUESTIONS);
  const effectiveXp = getEffectiveXp(loaded, summary);
  const hydrated: StudyState = {
    ...loaded,
    xp: effectiveXp,
  };
  const unlockedBadgeIds = evaluateUnlockedBadgeIds(hydrated, summary);
  return {
    ...hydrated,
    unlockedBadgeIds,
  };
}

export function App() {
  const [studyState, setStudyState] = useState<StudyState>(hydrateInitialStudyState);
  const [screen, setScreen] = useState<AppScreen>({ kind: 'tab', tab: 'home' });

  const summary = useMemo(
    () => computeStudySummary(studyState, ALL_QUESTIONS),
    [studyState],
  );

  const levelInfo = useMemo(
    () => getLevelInfo(getEffectiveXp(studyState, summary)),
    [studyState, summary],
  );

  const unlockedBadgeIds = useMemo(
    () => evaluateUnlockedBadgeIds(studyState, summary),
    [studyState, summary],
  );

  const handleStartSession = (req: StartSessionRequest) => {
    stopSpeech();
    const questions = buildQuestionsForRequest(req, studyState);
    if (questions.length === 0) return;

    const currentXp = getEffectiveXp(studyState, summary);
    setScreen({
      kind: 'quiz',
      sessionKey: Date.now(),
      request: req,
      questions,
      startLevel: getLevelInfo(currentXp).level,
      startBadgeIds: unlockedBadgeIds,
      startXp: currentXp,
    });
    window.scrollTo({ top: 0 });
  };

  const handleRecordAnswer = (question: Question, isCorrect: boolean) => {
    setStudyState((prev) => {
      const nextRaw = recordAttempt(prev, question, isCorrect);
      const nextSummary = computeStudySummary(nextRaw, ALL_QUESTIONS);
      const next: StudyState = {
        ...nextRaw,
        unlockedBadgeIds: evaluateUnlockedBadgeIds(nextRaw, nextSummary),
      };
      saveStudyState(next);
      return next;
    });
  };

  const handleFinishSession = (
    quizScreen: Extract<AppScreen, { kind: 'quiz' }>,
    entries: QuizAnswerEntry[],
  ) => {
    stopSpeech();
    const correctCount = entries.filter((e) => e.isCorrect).length;
    const mode: QuizMode = quizScreen.request.mode;

    const nextRaw = recordSession(
      studyState,
      mode,
      quizScreen.request.label,
      entries.length,
      correctCount,
    );
    const nextSummary = computeStudySummary(nextRaw, ALL_QUESTIONS);
    const nextUnlocked = evaluateUnlockedBadgeIds(nextRaw, nextSummary);
    const nextState: StudyState = {
      ...nextRaw,
      unlockedBadgeIds: nextUnlocked,
    };

    setStudyState(nextState);
    saveStudyState(nextState);

    const endXp = getEffectiveXp(nextState, nextSummary);
    const endLevelInfo = getLevelInfo(endXp);
    const startBadgeSet = new Set(quizScreen.startBadgeIds);
    const newlyUnlockedBadgeIds = nextUnlocked.filter(
      (id) => !startBadgeSet.has(id),
    );

    let maxSessionCombo = 0;
    let runningCombo = 0;
    for (const entry of entries) {
      if (entry.isCorrect) {
        runningCombo += 1;
        if (runningCombo > maxSessionCombo) maxSessionCombo = runningCombo;
      } else {
        runningCombo = 0;
      }
    }

    const celebration: SessionCelebration = {
      earnedXp: Math.max(0, endXp - quizScreen.startXp),
      bonusXp: calcSessionBonusXp(entries.length, correctCount),
      leveledUp: endLevelInfo.level > quizScreen.startLevel,
      levelInfo: endLevelInfo,
      newlyUnlockedBadgeIds,
      maxSessionCombo,
    };

    setScreen({
      kind: 'result',
      request: quizScreen.request,
      entries,
      celebration,
    });
    window.scrollTo({ top: 0 });
  };

  const handleSelectTab = (tab: MainTab) => {
    stopSpeech();
    setScreen({ kind: 'tab', tab });
    window.scrollTo({ top: 0 });
  };

  const handleResetAll = () => {
    stopSpeech();
    setStudyState(resetStudyState());
  };

  const showNav = screen.kind === 'tab';

  return (
    <RubyProvider>
      <SoundProvider>
        <div className="app-shell">
          <main className={`main-scroll ${showNav ? '' : 'no-nav'}`}>
            {screen.kind === 'tab' && screen.tab === 'home' && (
              <HomeView
                summary={summary}
                levelInfo={levelInfo}
                unlockedBadgeIds={unlockedBadgeIds}
                onStartSession={handleStartSession}
                onOpenBadges={() => handleSelectTab('stats')}
              />
            )}

            {screen.kind === 'tab' && screen.tab === 'stats' && (
              <StatsView
                state={studyState}
                summary={summary}
                levelInfo={levelInfo}
                unlockedBadgeIds={unlockedBadgeIds}
                onResetAll={handleResetAll}
              />
            )}

            {screen.kind === 'tab' && screen.tab === 'vocab' && (
              <VocabView state={studyState} />
            )}

            {screen.kind === 'quiz' && (
              <QuizView
                key={screen.sessionKey}
                sessionLabel={screen.request.label}
                questions={screen.questions}
                mascotStage={levelInfo.stage}
                onRecordAnswer={handleRecordAnswer}
                onFinishSession={(entries) =>
                  handleFinishSession(screen, entries)
                }
                onAbort={() => handleSelectTab('home')}
              />
            )}

            {screen.kind === 'result' && (
              <ResultView
                sessionLabel={screen.request.label}
                entries={screen.entries}
                celebration={screen.celebration}
                onRetry={() => handleStartSession(screen.request)}
                onGoHome={() => handleSelectTab('home')}
              />
            )}
          </main>

          {showNav && (
            <BottomNav activeTab={screen.tab} onSelect={handleSelectTab} />
          )}
        </div>
      </SoundProvider>
    </RubyProvider>
  );
}

export default App;
