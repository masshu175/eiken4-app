import { useMemo, useState } from 'react';
import { BottomNav, type MainTab } from './components/BottomNav';
import { HomeView, type StartSessionRequest } from './components/HomeView';
import { QuizView, type QuizAnswerEntry } from './components/QuizView';
import { ResultView } from './components/ResultView';
import { StatsView } from './components/StatsView';
import { VocabView } from './components/VocabView';
import { RubyProvider } from './context/RubyContext';
import {
  ALL_QUESTIONS,
  buildMixSessionQuestions,
  buildPartSessionQuestions,
  buildSetSessionQuestions,
  buildWeakReviewQuestions,
} from './data';
import type { Question, QuizMode, StudyState } from './types/quiz';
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
    }
  | {
      kind: 'result';
      request: StartSessionRequest;
      entries: QuizAnswerEntry[];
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
  return buildPartSessionQuestions(req.mode, {
    count: req.count,
    prioritizeWeakOrUnanswered: req.prioritizeWeakOrUnanswered,
    questionStats: state.questionStats,
  });
}

export function App() {
  const [studyState, setStudyState] = useState<StudyState>(() => loadStudyState());
  const [screen, setScreen] = useState<AppScreen>({ kind: 'tab', tab: 'home' });

  const summary = useMemo(
    () => computeStudySummary(studyState, ALL_QUESTIONS),
    [studyState],
  );

  const updateState = (updater: (prev: StudyState) => StudyState) => {
    setStudyState((prev) => {
      const next = updater(prev);
      saveStudyState(next);
      return next;
    });
  };

  const handleStartSession = (req: StartSessionRequest) => {
    stopSpeech();
    const questions = buildQuestionsForRequest(req, studyState);
    if (questions.length === 0) return;

    setScreen({
      kind: 'quiz',
      sessionKey: Date.now(),
      request: req,
      questions,
    });
    window.scrollTo({ top: 0 });
  };

  const handleRecordAnswer = (question: Question, isCorrect: boolean) => {
    updateState((prev) => recordAttempt(prev, question, isCorrect));
  };

  const handleFinishSession = (
    req: StartSessionRequest,
    entries: QuizAnswerEntry[],
  ) => {
    stopSpeech();
    const correctCount = entries.filter((e) => e.isCorrect).length;
    const mode: QuizMode = req.mode;
    updateState((prev) =>
      recordSession(prev, mode, req.label, entries.length, correctCount),
    );
    setScreen({
      kind: 'result',
      request: req,
      entries,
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
      <div className="app-shell">
        <main className={`main-scroll ${showNav ? '' : 'no-nav'}`}>
          {screen.kind === 'tab' && screen.tab === 'home' && (
            <HomeView summary={summary} onStartSession={handleStartSession} />
          )}

          {screen.kind === 'tab' && screen.tab === 'stats' && (
            <StatsView
              state={studyState}
              summary={summary}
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
              onRecordAnswer={handleRecordAnswer}
              onFinishSession={(entries) =>
                handleFinishSession(screen.request, entries)
              }
              onAbort={() => handleSelectTab('home')}
            />
          )}

          {screen.kind === 'result' && (
            <ResultView
              sessionLabel={screen.request.label}
              entries={screen.entries}
              onRetry={() => handleStartSession(screen.request)}
              onGoHome={() => handleSelectTab('home')}
            />
          )}
        </main>

        {showNav && (
          <BottomNav activeTab={screen.tab} onSelect={handleSelectTab} />
        )}
      </div>
    </RubyProvider>
  );
}

export default App;
