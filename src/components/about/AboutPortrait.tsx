import { lazy, Suspense, useRef, useState, type PointerEvent } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { site } from '@/config/site';
import { useDeviceCapability } from '@/lib/useDeviceCapability';
import { cn } from '@/lib/utils';

const AboutScene = lazy(() =>
  import('@/components/three/AboutScene').then((module) => ({ default: module.AboutScene })),
);

const MAX_TILT = 8;

interface AboutPortraitProps {
  className?: string;
}

/**
 * Portrait premium de la section « À propos » :
 * photo réelle, profondeur 3D, parallaxe souris, halo et éléments tech.
 */
export function AboutPortrait({ className }: AboutPortraitProps) {
  const photos = site.aboutPhotos;
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const { isMobile } = useDeviceCapability();
  const frameRef = useRef<HTMLDivElement>(null);

  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const springX = useSpring(targetX, { stiffness: 120, damping: 20, mass: 0.5 });
  const springY = useSpring(targetY, { stiffness: 120, damping: 20, mass: 0.5 });

  const rotateX = useTransform(springY, [-1, 1], [MAX_TILT, -MAX_TILT]);
  const rotateY = useTransform(springX, [-1, 1], [-MAX_TILT, MAX_TILT]);
  const imageX = useTransform(springX, [-1, 1], [12, -12]);
  const imageY = useTransform(springY, [-1, 1], [10, -10]);
  const sceneX = useTransform(springX, [-1, 1], [10, -10]);
  const sceneY = useTransform(springY, [-1, 1], [8, -8]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const frame = frameRef.current;
    if (!frame || reduceMotion || event.pointerType !== 'mouse') return;

    const rect = frame.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    targetX.set(px - 0.5);
    targetY.set(py - 0.5);
    frame.style.setProperty('--mx', `${px * 100}%`);
    frame.style.setProperty('--my', `${py * 100}%`);
  };

  const handlePointerLeave = () => {
    targetX.set(0);
    targetY.set(0);
  };

  const mainPhoto = photos[active] ?? photos[0];

  if (!mainPhoto) return null;

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 44, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      className={cn('relative mx-auto w-full max-w-[29rem]', className)}
    >
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { x: sceneX, y: sceneY }}
        className="pointer-events-none absolute -inset-12 z-0 opacity-60 [mask-image:radial-gradient(58%_58%_at_50%_50%,#000_18%,transparent_78%)] [-webkit-mask-image:radial-gradient(58%_58%_at_50%_50%,#000_18%,transparent_78%)]"
      >
        {isMobile ? (
          <div className="h-full w-full bg-[radial-gradient(50%_50%_at_50%_50%,rgba(79,124,255,0.2),rgba(139,92,246,0.12)_45%,transparent_72%)]" />
        ) : (
          <Suspense
            fallback={
              <div className="h-full w-full bg-[radial-gradient(50%_50%_at_50%_50%,rgba(79,124,255,0.2),rgba(139,92,246,0.12)_45%,transparent_72%)]" />
            }
          >
            <AboutScene className="h-full w-full" />
          </Suspense>
        )}
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -inset-7 z-0 rounded-[2.6rem] border border-dashed border-white/10"
      />
      <motion.div
        aria-hidden="true"
        animate={reduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 72, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -inset-3 z-0 rounded-[2.2rem] border border-white/[0.04]"
      />

      <div
        className="perspective relative z-10"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <motion.div
          ref={frameRef}
          style={
            reduceMotion
              ? undefined
              : { rotateX, rotateY, transformStyle: 'preserve-3d' }
          }
          className="group relative rounded-[1.9rem] bg-[linear-gradient(145deg,rgba(79,124,255,0.7),rgba(139,92,246,0.35),rgba(34,211,238,0.65))] p-[1.5px] shadow-[0_36px_90px_-44px_rgba(79,124,255,0.9)] transition-shadow duration-500 hover:shadow-[0_46px_110px_-42px_rgba(139,92,246,0.95)]"
        >
          <div className="relative overflow-hidden rounded-[1.82rem] bg-void">
            <div className="relative aspect-[5/6] overflow-hidden">
              <motion.div
                style={reduceMotion ? undefined : { x: imageX, y: imageY }}
                className="absolute -inset-[4%]"
              >
                <img
                  src={mainPhoto}
                  alt={`Portrait de ${site.fullName}, ${site.title}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full scale-[1.01] object-cover object-center transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                />
              </motion.div>

              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,13,0.12)_0%,transparent_32%,rgba(5,6,13,0.1)_62%,rgba(5,6,13,0.94)_100%)]" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_45%_at_50%_0%,rgba(79,124,255,0.16),transparent_70%)]" />
              <div className="grid-bg pointer-events-none absolute inset-0 opacity-[0.14]" />
              <div className="noise" />

              {!reduceMotion ? (
                <motion.div
                  aria-hidden="true"
                  animate={{ top: ['-4%', '104%'] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'linear' }}
                  className="pointer-events-none absolute inset-x-0 h-px bg-[linear-gradient(90deg,transparent,rgba(34,211,238,0.85),transparent)]"
                />
              ) : null}

              <span className="pointer-events-none absolute left-4 top-4 h-6 w-6 border-l border-t border-cyan/50" />
              <span className="pointer-events-none absolute right-4 top-4 h-6 w-6 border-r border-t border-cyan/50" />
              <span className="pointer-events-none absolute bottom-4 left-4 h-6 w-6 border-b border-l border-cyan/50" />
              <span className="pointer-events-none absolute bottom-4 right-4 h-6 w-6 border-b border-r border-cyan/50" />

              <div className="absolute left-4 top-4 ml-8 flex items-center gap-2 rounded-full border border-white/10 bg-void/55 px-2.5 py-1 backdrop-blur">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                <span className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-muted">
                  portrait · 01
                </span>
              </div>

              {site.availability ? (
                <div className="absolute right-4 top-4 mr-8 rounded-full border border-white/10 bg-void/55 px-2.5 py-1 font-mono text-[0.52rem] uppercase tracking-[0.16em] text-emerald-300/90 backdrop-blur">
                  Disponible
                </div>
              ) : null}

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.24em] text-cyan/80">
                  {site.location || 'Creative developer'}
                </p>
                <p className="display mt-2 text-xl text-ink sm:text-2xl">{site.fullName}</p>
                <p className="mt-1 text-xs font-medium text-muted sm:text-sm">{site.title}</p>
              </div>
            </div>

            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  'radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(139,92,246,0.22), transparent 62%)',
              }}
            />
          </div>
        </motion.div>
      </div>

      <div className="animate-float absolute -left-4 top-16 z-20 hidden rounded-xl border border-white/10 bg-surface/80 px-3 py-2 backdrop-blur lg:block">
        <p className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-dim">Focus</p>
        <p className="mt-0.5 text-xs font-medium text-ink">Code · Data · Design</p>
      </div>
      <div
        className="animate-float absolute -right-4 bottom-20 z-20 hidden rounded-xl border border-white/10 bg-surface/80 px-3 py-2 backdrop-blur lg:block"
        style={{ animationDelay: '1.4s' }}
      >
        <p className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-dim">Approche</p>
        <p className="mt-0.5 text-xs font-medium text-ink">Fiabilité & clarté</p>
      </div>

      {photos.length > 1 ? (
        <div className="relative z-10 mt-5 flex items-center justify-center gap-2.5">
          {photos.map((photo, index) => (
            <button
              key={photo}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Afficher la photo ${index + 1}`}
              aria-pressed={active === index}
              className={cn(
                'relative h-14 w-12 overflow-hidden rounded-lg border transition-all duration-300',
                active === index
                  ? 'border-cyan/70 shadow-[0_0_22px_-8px_rgba(34,211,238,0.8)]'
                  : 'border-white/10 opacity-60 hover:opacity-100',
              )}
            >
              <img
                src={photo}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}
    </motion.div>
  );
}
