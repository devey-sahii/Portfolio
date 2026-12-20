import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { NAV_ITEMS } from '../data/portfolio';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const {
    activeSection: activeId,
    setActiveSection: setActiveId,
    scrollTo,
  } = useSmoothScroll();
  const [isDark, setIsDark] = useState(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  const navRef = useRef<HTMLElement>(null);
  const menuContainerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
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

  // Wire Escape / outside-click when mobile menu is open (avoid pausing Lenis / mutating overflow so scroll never gets stuck)
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (target && !menuContainerRef.current?.contains(target)) {
        setMenuOpen(false);
      }
    };

    const tabletQuery = window.matchMedia('(min-width: 768px)');
    const handleViewportChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    tabletQuery.addEventListener('change', handleViewportChange);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      tabletQuery.removeEventListener('change', handleViewportChange);
    };
  }, [menuOpen]);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveId(id);
    if (menuOpen) {
      setMenuOpen(false);
    }

    const target = document.getElementById(id);
    if (!target) return;

    scrollTo(target, { offset: id === 'home' ? 0 : -12 });
    if (window.location.hash !== `#${id}`) {
      history.pushState(null, '', `#${id}`);
    }
  };

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 pt-[max(0.75rem,var(--safe-top))] pb-1 px-3 sm:px-page-margin pointer-events-none">
      {menuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
          className="md:hidden fixed inset-0 z-0 pointer-events-auto touch-none bg-transparent"
        />
      )}
      <div className="relative z-10 w-full max-w-6xl mx-auto flex items-center justify-center gap-2.5 lg:gap-3 pointer-events-none">
        {/* Balancing spacer on desktop so navbar stays centered */}
        <div className="hidden lg:block lg:w-[108px] shrink-0" aria-hidden="true" />

        <div ref={menuContainerRef} className="relative w-full min-w-0 max-w-[min(94vw,680px)] pointer-events-auto">
          {/* Floating Glassmorphism Capsule (Outer Container Only) */}
          <div className="glass-navbar rounded-full px-4 sm:px-5 h-[52px] sm:h-14 md:h-[58px] lg:h-[60px] flex items-center justify-between gap-2.5 sm:gap-4 lg:gap-5">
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
              className="hidden md:flex items-center gap-3.5 lg:gap-6 xl:gap-8 relative h-9"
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
                    className={`group relative inline-flex items-center justify-center h-9 px-1 bg-transparent border-0 rounded-none transition-colors duration-300 ease-[cubic-bezier(0.2,0,0,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink ${isActive
                      ? 'nav-item-active'
                      : 'nav-hover-underline nav-item-inactive'
                      }`}
                  >
                    {/* Icon (visible when inactive) */}
                    <span
                      aria-hidden="true"
                      className={`material-symbols-outlined text-[22px] leading-none transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${isActive
                        ? 'opacity-0 scale-75 max-w-0 overflow-hidden'
                        : 'opacity-85 scale-100 max-w-[24px] group-hover:opacity-100 group-hover:scale-110'
                        }`}
                    >
                      {item.icon}
                    </span>

                    {/* Full Uppercase Editorial Label (visible ONLY when active) */}
                    <span
                      className={`font-mono text-[12px] font-medium uppercase tracking-[0.14em] leading-none whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${isActive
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

            {/* Right Utility Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? 'Switch to light beige mode' : 'Switch to dark mode'}
                title={isDark ? 'Light mode (Beige)' : 'Dark mode (Black)'}
                className="light-hover-pink inline-flex items-center justify-center w-9 h-9 md:w-8 md:h-8 nav-item-inactive transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink rounded-full"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  {isDark ? 'light_mode' : 'dark_mode'}
                </span>
              </button>

              <button
                ref={menuButtonRef}
                type="button"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="light-hover-pink md:hidden inline-flex items-center justify-center w-9 h-9 text-on-surface nav-menu-toggle transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink rounded-full"
              >
                <span className="hamburger-icon" data-open={menuOpen ? 'true' : 'false'} aria-hidden="true">
                  <span className="hamburger-line hamburger-line-top" />
                  <span className="hamburger-line hamburger-line-mid" />
                  <span className="hamburger-line hamburger-line-bot" />
                </span>
              </button>
            </div>
          </div>

          {/* Mobile Floating Glass Drawer */}
          <div
            id="mobile-menu"
            aria-hidden={!menuOpen}
            className={`md:hidden absolute left-0 right-0 top-full mt-2 glass-navbar rounded-2xl px-5 transition-[max-height,opacity,transform,padding] duration-300 ease-[cubic-bezier(0.2,0,0,1)] origin-top ${menuOpen
              ? 'py-4 max-h-[min(460px,calc(100dvh-5.5rem))] overflow-y-auto opacity-100 translate-y-0 scale-100 pointer-events-auto visible'
              : 'py-0 max-h-0 overflow-hidden opacity-0 -translate-y-2 scale-[0.98] pointer-events-none invisible border-transparent shadow-none'
              }`}
          >
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              {NAV_ITEMS.map((item, index) => {
                const isActive = item.id === activeId;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    style={{
                      transitionDelay: menuOpen ? `${45 + index * 32}ms` : '0ms',
                    }}
                    className={`mobile-menu-item inline-flex items-center justify-between py-2 px-2.5 -mx-2.5 rounded-lg font-mono text-[12px] uppercase tracking-[0.14em] ${menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1.5'
                      } ${isActive
                        ? 'nav-item-active'
                        : 'nav-item-inactive light-hover-pink-link'
                      }`}
                  >
                    <span className="inline-flex items-center gap-3">
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        {item.icon}
                      </span>
                      <span className={isActive ? 'nav-label-active border-b nav-active-border pb-0.5' : ''}>
                        {item.label}
                      </span>
                    </span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full nav-gliding-underline shrink-0"
                      />
                    )}
                  </a>
                );
              })}
              <a
                href="/images/Resume.png"
                download="Sahina_Parveen_Resume.png"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                style={{
                  transitionDelay: menuOpen ? `${45 + NAV_ITEMS.length * 32}ms` : '0ms',
                }}
                className={`mobile-menu-item mt-1 pt-3 border-t border-border-subtle inline-flex items-center justify-between font-oswald tracking-wide text-label-md text-on-surface hover:text-pink-hover ${menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1.5'
                  }`}
              >
                <span>RESUME</span>
                <span aria-hidden="true">↗</span>
              </a>
            </nav>
          </div>
        </div>

        {/* Download Resume button beside navbar */}
        <div className="hidden md:flex items-center justify-start lg:w-[108px] shrink-0 pointer-events-auto">
          <a
            href="/images/Resume.png"
            download="Sahina_Parveen_Resume.png"
            className="light-hover-pink glass-navbar inline-flex items-center justify-center gap-1.5 px-3.5 lg:px-4 h-10 lg:h-11 rounded-full font-oswald tracking-wide text-label-md text-on-surface whitespace-nowrap transition-colors duration-state-change ease-state-change hover:border-pink hover:text-pink-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink"
          >
            <span>RESUME ↗</span>
          </a>
        </div>
      </div>
    </header>
  );
}
