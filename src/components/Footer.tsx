import { ArrowUp, ArrowUpRight, MapPin } from 'lucide-react';
import { site, mailtoUrl } from '@/config/site';
import { useI18n } from '@/i18n';
import { scrollToId, scrollToTop } from '@/lib/smoothScroll';
import { Reveal } from './Reveal';
import { SocialLinks } from './SocialLinks';

const NAV_LINKS = [
  { id: 'about', label: 'À propos' },
  { id: 'skills', label: 'Compétences' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projets' },
  { id: 'experience', label: 'Parcours' },
  { id: 'lab', label: 'Laboratoire' },
  { id: 'contact', label: 'Contact' },
];

const MARQUEE = [
  'Développeur Web',
  'Applications',
  'Bases de données',
  'Architecture',
  'UI / UX',
  'Créativité',
];

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line/60 bg-night/40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(79,124,255,0.6),rgba(139,92,246,0.6),transparent)]" />

      <div className="relative overflow-hidden border-b border-line/40 py-4">
        <div className="flex w-max animate-marquee gap-8 whitespace-nowrap will-change-transform">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-8" aria-hidden={copy === 1}>
              {MARQUEE.map((word) => (
                <span
                  key={`${copy}-${word}`}
                  className="flex items-center gap-8 font-display text-sm uppercase tracking-[0.25em] text-dim/70"
                >
                  {word}
                  <span className="h-1 w-1 rounded-full bg-cyan/60" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="container-shell relative py-16 md:py-20">
        <Reveal>
          <div className="flex flex-col gap-8 border-b border-line/50 pb-14 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Contact</span>
              <h2 className="display mt-5 text-4xl text-balance md:text-6xl">
                Construisons quelque chose{' '}
                <span className="gradient-text">d’exceptionnel</span> ensemble.
              </h2>
            </div>
            <div className="flex flex-col gap-3">
              {site.email ? (
                <a
                  href={mailtoUrl()}
                  className="group inline-flex items-center gap-3 text-lg text-ink transition-colors hover:text-cyan"
                  data-cursor-label="Écrire"
                >
                  <span className="link-underline break-all">{site.email}</span>
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ) : null}
              <button
                type="button"
                onClick={() => scrollToId('contact')}
                className="btn btn-ghost self-start"
              >
                {t.cta.contact}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-[linear-gradient(140deg,rgba(79,124,255,0.22),rgba(139,92,246,0.12))]">
                <span className="display gradient-text text-sm">{site.logoText}</span>
              </span>
              <div>
                <p className="font-display text-base font-semibold text-ink">{site.name}</p>
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-dim">
                  Développeur & Data
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{site.intro}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-dim">
              <span className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {site.availability}
              </span>
              {site.location ? (
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  {site.location}
                </span>
              ) : null}
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-dim">
              Navigation
            </p>
            <ul className="mt-4 grid gap-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToId(link.id);
                    }}
                    className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
                  >
                    <span className="h-px w-0 bg-cyan transition-all duration-300 group-hover:w-4" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-dim">
              Réseaux & contact
            </p>
            <SocialLinks className="mt-4" />
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line/50 pt-6 text-xs text-dim md:flex-row md:items-center">
          <p>
            © {year} {site.name}. {t.common.rights}
          </p>
          <p className="text-dim/80">{t.common.builtWith}</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 rounded-full border border-line/70 px-3.5 py-2 text-xs text-muted transition-colors hover:border-white/25 hover:text-ink"
          >
            {t.cta.backToTop}
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
