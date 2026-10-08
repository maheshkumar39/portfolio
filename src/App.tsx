import { useEffect } from 'react';
import Lenis from 'lenis';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import BackToTop from './components/BackToTop';

export default function App() {
  useEffect(() => {
    // Lite motion budget on phones / coarse pointers — biggest lag fix
    const liteMq = window.matchMedia('(max-width: 1023px), (pointer: coarse)');
    const applyLite = () => {
      document.documentElement.classList.toggle('motion-lite', liteMq.matches);
    };
    applyLite();
    liteMq.addEventListener('change', applyLite);
    return () => liteMq.removeEventListener('change', applyLite);
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lite =
      window.matchMedia('(max-width: 1023px)').matches ||
      window.matchMedia('(pointer: coarse)').matches;
    // Native scroll on mobile/tablet — Lenis + touch = jank
    if (reduceMotion || lite) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.08,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
      overscroll: true,
      anchors: { offset: -80 },
    });

    window.__lenis = lenis;
    document.documentElement.classList.add('lenis', 'lenis-smooth');

    return () => {
      document.documentElement.classList.remove(
        'lenis',
        'lenis-smooth',
        'lenis-scrolling',
        'lenis-stopped'
      );
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const bindMagnetic = () => {
      const items = Array.from(document.querySelectorAll<HTMLElement>('[data-magnetic]'));
      const handlers = items.map((el) => {
        let raf = 0;
        let latest: MouseEvent | null = null;

        const apply = () => {
          raf = 0;
          const event = latest;
          if (!event) return;
          const rect = el.getBoundingClientRect();
          const x = event.clientX - rect.left - rect.width / 2;
          const y = event.clientY - rect.top - rect.height / 2;
          const strength = Number(el.dataset.magneticStrength ?? 0.16);
          el.style.setProperty('--mag-x', `${x * strength}px`);
          el.style.setProperty('--mag-y', `${y * strength}px`);
        };

        const onMove = (event: MouseEvent) => {
          latest = event;
          if (!raf) raf = requestAnimationFrame(apply);
        };
        const onLeave = () => {
          latest = null;
          if (raf) cancelAnimationFrame(raf);
          raf = 0;
          el.style.setProperty('--mag-x', '0px');
          el.style.setProperty('--mag-y', '0px');
        };
        el.addEventListener('mousemove', onMove, { passive: true });
        el.addEventListener('mouseleave', onLeave);
        return { el, onMove, onLeave, cancel: () => raf && cancelAnimationFrame(raf) };
      });
      return () => {
        handlers.forEach(({ el, onMove, onLeave, cancel }) => {
          cancel();
          el.removeEventListener('mousemove', onMove);
          el.removeEventListener('mouseleave', onLeave);
        });
      };
    };

    let cleanup: (() => void) | undefined;
    const id = window.setTimeout(() => {
      cleanup = bindMagnetic();
    }, 80);

    return () => {
      window.clearTimeout(id);
      cleanup?.();
    };
  }, []);

  return (
    <div className="min-h-screen max-w-[100vw] overflow-x-clip bg-proof text-ink">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <CustomCursor />
      <Navigation />
      <ScrollProgress />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
