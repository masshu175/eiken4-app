import { Star } from 'lucide-react';
import { DAILY_GOAL_QUESTIONS } from '../utils/stats';

interface StarStampBarProps {
  todayCount: number;
}

export function StarStampBar({ todayCount }: StarStampBarProps) {
  const filledCount = Math.min(DAILY_GOAL_QUESTIONS, todayCount);

  return (
    <div
      className="star-stamp-row"
      role="img"
      aria-label={`今日のスタースタンプ ${filledCount} / ${DAILY_GOAL_QUESTIONS}`}
    >
      {Array.from({ length: DAILY_GOAL_QUESTIONS }, (_, idx) => {
        const isFilled = idx < filledCount;
        return (
          <span
            key={idx}
            className={`star-stamp ${isFilled ? 'filled' : ''}`}
          >
            <Star
              size={15}
              fill={isFilled ? '#FDE047' : 'none'}
              color={isFilled ? '#FDE047' : 'rgba(255,255,255,0.45)'}
              strokeWidth={2.2}
            />
          </span>
        );
      })}
    </div>
  );
}
