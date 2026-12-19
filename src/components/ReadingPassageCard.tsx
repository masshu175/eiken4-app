import { useState } from 'react';
import { ChevronDown, ChevronUp, FileText, Mail, ScrollText, Volume2 } from 'lucide-react';
import type { ReadingPassage } from '../types/quiz';
import { isSpeechSupported, speakText, stopSpeech } from '../utils/speech';
import { RubyText } from './RubyText';

interface ReadingPassageCardProps {
  passage: ReadingPassage;
  showTranslationToggle: boolean;
}

export function ReadingPassageCard({
  passage,
  showTranslationToggle,
}: ReadingPassageCardProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const kindLabel =
    passage.kind === 'notice'
      ? '掲示・お知らせ'
      : passage.kind === 'email'
        ? 'Eメール'
        : '物語・読み物';

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      stopSpeech();
      setIsSpeaking(false);
      return;
    }
    const fullText = `${passage.title}. ${passage.paragraphs.join(' ')}`;
    speakText(fullText, 1.0, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  return (
    <section className={`passage-card ${passage.kind}`} aria-label="長文パッセージ">
      <div className="passage-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
          <span
            className="part-tag"
            style={{ backgroundColor: '#ecfdf5', color: '#047857' }}
          >
            {passage.kind === 'notice' ? (
              <FileText size={13} />
            ) : passage.kind === 'email' ? (
              <Mail size={13} />
            ) : (
              <ScrollText size={13} />
            )}
            <RubyText text={kindLabel} />
          </span>
          <strong
            style={{
              fontSize: '0.94rem',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {passage.title}
          </strong>
        </div>

        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => setCollapsed((prev) => !prev)}
          aria-expanded={!collapsed}
        >
          {collapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
          <span>{collapsed ? '開く' : 'たたむ'}</span>
        </button>
      </div>

      {!collapsed && (
        <>
          {passage.meta && passage.meta.length > 0 && (
            <div className="passage-meta-list">
              {passage.meta.map((item) => (
                <div key={item.label} className="passage-meta-item">
                  <strong>{item.label}:</strong>
                  <span>{item.value}</span>
                </div>
              ))}
            </div>
          )}

          <div className="passage-body">
            {passage.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {showTranslationToggle && (
            <div style={{ display: 'flex', gap: '8px', marginTop: '12px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setShowTranslation((prev) => !prev)}
              >
                <RubyText text={showTranslation ? '全訳を隠す' : '全文の和訳を見る'} />
              </button>
              {isSpeechSupported() && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={handleToggleSpeech}
                >
                  <Volume2 size={15} />
                  <span>
                    <RubyText text={isSpeaking ? '読み上げ停止' : '本文を聞く'} />
                  </span>
                </button>
              )}
            </div>
          )}

          {showTranslationToggle && showTranslation && (
            <div className="passage-translation">
              {passage.translationParagraphs.map((jp, idx) => (
                <p key={idx}>
                  <RubyText text={jp} />
                </p>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
