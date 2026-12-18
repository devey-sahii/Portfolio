import { EXPERIENCES, type ExperienceItem } from '../data/portfolio';
import { Reveal } from './Reveal';

const DOT_CLASSES: Record<ExperienceItem['dotVariant'], string> = {
  filled: 'bg-accent border-surface',
  'accent-outline': 'bg-surface-container-high border-accent',
  outline: 'bg-surface-container-high border-outline',
};

export function Experience() {
  return (
    <section id="experience" className="border-b border-border-subtle">
      <div className="max-w-6xl mx-auto px-page-margin py-section-sm lg:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <Reveal className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-accent uppercase">
              04 — BEYOND THE CODE
            </span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Experience &amp; Leadership
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
              Building products alongside teams—combining technical execution, product thinking, and
              community leadership.
            </p>
          </Reveal>

          {/* Refined Vertical Timeline */}
          <div className="lg:col-span-7">
            <div className="border-l border-border-subtle pl-gutter-lg lg:pl-gutter-xl flex flex-col gap-gutter-xl">
              {EXPERIENCES.map((item, idx) => (
                <Reveal key={item.role} delayMs={idx * 90}>
                  <div className="relative flex flex-col gap-gutter-xs">
                    <span
                      className={`absolute -left-7 lg:-left-9 top-2 w-3 h-3 rounded-full border-2 ${DOT_CLASSES[item.dotVariant]}`}
                      aria-hidden="true"
                    />
                    <span
                      className={`font-mono text-mono-sm uppercase ${
                        item.dotVariant === 'filled' ? 'text-accent' : 'text-on-surface-variant'
                      }`}
                    >
                      {item.category}
                    </span>
                    <h3 className="font-headline text-headline-sm text-on-surface">{item.role}</h3>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
