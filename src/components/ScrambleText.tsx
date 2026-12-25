import { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*';

interface ScrambleTextProps {
  text: string;
  className?: string;
  delayMs?: number;
}

export function ScrambleText({ text, className = '', delayMs = 250 }: ScrambleTextProps) {
  const reducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (reducedMotion) return;

    let frame = 0;
    const totalFrames = 22;
    let intervalId = 0;

    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        frame += 1;
        const progress = frame / totalFrames;
        const revealedCount = Math.floor(progress * text.length);

        const next = text
          .split('')
          .map((ch, idx) => {
            if (ch === ' ' || ch === '.') return ch;
            if (idx < revealedCount) return ch;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('');

        setDisplay(next);

        if (frame >= totalFrames) {
          window.clearInterval(intervalId);
          setDisplay(text);
        }
      }, 28);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, [text, delayMs, reducedMotion]);

  return <span className={className}>{display}</span>;
}
