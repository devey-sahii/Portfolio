import { useState } from 'react';
import { NAV_ITEMS } from '../data/portfolio';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-border-subtle">
      <div className="max-w-6xl mx-auto px-page-margin h-20 flex items-center justify-between gap-gutter-md">
        <a
          href="#home"
          className="font-display text-headline-sm text-on-surface tracking-tight inline-flex items-baseline focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-sm"
        >
          <span>SP</span>
          <span className="text-accent">.</span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link font-label text-label-lg transition-colors duration-state-change ${
                idx === 0
                  ? 'text-on-surface hover:text-accent'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="text-label-lg">{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm bg-primary text-on-primary rounded-sm font-label transition-colors duration-state-change ease-state-change hover:bg-secondary hover:text-on-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span className="text-label-lg">Let&apos;s Talk ↗</span>
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 bg-surface-container text-on-surface border border-border-subtle rounded-sm transition-colors duration-state-change hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {menuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="lg:hidden bg-surface-container border-t border-border-subtle px-page-margin py-gutter-lg"
      >
        <nav aria-label="Mobile" className="flex flex-col gap-gutter-md">
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className={`font-label text-label-lg py-gutter-xs ${
                idx === 0
                  ? 'text-on-surface hover:text-accent'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="text-label-lg">{item.label}</span>
            </a>
          ))}
          <a
            href="#contact"
            onClick={closeMenu}
            className="mt-gutter-sm inline-flex items-center justify-center px-gutter-lg py-gutter-md bg-accent text-on-accent rounded-sm font-label text-label-lg"
          >
            <span className="text-label-lg">Let&apos;s Talk ↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
