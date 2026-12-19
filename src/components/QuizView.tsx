import { useState } from 'react';
import { CheckCircle2, X, XCircle } from 'lucide-react';
import { useRuby } from '../context/RubyContext';
import { getPassageById, PART_MAP } from '../data';
import type { Question } from '../types/quiz';
import { stopSpeech } from '../utils/speech';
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
  onRecordAnswer,
  onFinishSession,
  onAbort,
}: QuizViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [orderCorrect, setOrderCorrect] = useState<boolean | null>(null);
  const [entries, setEntries] = useState<QuizAnswerEntry[]>([]);
  const { showRuby, toggleRuby } = useRuby();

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

  const handleSelectChoice = (choiceIdx: number) => {
    if (isAnswered || currentQuestion.part === 'order') return;
    const isCorrect = choiceIdx === currentQuestion.correctIndex;
    setSelectedChoice(choiceIdx);
    setEntries((prev) => [...prev, { question: currentQuestion, isCorrect }]);
    onRecordAnswer(currentQuestion, isCorrect);
  };

  const handleOrderSubmit = (isCorrect: boolean) => {
    if (isAnswered) return;
    setOrderCorrect(isCorrect);
    setEntries((prev) => [...prev, { question: currentQuestion, isCorrect }]);
    onRecordAnswer(currentQuestion, isCorrect);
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
          isLastQuestion={currentIndex + 1 >= questions.length}
          onNext={handleNext}
        />
      )}
    </div>
  );
}
