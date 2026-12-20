import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { ABOUT_STATS } from '../data/portfolio';
import { PortraitAnimation } from './PortraitAnimation';

gsap.registerPlugin(ScrollTrigger);

const ABOUT_PARAGRAPHS = [
  {
    text: "Based in Kolkata, India, I'm a software developer and UI/UX designer passionate about crafting thoughtful digital experiences and building products from the ground up.",
    className: 'font-playfair font-semibold text-body-lg text-on-surface text-pretty',
    targetColorVar: '--color-on-surface' as const,
  },
  {
    text: "I'm currently pursuing my Bachelor's in Computer Applications at RCC Institute of Information Technology (RCCIIT), with a focus on UI/UX design, frontend development, and exploring the intersection of technology and cybersecurity.",
    className: 'font-playfair font-semibold text-body-md text-on-surface text-pretty',
    targetColorVar: '--color-on-surface' as const,
  },
  {
    text: 'Having won and received recognition at several hackathons and competitions, I enjoy taking on challenges that push me to think differently, experiment, and build better.',
    className: 'font-playfair font-semibold text-body-md text-on-surface text-pretty',
    targetColorVar: '--color-on-surface' as const,
  },
  {
    text: "I'm always open to exciting internships, freelance projects, and collaborative opportunities where I can contribute, learn, and create something meaningful alongside like-minded people.",
    className: 'font-playfair font-semibold text-body-md text-on-surface text-pretty',
    targetColorVar: '--color-on-surface' as const,
  },
];

type RgbTuple = [number, number, number];

function readRgbVar(styles: CSSStyleDeclaration, name: string, fallback: RgbTuple): RgbTuple {
  const raw = styles.getPropertyValue(name).trim();
  const parts = raw.split(/\s+/).map(Number);
  if (parts.length >= 3 && parts.every((n) => Number.isFinite(n))) {
    return [parts[0], parts[1], parts[2]];
  }
  return fallback;
}

