import { BarChart3, BookOpen, Home } from 'lucide-react';
import { RubyText } from './RubyText';

export type MainTab = 'home' | 'stats' | 'vocab';

interface BottomNavProps {
  activeTab: MainTab;
  onSelect: (tab: MainTab) => void;
}

export function BottomNav({ activeTab, onSelect }: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="メインメニュー">
      <button
        type="button"
        className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
        onClick={() => onSelect('home')}
        aria-current={activeTab === 'home' ? 'page' : undefined}
      >
        <Home size={22} />
        <span>ホーム</span>
      </button>
      <button
        type="button"
        className={`nav-item ${activeTab === 'stats' ? 'active' : ''}`}
        onClick={() => onSelect('stats')}
        aria-current={activeTab === 'stats' ? 'page' : undefined}
      >
        <BarChart3 size={22} />
        <span>きろく</span>
      </button>
      <button
        type="button"
        className={`nav-item ${activeTab === 'vocab' ? 'active' : ''}`}
        onClick={() => onSelect('vocab')}
        aria-current={activeTab === 'vocab' ? 'page' : undefined}
      >
        <BookOpen size={22} />
        <span>
          <RubyText text="単語メモ" />
        </span>
      </button>
    </nav>
  );
}
