import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { OrbitalSphere } from './OrbitalSphere';
import { TypewriterText } from './TypewriterText';

gsap.registerPlugin(ScrollTrigger);

const HERO_SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sahina-parveen-522a41396/', Icon: Linkedin },
  { label: 'GitHub', href: 'https://github.com/devey-sahii', Icon: Github },
  { label: 'Email', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=sahina.parveen2505@gmail.com', Icon: Mail },
  { label: 'Instagram', href: 'https://www.instagram.com/gentlestorm__/', Icon: Instagram },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const sphereWrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    const sphereWrap = sphereWrapRef.current;
    const content = contentRef.current;
    if (!section || !sphereWrap || !content || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Coordinated initial entrance
      gsap.from('[data-hero-stagger]', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Scroll-linked exit transition into About section
      const exitTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.45,
        },
      });

      exitTl
        .to(
          sphereWrap,
          {
            yPercent: 14,
            scale: 0.94,
            opacity: 0.2,
            ease: 'none',
          },
          0
        )
        .to(
          content,
          {
            y: -36,
            opacity: 0.18,
            ease: 'none',
          },
          0
        );
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden border-b border-border-subtle w-full min-h-[calc(100svh-72px)] md:min-h-[calc(100svh-76px)] flex flex-col"
    >
      {/* Full-viewport positioning wrapper for OrbitalSphere */}
      <div
        ref={sphereWrapRef}
        aria-hidden="true"
        className="hero-se-sphere pointer-events-none select-none absolute inset-0 w-full h-full z-0 opacity-60 sm:opacity-80 lg:opacity-100 will-change-transform"
      >
        <OrbitalSphere className="w-full h-full" />
      </div>
      <div
        ref={contentRef}
        className="hero-se-content relative z-10 flex-1 flex flex-col w-full page-gutter pt-4 sm:pt-8 lg:pt-12 pb-5 sm:pb-8 will-change-transform"
      >
        {/* Editorial Column */}
        <div className="hero-se-stack flex-1 flex flex-col justify-between gap-gutter-md sm:gap-gutter-lg">
          {/* Upper Hero Identity */}
          <div className="hero-se-upper mt-2 sm:mt-6 lg:mt-12 flex flex-col gap-gutter-md sm:gap-gutter-lg">
            <div data-hero-stagger className="flex flex-wrap items-center gap-gutter-md">
              <TypewriterText
                text="INDEPENDENT DEVELOPER · CREATIVE THINKER"
                className="hero-se-label font-mono text-[11px] sm:text-mono-sm text-blush uppercase tracking-wider"
              />
            </div>

            <h1
              data-hero-stagger
              className="hero-se-title flex flex-wrap items-baseline gap-x-[clamp(0.875rem,3.5vw,3.125rem)] gap-y-1 text-left select-none max-w-full"
            >
              <span className="hero-name-sahina tracking-normal whitespace-nowrap">
                SAHINA
              </span>
              <span className="hero-name-parveen whitespace-nowrap">
                parveen
              </span>
            </h1>
          </div>

          {/* Bottom Section: Brief Space + Right-Side Pill CTA Above Footer */}
          <div className="hero-se-bottom flex flex-col gap-gutter-md sm:gap-gutter-lg">
            <div
              data-hero-stagger
              className="hero-se-intro-row flex flex-col md:flex-row md:items-center justify-between gap-gutter-md sm:gap-gutter-lg pb-4 sm:pb-8 lg:pb-10"
            >
              {/* Brief personal introduction */}
              <div className="flex-1 max-w-xl">
                <p className="hero-se-desc font-body text-[15px] leading-[1.65] sm:text-body-lg text-on-surface-variant text-pretty">
                  A <strong className="font-semibold text-on-surface">tech enthusiast</strong> passionate about{' '}
                  <strong className="font-semibold text-on-surface">software development</strong>,{' '}
                  <strong className="font-semibold text-on-surface">UI/UX design</strong>, and{' '}
                  <strong className="font-semibold text-on-surface">cybersecurity</strong> — turning creative ideas into{' '}
                  <span className="font-semibold text-accent">innovative solutions</span> through code and design.
                </p>
              </div>

              {/* Right-Side Pill CTA (+ iPhone SE social row directly below) */}
              <div className="hero-se-cta-wrap shrink-0 flex flex-col">
                <a
                  href="#projects"
                  className="hero-se-cta light-hover-pink inline-flex items-center justify-between gap-gutter-lg min-h-[48px] min-w-[200px] sm:min-w-[216px] w-fit max-w-full px-6 py-3.5 bg-accent text-on-accent rounded-full font-display font-semibold tracking-wide transition-colors duration-state-change ease-state-change hover:bg-on-accent-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span className="hero-se-cta-text text-[15px] leading-5">Explore My Work</span>
                  <span className="hero-se-cta-arrow" aria-hidden="true">→</span>
                </a>

                <div className="hero-se-only-socials hidden items-center" aria-label="Social links">
                  {HERO_SOCIALS.map(({ label, href, Icon }) => {
                    const isExternal = href.startsWith('http');
                    return (
                      <a
                        key={label}
                        href={href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        aria-label={label}
                        title={label}
                        className="hero-se-social-btn glass-button light-hover-pink-link inline-flex items-center justify-center w-11 h-11 rounded-full text-on-surface-variant hover:text-accent hover:border-accent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        <Icon className="hero-se-social-icon w-5 h-5" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Hero Viewport Footer: Availability, Specialization, Location, Social Icons & AI Agent Space */}
            <div
              data-hero-stagger
              className="hero-se-footer pt-gutter-md border-t border-border-subtle grid grid-cols-2 md:flex md:flex-wrap items-center justify-between gap-x-4 gap-y-4 md:gap-gutter-lg"
            >
              <div className="hero-se-meta-item flex flex-col gap-1">
                <span className="hero-se-meta-label inline-flex items-center gap-1.5 font-mono text-[11px] text-on-surface-variant uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-success shrink-0" aria-hidden="true" />
                  <span>Available for</span>
                </span>
                <span className="hero-se-meta-value font-mono text-mono-sm text-on-surface">
                  COLLABORATIONS
                </span>
              </div>

              <div className="hero-se-meta-item flex flex-col gap-1">
                <span className="hero-se-meta-label font-mono text-[11px] text-on-surface-variant uppercase tracking-wider">
                  Specialization
                </span>
                <span className="hero-se-meta-value font-mono text-mono-sm text-on-surface">
                  CYBERSECURITY<span className="hero-se-spec-break"> &amp; UI/UX</span>
                </span>
              </div>

              <div className="hero-se-meta-item flex flex-col gap-1">
                <span className="hero-se-meta-label inline-flex items-center gap-1 font-mono text-[11px] text-on-surface-variant uppercase tracking-wider">
                  <span className="material-symbols-outlined text-[14px] text-blush" aria-hidden="true">
                    location_on
                  </span>
                  <span>Location</span>
                </span>
                <span className="hero-se-meta-value font-mono text-mono-sm text-on-surface">
                  KOLKATA, INDIA
                </span>
              </div>

              <div className="hero-se-socials col-span-2 md:col-span-1 flex items-center gap-3 sm:gap-3.5 pr-16 sm:pr-20 lg:pr-24" aria-label="Social links">
                {HERO_SOCIALS.map(({ label, href, Icon }) => {
                  const isExternal = href.startsWith('http');
                  return (
                    <a
                      key={label}
                      href={href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      aria-label={label}
                      title={label}
                      className="hero-se-social-btn glass-button light-hover-pink-link inline-flex items-center justify-center w-11 h-11 rounded-full text-on-surface-variant hover:text-accent hover:border-accent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <Icon className="hero-se-social-icon w-5 h-5" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