function lerpRgb(from: RgbTuple, to: RgbTuple, t: number): RgbTuple {
  return [
    Math.round(from[0] + (to[0] - from[0]) * t),
    Math.round(from[1] + (to[1] - from[1]) * t),
    Math.round(from[2] + (to[2] - from[2]) * t),
  ];
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const narrativeRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const { prefersReducedMotion } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    const narrative = narrativeRef.current;
    if (!section || !narrative) return;

    let mutedStart: RgbTuple = [197, 187, 168];
    let targetEnd: RgbTuple = [24, 22, 20];

    const refreshThemeColors = () => {
      const styles = getComputedStyle(document.documentElement);
      const outline = readRgbVar(styles, '--color-outline', [181, 170, 150]);
      const outlineVariant = readRgbVar(styles, '--color-outline-variant', [221, 212, 195]);
      mutedStart = lerpRgb(outline, outlineVariant, 0.4);
      targetEnd = readRgbVar(styles, '--color-on-surface', [24, 22, 20]);
    };

    refreshThemeColors();

    const applyWordProgress = (progress: number) => {
      const spans = wordRefs.current;
      const count = spans.length;
      const overlap = 0.14;

      for (let i = 0; i < count; i++) {
        const span = spans[i];
        if (!span) continue;
        const wordStart = count > 1 ? (i / count) * (1 - overlap) : 0;
        const wordEnd = count > 1 ? wordStart + overlap : 1;
        const wp = Math.min(1, Math.max(0, (progress - wordStart) / (wordEnd - wordStart)));
        const [r, g, b] = lerpRgb(mutedStart, targetEnd, wp);
        span.style.color = `rgb(${r}, ${g}, ${b})`;
      }
    };

    if (prefersReducedMotion) {
      applyWordProgress(1);
      return;
    }

    let lastProgress = 0;

    const ctx = gsap.context(() => {
      // Header continuous scroll-linked entrance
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

      // Word-by-word narrative color reveal with liquid scrub smoothing
      const wordState = { p: 0 };
      gsap.to(wordState, {
        p: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: narrative,
          start: 'top 86%',
          end: 'bottom 42%',
          scrub: 0.35,
        },
        onUpdate: () => {
          lastProgress = wordState.p;
          applyWordProgress(lastProgress);
        },
      });

      // Portrait depth & subtle parallax
      if (portraitRef.current) {
        gsap.fromTo(
          portraitRef.current,
          { y: 36, scale: 0.96, opacity: 0.35 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 90%',
              end: 'center center',
              scrub: 0.55,
            },
          }
        );
      }

      // Stats cards continuous staggered reveal
      if (statsRef.current) {
        gsap.fromTo(
          statsRef.current.children,
          { y: 20, opacity: 0.2, scale: 0.975 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 92%',
              end: 'top 60%',
              scrub: 0.55,
            },
          }
        );
      }

      // Subtle section exit handoff into Achievements
      if (innerRef.current) {
        gsap.to(innerRef.current, {
          y: -18,
          opacity: 0.42,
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

    const themeObserver = new MutationObserver(() => {
      refreshThemeColors();
      applyWordProgress(lastProgress);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => {
      themeObserver.disconnect();
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  let wordIndex = 0;

  return (
    <section ref={sectionRef} id="about" className="border-b border-border-subtle overflow-x-clip">
      <div
        ref={innerRef}
        className="w-full page-gutter lg:pr-[40px] py-section-sm lg:py-section will-change-transform"
      >
        <div className="flex flex-col lg:flex-row items-center lg:items-center gap-gutter-lg xl:gap-gutter-xl">
          {/* Left Content Column */}
          <div className="w-full lg:flex-1 min-w-0">
            <div ref={headerRef} className="flex flex-col gap-gutter-md mb-gutter-lg xl:mb-gutter-xl">
              <span className="font-mono text-mono-sm text-accent uppercase">
                01 — A LITTLE ABOUT ME
              </span>
              <h2 className="font-cinzel text-display-lg-mobile md:text-display-lg text-on-surface max-w-3xl text-balance">
                Curiosity drives me. Code brings ideas to life.
              </h2>
            </div>

            <div className="flex flex-col gap-gutter-lg xl:gap-gutter-xl">
              {/* Narrative Column */}
              <div ref={narrativeRef} className="flex flex-col gap-gutter-md xl:gap-gutter-lg max-w-prose">
                {ABOUT_PARAGRAPHS.map((paragraph, pIdx) => (
                  <p key={pIdx} className={paragraph.className}>
                    {paragraph.text.split(/(\s+)/).map((token, tIdx) => {
                      if (/^\s+$/.test(token)) {
                        return token;
                      }
                      const currentWordIndex = wordIndex++;
                      return (
                        <span
                          key={tIdx}
                          ref={(node) => {
                            wordRefs.current[currentWordIndex] = node;
                          }}
                          className="text-outline"
                        >
                          {token}
                        </span>
                      );
                    })}
                  </p>
                ))}
              </div>

              {/* Statistics Row */}
              <div
                ref={statsRef}
                className="grid grid-cols-3 gap-2 sm:gap-gutter-sm xl:gap-gutter-md items-stretch"
              >
                {ABOUT_STATS.map((stat) => (
                  <div key={stat.label} className="h-full min-w-0">
                    <div className="h-full bg-surface-container border border-border-subtle rounded p-2.5 sm:p-gutter-md xl:p-gutter-lg flex flex-col items-center justify-center text-center gap-1 sm:gap-gutter-sm">
                      <span
                        className={`font-oswald text-[clamp(1.5rem,3.8vw,3rem)] leading-tight font-bold tabular-nums ${stat.accentColor === 'accent' ? 'text-accent' : 'text-blush dark:text-lime'
                          }`}
                      >
                        {stat.value}
                      </span>
                      <span className="font-oswald text-[11px] leading-snug sm:text-body-md font-semibold tracking-wide text-on-surface-variant text-balance">
                        {stat.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Portrait Column — 50px gap from right edge on desktop */}
          <div
            ref={portraitRef}
            className="w-full max-w-[300px] sm:max-w-[380px] md:max-w-[440px] lg:max-w-none lg:w-[44%] xl:w-[46%] 2xl:w-[48%] shrink-0 mx-auto lg:mx-0 flex justify-center lg:justify-end will-change-transform"
          >
            <PortraitAnimation className="w-full max-w-[min(100%,80vh)]" />
          </div>
        </div>
      </div>
    </section>
  );
}
