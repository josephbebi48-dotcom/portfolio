import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { site } from '@/config/site';
import { useI18n } from '@/i18n';
import { scrollToId } from '@/lib/smoothScroll';
import { AnimatedText } from '@/components/AnimatedText';
import { Magnetic } from '@/components/Magnetic';

const HeroScene = lazy(() =>
  import('@/components/three/HeroScene').then((module) => ({ default: module.HeroScene })),
);

const STACK = ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Three.js'];

function RoleRotator({ active }: { active: boolean }) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion || !active) return;
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % site.roles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [reduceMotion, active]);

  if (reduceMotion) {
    return <span className="gradient-text">{site.roles.join(' · ')}</span>;
  }

  return (
    <span className="relative inline-flex h-[1.5em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={site.roles[index]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="gradient-text whitespace-nowrap"
        >
          {site.roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Hero({ ready }: { ready: boolean }) {
  const { t } = useI18n();
  const reduceMotion = useReducedMotion();

  const show = ready || Boolean(reduceMotion);

  return (
    <section id="home" className="relative isolate min-h-[100svh] overflow-hidden pt-28 pb-16">
      <Suspense
        fallback={
          <div
            aria-hidden="true"
            className="absolute inset-0 h-full w-full bg-[radial-gradient(42%_46%_at_72%_45%,rgba(79,124,255,0.22),rgba(139,92,246,0.12)_45%,transparent_72%)]"
          />
        }
      >
        <HeroScene className="absolute inset-0 h-full w-full opacity-90" />
      </Suspense>

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,#05060d_0%,rgba(5,6,13,0.92)_28%,rgba(5,6,13,0.35)_58%,rgba(5,6,13,0.1)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_100%,rgba(5,6,13,0.95),transparent_60%)]" />
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" />
      <div className="noise" />

      <div className="container-shell relative flex min-h-[calc(100svh-11rem)] flex-col justify-center">
        <motion.div
          initial={reduceMotion ? false : 'hidden'}
          animate={show ? 'show' : 'hidden'}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
          }}
          className="max-w-2xl"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 18 },
              show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-muted">
              {site.availability}
            </span>
          </motion.div>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="mt-7 flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.32em] text-cyan"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Portfolio · {new Date().getFullYear()}
          </motion.p>

          <h1 className="display mt-4 text-[clamp(3.4rem,11vw,8.5rem)] leading-[0.86] text-ink">
            <span className="block">
              <AnimatedText text="JOSEPH" delay={0.15} stagger={0.045} play={show} />
            </span>
            <span className="mt-1 block">
              <AnimatedText
                text="BEBI"
                className="gradient-text"
                delay={0.45}
                stagger={0.06}
                play={show}
              />
            </span>
          </h1>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-lg text-muted md:text-2xl"
          >
            <span className="text-ink">Je suis</span>
            <RoleRotator active={show} />
          </motion.div>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="mt-5 max-w-lg text-pretty text-base leading-relaxed text-muted md:text-lg"
          >
            Je donne vie aux idées grâce au code, à la créativité et à la technologie.
            Solutions web sur mesure, applications modernes et bases de données fiables.
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 18 },
              show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <button
                type="button"
                onClick={() => scrollToId('projects')}
                className="btn btn-primary px-6 py-3.5"
                data-cursor-label="Projets"
              >
                {t.cta.viewProjects}
                <ArrowDown className="h-4 w-4" />
              </button>
            </Magnetic>
            <Magnetic>
              <button
                type="button"
                onClick={() => scrollToId('contact')}
                className="btn btn-ghost px-6 py-3.5"
                data-cursor-label="Contact"
              >
                {t.cta.contact}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </Magnetic>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { duration: 0.9, delay: 0.2 } },
            }}
            className="mt-10 flex flex-wrap items-center gap-2"
          >
            {STACK.map((tech) => (
              <span key={tech} className="chip">
                {tech}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToId('about')}
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={show ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-dim transition-colors hover:text-ink md:flex"
        aria-label={t.cta.scroll}
      >
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.35em]">{t.cta.scroll}</span>
        <span className="relative flex h-9 w-5 items-start justify-center rounded-full border border-white/20 pt-1.5">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-cyan"
            animate={reduceMotion ? undefined : { y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.button>
    </section>
  );
}
