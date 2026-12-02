import { ArrowUpRight, AppWindow, Check, Database, Monitor, Network, type LucideIcon } from 'lucide-react';
import { services, type ServiceIconKey } from '@/data/services';
import { scrollToId } from '@/lib/smoothScroll';
import { useI18n } from '@/i18n';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { TiltCard } from '@/components/TiltCard';

const ICONS: Record<ServiceIconKey, LucideIcon> = {
  web: Monitor,
  app: AppWindow,
  database: Database,
  system: Network,
};

export function Services() {
  const { t } = useI18n();

  return (
    <section id="services" className="section relative overflow-hidden">
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-blue/10 blur-[120px]" />

      <div className="container-shell relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Services"
            title={
              <>
                Des solutions <span className="gradient-text">sur mesure</span>.
              </>
            }
            description="De l’idée à la mise en production : j’accompagne la conception, le développement et la structuration de vos données."
          />
          <Reveal delay={0.1}>
            <button
              type="button"
              onClick={() => scrollToId('contact')}
              className="btn btn-ghost"
            >
              {t.cta.letsTalk}
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {services.map((service, index) => {
            const Icon = ICONS[service.icon];
            return (
              <Reveal key={service.id} delay={index * 0.07}>
                <TiltCard
                  wrapperClassName="h-full"
                  className="card-sheen panel panel-hover group relative flex h-full flex-col p-6 md:p-7"
                >
                  <span className="pointer-events-none absolute right-5 top-4 font-display text-6xl font-bold text-white/[0.04] transition-colors duration-500 group-hover:text-white/[0.07]">
                    {service.index}
                  </span>

                  <span
                    className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 text-ink transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
                    style={{
                      background: `linear-gradient(140deg, ${service.accent[0]}33, ${service.accent[1]}18)`,
                    }}
                  >
                    <Icon className="h-5 w-5" style={{ color: service.accent[1] }} />
                  </span>

                  <h3 className="mt-5 font-display text-xl font-semibold text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>

                  <ul className="mt-5 space-y-2">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-muted">
                        <span className="grid h-4 w-4 place-items-center rounded-full bg-cyan/10 text-cyan">
                          <Check className="h-2.5 w-2.5" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => scrollToId('contact')}
                    className="mt-6 inline-flex items-center gap-1.5 self-start text-xs font-medium text-cyan transition-colors hover:text-ink"
                  >
                    Discuter de ce service
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>

                  <span
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${service.accent[0]}, ${service.accent[1]}, transparent)`,
                    }}
                  />
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
