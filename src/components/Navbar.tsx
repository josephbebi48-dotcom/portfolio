import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { site } from '@/config/site';
import { useI18n } from '@/i18n';
import { useActiveSection } from '@/lib/useActiveSection';
import { scrollToId, scrollToTop, stopScroll } from '@/lib/smoothScroll';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { id: 'home', key: 'home' },
  { id: 'about', key: 'about' },
  { id: 'skills', key: 'skills' },
  { id: 'services', key: 'services' },
  { id: 'projects', key: 'projects' },
  { id: 'experience', key: 'experience' },
  { id: 'lab', key: 'lab' },
] as const;

const NAV_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar() {
  const { t } = useI18n();
  const active = useActiveSection(NAV_IDS);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    stopScroll(true);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      stopScroll(false);
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const goTo = (id: string) => {
    if (open) {
      setOpen(false);
      window.setTimeout(() => scrollToId(id), 220);
    } else {
      scrollToId(id);
    }
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-[85] transition-all duration-500',
          scrolled ? 'py-2.5' : 'py-4 md:py-6',
        )}
      >
        <div className="container-shell">
          <div
            className={cn(
              'flex items-center justify-between gap-4 rounded-2xl px-3 py-2 transition-all duration-500 md:px-4',
              scrolled
                ? 'border border-white/10 bg-void/70 shadow-[0_18px_50px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl'
                : 'border border-transparent',
            )}
          >
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Retour en haut"
              className="group flex items-center gap-2.5"
            >
              <span className="relative grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-[linear-gradient(140deg,rgba(79,124,255,0.22),rgba(139,92,246,0.12))]">
                <span className="display gradient-text text-sm">{site.logoText}</span>
                <span className="absolute -inset-px rounded-xl border border-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:linear-gradient(140deg,#4f7cff,#8b5cf6,#22d3ee)_border-box] [-webkit-mask:linear-gradient(#000_0_0)_padding-box,linear-gradient(#000_0_0)] [-webkit-mask-composite:xor] [mask-composite:exclude]" />
              </span>
              <span className="hidden flex-col leading-tight sm:flex">
                <span className="font-display text-sm font-semibold tracking-tight text-ink">
                  {site.name}
                </span>
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-dim">
                  Web · Data
                </span>
              </span>
            </button>

            <nav aria-label="Navigation principale" className="hidden lg:block">
              <ul className="flex items-center gap-0.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = active === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(event) => {
                          event.preventDefault();
                          goTo(item.id);
                        }}
                        aria-current={isActive ? 'page' : undefined}
                        className={cn(
                          'relative block rounded-full px-3 py-2 text-[0.82rem] font-medium transition-colors duration-300',
                          isActive ? 'text-ink' : 'text-muted hover:text-ink',
                        )}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="nav-active"
                            className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.06]"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          />
                        ) : null}
                        {t.nav[item.key]}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  goTo('contact');
                }}
                className="btn btn-primary hidden !px-4 !py-2.5 !text-[0.8rem] sm:inline-flex"
                data-cursor-label="Contact"
              >
                {t.cta.contact}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-ink transition-colors hover:border-white/25 lg:hidden"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {open ? (
                    <motion.span
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="h-5 w-5" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="open"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="h-5 w-5" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[80] flex flex-col bg-void/97 backdrop-blur-2xl lg:hidden"
          >
            <div className="grid-bg absolute inset-0 opacity-50" />
            <div className="noise" />
            <motion.nav
              aria-label="Navigation mobile"
              initial="hidden"
              animate="show"
              exit="exit"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.055, delayChildren: 0.12 } },
                exit: { transition: { staggerChildren: 0.02, staggerDirection: -1 } },
              }}
              className="container-shell relative flex flex-1 flex-col justify-center pt-24 pb-10"
            >
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item, index) => (
                  <motion.li
                    key={item.id}
                    variants={{
                      hidden: { opacity: 0, y: 26 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
                      exit: { opacity: 0, y: 16, transition: { duration: 0.2 } },
                    }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={(event) => {
                        event.preventDefault();
                        goTo(item.id);
                      }}
                      className="group flex items-baseline gap-4 border-b border-white/[0.06] py-3.5"
                    >
                      <span className="font-mono text-[0.62rem] text-cyan/60">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="display text-3xl text-ink transition-colors group-hover:text-cyan sm:text-4xl">
                        {t.nav[item.key]}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.15 } },
                  exit: { opacity: 0 },
                }}
                className="mt-10 flex flex-col gap-5"
              >
                <a
                  href="#contact"
                  onClick={(event) => {
                    event.preventDefault();
                    goTo('contact');
                  }}
                  className="btn btn-primary w-full"
                >
                  {t.cta.contact}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-dim">
                  <span className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    {site.availability}
                  </span>
                  {site.email ? <span className="font-mono">{site.email}</span> : null}
                </div>
              </motion.div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
