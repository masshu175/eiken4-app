import { useState } from 'react';
import { CheckCircle2, Flame, Volume2, VolumeX, X, XCircle } from 'lucide-react';
import { useRuby } from '../context/RubyContext';
import { useSound } from '../context/SoundContext';
import { getPassageById, PART_MAP } from '../data';
import type { Question } from '../types/quiz';
import { calcAttemptXp, type MascotStage } from '../utils/motivation';
import { playCorrectSound, playWrongSound } from '../utils/sound';
import { stopSpeech } from '../utils/speech';
import { ConfettiBurst } from './ConfettiBurst';
import { ExplanationCard } from './ExplanationCard';
import { ListeningPlayer } from './ListeningPlayer';
import { OrderQuestion } from './OrderQuestion';
import { ReadingPassageCard } from './ReadingPassageCard';
import { RubyText } from './RubyText';

export interface QuizAnswerEntry {
  question: Question;
  isCorrect: boolean;
}

interface QuizViewProps {
  sessionLabel: string;
  questions: Question[];
  mascotStage: MascotStage;
  onRecordAnswer: (question: Question, isCorrect: boolean) => void;
  onFinishSession: (entries: QuizAnswerEntry[]) => void;
  onAbort: () => void;
}

function renderPromptWithBlank(prompt: string) {
  const parts = prompt.split('(   )');
  if (parts.length === 1) return prompt;

  return parts.map((segment, index) => (
    <span key={index}>
      {segment}
      {index < parts.length - 1 && <span className="blank-badge">(　　)</span>}
    </span>
  ));
}

