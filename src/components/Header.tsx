import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { NAV_ITEMS } from '../data/portfolio';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const [isDark, setIsDark] = useState(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [underline, setUnderline] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  // Sync theme class and localStorage
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [isDark]);

  // Scroll-spy for active section
  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      if (scrollY < 80) {
        setActiveId('home');
        return;
      }

      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveId('contact');
        return;
      }

      const triggerY = scrollY + window.innerHeight * 0.35;
      let current = NAV_ITEMS[0].id;

      for (const item of NAV_ITEMS) {
        const section = document.getElementById(item.id);
        if (section && section.offsetTop <= triggerY) {
          current = item.id;
        }
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Measure active item for gliding underline
  const measureUnderline = useCallback(() => {
    const navEl = navRef.current;
    const activeEl = itemRefs.current[activeId];
    if (!navEl || !activeEl) return;

    const navRect = navEl.getBoundingClientRect();
    const activeRect = activeEl.getBoundingClientRect();

    setUnderline({
      left: activeRect.left - navRect.left,
      width: activeRect.width,
      ready: true,
    });
  }, [activeId]);

  useLayoutEffect(() => {
    measureUnderline();
  }, [measureUnderline]);

  useEffect(() => {
    const activeEl = itemRefs.current[activeId];
    if (!activeEl) return;

    const observer = new ResizeObserver(() => {
      measureUnderline();
    });
    observer.observe(activeEl);
    window.addEventListener('resize', measureUnderline);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measureUnderline);
    };
  }, [activeId, measureUnderline]);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveId(id);
    setMenuOpen(false);

    const target = document.getElementById(id);
    if (!target) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  const toggleTheme = () => setIsDark((prev) => !prev);
  const activeItem = NAV_ITEMS.find((item) => item.id === activeId) ?? NAV_ITEMS[0];

  return (
    <header className="sticky top-0 z-40 pt-3 pb-1 px-4 sm:px-page-margin pointer-events-none">
      <div className="w-full max-w-6xl mx-auto flex items-center justify-center gap-3 pointer-events-none">
        {/* Balancing spacer on desktop so navbar stays centered */}
        <div className="hidden md:block md:w-[108px] shrink-0" aria-hidden="true" />

        <div className="w-full max-w-[min(90vw,680px)] pointer-events-auto">
          {/* Floating Glassmorphism Capsule (Outer Container Only) */}
        <div className="glass-navbar rounded-full px-4 sm:px-5 h-14 md:h-[60px] flex items-center justify-between gap-3 sm:gap-5">
          {/* Brand Mark */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="font-display text-[19px] font-bold text-on-surface tracking-tight inline-flex items-baseline shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink rounded-sm"
          >
            <span>SP</span>
            <span className="nav-label-active">.</span>
          </a>

          {/* Desktop & Tablet Dynamic Editorial Navigation */}
          <nav
            ref={navRef}
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 lg:gap-8 relative h-9"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === activeId;
              return (
                <a
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[item.id] = el;
                  }}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  aria-label={item.label}
                  title={isActive ? undefined : item.label}
                  className={`group relative inline-flex items-center justify-center h-9 px-1 bg-transparent border-0 rounded-none transition-colors duration-300 ease-[cubic-bezier(0.2,0,0,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink ${
                    isActive
                      ? 'nav-item-active'
                      : 'nav-hover-underline nav-item-inactive'
                  }`}
                >
                  {/* Icon (visible when inactive) */}
                  <span
                    aria-hidden="true"
                    className={`material-symbols-outlined text-[22px] leading-none transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
                      isActive
                        ? 'opacity-0 scale-75 max-w-0 overflow-hidden'
                        : 'opacity-85 scale-100 max-w-[24px] group-hover:opacity-100 group-hover:scale-110'
                    }`}
                  >
                    {item.icon}
                  </span>

                  {/* Full Uppercase Editorial Label (visible ONLY when active) */}
                  <span
                    className={`font-mono text-[12px] font-medium uppercase tracking-[0.14em] leading-none whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
                      isActive
                        ? 'nav-label-active opacity-100 max-w-[120px]'
                        : 'opacity-0 max-w-0 overflow-hidden pointer-events-none'
                    }`}
                  >
                    {item.label}
                  </span>
                </a>
              );
            })}

            {/* Gliding Active Pink Underline */}
            <span
              aria-hidden="true"
              style={{
                transform: `translate3d(${underline.left}px, 0, 0)`,
                width: `${underline.width}px`,
                opacity: underline.ready ? 1 : 0,
              }}
              className="nav-gliding-underline pointer-events-none absolute bottom-0 left-0 h-[1.5px] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.2,0,0,1)]"
            />
          </nav>

          {/* Mobile Active Section Indicator */}
          <span className="md:hidden font-mono text-[11px] uppercase tracking-[0.14em] nav-label-active border-b nav-active-border pb-0.5">
            {activeItem.label}
          </span>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light beige mode' : 'Switch to dark mode'}
              title={isDark ? 'Light mode (Beige)' : 'Dark mode (Black)'}
              className="light-hover-pink inline-flex items-center justify-center w-8 h-8 nav-item-inactive transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink rounded-full"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {isDark ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="light-hover-pink md:hidden inline-flex items-center justify-center w-8 h-8 text-on-surface nav-menu-toggle transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink rounded-full"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {menuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

          {/* Mobile Floating Glass Drawer */}
          <div
            id="mobile-menu"
            hidden={!menuOpen}
            className="md:hidden mt-2 glass-navbar rounded-2xl px-5 py-4"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`inline-flex items-center gap-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.14em] transition-colors duration-200 ${
                      isActive
                        ? 'nav-item-active'
                        : 'nav-item-inactive light-hover-pink-link rounded-sm px-2 -mx-2'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      {item.icon}
                    </span>
                    <span className={isActive ? 'nav-label-active border-b nav-active-border pb-0.5' : ''}>
                      {item.label}
                    </span>
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-1 pt-3 border-t border-border-subtle inline-flex items-center justify-between font-label text-label-md text-on-surface hover:text-pink-hover transition-colors duration-200"
              >
                <span>Resume</span>
                <span aria-hidden="true">↗</span>
              </a>
            </nav>
          </div>
        </div>

        {/* Download Resume button beside navbar */}
        <div className="hidden md:flex items-center justify-start md:w-[108px] shrink-0 pointer-events-auto">
          <a
            href="#contact"
            className="light-hover-pink glass-navbar inline-flex items-center justify-center gap-1.5 px-4 h-11 rounded-full font-label text-label-md text-on-surface whitespace-nowrap transition-colors duration-state-change ease-state-change hover:border-pink hover:text-pink-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink"
          >
            <span>Resume ↗</span>
          </a>
        </div>
      </div>
    </header>
  );
}
