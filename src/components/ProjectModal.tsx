import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Code2, X } from 'lucide-react';
import type { Project } from '@/data/projects';
import { stopScroll } from '@/lib/smoothScroll';
import { ProjectCover } from './ProjectCover';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    previouslyFocused.current = document.activeElement as HTMLElement | null;
    stopScroll(true);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      stopScroll(false);
      previouslyFocused.current?.focus?.();
    };
  }, [project, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project ? (
        <motion.div
          key="project-modal"
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          role="presentation"
        >
          <div className="absolute inset-0 bg-void/80 backdrop-blur-xl" />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95)]"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Fermer la présentation"
              className="absolute right-3 top-3 z-20 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-void/70 text-ink backdrop-blur transition-colors hover:border-white/30 hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative h-52 shrink-0 md:h-64">
              <ProjectCover cover={project.cover} accent={project.accent} />
              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/15 bg-void/60 px-2.5 py-1 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-muted">
                  Démonstration
                </span>
              </div>
            </div>

            <div className="overflow-y-auto p-5 md:p-7" data-lenis-prevent>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-dim">
                <span className="text-cyan">{project.categoryLabel}</span>
                <span className="h-1 w-1 rounded-full bg-white/20" />
                <span>{project.year}</span>
              </div>

              <h3
                id="project-modal-title"
                className="display mt-2 text-3xl text-ink md:text-4xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-cyan/80">{project.tagline}</p>

              <p className="mt-4 text-sm leading-relaxed text-muted">{project.description}</p>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-dim">
                    Fonctionnalités principales
                  </p>
                  <ul className="mt-3 space-y-2">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-muted">
                        <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-cyan/10 text-cyan">
                          <Check className="h-2.5 w-2.5" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-dim">
                    Technologies
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <li key={tech} className="chip">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-line/60 pt-5">
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary !px-5 !py-2.5 !text-xs"
                  >
                    Voir le projet
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : null}
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost !px-5 !py-2.5 !text-xs"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    Code source
                  </a>
                ) : null}
                {!project.demoUrl && !project.repoUrl ? (
                  <p className="text-xs text-dim">
                    Projet de démonstration — les liens de démonstration et de code source seront
                    renseignés dans <code className="text-cyan">src/data/projects.ts</code>.
                  </p>
                ) : null}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
