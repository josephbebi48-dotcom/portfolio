import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { Code2, Database, Gauge } from 'lucide-react';

export function ParallaxScene({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 120, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 120, damping: 20, mass: 0.4 });

  const bgX = useTransform(springX, (value) => value * -8);
  const bgY = useTransform(springY, (value) => value * -8);
  const midX = useTransform(springX, (value) => value * 18);
  const midY = useTransform(springY, (value) => value * 18);
  const frontX = useTransform(springX, (value) => value * 34);
  const frontY = useTransform(springY, (value) => value * 34);
  const chipX = useTransform(springX, (value) => value * 52);
  const chipY = useTransform(springY, (value) => value * 52);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(((event.clientX - rect.left) / rect.width - 0.5) * 2);
    y.set(((event.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className={`relative h-full w-full overflow-hidden ${className ?? ''}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_40%,rgba(79,124,255,0.14),transparent_70%),radial-gradient(50%_50%_at_80%_80%,rgba(139,92,246,0.14),transparent_70%)]" />
      <div className="grid-bg absolute inset-0 opacity-60" />

      <motion.div style={{ x: bgX, y: bgY }} className="absolute inset-0">
        <div className="absolute left-8 top-10 h-40 w-40 rounded-full bg-blue/20 blur-3xl" />
        <div className="absolute bottom-8 right-10 h-48 w-48 rounded-full bg-violet/20 blur-3xl" />
      </motion.div>

      <motion.div style={{ x: midX, y: midY }} className="absolute inset-0 grid place-items-center">
        <div className="w-[78%] max-w-md rounded-2xl border border-white/10 bg-[#080c19]/90 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur">
          <div className="flex items-center gap-1.5 border-b border-white/5 px-4 py-2.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-300/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            <span className="ml-2 font-mono text-[0.58rem] text-dim">creative-lab.ts</span>
          </div>
          <div className="space-y-1.5 p-4 font-mono text-[0.62rem] leading-relaxed">
            <p className="text-dim">
              <span className="text-violet">const</span> lab = <span className="text-cyan">await</span>{' '}
              createExperience(
            </p>
            <p className="pl-4 text-muted">{'{ depth, parallax, motion }'}</p>
            <p className="text-dim">);</p>
            <p className="pt-1 text-dim">
              <span className="text-blue">lab</span>.<span className="text-ink">render</span>(
              <span className="text-cyan">'interactive'</span>);
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div style={{ x: frontX, y: frontY }} className="absolute inset-0">
        <div className="absolute left-[8%] top-[18%] w-36 rounded-xl border border-white/10 bg-white/[0.03] p-3 backdrop-blur">
          <div className="flex items-center gap-2 text-cyan">
            <Database className="h-3.5 w-3.5" />
            <span className="font-mono text-[0.55rem] uppercase tracking-[0.15em]">Data</span>
          </div>
          <div className="mt-2 space-y-1.5">
            <div className="h-1.5 w-full rounded-full bg-white/10" />
            <div className="h-1.5 w-3/4 rounded-full bg-white/10" />
            <div className="h-1.5 w-1/2 rounded-full bg-cyan/40" />
          </div>
        </div>

        <div className="absolute bottom-[16%] right-[8%] w-36 rounded-xl border border-white/10 bg-white/[0.03] p-3 backdrop-blur">
          <div className="flex items-center gap-2 text-violet">
            <Gauge className="h-3.5 w-3.5" />
            <span className="font-mono text-[0.55rem] uppercase tracking-[0.15em]">Perf</span>
          </div>
          <div className="mt-2 flex items-end gap-1">
            {[40, 65, 52, 80, 60, 95].map((height, index) => (
              <span
                key={index}
                className="w-2 rounded-sm bg-[linear-gradient(to_top,#4f7cff,#8b5cf6)]"
                style={{ height: `${height * 0.32}px` }}
              />
            ))}
          </div>
        </div>

        <div className="absolute right-[16%] top-[14%] flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 backdrop-blur">
          <Code2 className="h-3 w-3 text-cyan" />
          <span className="font-mono text-[0.55rem] text-muted">TypeScript</span>
        </div>
      </motion.div>

      <motion.div style={{ x: chipX, y: chipY }} className="absolute inset-0">
        <span className="absolute left-[18%] bottom-[22%] rounded-full border border-cyan/30 bg-cyan/10 px-2.5 py-1 font-mono text-[0.55rem] text-cyan">
          React
        </span>
        <span className="absolute right-[24%] bottom-[32%] rounded-full border border-violet/30 bg-violet/10 px-2.5 py-1 font-mono text-[0.55rem] text-violet">
          SQL
        </span>
        <span className="absolute left-[26%] top-[30%] rounded-full border border-blue/30 bg-blue/10 px-2.5 py-1 font-mono text-[0.55rem] text-blue">
          API
        </span>
      </motion.div>

      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 font-mono text-[0.55rem] uppercase tracking-[0.2em] text-dim/70">
        Déplacez la souris
      </span>
    </div>
  );
}
