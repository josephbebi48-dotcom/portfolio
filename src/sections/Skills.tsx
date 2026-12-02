import { Fragment } from 'react';
import { motion } from 'motion/react';
import { Code2, Database, Server, Wrench, type LucideIcon } from 'lucide-react';
import { architectureSteps, skillCategories, type SkillIconKey } from '@/data/skills';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { TiltCard } from '@/components/TiltCard';

const ICONS: Record<SkillIconKey, LucideIcon> = {
  frontend: Code2,
  backend: Server,
  database: Database,
  tools: Wrench,
};

function MiniArchitecture() {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <div className="panel p-5 md:p-6">
      <div className="flex flex-col gap-1 md:flex-row md:items-center">
        {architectureSteps.map((step, index) => (
          <Fragment key={step.id}>
            <div className="group relative flex-1 rounded-xl border border-line/60 bg-white/[0.015] px-3 py-3 text-center transition-colors duration-300 hover:border-cyan/40 hover:bg-cyan/[0.04]">
              <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-cyan/70">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="mt-0.5 font-display text-sm font-semibold text-ink">{step.label}</p>
              <p className="text-[0.62rem] text-dim">{step.hint}</p>
            </div>
            {index < architectureSteps.length - 1 ? (
              <div className="relative flex items-center justify-center py-0.5 md:flex-1 md:py-0">
                <span className="h-4 w-px bg-[linear-gradient(to_bottom,rgba(79,124,255,0.4),rgba(139,92,246,0.4))] md:h-px md:w-full md:bg-[linear-gradient(to_right,rgba(79,124,255,0.5),rgba(139,92,246,0.5))]" />
                {reduceMotion ? null : (
                  <motion.span
                    className="absolute hidden h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_10px_2px_rgba(34,211,238,0.55)] md:block"
                    animate={{ left: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 2.1, repeat: Infinity, delay: index * 0.4, ease: 'linear' }}
                  />
                )}
              </div>
            ) : null}
          </Fragment>
        ))}
      </div>
      <p className="mt-4 text-center font-mono text-[0.58rem] uppercase tracking-[0.2em] text-dim">
        Le parcours d’une donnée, de l’interface jusqu’à la base
      </p>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgba(139,92,246,0.5),transparent)]" />
      <div className="pointer-events-none absolute -right-32 top-1/3 h-80 w-80 rounded-full bg-cyan/10 blur-[110px]" />

      <div className="container-shell relative">
        <SectionHeading
          eyebrow="Compétences"
          title={
            <>
              Un socle technique <span className="gradient-text">complet</span>.
            </>
          }
          description="Du front-end à la base de données, en passant par la logique serveur : une maîtrise de bout en bout pour concevoir des systèmes cohérents."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {skillCategories.map((category, index) => {
            const Icon = ICONS[category.icon];
            return (
              <Reveal key={category.id} delay={index * 0.07}>
                <TiltCard wrapperClassName="h-full" className="card-sheen panel panel-hover h-full p-6 md:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 text-ink"
                      style={{
                        background: `linear-gradient(140deg, ${category.accent[0]}33, ${category.accent[1]}18)`,
                      }}
                    >
                      <Icon className="h-5 w-5" style={{ color: category.accent[1] }} />
                    </span>
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-dim">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-ink">
                    {category.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-cyan/70">
                    {category.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{category.description}</p>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <li key={skill.name} className="chip">
                        {skill.name}
                      </li>
                    ))}
                  </ul>

                  {category.skills.some((skill) => skill.level !== undefined) ? (
                    <ul className="mt-5 space-y-2.5">
                      {category.skills
                        .filter((skill) => skill.level !== undefined)
                        .map((skill) => (
                          <li key={skill.name}>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-muted">{skill.name}</span>
                              <span className="font-mono text-dim">{skill.level}%</span>
                            </div>
                            <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-white/5">
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${skill.level}%`,
                                  background: `linear-gradient(90deg, ${category.accent[0]}, ${category.accent[1]})`,
                                }}
                              />
                            </div>
                          </li>
                        ))}
                    </ul>
                  ) : null}

                  <span
                    className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-20 blur-2xl"
                    style={{ background: category.accent[0] }}
                  />
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} className="mt-8">
          <MiniArchitecture />
        </Reveal>
      </div>
    </section>
  );
}
