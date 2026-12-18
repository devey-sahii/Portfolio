import { CONTACT_CHANNELS, NAV_ITEMS } from '../data/portfolio';

const FOOTER_NAV = NAV_ITEMS.filter((item) => item.href !== '#home' && item.href !== '#contact');

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-surface">
      <div className="max-w-6xl mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex items-center gap-gutter-md">
            <a href="#home" className="font-display text-headline-sm text-on-surface">
              <span>SP</span>
              <span className="text-accent">.</span>
            </a>
            <span className="font-body text-body-sm text-on-surface-variant">
              © 2026 Sahina Parveen. All rights reserved.
            </span>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-gutter-lg">
            {FOOTER_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="light-hover-pink-link rounded-sm px-2 -mx-2 py-1 -my-1 font-label text-label-md text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-gutter-md border-t border-border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <span className="font-mono text-mono-sm text-on-surface-variant">
            Designed &amp; developed with curiosity.
          </span>
          <div className="flex flex-wrap items-center gap-gutter-lg">
            {CONTACT_CHANNELS.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                className="light-hover-pink-link rounded-sm px-2 -mx-2 py-1 -my-1 font-label text-label-md text-on-surface-variant hover:text-pink-hover transition-colors duration-state-change"
              >
                <span>{channel.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
