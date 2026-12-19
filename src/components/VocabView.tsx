import { useMemo, useState } from 'react';
import { Search, Volume2 } from 'lucide-react';
import { getAllVocabEntries, PART_MAP, PARTS } from '../data';
import type { PartId, StudyState } from '../types/quiz';
import { toRubySearchableText } from '../utils/ruby';
import { isSpeechSupported, speakText } from '../utils/speech';
import { RubyText } from './RubyText';

interface VocabViewProps {
  state: StudyState;
}

export function VocabView({ state }: VocabViewProps) {
  const [scope, setScope] = useState<'studied' | 'all'>('all');
  const [partFilter, setPartFilter] = useState<PartId | 'all'>('all');
  const [query, setQuery] = useState('');
  const speechAvailable = isSpeechSupported();

  const allEntries = useMemo(() => getAllVocabEntries(), []);

  const studiedCount = useMemo(
    () =>
      allEntries.filter((entry) => Boolean(state.questionStats[entry.questionId]))
        .length,
    [allEntries, state.questionStats],
  );

  const filteredEntries = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return allEntries.filter((entry) => {
      if (scope === 'studied' && !state.questionStats[entry.questionId]) {
        return false;
      }
      if (partFilter !== 'all' && entry.part !== partFilter) {
        return false;
      }
      if (normalizedQuery) {
        const hitWord = entry.word.toLowerCase().includes(normalizedQuery);
        const hitMeaning = toRubySearchableText(entry.meaning).includes(
          normalizedQuery,
        );
        return hitWord || hitMeaning;
      }
      return true;
    });
  }, [allEntries, partFilter, query, scope, state.questionStats]);

  return (
    <div className="stack-md">
      <header className="home-header">
        <div>
          <h1 className="brand-title">
            <RubyText text="重要単語メモ" />
          </h1>
          <p className="brand-sub">
            <RubyText
              text={`収録単語 ${allEntries.length} 語（学習済み ${studiedCount} 語）`}
            />
          </p>
        </div>
      </header>

      <div className="segmented-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={scope === 'all'}
          className={`segmented-tab ${scope === 'all' ? 'active' : ''}`}
          onClick={() => setScope('all')}
        >
          <RubyText text={`すべての単語 (${allEntries.length})`} />
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={scope === 'studied'}
          className={`segmented-tab ${scope === 'studied' ? 'active' : ''}`}
          onClick={() => setScope('studied')}
        >
          <RubyText text={`学習済みの単語 (${studiedCount})`} />
        </button>
      </div>

      <div className="search-input-wrap">
        <Search size={18} color="#64748b" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="えいご・ひらがな・漢字でさがす..."
          aria-label="単語を検索"
        />
      </div>

      <div className="filter-pills" role="group" aria-label="パートで絞り込み">
        <button
          type="button"
          className={`filter-pill ${partFilter === 'all' ? 'active' : ''}`}
          onClick={() => setPartFilter('all')}
        >
          すべて
        </button>
        {PARTS.map((part) => (
          <button
            key={part.id}
            type="button"
            className={`filter-pill ${partFilter === part.id ? 'active' : ''}`}
            onClick={() => setPartFilter(part.id)}
          >
            <RubyText text={part.shortLabel} />
          </button>
        ))}
      </div>

      {filteredEntries.length === 0 ? (
        <div
          className="card"
          style={{ textAlign: 'center', color: '#64748b', fontSize: '0.9rem' }}
        >
          <RubyText
            text={
              scope === 'studied' && studiedCount === 0
                ? 'まだ学習済みの単語がありません。問題を解くとここに単語がたまります！'
                : '条件に合う単語が見つかりませんでした。'
            }
          />
        </div>
      ) : (
        <div className="vocab-grid">
          {filteredEntries.map((entry) => {
            const partInfo = PART_MAP[entry.part];
            return (
              <button
                key={entry.word}
                type="button"
                className="vocab-chip-card"
                style={{ background: '#ffffff', borderColor: '#e2e8f0' }}
                onClick={() => speechAvailable && speakText(entry.word)}
              >
                <div style={{ minWidth: 0 }}>
                  <div>
                    <span className="vocab-word">{entry.word}</span>
                    {entry.pos && (
                      <span className="pos-tag">
                        <RubyText text={entry.pos} />
                      </span>
                    )}
                  </div>
                  <div className="vocab-meaning" style={{ marginTop: '2px' }}>
                    <RubyText text={entry.meaning} />
                  </div>
                  <div
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: partInfo.accentColor,
                      marginTop: '4px',
                    }}
                  >
                    <RubyText text={partInfo.shortLabel} />
                  </div>
                </div>
                {speechAvailable && (
                  <Volume2 size={18} color="#2563eb" style={{ flexShrink: 0 }} />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
