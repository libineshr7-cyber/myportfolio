import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Logo } from './Logo';

export function Preloader() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !reducedMotion);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setTimeout(() => setVisible(false), 650);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && !reducedMotion && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.28, ease: 'easeOut' } }}
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-[#050a14]"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="flex flex-col items-center gap-3"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-sky-400/40 bg-[#081020] shadow-[0_0_32px_rgba(14,165,233,0.25)]">
              <Logo size="lg" showText={false} />
            </div>
            <span className="font-mono text-[11px] tracking-[0.25em] text-sky-400/80 uppercase">
              Initializing
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
