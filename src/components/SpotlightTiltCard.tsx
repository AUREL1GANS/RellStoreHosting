import { ReactNode, useRef } from 'react';

interface SpotlightTiltCardProps {
  children: ReactNode;
  className?: string;
  enableTilt?: boolean;
  maxTilt?: number;
  cursorLabel?: string;
}

export function SpotlightTiltCard({
  children,
  className = '',
  enableTilt = false,
  maxTilt = 7,
  cursorLabel,
}: SpotlightTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    el.style.setProperty('--spot-x', `${x}px`);
    el.style.setProperty('--spot-y', `${y}px`);
    el.style.setProperty('--spot-opacity', '1');

    if (enableTilt && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const px = (x / rect.width) - 0.5;
      const py = (y / rect.height) - 0.5;
      const rotateY = px * maxTilt * 2;
      const rotateX = -py * maxTilt * 2;
      el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -4px, 0)`;
    }
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--spot-opacity', '0');
    if (enableTilt) {
      el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
    }
  };

  return (
    <div
      ref={cardRef}
      data-cursor-label={cursorLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`spotlight-surface group relative overflow-hidden transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      <div
        aria-hidden="true"
        className="spotlight-glow pointer-events-none absolute inset-0 z-0 rounded-[inherit]"
      />
      <div
        aria-hidden="true"
        className="spotlight-border pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
      />
      <div className="relative z-20 h-full">{children}</div>
    </div>
  );
}
