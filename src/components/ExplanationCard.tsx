import { ArrowRight, CheckCircle2, Volume2, XCircle } from 'lucide-react';
import type { Question } from '../types/quiz';
import { isSpeechSupported, speakText } from '../utils/speech';
import { RubyText } from './RubyText';

interface ExplanationCardProps {
  question: Question;
  isCorrect: boolean;
  isLastQuestion: boolean;
  onNext: () => void;
}

export function ExplanationCard({
  question,
  isCorrect,
  isLastQuestion,
  onNext,
}: ExplanationCardProps) {
  const speechAvailable = isSpeechSupported();

  const renderCorrectAnswerText = () => {
    if (question.part === 'order') {
      return question.correctSentence;
    }
    return question.choices[question.correctIndex];
  };

  return (
    <section className="explanation-card" aria-label="解答の解説">
      <div className={`result-banner ${isCorrect ? 'correct' : 'wrong'}`}>
        {isCorrect ? <CheckCircle2 size={22} /> : <XCircle size={22} />}
        <span>
          <RubyText
            text={
              isCorrect
                ? 'せいかい！よくできました！'
                : 'おしい！解説をチェックしよう'
            }
          />
        </span>
      </div>

      <div className="exp-block">
        <div className="exp-block-label">
          <span>
            <RubyText text="正解の表現・英文" />
          </span>
          {speechAvailable && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ minHeight: '32px', padding: '4px 10px', fontSize: '0.78rem' }}
              onClick={() => speakText(question.audioSentence)}
            >
              <Volume2 size={14} />
              <span>
                <RubyText text="発音を聞く" />
              </span>
            </button>
          )}
        </div>
        <div style={{ fontWeight: 800, fontSize: '0.98rem', color: '#0f172a' }}>
          {renderCorrectAnswerText()}
        </div>
        {question.part !== 'order' &&
          question.audioSentence !== renderCorrectAnswerText() && (
            <div style={{ fontSize: '0.86rem', color: '#334155', marginTop: '4px' }}>
              {question.audioSentence}
            </div>
          )}
      </div>

      <div className="exp-block">
        <div className="exp-block-label">
          <span>
            <RubyText text="和訳" />
          </span>
        </div>
        <div style={{ fontSize: '0.9rem', color: '#1e293b' }}>
          <RubyText text={question.translation} />
        </div>
      </div>

      <div className="exp-block">
        <div className="exp-block-label">
          <span>
            <RubyText text="ポイント解説" />
          </span>
        </div>
        <div style={{ fontSize: '0.9rem', color: '#1e293b', lineHeight: 1.8 }}>
          <RubyText text={question.explanation} />
        </div>
      </div>

      {question.part === 'reading' && (
        <div
          className="exp-block"
          style={{ background: '#ecfdf5', borderColor: '#a7f3d0' }}
        >
          <div className="exp-block-label" style={{ color: '#047857' }}>
            <span>
              <RubyText text="本文の根拠" />
            </span>
          </div>
          <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#065f46' }}>
            “{question.evidenceQuote}”
          </div>
        </div>
      )}

      {question.part === 'listening' && (
        <div
          className="exp-block"
          style={{ background: '#f5f3ff', borderColor: '#ddd6fe' }}
        >
          <div className="exp-block-label" style={{ color: '#6d28d9' }}>
            <span>
              <RubyText text="リスニング英文スクリプト" />
            </span>
          </div>
          <div className="stack-sm" style={{ gap: '6px' }}>
            {question.script.map((line, idx) => (
              <div key={idx} style={{ fontSize: '0.86rem', color: '#1e293b' }}>
                <strong style={{ color: '#5b21b6' }}>{line.speaker}: </strong>
                <span>{line.text}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {question.vocabNotes.length > 0 && (
        <div>
          <div className="exp-block-label" style={{ marginBottom: '8px' }}>
            <span>
              <RubyText text="重要単語メモ（タップで発音）" />
            </span>
          </div>
          <div className="vocab-grid">
            {question.vocabNotes.map((note) => (
              <button
                key={note.word}
                type="button"
                className="vocab-chip-card"
                onClick={() => speechAvailable && speakText(note.word)}
              >
                <div>
                  <span className="vocab-word">{note.word}</span>
                  {note.pos && (
                    <span className="pos-tag">
                      <RubyText text={note.pos} />
                    </span>
                  )}
                  <div className="vocab-meaning">
                    <RubyText text={note.meaning} />
                  </div>
                </div>
                {speechAvailable && <Volume2 size={17} color="#2563eb" />}
              </button>
            ))}
          </div>
        </div>
      )}

      <button type="button" className="btn btn-primary" onClick={onNext}>
        <span>
          <RubyText text={isLastQuestion ? '結果を見る' : 'つぎの問題へ'} />
        </span>
        <ArrowRight size={19} />
      </button>
    </section>
  );
}
