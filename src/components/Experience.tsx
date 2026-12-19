import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { EXPERIENCES } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

function splitRoleAndOrg(role: string): { title: string; organization?: string } {
  const separator = ' — ';
  const idx = role.indexOf(separator);
  if (idx === -1) {
    return { title: role };
  }
  return {
    title: role.slice(0, idx),
    organization: role.slice(idx + separator.length),
  };
}

const STAGE_LABELS = ['LEADERSHIP', 'SUBCORE TEAM', 'EDITORIAL TEAM'] as const;

export function Experience() {
  const { prefersReducedMotion } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const markerRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const stageLabelRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [trackGeometry, setTrackGeometry] = useState<{
    top: number;
    height: number;
    thresholds: number[];
  }>({
    top: 24,
    height: 0,
    thresholds: EXPERIENCES.map((_, i) =>
      EXPERIENCES.length > 1 ? i / (EXPERIENCES.length - 1) : 0
    ),
  });

  // Only updates when crossing a discrete milestone threshold (0..EXPERIENCES.length), never per-frame
  const [activeIndex, setActiveIndex] = useState<number>(prefersReducedMotion ? EXPERIENCES.length - 1 : 0);

  useLayoutEffect(() => {
    const container = timelineRef.current;
    if (!container) return;

    const measure = () => {
      const containerRect = container.getBoundingClientRect();
      const centers = markerRefs.current
        .slice(0, EXPERIENCES.length)
        .map((el) => {
          if (!el) return null;
          const rect = el.getBoundingClientRect();
          return rect.top - containerRect.top + rect.height / 2;
        });

      if (centers.some((c) => c === null)) return;
      const validCenters = centers as number[];
      const first = validCenters[0];
      const last = validCenters[validCenters.length - 1];
      const totalHeight = Math.max(0, last - first);

      const thresholds = validCenters.map((center, index) => {
        if (totalHeight <= 0) return 0;
        if (index === 0) return 0.015;
        return (center - first) / totalHeight;
      });

      setTrackGeometry({
        top: first,
        height: totalHeight,
        thresholds,
      });
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(container);
    window.addEventListener('resize', measure);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const timeline = timelineRef.current;
    const progressBar = progressBarRef.current;
    if (!section || !timeline || !progressBar) return;

    if (prefersReducedMotion) {
      gsap.set(progressBar, { scaleY: 1 });
      setActiveIndex(EXPERIENCES.length - 1);
      return;
    }

    const thresholds = trackGeometry.thresholds;
    const t2 = Math.min(0.85, Math.max(0.15, thresholds[1] ?? 0.5));
    const t3 = Math.max(t2 + 0.15, thresholds[2] ?? 1);

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { y: 18, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 90%',
              end: 'top 55%',
              scrub: 0.55,
            },
          }
        );
      }

      gsap.fromTo(
        progressBar,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timeline,
            start: 'top 78%',
            end: 'bottom 62%',
            scrub: 0.4,
            onUpdate: (self) => {
              const p = self.progress;

              // Update discrete active milestone only when it changes
              let highest = -1;
              for (let i = 0; i < thresholds.length; i++) {
                if (p >= thresholds[i] - 0.005) {
                  highest = i;
                }
              }
              setActiveIndex((prev) => (prev === highest ? prev : highest));

              // Crossfade sticky stage labels directly on DOM without React re-renders
              const l0 = stageLabelRefs.current[0];
              const l1 = stageLabelRefs.current[1];
              const l2 = stageLabelRefs.current[2];

              if (l0) {
                const start0 = Math.max(0.05, t2 - 0.08);
                const end0 = t2 + 0.02;
                const op0 = p <= start0 ? 1 : p >= end0 ? 0 : 1 - (p - start0) / (end0 - start0);
                l0.style.opacity = String(op0);
              }
              if (l1) {
                const inStart = Math.max(0.02, t2 - 0.05);
                const inEnd = t2 + 0.04;
                const outStart = Math.max(t2 + 0.06, t3 - 0.1);
                const outEnd = t3 - 0.01;
                let op1 = 0;
                if (p >= inStart && p < inEnd) {
                  op1 = (p - inStart) / Math.max(0.001, inEnd - inStart);
                } else if (p >= inEnd && p <= outStart) {
                  op1 = 1;
                } else if (p > outStart && p < outEnd) {
                  op1 = 1 - (p - outStart) / Math.max(0.001, outEnd - outStart);
                }
                l1.style.opacity = String(op1);
              }
              if (l2) {
                const inStart2 = Math.max(t2 + 0.06, t3 - 0.08);
                const inEnd2 = t3 - 0.005;
                const op2 = p <= inStart2 ? 0 : p >= inEnd2 ? 1 : (p - inStart2) / Math.max(0.001, inEnd2 - inStart2);
                l2.style.opacity = String(op2);
              }
            },
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion, trackGeometry.thresholds]);

  return (
    <section ref={sectionRef} id="experience" className="border-b border-border-subtle">
      <div className="max-w-6xl mx-auto page-gutter py-section-sm lg:py-section">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-gutter-xl md:gap-x-gutter-lg lg:gap-x-gutter-xl items-start">
          {/* LEFT COLUMN — SECTION HEADING */}
          <div className="md:col-span-4 lg:col-span-4 md:sticky md:top-28 self-start">
            <div ref={headerRef} className="flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-sm text-accent uppercase">
                03 — BEYOND THE CODE
              </span>
              <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                Experience &amp; Expertise
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-sm text-pretty">
                Building products alongside teams—combining technical execution, product thinking,
                and community leadership.
              </p>
              <div className="md:hidden pt-1">
                <span className="inline-flex items-center px-2.5 py-1 rounded-sm border border-border-subtle bg-surface-container font-mono text-mono-xs uppercase tracking-[0.14em] text-accent">
                  {STAGE_LABELS[Math.min(Math.max(activeIndex, 0), STAGE_LABELS.length - 1)]}
                </span>
              </div>
            </div>

            {/* Dynamic scroll-synced editorial stage label */}
            <div
              aria-hidden="true"
              className="group hidden md:grid mt-12 lg:mt-16 select-none cursor-default"
            >
              {STAGE_LABELS.map((label, idx) => (
                <span
                  key={label}
                  ref={(el) => {
                    stageLabelRefs.current[idx] = el;
                  }}
                  style={{
                    opacity: prefersReducedMotion
                      ? idx === STAGE_LABELS.length - 1
                        ? 1
                        : 0
                      : idx === 0
                        ? 1
                        : 0,
                  }}
                  className="col-start-1 row-start-1 font-display font-bold uppercase text-3xl lg:text-[2.625rem] leading-[1.06] tracking-[0.06em] bg-clip-text text-transparent bg-[linear-gradient(90deg,rgb(var(--color-on-surface)/0.85)_0%,rgb(var(--color-on-surface)/0.85)_42%,rgb(var(--color-on-surface-variant)/0.25)_58%,rgb(var(--color-on-surface-variant)/0.25)_100%)] bg-[length:240%_100%] bg-[position:100%_0] group-hover:bg-[position:0%_0] transition-[background-position] duration-500 ease-out motion-reduce:transition-none will-change-[opacity,background-position]"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* CENTER TIMELINE + RIGHT COLUMN CONTENT */}
          <div ref={timelineRef} className="md:col-span-8 lg:col-span-8 relative">
            {/* Two-layer vertical timeline track positioned in the center axis */}
            <div
              aria-hidden="true"
              style={{
                top: `${trackGeometry.top}px`,
                height: `${trackGeometry.height}px`,
              }}
              className="pointer-events-none absolute left-3 md:left-6 w-[2px] -translate-x-1/2"
            >
              {/* Base track: subtle permanent grey line */}
              <div className="absolute inset-0 rounded-full bg-outline/35 dark:bg-outline/45" />
              {/* Progress line: scroll-linked scaleY from top */}
              <div
                ref={progressBarRef}
                style={{ transformOrigin: 'top', transform: prefersReducedMotion ? 'scaleY(1)' : 'scaleY(0)' }}
                className="absolute inset-0 rounded-full bg-pink dark:bg-lime origin-top will-change-transform"
              />
            </div>

            <ol className="flex flex-col">
              {EXPERIENCES.map((item, idx) => {
                const { title, organization } = splitRoleAndOrg(item.role);
                const isActive = prefersReducedMotion || idx <= activeIndex;
                const isLast = idx === EXPERIENCES.length - 1;

                return (
                  <li
                    key={item.role}
                    className={`relative flex items-start gap-gutter-md md:gap-gutter-xl ${
                      isLast ? '' : 'pb-gutter-xl'
                    }`}
                  >
                    {/* Center timeline marker aligned with this entry */}
                    <div className="w-6 md:w-12 shrink-0 flex justify-center pt-[6px]">
                      <span
                        ref={(el) => {
                          markerRefs.current[idx] = el;
                        }}
                        aria-hidden="true"
                        className={`relative z-10 flex items-center justify-center w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ease-state-change ${
                          isActive
                            ? 'bg-pink border-pink dark:bg-lime dark:border-lime scale-110 ring-4 ring-pink/15 dark:ring-lime/15'
                            : 'bg-surface border-outline/60 scale-100 ring-0'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                            isActive ? 'bg-surface' : 'bg-outline/50'
                          }`}
                        />
                      </span>
                    </div>

                    {/* Right column experience entry */}
                    <div
                      className={`flex-1 min-w-0 transition-all duration-500 ease-surface-enter ${
                        isLast ? '' : 'pb-gutter-lg border-b border-border-subtle/70'
                      } ${
                        isActive
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-55 translate-y-1.5'
                      }`}
                    >
                      <div className="flex flex-col gap-gutter-xs">
                        <div className="flex flex-wrap items-center justify-between gap-x-gutter-md gap-y-1">
                          <span
                            className={`font-mono text-mono-sm uppercase tracking-wider transition-colors duration-300 ${
                              isActive ? 'text-accent' : 'text-on-surface-variant'
                            }`}
                          >
                            {item.category}
                          </span>
                          {item.duration && (
                            <span className="font-mono text-mono-sm text-on-surface-variant tracking-wider">
                              {item.duration}
                            </span>
                          )}
                        </div>

                        <h3 className="font-headline text-headline-sm text-on-surface text-balance">
                          {title}
                        </h3>

                        {organization && (
                          <p className="font-title text-title-md text-on-surface-variant">
                            {organization}
                          </p>
                        )}

                        <p className="font-body text-body-md text-on-surface-variant text-pretty pt-gutter-xs max-w-2xl">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
