import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { ACHIEVEMENTS } from '../data/portfolio';
import { AchievementAccordionGallery } from './AchievementAccordionGallery';

gsap.registerPlugin(ScrollTrigger);

export function Achievements() {
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const galleryWrapRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 640px)', () => {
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

      if (galleryWrapRef.current) {
        gsap.fromTo(
          galleryWrapRef.current,
          { y: 28, scale: 0.97, opacity: 0.3 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: galleryWrapRef.current,
              start: 'top 92%',
              end: 'top 44%',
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
    });

    return () => mm.revert();
  }, [prefersReducedMotion]);

  return (
    <section ref={sectionRef} id="achievements" className="border-b border-border-subtle overflow-x-clip">
      <div ref={innerRef} className="sm:will-change-transform">
        <div className="w-full page-gutter pt-section-sm lg:pt-section">
          <div ref={headerRef} className="flex flex-col gap-gutter-md mb-gutter-xl">
            <span className="font-mono text-mono-sm text-accent uppercase">02 — ACHIEVEMENTS</span>
            <h2 className="font-cinzel text-display-lg-mobile md:text-[clamp(1.85rem,3.4vw,3rem)] md:whitespace-nowrap text-on-surface">
              Beyond the Ordinary            </h2>
          </div>
        </div>

        <div className="w-full page-gutter pb-section-sm lg:pb-section">
          <div ref={galleryWrapRef} className="sm:will-change-transform">
            <AchievementAccordionGallery items={ACHIEVEMENTS} />
          </div>
        </div>
      </div>
    </section>
  );
}
