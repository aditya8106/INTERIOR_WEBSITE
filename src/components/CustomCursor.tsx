import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<'default' | 'pointer' | 'label'>('default');
  const [label, setLabel] = useState('');

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Inner dot follows closely; outer ring lags smoothly for tactile fluidity
  const dotX = useSpring(rawX, { stiffness: 750, damping: 42, mass: 0.4 });
  const dotY = useSpring(rawY, { stiffness: 750, damping: 42, mass: 0.4 });
  const ringX = useSpring(rawX, { stiffness: 220, damping: 28, mass: 0.8 });
  const ringY = useSpring(rawY, { stiffness: 220, damping: 28, mass: 0.8 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reduceMotion.matches) {
      return;
    }

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null;
      if (cursorEl) {
        const text = cursorEl.getAttribute('data-cursor') || '';
        if (text) {
          setMode('label');
          setLabel(text);
          return;
        }
      }
      const interactive = target?.closest('a, button, [role="button"], input, textarea, select');
      if (interactive) {
        setMode('pointer');
        setLabel('');
        return;
      }
      setMode('default');
      setLabel('');
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [rawX, rawY, visible]);

  if (!enabled) return null;

  const ringSize = mode === 'label' ? 84 : mode === 'pointer' ? 46 : 30;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] hidden lg:block"
      aria-hidden="true"
    >
      {/* Trailing luxury ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          backgroundColor:
            mode === 'label'
              ? 'rgba(32, 32, 32, 0.88)'
              : mode === 'pointer'
              ? 'rgba(184, 155, 114, 0.14)'
              : 'rgba(184, 155, 114, 0)',
          borderColor:
            mode === 'label'
              ? 'rgba(32, 32, 32, 0.9)'
              : mode === 'pointer'
              ? 'rgba(184, 155, 114, 0.8)'
              : 'rgba(184, 155, 114, 0.55)',
        }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border backdrop-blur-[2px]"
      >
        {mode === 'label' && (
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-[11px] font-medium tracking-[0.14em] text-white"
          >
            {label}
          </motion.span>
        )}
      </motion.div>

      {/* Precision center dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && mode !== 'label' ? 1 : 0,
          scale: mode === 'pointer' ? 0.55 : 1,
        }}
        transition={{ duration: 0.16 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#B89B72]"
      />
    </div>
  );
}
