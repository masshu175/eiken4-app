import type { MascotStage } from '../utils/motivation';

export type MascotMood = 'normal' | 'happy' | 'cheer' | 'party';

interface MascotAvatarProps {
  stage: MascotStage;
  mood?: MascotMood;
  size?: number;
}

/**
 * 応援キャラクター「ふくまる」（オリジナルSVG）
 * レベルに応じた成長ステージ（1〜5）でアイテムが進化します。
 */
export function MascotAvatar({
  stage,
  mood = 'normal',
  size = 76,
}: MascotAvatarProps) {
  const isHappy = mood === 'happy' || mood === 'party';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label="おうえんキャラ ふくまる"
      className={`mascot-svg ${mood === 'party' ? 'mascot-bounce' : ''}`}
    >
      {/* ステージ5: 星オーラ & マント */}
      {stage >= 5 && (
        <g>
          <path
            d="M16 56 Q10 82 26 92 L74 92 Q90 82 84 56 Z"
            fill="#EF4444"
          />
          <circle cx="14" cy="24" r="3.5" fill="#FACC15" />
          <circle cx="88" cy="28" r="4" fill="#FACC15" />
          <circle cx="84" cy="14" r="2.5" fill="#38BDF8" />
        </g>
      )}

      {/* 羽 */}
      <ellipse
        cx="21"
        cy="60"
        rx="11"
        ry="18"
        transform={isHappy ? 'rotate(24 21 60)' : 'rotate(10 21 60)'}
        fill="#2563EB"
      />
      <ellipse
        cx="79"
        cy="60"
        rx="11"
        ry="18"
        transform={isHappy ? 'rotate(-24 79 60)' : 'rotate(-10 79 60)'}
        fill="#2563EB"
      />

      {/* からだ */}
      <ellipse cx="50" cy="58" rx="31" ry="32" fill="#3B82F6" />

      {/* おなか */}
      <ellipse cx="50" cy="67" rx="21" ry="20" fill="#EFF6FF" />
      <path
        d="M40 66 Q44 70 48 66 M52 66 Q56 70 60 66 M46 74 Q50 78 54 74"
        stroke="#93C5FD"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />

      {/* みみ羽 */}
      <polygon points="26,35 20,18 37,27" fill="#2563EB" />
      <polygon points="74,35 80,18 63,27" fill="#2563EB" />

      {/* 目の白い輪 */}
      <circle cx="38" cy="46" r="11.5" fill="#FFFFFF" />
      <circle cx="62" cy="46" r="11.5" fill="#FFFFFF" />

      {/* 表情（目） */}
      {isHappy ? (
        <g stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" fill="none">
          <path d="M32 47 Q38 40 44 47" />
          <path d="M56 47 Q62 40 68 47" />
        </g>
      ) : (
        <g>
          <circle cx="39" cy="46" r="5.2" fill="#0F172A" />
          <circle cx="61" cy="46" r="5.2" fill="#0F172A" />
          <circle cx="40.8" cy="44" r="1.9" fill="#FFFFFF" />
          <circle cx="62.8" cy="44" r="1.9" fill="#FFFFFF" />
        </g>
      )}

      {/* ほっぺ */}
      <ellipse cx="26" cy="53" rx="4.5" ry="2.8" fill="#FDA4AF" opacity="0.85" />
      <ellipse cx="74" cy="53" rx="4.5" ry="2.8" fill="#FDA4AF" opacity="0.85" />

      {/* くちばし */}
      <polygon points="45,51 55,51 50,59" fill="#F59E0B" />

      {/* あし */}
      <rect x="37" y="86" width="8" height="6" rx="3" fill="#F59E0B" />
      <rect x="55" y="86" width="8" height="6" rx="3" fill="#F59E0B" />

      {/* ステージ1: たまごぼうし */}
      {stage === 1 && (
        <path
          d="M34 29 Q50 11 66 29 L61 24 L56 29 L50 23 L44 29 L39 24 Z"
          fill="#FEF9C3"
          stroke="#FDE047"
          strokeWidth="2"
        />
      )}

      {/* ステージ2: ぼうけんバンダナ */}
      {stage === 2 && (
        <g>
          <path d="M23 35 Q50 26 77 35 L74 40 Q50 32 26 40 Z" fill="#F97316" />
          <circle cx="50" cy="33" r="3" fill="#FEF08A" />
        </g>
      )}

      {/* ステージ3: はかせメガネ */}
      {stage === 3 && (
        <g stroke="#1E293B" strokeWidth="2.6" fill="rgba(224,242,254,0.28)">
          <circle cx="38" cy="46" r="11" />
          <circle cx="62" cy="46" r="11" />
          <line x1="49" y1="46" x2="51" y2="46" />
        </g>
      )}

      {/* ステージ4・5: きらきら王冠 */}
      {stage >= 4 && (
        <g>
          <polygon
            points="33,29 37,13 45,22 50,10 55,22 63,13 67,29"
            fill="#FACC15"
            stroke="#CA8A04"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="50" cy="23" r="2.6" fill="#EF4444" />
        </g>
      )}
    </svg>
  );
}
