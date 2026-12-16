import { HERO_PORTRAIT } from '../data/portfolio';

export function Hero() {
  return (
    <section id="home" className="border-b border-border-subtle">
      <div className="max-w-6xl mx-auto px-page-margin py-section-sm lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center gap-gutter-md">
            <span className="font-mono text-mono-sm text-blush uppercase tracking-wider">
              INDEPENDENT DEVELOPER · CREATIVE THINKER
            </span>
          </div>

          <h1 className="font-display text-display-xl-mobile md:text-display-lg lg:text-display-xl text-on-surface text-balance">
            <span>Turning complex ideas into </span>
            <span className="text-accent">meaningful digital experiences.</span>
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            I&apos;m Sahina — a developer passionate about building thoughtful digital products,
            solving real-world problems and exploring the intersection of software engineering and
            cybersecurity.
          </p>

          {/* Hero CTAs */}
          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md bg-accent text-on-accent rounded-sm font-label transition-colors duration-state-change ease-state-change hover:bg-on-accent-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span className="text-label-lg">Explore My Work →</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md bg-surface-container text-on-surface border border-border-subtle rounded-sm font-label transition-colors duration-state-change ease-state-change hover:border-blush hover:text-blush focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span className="text-label-lg">Download Resume ↓</span>
            </a>
          </div>

          {/* Subtle Metadata Bar */}
          <div className="pt-gutter-lg mt-gutter-sm border-t border-border-subtle flex flex-wrap items-center gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs bg-surface-container border border-border-subtle rounded-full">
              <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
              <span className="font-mono text-mono-sm text-on-surface">
                Available for collaborations
              </span>
            </div>

            <div className="inline-flex items-center gap-gutter-xs text-on-surface-variant">
              <span className="material-symbols-outlined text-title-md text-blush" aria-hidden="true">
                location_on
              </span>
              <span className="font-mono text-mono-sm">Kolkata, India</span>
            </div>
          </div>
        </div>

        {/* Right Editorial Portrait Composition */}
        <div className="lg:col-span-5">
          <div className="relative bg-surface-container border border-border-subtle rounded-md p-gutter-md editorial-grid-bg">
            <div className="flex items-center justify-between pb-gutter-sm mb-gutter-sm border-b border-border-subtle">
              <span className="font-mono text-mono-sm text-on-surface-variant">SAHINA PARVEEN</span>
              <span className="font-mono text-mono-sm text-blush">00 / PROFILE</span>
            </div>
            <div className="aspect-[3/4] w-full overflow-hidden rounded-sm border border-border-subtle bg-surface">
              <img
                src={HERO_PORTRAIT.src}
                alt={HERO_PORTRAIT.alt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="pt-gutter-sm mt-gutter-sm border-t border-border-subtle flex items-center justify-between gap-gutter-sm">
              <span className="font-mono text-mono-sm text-on-surface-variant">
                FULL-STACK · SECURITY · UI/UX
              </span>
              <span className="font-mono text-mono-sm text-on-surface">22.57° N</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
