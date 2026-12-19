import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { SKILL_CATEGORIES, type SkillItem } from '../data/portfolio';
import { SkillIcon } from './SkillIcon';

gsap.registerPlugin(ScrollTrigger);

interface SkillChipProps {
  skill: SkillItem;
  isHighlighted: boolean;
  isDimmed: boolean;
  onEnter: () => void;
  onLeave: () => void;
}

function SkillChip({ skill, isHighlighted, isDimmed, onEnter, onLeave }: SkillChipProps) {
  return (
    <div
      tabIndex={0}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      className={[
        'inline-flex items-center gap-2 sm:gap-2.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-[8px] shrink-0 border transition-all duration-state-change ease-state-change group select-none cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
        isHighlighted
          ? 'border-accent bg-accent text-on-accent scale-[1.04] shadow-md opacity-100'
          : isDimmed
            ? 'bg-surface border-border-subtle text-on-surface-variant opacity-35'
            : 'bg-surface border-border-subtle text-on-surface-variant',
      ].join(' ')}
    >
      <SkillIcon
        name={skill.icon}
        className={[
          'w-4 h-4 shrink-0 transition-colors duration-state-change',
          isHighlighted ? 'text-on-accent' : 'text-on-surface-variant',
        ].join(' ')}
      />
      <span
        className={[
          'font-body text-body-sm font-medium whitespace-nowrap transition-colors duration-state-change',
          isHighlighted ? 'text-on-accent' : 'text-on-surface/90',
        ].join(' ')}
      >
        {skill.name}
      </span>
    </div>
  );
}

export function Expertise() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const matrixRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { y: 20, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 92%',
              end: 'top 58%',
              scrub: 0.55,
            },
          }
        );
      }

      if (matrixRef.current) {
        gsap.fromTo(
          matrixRef.current,
          { y: 26, scale: 0.975, opacity: 0.3 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: matrixRef.current,
              start: 'top 92%',
              end: 'top 46%',
              scrub: 0.55,
            },
          }
        );
      }

      if (innerRef.current) {
        gsap.to(innerRef.current, {
          y: -18,
          opacity: 0.45,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'bottom 38%',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section ref={sectionRef} id="expertise" className="border-b border-border-subtle overflow-x-clip">
      <div ref={innerRef} className="w-full page-gutter py-section-sm lg:py-section will-change-transform">
        <div ref={headerRef} className="flex flex-col gap-gutter-md mb-gutter-xl">
          <span className="font-mono text-mono-sm text-accent uppercase">04 — SKILLS AND TOOLS</span>
          <h2 className="font-headline text-headline-lg-mobile md:text-display-lg text-balance max-w-3xl self-center text-center">
            <span className="block text-on-surface">Everything I work with,</span>
            <span className="block text-on-surface-variant">thoughtfully put together.</span>
          </h2>
        </div>

        <div
          ref={matrixRef}
          className="w-full rounded-lg border border-border-subtle bg-surface-container/60 dark:bg-surface-container/80 overflow-hidden divide-y divide-border-subtle will-change-transform"
        >
            {SKILL_CATEGORIES.map((category) => {
              const trackStyle = {
                '--marquee-animation':
                  category.direction === 'left' ? 'skills-marquee-left' : 'skills-marquee-right',
                '--marquee-duration': `${category.durationSeconds}s`,
              } as CSSProperties;

              const renderChips = (suffix: string) =>
                category.items.map((skill) => {
                  const skillKey = `${category.id}:${skill.name}`;
                  const isHighlighted = hoveredSkill === skillKey;
                  const isDimmed = hoveredSkill !== null && !isHighlighted;

                  return (
                    <SkillChip
                      key={`${skill.name}${suffix}`}
                      skill={skill}
                      isHighlighted={isHighlighted}
                      isDimmed={isDimmed}
                      onEnter={() => setHoveredSkill(skillKey)}
                      onLeave={() => setHoveredSkill((prev) => (prev === skillKey ? null : prev))}
                    />
                  );
                });

              return (
                <div
                  key={category.id}
                  className="skills-marquee-row flex flex-col sm:flex-row sm:items-center"
                >
                  <div className="sm:w-52 md:w-60 lg:w-64 shrink-0 px-gutter-md sm:px-gutter-lg py-gutter-sm sm:py-gutter-lg border-b sm:border-b-0 sm:border-r border-border-subtle/70 flex items-center">
                    <span className="font-mono text-mono-xs md:text-mono-sm uppercase tracking-wider text-on-surface-variant">
                      {category.label}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0 py-gutter-md sm:py-gutter-lg overflow-hidden relative skills-marquee-viewport">
                    <div className="skills-marquee-track" style={trackStyle}>
                      <div className="flex items-center gap-3 pr-3 shrink-0">
                        {renderChips('')}
                        <div className="skills-marquee-duplicate flex items-center gap-3 shrink-0" aria-hidden="true">
                          {renderChips('-fill')}
                        </div>
                      </div>
                      <div
                        className="skills-marquee-duplicate flex items-center gap-3 pr-3 shrink-0"
                        aria-hidden="true"
                      >
                        {renderChips('-dup')}
                        {renderChips('-dup-fill')}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
      </div>
    </section>
  );
}
