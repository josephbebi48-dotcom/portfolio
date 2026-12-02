import { lazy, Suspense, useState } from 'react';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';
import { useSmoothScroll } from '@/lib/smoothScroll';
import { Loader } from '@/components/Loader';
import { CustomCursor } from '@/components/CustomCursor';
import { ScrollProgress } from '@/components/ScrollProgress';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Skills } from '@/sections/Skills';
import { Services } from '@/sections/Services';
import { Projects } from '@/sections/Projects';
import { Experience } from '@/sections/Experience';
import { Contact } from '@/sections/Contact';

const CreativeLab = lazy(() =>
  import('@/sections/CreativeLab').then((module) => ({ default: module.CreativeLab })),
);

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const reduceMotion = usePrefersReducedMotion();

  useSmoothScroll(!reduceMotion && introDone);

  return (
    <>
      {!introDone ? <Loader onDone={() => setIntroDone(true)} /> : null}

      <ScrollProgress />
      <CustomCursor />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-void"
      >
        Aller au contenu
      </a>

      <Navbar />

      <main id="main">
        <Hero ready={introDone} />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Experience />
        <Suspense fallback={<div id="lab" className="section min-h-[36rem]" />}>
          <CreativeLab />
        </Suspense>
        <Contact />
      </main>

      <Footer />
    </>
  );
}
