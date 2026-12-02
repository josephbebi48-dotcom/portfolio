import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import {
  Building2,
  Code2,
  GraduationCap,
  Store,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { experience, type ExperienceIcon, type ExperienceItem } from '@/data/experience';
import { cn } from '@/lib/utils';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';

const ICONS: Record<ExperienceIcon, LucideIcon> = {
  store: Store,
  code: Code2,
  building: Building2,
  graduation: GraduationCap,
  zap: Zap,
};

const TYPE_LABEL: Record<ExperienceItem['type'], string> = {
  work: 'Expérience',
  internship: 'Stage',
  education: 'Formation',
};

const TYPE_STYLE: Record<ExperienceItem['type'], string> = {
  work: 'border-cyan/30 bg-cyan/10 text-cyan',
  internship: 'border-violet/30 bg-violet/10 text-violet',
  education: 'border-blue/30 bg-blue/10 text-blue',
};

function TimelineItem({ item, index }: { item: ExperienceItem; index: number }) {
  const reduceMotion = useReducedMotion();
  const Icon = ICONS[item.icon];
  const side = index % 2 === 0 ? 'left' : 'right';

  return (
    <li className="relative pl-12 md:pl-0">
      <span className="absolute left-4 top-4 z-10 -translate-x-1/2 md:left-1/2">
        <span
          className={cn(
            'relative grid h-8 w-8 place-items-center rounded-full border bg-void',
            item.current ? 'border-emerald-400/50 text-emerald-300' : 'border-white/15 text-cyan',
          )}
        >
          {item.current ? (
            <span className="absolute inline-flex h-2.5 w-2.5 animate-ping rounded-full bg-emerald-400/60" />
          ) : null}
          <Icon className="h-3.5 w-3.5" />
        </span>
      </span>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 22, x: 0 }}
        whileInView={{ opacity: 1, y: 0, x: 0 }}
        viewport={{ once: true, margin: '-12% 0px' }}
        transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'md:w-[calc(50%-2.5rem)]',
          side === 'left' ? 'md:mr-auto md:pr-10' : 'md:ml-auto md:pl-10',
        )}
      >
        <div className="panel panel-hover p-5 md:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                'rounded-full border px-2.5 py-0.5 font-mono text-[0.55rem] uppercase tracking-[0.16em]',
                TYPE_STYLE[item.type],
              )}
            >
              {TYPE_LABEL[item.type]}
            </span>
            {item.current ? (
              <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-emerald-300">
                En cours
              </span>
            ) : null}
            {item.period ? (
              <span className="ml-auto font-mono text-[0.6rem] text-dim">{item.period}</span>
            ) : null}
          </div>

          <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-ink">
            {item.title}
          </h3>
          {item.organisation ? (
            <p className="mt-0.5 text-xs text-cyan/80">{item.organisation}</p>
          ) : null}
          <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.description}</p>

          {item.highlights?.length ? (
            <ul className="mt-3.5 flex flex-wrap gap-1.5">
              {item.highlights.map((highlight) => (
                <li key={highlight} className="chip">
                  {highlight}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </motion.div>
    </li>
  );
}

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 55%'],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <section id="experience" className="section relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 rounded-full bg-violet/10 blur-[120px]" />

      <div className="container-shell relative">
        <SectionHeading
          eyebrow="Parcours"
          title={
            <>
              Un chemin entre <span className="gradient-text">technique</span> et{' '}
              <span className="gradient-text">données</span>.
            </>
          }
          description="Formations, expériences et étapes qui ont construit ma manière d’aborder le développement et l’administration des systèmes d’information."
        />

        <div ref={timelineRef} className="relative mt-14">
          <span className="absolute bottom-0 left-4 top-0 w-px -translate-x-1/2 bg-line/60 md:left-1/2" />
          <motion.span
            aria-hidden="true"
            className="timeline-line absolute bottom-0 left-4 top-0 w-px -translate-x-1/2 origin-top md:left-1/2"
            style={{ scaleY: reduceMotion ? 1 : progress }}
          />

          <ol className="space-y-8 md:space-y-12">
            {experience.map((item, index) => (
              <TimelineItem key={item.id} item={item} index={index} />
            ))}
          </ol>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-10 rounded-xl border border-line/60 bg-white/[0.02] px-4 py-3 text-center text-xs text-dim">
            Les dates et descriptions sont centralisées dans{' '}
            <code className="text-cyan">src/data/experience.ts</code> pour être modifiées facilement.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
