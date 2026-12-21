interface ConfettiBurstProps {
  active: boolean;
  seedKey: string | number;
}

const PIECES = [
  { left: '8%', color: '#FACC15', delay: '0s', drift: '-16px' },
  { left: '18%', color: '#38BDF8', delay: '0.06s', drift: '14px' },
  { left: '28%', color: '#F472B6', delay: '0.02s', drift: '-10px' },
  { left: '38%', color: '#34D399', delay: '0.1s', drift: '18px' },
  { left: '48%', color: '#FB923C', delay: '0.04s', drift: '-12px' },
  { left: '58%', color: '#A78BFA', delay: '0.08s', drift: '12px' },
  { left: '68%', color: '#FACC15', delay: '0.03s', drift: '-18px' },
  { left: '78%', color: '#38BDF8', delay: '0.11s', drift: '10px' },
  { left: '88%', color: '#F472B6', delay: '0.05s', drift: '-14px' },
  { left: '23%', color: '#34D399', delay: '0.14s', drift: '16px' },
  { left: '63%', color: '#FB923C', delay: '0.12s', drift: '-12px' },
  { left: '83%', color: '#A78BFA', delay: '0.16s', drift: '8px' },
];

export function ConfettiBurst({ active, seedKey }: ConfettiBurstProps) {
  if (!active) return null;

  return (
    <div key={seedKey} className="confetti-layer" aria-hidden="true">
      {PIECES.map((piece, idx) => (
        <span
          key={idx}
          className="confetti-piece"
          style={
            {
              left: piece.left,
              backgroundColor: piece.color,
              animationDelay: piece.delay,
              '--drift': piece.drift,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
