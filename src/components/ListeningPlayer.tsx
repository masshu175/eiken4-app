import { useEffect, useState } from 'react';
import { Headphones, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import type { ListeningQuestion, ListeningScriptLine } from '../types/quiz';
import {
  isSpeechSupported,
  speakSequence,
  stopSpeech,
  type SpeechRate,
} from '../utils/speech';
import { RubyText } from './RubyText';

interface ListeningPlayerProps {
  question: ListeningQuestion;
}

const SPEED_OPTIONS: { value: SpeechRate; label: string }[] = [
  { value: 0.75, label: '0.75x ゆっくり' },
  { value: 1.0, label: '1.0x ふつう' },
  { value: 1.15, label: '1.15x 速め' },
];

function getSpeakerLabel(speaker: ListeningScriptLine['speaker']): string {
  switch (speaker) {
    case 'A':
      return 'Aさんが話しているよ';
    case 'B':
      return 'Bさんが話しているよ';
    case 'Question':
      return 'しつもんをよく聞こう！';
    case 'Narrator':
    default:
      return 'お話をよく聞こう！';
  }
}

export function ListeningPlayer({ question }: ListeningPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [rate, setRate] = useState<SpeechRate>(1.0);
  const [activeLineIdx, setActiveLineIdx] = useState<number | null>(null);
  const [playCount, setPlayCount] = useState(0);
  const supported = isSpeechSupported();

  useEffect(() => {
    setIsPlaying(false);
    setActiveLineIdx(null);
    setPlayCount(0);
    return () => {
      stopSpeech();
    };
  }, [question.id]);

  const handlePlay = (overrideRate?: SpeechRate) => {
    if (!supported) return;
    const useRate = overrideRate ?? rate;
    setIsPlaying(true);
    setPlayCount((c) => c + 1);
    speakSequence(question.script, useRate, {
      onLineStart: (idx) => setActiveLineIdx(idx),
      onComplete: () => {
        setIsPlaying(false);
        setActiveLineIdx(null);
      },
      onError: () => {
        setIsPlaying(false);
        setActiveLineIdx(null);
      },
    });
  };

  const handleStop = () => {
    stopSpeech();
    setIsPlaying(false);
    setActiveLineIdx(null);
  };

  const subTypeBadge =
    question.subType === 'response'
      ? '第1部・会話の応答（3たく）'
      : question.subType === 'dialogue_qa'
        ? '第2部・会話の質問（4たく）'
        : '第3部・短い話の質問（4たく）';

  const guideText =
    question.subType === 'response'
      ? '会話を聞いて、最後に続く適切な返答を選ぼう'
      : question.subType === 'dialogue_qa'
        ? '会話と質問を聞いて、正しい答えを選ぼう'
        : 'お知らせ・話を聞いて、正しい答えを選ぼう';

  const activeSpeaker =
    activeLineIdx !== null ? question.script[activeLineIdx]?.speaker : undefined;

  return (
    <div className="listening-card" aria-label="リスニング音声プレーヤー">
      <span
        className="part-tag"
        style={{ backgroundColor: '#ede9fe', color: '#6d28d9' }}
      >
        <Headphones size={13} />
        <RubyText text={subTypeBadge} />
      </span>

      <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#5b21b6' }}>
        <RubyText text={guideText} />
      </div>

      {supported ? (
        <>
          <button
            type="button"
            className="play-big-btn"
            aria-label={isPlaying ? '音声を停止' : '音声を再生'}
            onClick={isPlaying ? handleStop : () => handlePlay()}
          >
            {isPlaying ? (
              <Square size={26} fill="currentColor" />
            ) : (
              <Play size={30} fill="currentColor" style={{ marginLeft: '3px' }} />
            )}
          </button>

          <div className={`waveform ${isPlaying ? 'playing' : ''}`} aria-hidden="true">
            <span className="wave-bar" />
            <span className="wave-bar" />
            <span className="wave-bar" />
            <span className="wave-bar" />
            <span className="wave-bar" />
          </div>

          <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#6d28d9' }}>
            <RubyText
              text={
                isPlaying && activeSpeaker
                  ? `${getSpeakerLabel(activeSpeaker)}（${(activeLineIdx ?? 0) + 1} / ${question.script.length}）`
                  : playCount > 0
                    ? 'もう一度聞くこともできます'
                    : 'ボタンを押して英語を聞こう'
              }
            />
          </div>

          <div className="speed-row">
            {SPEED_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                className={`speed-chip ${rate === opt.value ? 'active' : ''}`}
                onClick={() => {
                  setRate(opt.value);
                  if (isPlaying) {
                    handlePlay(opt.value);
                  }
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {playCount > 0 && !isPlaying && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => handlePlay()}
            >
              <RotateCcw size={15} />
              <span>もういちど聞く</span>
            </button>
          )}
        </>
      ) : (
        <div
          style={{
            background: '#ffffff',
            borderRadius: '14px',
            padding: '12px',
            border: '1px solid #ddd6fe',
            textAlign: 'left',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontWeight: 800,
              color: '#6d28d9',
              marginBottom: '6px',
            }}
          >
            <Volume2 size={16} />
            <span>
              <RubyText text="お使いのブラウザは音声読み上げに非対応のため、スクリプトを表示しています" />
            </span>
          </div>
          <div className="stack-sm">
            {question.script.map((line, i) => (
              <div key={i} style={{ fontSize: '0.88rem' }}>
                <strong>{line.speaker}: </strong>
                <span>{line.text}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
