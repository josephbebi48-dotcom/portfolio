import { Fragment, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Database, Monitor, Network, Server, type LucideIcon } from 'lucide-react';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';
import { cn } from '@/lib/utils';

interface Step {
  id: string;
  label: string;
  hint: string;
  detail: string;
  tech: string[];
  icon: LucideIcon;
}

const STEPS: Step[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    hint: 'Interface & interactions',
    detail:
      'Le visiteur interagit avec l’interface. Les composants React envoient une requête et affichent un état de chargement puis le résultat.',
    tech: ['React', 'TypeScript', 'Accessibilité'],
    icon: Monitor,
  },
  {
    id: 'api',
    label: 'API',
    hint: 'Communication sécurisée',
    detail:
      'L’API reçoit la requête, valide les données et applique les règles de sécurité avant de transmettre au backend.',
    tech: ['REST', 'Validation', 'Auth'],
    icon: Network,
  },
  {
    id: 'backend',
    label: 'Backend',
    hint: 'Logique métier',
    detail:
      'Le serveur traite la demande, applique la logique métier et prépare la requête vers la base de données.',
    tech: ['Node.js', 'PHP', 'Architecture'],
    icon: Server,
  },
  {
    id: 'database',
    label: 'Base de données',
    hint: 'Données fiables',
    detail:
      'Les données sont lues ou écrites avec des requêtes optimisées, des contraintes d’intégrité et des permissions maîtrisées.',
    tech: ['PostgreSQL', 'SQL', 'Indexation'],
    icon: Database,
  },
];

function Connector({ delay, reduceMotion }: { delay: number; reduceMotion: boolean }) {
  return (
    <div className="relative flex items-center justify-center py-1 md:flex-1 md:py-0">
      <span className="h-6 w-px bg-[linear-gradient(to_bottom,rgba(79,124,255,0.4),rgba(139,92,246,0.4))] md:h-px md:w-full md:bg-[linear-gradient(to_right,rgba(79,124,255,0.5),rgba(139,92,246,0.5))]" />
      {reduceMotion ? null : (
        <motion.span
          className="absolute hidden h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_12px_3px_rgba(34,211,238,0.55)] md:block"
          animate={{ left: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay, ease: 'linear' }}
        />
      )}
    </div>
  );
}

export function ArchitectureFlow({ className }: { className?: string }) {
  const reduceMotion = usePrefersReducedMotion();
  const [selected, setSelected] = useState('api');
  const current = STEPS.find((step) => step.id === selected) ?? STEPS[0];
  const currentIndex = STEPS.findIndex((step) => step.id === current.id);

  return (
    <div className={cn('flex h-full w-full flex-col justify-center p-5 md:p-7', className)}>
      <div className="mb-5 flex items-center justify-between">
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-cyan">
          Cycle d’une requête
        </span>
        <span className="flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-dim">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          Actif
        </span>
      </div>

      <div className="flex flex-col gap-1 md:flex-row md:items-center">
        {STEPS.map((step, index) => {
          const Icon = step.icon;
          const active = selected === step.id;
          return (
            <Fragment key={step.id}>
              <button
                type="button"
                onClick={() => setSelected(step.id)}
                aria-pressed={active}
                className={cn(
                  'group relative flex flex-1 items-center gap-3 rounded-xl border px-3 py-3 text-left transition-all duration-300 md:flex-col md:gap-2 md:py-4 md:text-center',
                  active
                    ? 'border-cyan/50 bg-cyan/[0.06] shadow-[0_0_30px_-14px_rgba(34,211,238,0.8)]'
                    : 'border-line/60 bg-white/[0.015] hover:border-white/20 hover:bg-white/[0.04]',
                )}
              >
                <span
                  className={cn(
                    'grid h-9 w-9 shrink-0 place-items-center rounded-lg transition-colors duration-300',
                    active
                      ? 'bg-[linear-gradient(135deg,#4f7cff,#8b5cf6)] text-white'
                      : 'bg-white/5 text-muted group-hover:text-ink',
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span>
                  <span className="block font-display text-sm font-semibold text-ink">
                    {step.label}
                  </span>
                  <span className="hidden text-[0.62rem] text-dim md:block">{step.hint}</span>
                </span>
              </button>
              {index < STEPS.length - 1 ? (
                <Connector delay={index * 0.35} reduceMotion={reduceMotion} />
              ) : null}
            </Fragment>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 rounded-2xl border border-line/60 bg-surface/70 p-4 md:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-cyan">
              Étape {String(currentIndex + 1).padStart(2, '0')} · {current.label}
            </span>
            <span className="font-mono text-[0.6rem] text-dim">
              GET /api/{current.id} <span className="text-emerald-400">200</span>
            </span>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">{current.detail}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {current.tech.map((tech) => (
              <span key={tech} className="chip">
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <p className="mt-3 text-center font-mono text-[0.6rem] uppercase tracking-[0.18em] text-dim/70">
        Cliquez sur une étape pour explorer
      </p>
    </div>
  );
}
