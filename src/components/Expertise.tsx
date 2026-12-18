import { EXPERTISE_ITEMS } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Expertise() {
  return (
    <section id="expertise" className="border-b border-border-subtle">
      <div className="max-w-6xl mx-auto px-page-margin py-section-sm lg:py-section">
        <Reveal className="flex flex-col gap-gutter-md mb-gutter-xl">
          <span className="font-mono text-mono-sm text-accent uppercase">02 — WHAT I DO</span>
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface max-w-2xl text-balance">
            Core disciplines across engineering, security, and craft.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {EXPERTISE_ITEMS.map((item, idx) => (
            <Reveal key={item.index} delayMs={idx * 80} className="h-full">
              <article className="light-hover-pink-card h-full bg-surface-container border border-border-subtle rounded p-gutter-lg flex flex-col justify-between gap-gutter-lg transition-colors duration-state-change ease-state-change hover:border-accent">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <span
                    className="material-symbols-outlined text-headline-md text-accent"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span className="font-mono text-mono-sm text-on-surface-variant">
                    {item.index}
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-on-surface">{item.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {item.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-gutter-sm pt-gutter-md border-t border-border-subtle">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-gutter-sm py-gutter-xs bg-surface border border-border-subtle rounded-sm text-on-surface-variant font-mono"
                  >
                    <span className="text-mono-sm">{tag}</span>
                  </span>
                ))}
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
