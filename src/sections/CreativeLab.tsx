import { useState, type ComponentType } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FlaskConical, MousePointerClick } from 'lucide-react';
import { labExperiences, type LabExperienceId } from '@/data/lab';
import { cn } from '@/lib/utils';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { ParticleField } from '@/components/lab/ParticleField';
import { CodeRain } from '@/components/lab/CodeRain';
import { ArchitectureFlow } from '@/components/lab/ArchitectureFlow';
import { ParallaxScene } from '@/components/lab/ParallaxScene';
import { LabDatabase3D } from '@/components/lab/LabDatabase3D';
import { LabNetwork3D } from '@/components/lab/LabNetwork3D';
import { ManipulableObject } from '@/components/lab/ManipulableObject';

type StageComponent = ComponentType<{ className?: string }>;

const STAGE: Record<LabExperienceId, StageComponent> = {
  particles: ParticleField,
  database3d: LabDatabase3D,
  network3d: LabNetwork3D,
  coderain: CodeRain,
  architecture: ArchitectureFlow,
  manipulable: ManipulableObject,
  parallax: ParallaxScene,
};

export function CreativeLab() {
  const [activeId, setActiveId] = useState<LabExperienceId>('particles');
  const active = labExperiences.find((item) => item.id === activeId) ?? labExperiences[0];
  const ActiveStage = STAGE[active.id];

  return (
    <section id="lab" className="section relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(34,211,238,0.4),transparent)]" />
      <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-cyan/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-violet/10 blur-[120px]" />

      <div className="container-shell relative">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Laboratoire créatif"
            title={
              <>
                Des expériences <span className="gradient-text">vivantes</span>.
              </>
            }
            description="Une sélection d’expérimentations interactives réellement fonctionnelles : particules, 3D temps réel, visualisations et parallaxe."
          />
          <Reveal delay={0.1}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-dim">
              <FlaskConical className="h-3.5 w-3.5 text-cyan" />
              {labExperiences.length} expériences
            </span>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[310px_1fr]">
          <Reveal className="min-w-0">
            <div
              role="tablist"
              aria-label="Expériences du laboratoire"
              aria-orientation="vertical"
              className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
            >
              {labExperiences.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="lab-stage"
                    onClick={() => setActiveId(item.id)}
                    className={cn(
                      'group relative min-w-[230px] shrink-0 rounded-xl border p-3.5 text-left transition-all duration-300 lg:min-w-0 lg:w-full',
                      isActive
                        ? 'border-cyan/40 bg-cyan/[0.05] shadow-[0_0_30px_-16px_rgba(34,211,238,0.8)]'
                        : 'border-line/60 bg-white/[0.015] hover:border-white/20 hover:bg-white/[0.04]',
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-cyan/70">
                        {item.index}
                      </span>
                      {isActive ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_8px_2px_rgba(34,211,238,0.6)]" />
                      ) : null}
                    </div>
                    <p className="mt-1 font-display text-sm font-semibold text-ink">{item.title}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-dim"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0">
            <div className="panel flex h-full flex-col overflow-hidden">
              <div className="flex items-center justify-between gap-3 border-b border-white/5 px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                  <span className="h-2 w-2 rounded-full bg-amber-300/80" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-[0.58rem] text-dim">lab / {active.id}</span>
                </div>
                <div className="hidden items-center gap-1.5 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-dim sm:flex">
                  <MousePointerClick className="h-3 w-3 text-cyan" />
                  Temps réel
                </div>
              </div>

              <div
                id="lab-stage"
                role="tabpanel"
                className="relative h-[360px] overflow-hidden bg-[#05060d] sm:h-[420px] lg:h-[500px]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <ActiveStage className="h-full w-full" />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="border-t border-white/5 px-4 py-3">
                <p className="text-xs leading-relaxed text-muted">{active.description}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
