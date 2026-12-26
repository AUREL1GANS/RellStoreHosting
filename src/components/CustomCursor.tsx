import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const targetPos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      targetPos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labelEl = target.closest<HTMLElement>('[data-cursor-label]');
      const interactiveEl = target.closest('a, button, [role="button"], summary, [data-cursor="hover"]');
      const nextLabel = labelEl?.dataset.cursorLabel ?? '';

      setLabel(nextLabel);
      setIsHovering(Boolean(interactiveEl || labelEl));
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => setIsVisible(false);

    const animate = () => {
      ringPos.current.x += (targetPos.current.x - ringPos.current.x) * 0.16;
      ringPos.current.y += (targetPos.current.y - ringPos.current.y) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const ringSize = label ? 64 : isHovering ? 42 : 30;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[120] hidden md:flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-200 ease-out will-change-transform ${
          isVisible ? 'opacity-100' : 'opacity-0'
        } ${
          label
            ? 'border-blue-400/80 bg-blue-600/85 backdrop-blur-sm text-white shadow-[0_0_24px_rgba(37,99,235,0.45)]'
            : isHovering
              ? 'border-blue-400/90 bg-blue-500/12 shadow-[0_0_18px_rgba(59,130,246,0.3)]'
              : 'border-blue-400/55 bg-blue-500/5'
        }`}
        style={{
          width: `${isPressed ? ringSize * 0.86 : ringSize}px`,
          height: `${isPressed ? ringSize * 0.86 : ringSize}px`,
        }}
      >
        {label ? (
          <span className="text-[10px] font-semibold tracking-wide text-white whitespace-nowrap">
            {label}
          </span>
        ) : null}
      </div>

      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[121] hidden md:block rounded-full bg-blue-500 dark:bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.85)] transition-[width,height,opacity] duration-150 will-change-transform ${
          isVisible && !label ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          width: isPressed ? '5px' : isHovering ? '6px' : '7px',
          height: isPressed ? '5px' : isHovering ? '6px' : '7px',
        }}
      />
    </>
  );
}
