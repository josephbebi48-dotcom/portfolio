import type { ReactNode } from 'react';
import {
  AppWindow,
  BarChart3,
  Code2,
  Database,
  Network,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { site } from '@/config/site';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { AboutPortrait } from '@/components/about/AboutPortrait';
import { AboutSocials } from '@/components/about/AboutSocials';

const FOCUS: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Développement web',
    description: 'Interfaces modernes et performantes.',
    icon: Code2,
  },
  {
    title: 'Développement d’applications',
    description: 'Solutions métier sur mesure.',
    icon: AppWindow,
  },
  {
    title: 'Administration de bases de données',
    description: 'Modélisation, sécurité et optimisation.',
    icon: Database,
  },
  {
    title: 'Conception de systèmes',
    description: 'Architecture claire et évolutive.',
    icon: Network,
  },
  {
    title: 'Analyse des données',
    description: 'Structuration et fiabilité.',
    icon: BarChart3,
  },
  {
    title: 'Résolution de problèmes',
    description: 'Approche méthodique et pragmatique.',
    icon: Wrench,
  },
];

function Highlight({ children }: { children: ReactNode }) {
  return (
    <span className="relative whitespace-nowrap font-medium text-ink">
      <span className="relative z-10">{children}</span>
      <span className="absolute inset-x-0 bottom-0 -z-0 h-[0.35em] rounded-sm bg-[linear-gradient(90deg,rgba(79,124,255,0.5),rgba(139,92,246,0.5),rgba(34,211,238,0.42))] bg-[length:200%_100%] animate-[gradient-pan_7s_ease-in-out_infinite]" />
    </span>
  );
}

export function About() {
  return (
    <section id="about" className="section relative overflow-hidden">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue/10 blur-[120px]" />

      <div className="container-shell relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div className="order-2 lg:order-1">
            <SectionHeading
              eyebrow="À propos"
              title={
                <>
                  Derrière chaque ligne de code,{' '}
                  <span className="gradient-text">une vision.</span>
                </>
              }
            />

            <Reveal delay={0.05}>
              <div className="mt-7 flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-[linear-gradient(145deg,rgba(79,124,255,0.28),rgba(139,92,246,0.18))] font-display text-sm font-bold tracking-tight text-ink shadow-[0_0_32px_-14px_rgba(79,124,255,0.9)]">
                  {site.initials}
                </span>
                <div>
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.28em] text-dim">
                    Identité
                  </p>
                  <h3 className="display mt-1.5 text-2xl text-ink md:text-3xl">
                    {site.fullName.toUpperCase()}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium leading-relaxed md:text-sm">
                    <span className="gradient-text font-semibold">Développeur Web</span>
                    <span className="mx-1.5 text-dim">|</span>
                    <span className="text-ink/90">Administrateur de bases de données</span>
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="mt-6 space-y-4 text-pretty leading-relaxed text-muted">
              <Reveal delay={0.1}>
                <p>
                  Passionné par les <Highlight>nouvelles technologies</Highlight> et la création de{' '}
                  <Highlight>solutions numériques</Highlight>, je suis développeur web et
                  administrateur de bases de données.
                </p>
              </Reveal>
              <Reveal delay={0.16}>
                <p>
                  J’aime transformer les idées en <Highlight>applications modernes</Highlight>,
                  concevoir des <Highlight>expériences digitales intuitives</Highlight> et mettre
                  en place des <Highlight>systèmes de gestion de données</Highlight>{' '}
                  <span className="font-medium text-ink">performants</span> et{' '}
                  <span className="font-medium text-ink">fiables</span>.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.22}>
              <AboutSocials />
            </Reveal>

            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              {FOCUS.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={0.05 + index * 0.05}>
                    <div className="group flex items-start gap-3 rounded-xl border border-line/60 bg-white/[0.015] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.04]">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-[linear-gradient(140deg,rgba(79,124,255,0.18),rgba(139,92,246,0.1))] text-cyan transition-colors duration-300 group-hover:text-ink">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block text-sm font-medium text-ink">{item.title}</span>
                        <span className="mt-0.5 block text-xs leading-snug text-dim">
                          {item.description}
                        </span>
                      </span>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <div className="relative order-1 lg:order-2">
            <AboutPortrait />
          </div>
        </div>

        <Reveal delay={0.1}>
          <blockquote className="mt-16 rounded-2xl border border-line/60 bg-white/[0.02] p-6 md:p-8">
            <p className="max-w-3xl font-display text-lg leading-snug text-ink md:text-2xl">
              « Je conçois des solutions où la{' '}
              <span className="gradient-text">performance technique</span> rencontre l’
              <span className="gradient-text">expérience utilisateur</span>. »
            </p>
            <footer className="mt-4 font-mono text-[0.62rem] uppercase tracking-[0.24em] text-dim">
              — {site.name}, développeur web & data
            </footer>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
