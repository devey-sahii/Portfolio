import { ACHIEVEMENTS, type AchievementItem } from '../data/portfolio';
import { Reveal } from './Reveal';

const BADGE_CLASSES: Record<AchievementItem['badgeVariant'], string> = {
  'primary-container': 'bg-accent-container text-on-accent-container',
  accent: 'bg-surface text-accent',
  neutral: 'bg-surface text-on-surface',
};

export function Achievements() {
  return (
    <section id="achievements" className="border-b border-border-subtle">
      <div className="max-w-6xl mx-auto px-page-margin py-section-sm lg:py-section">
        <Reveal className="flex flex-col gap-gutter-md mb-gutter-xl">
          <span className="font-mono text-mono-sm text-accent uppercase">05 — RECOGNITION</span>
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface max-w-2xl text-balance">
            Achievements &amp; Recognition
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {ACHIEVEMENTS.map((item, idx) => (
            <Reveal key={`${item.title}-${item.subtitle}`} delayMs={idx * 70} className="h-full">
              <article className="light-hover-pink-card h-full bg-surface-container border border-border-subtle rounded p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors duration-state-change hover:border-accent">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span
                  className={`inline-flex items-center px-gutter-sm py-gutter-xs border border-border-subtle rounded-sm font-mono text-mono-sm ${BADGE_CLASSES[item.badgeVariant]}`}
                >
                  {item.badge}
                </span>
                <span
                  className={`material-symbols-outlined text-title-lg ${
                    item.iconAccent ? 'text-accent' : 'text-on-surface-variant'
                  }`}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-on-surface">{item.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant">{item.subtitle}</p>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
