import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';

const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, [data-cursor]';

export function CustomCursor() {
  const systemReduced = usePrefersReducedMotion();
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [label, setLabel] = useState('');

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 500, damping: 40, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 500, damping: 40, mass: 0.3 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer || systemReduced || reduceMotion) {
      setEnabled(false);
      document.body.removeAttribute('data-custom-cursor');
      return;
    }

    setEnabled(true);
    document.body.setAttribute('data-custom-cursor', 'true');

    const move = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    const over = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      const labelTarget = target.closest<HTMLElement>('[data-cursor-label]');
      setLabel(labelTarget?.dataset.cursorLabel ?? '');
      setHovering(Boolean(target.closest(INTERACTIVE)));
    };

    const down = () => setPressed(true);
    const up = () => setPressed(false);
    const leave = () => {
      setHovering(false);
      setLabel('');
    };

    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mouseover', over, { passive: true });
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    document.addEventListener('mouseleave', leave);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
      document.removeEventListener('mouseleave', leave);
      document.body.removeAttribute('data-custom-cursor');
    };
  }, [reduceMotion, systemReduced, x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[200] hidden md:block">
      <motion.div
        className="absolute h-1.5 w-1.5 rounded-full bg-cyan"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: pressed ? 0.5 : 1, opacity: label ? 0 : 1 }}
        transition={{ duration: 0.15 }}
      />

      <motion.div
        className="absolute rounded-full border border-white/70 mix-blend-difference"
        style={{ x: springX, y: springY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: label ? 84 : hovering ? 52 : 32,
          height: label ? 84 : hovering ? 52 : 32,
          opacity: label ? 0 : 1,
          borderWidth: hovering ? 1.5 : 1,
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      />

      <motion.div
        className="absolute flex items-center justify-center rounded-full bg-white text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-void"
        style={{ x: springX, y: springY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: label ? 76 : 0,
          height: label ? 76 : 0,
          opacity: label ? 1 : 0,
          scale: pressed ? 0.9 : 1,
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      >
        {label}
      </motion.div>
    </div>
  );
}
