import { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function Cursor() {
  const reducedMotion = useReducedMotion();
  const [enabled] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(pointer: fine)').matches : false
  );
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!enabled || reducedMotion) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, textarea, select, [role="button"]')
      );
      setActive(interactive);
    };

    const onLeave = () => setPos({ x: -100, y: -100 });

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, reducedMotion]);

  if (!enabled || reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 hidden lg:block transition-transform duration-75 ease-out"
      style={{
        transform: `translate3d(${pos.x - (active ? 18 : 12)}px, ${pos.y - (active ? 18 : 12)}px, 0)`,
      }}
    >
      <div
        className={`rounded-full border transition-all duration-150 ${
          active
            ? 'h-9 w-9 border-cyan-400/70 bg-sky-400/10'
            : 'h-6 w-6 border-sky-400/40 bg-transparent'
        }`}
      />
    </div>
  );
}
