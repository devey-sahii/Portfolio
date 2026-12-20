import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface ProjectRowProps {
  project: ProjectItem;
  index: number;
}

function ProjectRow({ project, index }: ProjectRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();
  const projectNumber = project.number ?? String(index + 1).padStart(2, '0');

  useEffect(() => {
    const row = rowRef.current;
    const numberEl = numberRef.current;
    const infoEl = infoRef.current;
    const previewEl = previewRef.current;
    if (!row || !numberEl || !infoEl || !previewEl || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: row,
          start: 'top bottom',
          end: 'top 25%',
          scrub: 0.5,
        },
      });

      tl.fromTo(
        numberEl,
        { x: -24, opacity: 0.2 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0
      )
        .fromTo(
          infoEl,
          { y: 28, opacity: 0.25 },
          { y: 0, opacity: 1, ease: 'power2.out' },
          0
        )
        .fromTo(
          previewEl,
          { scale: 0.94, opacity: 0.25 },
          { scale: 1, opacity: 1, ease: 'power2.out' },
          0
        );
    }, row);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div
      ref={rowRef}
      style={{ zIndex: index + 1 }}
      className="sticky top-16 sm:top-20 lg:top-24 w-full bg-surface border-t border-border-subtle shadow-[0_-20px_40px_rgba(24,22,20,0.06)] dark:shadow-[0_-30px_60px_rgba(0,0,0,0.92)] group transition-colors duration-200"
    >
      <div className="w-full page-gutter py-5 sm:py-12 lg:py-16">
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-8 lg:gap-10 items-center">
          {/* LEFT — Oversized Decorative Project Number */}
          <div ref={numberRef} className="lg:col-span-2 flex items-center will-change-transform">
            <span
              aria-hidden="true"
              className="font-headline font-bold text-[40px] sm:text-[96px] lg:text-[135px] xl:text-[165px] leading-none tracking-tighter text-accent/15 group-hover:text-accent/25 transition-colors duration-700 select-none pointer-events-none"
            >
              {projectNumber}
            </span>
          </div>

          {/* CENTRE-LEFT — Editorial Project Information */}
          <div ref={infoRef} className="lg:col-span-5 flex flex-col gap-2.5 sm:gap-5 will-change-transform">
            <div className="flex flex-col gap-1.5 sm:gap-2.5">
              <span className="font-mono text-mono-xs md:text-mono-sm uppercase tracking-wider text-accent">
                • {project.category}
              </span>
              <h3 className="font-oswald text-headline-lg-mobile md:text-headline-lg uppercase tracking-wide text-on-surface">
                {project.title}
              </h3>
            </div>

            <p className="font-playfair text-body-sm sm:text-body-md md:text-body-lg text-on-surface-variant leading-relaxed text-pretty">
              {project.description}
            </p>

            {project.contributions.length > 0 ? (
              <div className="border-y border-border-subtle/80 py-2.5 sm:py-4 flex flex-col gap-1 sm:gap-1.5">
                <span className="font-mono text-mono-xs uppercase tracking-widest text-on-surface-variant/80">
                  MAIN CONTRIBUTIONS
                </span>
                <p className="font-newsreader text-body-xs sm:text-body-sm text-on-surface/90 leading-relaxed">
                  {project.contributions.join(' · ')}
                </p>
              </div>
            ) : null}

            <div className="flex flex-wrap items-center gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-2.5 py-1 rounded-sm bg-surface-container border border-border-subtle text-on-surface-variant font-mono text-mono-xs"
                >
                  {tag}
                </span>
              ))}
            </div>

            <footer className="flex flex-wrap items-center gap-3 pt-2">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full min-h-[44px] px-5 py-2.5 border border-border-subtle bg-surface-container font-oswald tracking-wide text-label-md text-on-surface hover:border-accent hover:text-accent hover:scale-105 transition-all duration-300"
                >
                  <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              ) : null}
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full min-h-[44px] px-5 py-2.5 border border-accent/60 bg-accent/10 font-oswald tracking-wide text-label-md text-accent hover:bg-accent hover:text-on-accent hover:scale-105 transition-all duration-300"
              >
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Live Site</span>
              </a>
            </footer>
          </div>

          {/* RIGHT — Website Preview */}
          <div ref={previewRef} className="lg:col-span-5 will-change-transform">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live website`}
              className="block rounded-xl border border-border-subtle overflow-hidden bg-surface shadow-sm hover:border-accent/60 transition-colors duration-300"
            >
              <img
                src={project.image}
                alt={project.imageAlt}
                className="w-full max-h-[175px] sm:max-h-none aspect-video object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </a>
          </div>
        </article>
      </div>
    </div>
  );
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    if (!section || !header || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        header.children,
        { y: 20, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: header,
            start: 'top 92%',
            end: 'top 58%',
            scrub: 0.55,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative z-10 bg-surface border-b border-border-subtle overflow-x-clip shadow-[0_20px_40px_rgba(24,22,20,0.06)] dark:shadow-[0_30px_60px_rgba(0,0,0,0.92)]"
    >
      <div className="w-full page-gutter pt-section-sm lg:pt-section pb-8 sm:pb-12">
        <div ref={headerRef} className="flex flex-col gap-gutter-md">
          <span className="font-mono text-mono-sm text-accent uppercase">05 — SELECTED WORK</span>
          <h2 className="font-cinzel text-[clamp(1.25rem,5.2vw,1.65rem)] md:text-display-lg text-on-surface max-w-2xl text-balance">
            Things I&apos;ve built and contributed to.
          </h2>
        </div>
      </div>

      <div className="w-full pb-section-sm lg:pb-section">
        {PROJECTS.map((project, idx) => (
          <ProjectRow key={project.title} project={project} index={idx} />
        ))}
      </div>
    </section>
  );
}
