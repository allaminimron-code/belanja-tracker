import { useState, type CSSProperties } from 'react';
import { useTheme } from '../context/ThemeContext';

const STEP_DURATION_SECONDS = 3.2;

interface PawStep {
  left: number;
  top: number;
  driftX: number;
  driftY: number;
  rotation: number;
  tone: 'pink' | 'charcoal';
}

function createStep(previous?: PawStep): PawStep {
  const direction = previous
    ? previous.left <= 8
      ? 1
      : previous.left >= 92
        ? -1
        : Math.random() < 0.5
          ? -1
          : 1
    : Math.random() < 0.5
      ? -1
      : 1;
  const driftY = (Math.random() - 0.5) * 20;

  return {
    left: previous
      ? Math.min(95, Math.max(5, previous.left + direction * (4 + Math.random() * 6)))
      : 5 + Math.random() * 90,
    top: previous
      ? Math.min(86, Math.max(8, previous.top + (Math.random() - 0.5) * 16))
      : 8 + Math.random() * 78,
    driftX: direction * (8 + Math.random() * 12),
    driftY,
    rotation: Math.atan2(driftY, direction * 24) * (180 / Math.PI) * 0.35,
    tone: previous
      ? previous.tone === 'pink'
        ? 'charcoal'
        : 'pink'
      : Math.random() < 0.5
        ? 'pink'
        : 'charcoal',
  };
}

export default function PawTrail() {
  const [step, setStep] = useState(() => createStep());
  const { theme } = useTheme();

  return (
    <div
      className={`paw-trail ${theme.primaryText}`}
      aria-hidden="true"
      style={{ '--paw-step-duration': `${STEP_DURATION_SECONDS}s` } as CSSProperties}
    >
      <span
        className="paw-trail__step"
        style={{
          left: `${step.left}%`,
          top: `${step.top}vh`,
          transform: `rotate(${step.rotation}deg)`,
        }}
      >
        <img
          src={step.tone === 'pink' ? '/paw-pink.png' : '/paw-charcoal.png'}
          alt=""
          draggable={false}
          onAnimationIteration={() => setStep((current) => createStep(current))}
          style={{ '--paw-drift-x': `${step.driftX}px`, '--paw-drift-y': `${step.driftY}px` } as CSSProperties}
        />
      </span>
    </div>
  );
}
