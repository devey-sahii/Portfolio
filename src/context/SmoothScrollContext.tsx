import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { NAV_ITEMS } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  activeSection: string;
  prefersReducedMotion: boolean;
  scrollTo: (
    target: string | number | HTMLElement,
    options?: { offset?: number; immediate?: boolean; duration?: number }
  ) => void;
  setActiveSection: (id: string) => void;
  pause: () => void;
  resume: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

export function useSmoothScroll() {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    throw new Error('useSmoothScroll must be used within SmoothScrollProvider');
  }
  return ctx;
}

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mediaQuery) return;

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const computeActiveSection = (scrollY: number) => {
      if (scrollY < 80) {
        setActiveSection((prev) => (prev === 'home' ? prev : 'home'));
        return;
      }

      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveSection((prev) => (prev === 'contact' ? prev : 'contact'));
        return;
      }

      const triggerY = window.innerHeight * 0.35;
      let current = NAV_ITEMS[0].id;

      for (const item of NAV_ITEMS) {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= triggerY) {
          current = item.id;
        }
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    if (prefersReducedMotion) {
      // Native scroll only when reduced motion is preferred
      const onScroll = () => computeActiveSection(window.scrollY);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      ScrollTrigger.refresh();
      return () => {
        window.removeEventListener('scroll', onScroll);
      };
    }

    // Configure ScrollTrigger for mobile resize stability & clean refresh
    ScrollTrigger.config({ ignoreMobileResize: true });

    // Initialize Lenis for buttery, responsive smooth scrolling
    const lenis = new Lenis({
      lerp: 0.078,
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.1,
      syncTouch: false,
      autoRaf: false,
    });

    lenisRef.current = lenis;

    // Connect Lenis scroll events to GSAP ScrollTrigger + scroll-spy
    const onLenisScroll = ({ scroll }: { scroll: number }) => {
      ScrollTrigger.update();
      computeActiveSection(scroll);
    };
    lenis.on('scroll', onLenisScroll);

    // Single unified rAF loop via GSAP ticker
    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Initial spy + ScrollTrigger sync after layout & fonts settle
    computeActiveSection(window.scrollY);
    const refreshRaf = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
    });

    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize, { passive: true });

    // Intercept in-page anchor links globally so all #section links use Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!target) return;
      const hash = target.getAttribute('href');
      if (!hash || hash === '#') return;
      const id = hash.slice(1);
      const el = document.getElementById(id);
      if (!el) return;

      e.preventDefault();
      setActiveSection(id);
      lenis.scrollTo(el, {
        offset: id === 'home' ? 0 : -12,
        duration: 1.15,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
      if (window.location.hash !== hash) {
        history.pushState(null, '', hash);
      }
    };
    document.addEventListener('click', handleAnchorClick);

    // Support browser back/forward hash navigation
    const handleHashChange = () => {
      const id = window.location.hash.replace(/^#/, '');
      if (!id) {
        lenis.scrollTo(0, { duration: 0.9 });
        return;
      }
      const el = document.getElementById(id);
      if (el) {
        lenis.scrollTo(el, { offset: id === 'home' ? 0 : -12, duration: 0.9 });
      }
    };
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      cancelAnimationFrame(refreshRaf);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('hashchange', handleHashChange);
      gsap.ticker.remove(tick);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  const scrollTo = useCallback(
    (
      target: string | number | HTMLElement,
      options?: { offset?: number; immediate?: boolean; duration?: number }
    ) => {
      const lenis = lenisRef.current;
      if (!lenis || prefersReducedMotion) {
        if (typeof target === 'number') {
          window.scrollTo({ top: target, behavior: 'auto' });
        } else if (typeof target === 'string') {
          const id = target.replace(/^#/, '');
          const el = document.getElementById(id);
          el?.scrollIntoView({ behavior: 'auto', block: 'start' });
        } else {
          target.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
        return;
      }

      lenis.scrollTo(target, {
        offset: options?.offset ?? 0,
        immediate: options?.immediate ?? false,
        duration: options?.duration ?? 1.15,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
    },
    [prefersReducedMotion]
  );

  const pause = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const resume = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  return (
    <SmoothScrollContext.Provider
      value={{
        activeSection,
        prefersReducedMotion,
        scrollTo,
        setActiveSection,
        pause,
        resume,
      }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}
