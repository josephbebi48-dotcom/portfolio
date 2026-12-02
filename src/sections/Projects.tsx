import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Info } from 'lucide-react';
import { projectCategories, projects, type Project, type ProjectCategory } from '@/data/projects';
import { useI18n } from '@/i18n';
import { cn } from '@/lib/utils';
import { ProjectCover } from '@/components/ProjectCover';
import { ProjectModal } from '@/components/ProjectModal';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { TiltCard } from '@/components/TiltCard';

type Filter = 'all' | ProjectCategory;

export function Projects() {
  const { t } = useI18n();
  const [filter, setFilter] = useState<Filter>('all');
  const [active, setActive] = useState<Project | null>(null);

  const filtered = useMemo(
    () => (filter === 'all' ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  );

  const countFor = (key: Filter) =>
    key === 'all' ? projects.length : projects.filter((project) => project.category === key).length;

  const open = (project: Project) => setActive(project);

  return (
    <section id="projects" className="section relative overflow-hidden">
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-blue/10 blur-[130px]" />
      <div className="pointer-events-none absolute -left-40 bottom-10 h-96 w-96 rounded-full bg-violet/10 blur-[130px]" />

      <div className="container-shell relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Projets"
            title={
              <>
                Des réalisations <span className="gradient-text">concrètes</span>.
              </>
            }
            description="Une sélection de projets de démonstration illustrant mon approche du développement web, des applications et des bases de données."
          />
          <Reveal delay={0.1}>
            <div className="flex items-start gap-2 rounded-xl border border-line/60 bg-white/[0.02] px-3.5 py-3 text-xs text-dim md:max-w-xs">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
              <p>{t.common.demoNote}</p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <div
            role="group"
            aria-label="Filtrer les projets par catégorie"
            className="mt-9 flex flex-wrap gap-2"
          >
            {projectCategories.map((category) => {
              const isActive = filter === category.key;
              return (
                <button
                  key={category.key}
                  type="button"
                  onClick={() => setFilter(category.key)}
                  aria-pressed={isActive}
                  className={cn(
                    'relative rounded-full border px-4 py-2 text-xs font-medium transition-colors duration-300',
                    isActive
                      ? 'border-cyan/40 text-ink'
                      : 'border-line/70 text-muted hover:border-white/20 hover:text-ink',
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 -z-10 rounded-full bg-[linear-gradient(120deg,rgba(79,124,255,0.18),rgba(139,92,246,0.18),rgba(34,211,238,0.14))]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  ) : null}
                  {category.label}
                  <span className="ml-1.5 font-mono text-[0.6rem] text-dim">
                    {String(countFor(category.key)).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-8% 0px' }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
                transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3), ease: [0.22, 1, 0.36, 1] }}
                role="button"
                tabIndex={0}
                aria-label={`Voir le projet ${project.title}`}
                data-cursor-label="Voir"
                onClick={() => open(project)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    open(project);
                  }
                }}
                className="group cursor-pointer rounded-[1.35rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
              >
                <TiltCard
                  wrapperClassName="h-full"
                  className="panel panel-hover h-full overflow-hidden text-left"
                >
                  <div className="relative aspect-[16/11] overflow-hidden">
                    <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.06]">
                      <ProjectCover cover={project.cover} accent={project.accent} />
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(5,6,13,0.85),transparent_55%)]" />

                    <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-void/50 px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted backdrop-blur">
                      {project.categoryLabel}
                    </span>
                    <span className="absolute right-3 top-3 rounded-full border border-white/10 bg-void/40 px-2 py-1 font-mono text-[0.55rem] text-dim backdrop-blur">
                      {project.year}
                    </span>
                    <span className="absolute bottom-3 right-3 grid h-9 w-9 translate-y-2 place-items-center rounded-full bg-white text-void opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="font-display text-lg font-semibold text-ink transition-colors duration-300 group-hover:text-cyan">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                      {project.tagline}
                    </p>

                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 3).map((tech) => (
                        <li key={tech} className="chip !text-[0.62rem]">
                          {tech}
                        </li>
                      ))}
                      {project.stack.length > 3 ? (
                        <li className="chip !text-[0.62rem]">+{project.stack.length - 3}</li>
                      ) : null}
                    </ul>

                    <span className="mt-4 inline-flex items-center gap-1.5 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-cyan">
                      Voir le détail
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </TiltCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
