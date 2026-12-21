import { BADGE_DEFINITIONS } from '../utils/motivation';
import { RubyText } from './RubyText';

interface BadgeGridProps {
  unlockedBadgeIds: string[];
}

export function BadgeGrid({ unlockedBadgeIds }: BadgeGridProps) {
  const unlockedSet = new Set(unlockedBadgeIds);

  return (
    <div className="badge-grid" aria-label="ごほうびバッジ一覧">
      {BADGE_DEFINITIONS.map((badge) => {
        const isUnlocked = unlockedSet.has(badge.id);
        return (
          <div
            key={badge.id}
            className={`badge-tile ${isUnlocked ? 'unlocked' : 'locked'}`}
          >
            <div className="badge-emoji" aria-hidden="true">
              {isUnlocked ? badge.emoji : '🔒'}
            </div>
            <div className="badge-name">
              <RubyText text={badge.name} />
            </div>
            <div className="badge-desc">
              <RubyText text={badge.description} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