export function QuizView({
  sessionLabel,
  questions,
  mascotStage,
  onRecordAnswer,
  onFinishSession,
  onAbort,
}: QuizViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [orderCorrect, setOrderCorrect] = useState<boolean | null>(null);
  const [entries, setEntries] = useState<QuizAnswerEntry[]>([]);
  const [sessionCombo, setSessionCombo] = useState(0);
  const [lastEarnedXp, setLastEarnedXp] = useState(0);
  const [confettiKey, setConfettiKey] = useState(0);

  const { showRuby, toggleRuby } = useRuby();
  const { soundEnabled, toggleSound } = useSound();

  const currentQuestion = questions[currentIndex];
  if (!currentQuestion) return null;

  const partInfo = PART_MAP[currentQuestion.part];
  const isAnswered =
    currentQuestion.part === 'order'
      ? orderCorrect !== null
      : selectedChoice !== null;

  const currentIsCorrect =
    currentQuestion.part === 'order'
      ? Boolean(orderCorrect)
      : selectedChoice === currentQuestion.correctIndex;

  const progressPct = Math.round(
    ((currentIndex + (isAnswered ? 1 : 0)) / questions.length) * 100,
  );

  const applyAnswerResult = (isCorrect: boolean) => {
    const nextCombo = isCorrect ? sessionCombo + 1 : 0;
    const earnedXp = calcAttemptXp(isCorrect, nextCombo);

    setSessionCombo(nextCombo);
    setLastEarnedXp(earnedXp);
    setEntries((prev) => [...prev, { question: currentQuestion, isCorrect }]);
    onRecordAnswer(currentQuestion, isCorrect);

    if (isCorrect) {
      playCorrectSound(nextCombo, soundEnabled);
      setConfettiKey((k) => k + 1);
    } else {
      playWrongSound(soundEnabled);
    }
  };

  const handleSelectChoice = (choiceIdx: number) => {
    if (isAnswered || currentQuestion.part === 'order') return;
    const isCorrect = choiceIdx === currentQuestion.correctIndex;
    setSelectedChoice(choiceIdx);
    applyAnswerResult(isCorrect);
  };

  const handleOrderSubmit = (isCorrect: boolean) => {
    if (isAnswered) return;
    setOrderCorrect(isCorrect);
    applyAnswerResult(isCorrect);
  };

  const handleNext = () => {
    stopSpeech();
    if (currentIndex + 1 >= questions.length) {
      onFinishSession(entries);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedChoice(null);
    setOrderCorrect(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClose = () => {
    stopSpeech();
    onAbort();
  };

  const readingPassage =
    currentQuestion.part === 'reading'
      ? getPassageById(currentQuestion.passageId)
      : undefined;

  return (
    <div className="stack-md">
      <ConfettiBurst
        active={isAnswered && currentIsCorrect && confettiKey > 0}
        seedKey={confettiKey}
      />

      <div className="quiz-topbar">
        <button
          type="button"
          className="icon-circle-btn"
          aria-label="クイズを終了して戻る"
          onClick={handleClose}
        >
          <X size={20} />
        </button>

        <div className="quiz-progress-wrap">
          <div className="quiz-progress-meta">
            <span className="quiz-progress-label">
              <RubyText text={sessionLabel} />
            </span>
            <span className="quiz-progress-count">
              {currentIndex + 1} / {questions.length}
            </span>
          </div>
          <div className="quiz-progress-bar">
            <div style={{ width: `${progressPct}%` }} />
          </div>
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
            <span>ふりがな</span>
          </button>
        </div>
      </div>

      {sessionCombo >= 2 && (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <span className="combo-banner">
            <Flame size={15} />
            <span>
              <RubyText
                text={
                  sessionCombo >= 5
                    ? `${sessionCombo}れんぞく正解！フィーバー中！`
                    : `${sessionCombo}れんぞく正解中！`
                }
              />
            </span>
          </span>
        </div>
      )}

      {currentQuestion.part === 'reading' && readingPassage && (
        <ReadingPassageCard
          key={readingPassage.id}
          passage={readingPassage}
          showTranslationToggle={isAnswered}
        />
      )}

      {currentQuestion.part === 'listening' && (
        <ListeningPlayer question={currentQuestion} />
      )}

      <section className="card stack-md" aria-label="問題">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
          }}
        >
          <span
            className="part-tag"
            style={{
              backgroundColor: partInfo.softBg,
              color: partInfo.accentColor,
            }}
          >
            <RubyText text={partInfo.shortLabel} />
          </span>
          <span style={{ fontSize: '0.76rem', fontWeight: 700, color: '#64748b' }}>
            <RubyText text={currentQuestion.category} />
          </span>
        </div>

        {currentQuestion.part === 'vocab' && (
          <p className="question-prompt">
            {renderPromptWithBlank(currentQuestion.prompt)}
          </p>
        )}

        {currentQuestion.part === 'dialogue' && (
          <div className="dialogue-list">
            {currentQuestion.dialogue.map((line, idx) => (
              <div key={idx} className="dialogue-row">
                <span
                  className={`speaker-badge ${
                    line.speaker === 'A' ? 'speaker-a' : 'speaker-b'
                  }`}
                >
                  {line.speaker}
                </span>
                <div className="dialogue-bubble">
                  {renderPromptWithBlank(line.text)}
                </div>
              </div>
            ))}
          </div>
        )}

        {currentQuestion.part === 'reading' && (
          <p className="question-prompt">{currentQuestion.prompt}</p>
        )}

        {currentQuestion.part === 'listening' && (
          <p className="question-prompt" style={{ marginTop: 0 }}>
            {currentQuestion.questionText ?? (
              <RubyText text="音声の最後に続く最も適切な返答を選びましょう。" />
            )}
          </p>
        )}

        {currentQuestion.part === 'order' ? (
          <OrderQuestion
            key={currentQuestion.id}
            question={currentQuestion}
            isSubmitted={isAnswered}
            onSubmit={(isCorrect) => handleOrderSubmit(isCorrect)}
          />
        ) : (
          <div className="choices-list" role="radiogroup" aria-label="選択肢">
            {currentQuestion.choices.map((choice, idx) => {
              let stateClass = '';
              if (isAnswered) {
                if (idx === currentQuestion.correctIndex) {
                  stateClass = 'correct';
                } else if (idx === selectedChoice) {
                  stateClass = 'wrong';
                } else {
                  stateClass = 'dimmed';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  className={`choice-btn ${stateClass}`}
                  disabled={isAnswered}
                  onClick={() => handleSelectChoice(idx)}
                >
                  <span className="choice-index">{idx + 1}</span>
                  <span style={{ flex: 1 }}>{choice}</span>
                  {isAnswered && idx === currentQuestion.correctIndex && (
                    <CheckCircle2 size={20} color="#10b981" />
                  )}
                  {isAnswered &&
                    idx === selectedChoice &&
                    idx !== currentQuestion.correctIndex && (
                      <XCircle size={20} color="#ef4444" />
                    )}
                </button>
              );
            })}
          </div>
        )}
      </section>

      {isAnswered && (
        <ExplanationCard
          question={currentQuestion}
          isCorrect={currentIsCorrect}
          combo={sessionCombo}
          earnedXp={lastEarnedXp}
          mascotStage={mascotStage}
          isLastQuestion={currentIndex + 1 >= questions.length}
          onNext={handleNext}
        />
      )}
    </div>
  );
}
