import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { site } from '@/config/site';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';

interface LoaderProps {
  onDone: () => void;
}

const STATUS = [
  'Initialisation du noyau',
  'Chargement des modules',
  'Calibration des scènes 3D',
  'Bienvenue',
];

export function Loader({ onDone }: LoaderProps) {
  const reduceMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const duration = reduceMotion ? 420 : site.introDuration - 420;
    const start = performance.now();
    let frame = 0;
    let timer = 0;

    const tick = (now: number) => {
      const value = Math.min(100, ((now - start) / duration) * 100);
      setProgress(value);
      if (value < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        timer = window.setTimeout(() => setLeaving(true), reduceMotion ? 60 : 280);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (!leaving) return;
    const timer = window.setTimeout(onDone, reduceMotion ? 160 : 720);
    return () => window.clearTimeout(timer);
  }, [leaving, onDone, reduceMotion]);

  const rounded = Math.round(progress);
  const status = STATUS[Math.min(STATUS.length - 1, Math.floor(progress / 26))];

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-void"
      animate={{ opacity: leaving ? 0 : 1 }}
      transition={{ duration: reduceMotion ? 0.15 : 0.7, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden={leaving}
    >
      <div className="grid-bg absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute h-[42rem] w-[42rem] rounded-full bg-blue/10 blur-[140px]" />
      <div className="noise" />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex flex-col items-center"
      >
        <div className="relative grid h-28 w-28 place-items-center">
          <span className="absolute inset-0 rounded-3xl border border-white/10" />
          <motion.span
            className="absolute inset-0 rounded-3xl border border-transparent [background:linear-gradient(140deg,rgba(79,124,255,0.9),rgba(139,92,246,0.4),rgba(34,211,238,0.9))_border-box] [-webkit-mask:linear-gradient(#000_0_0)_padding-box,linear-gradient(#000_0_0)] [-webkit-mask-composite:xor] [mask-composite:exclude]"
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 6, ease: 'linear', repeat: Infinity }}
          />
          <span className="display gradient-text text-4xl tracking-tight">{site.logoText}</span>
        </div>

        <p className="mt-8 font-mono text-[0.7rem] uppercase tracking-[0.5em] text-muted">
          {site.name}
        </p>

        <div className="mt-7 h-[2px] w-56 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-[linear-gradient(90deg,#4f7cff,#8b5cf6,#22d3ee)] transition-[width] duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-4 flex w-56 items-center justify-between font-mono text-[0.65rem] uppercase tracking-[0.2em] text-dim">
          <span>{status}</span>
          <span className="text-cyan">{String(rounded).padStart(3, '0')}</span>
        </div>
      </motion.div>

      <span className="absolute bottom-8 font-mono text-[0.6rem] uppercase tracking-[0.4em] text-dim/70">
        Portfolio · {new Date().getFullYear()}
      </span>
    </motion.div>
  );
}
