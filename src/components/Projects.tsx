import { PROJECTS } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Projects() {
  return (
    <section id="projects" className="border-b border-border-subtle">
      <div className="max-w-6xl mx-auto px-page-margin py-section-sm lg:py-section">
        <Reveal className="flex flex-col gap-gutter-md mb-gutter-xl">
          <span className="font-mono text-mono-sm text-accent uppercase">03 — SELECTED WORK</span>
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface max-w-2xl text-balance">
            Things I&apos;ve built and contributed to.
          </h2>
        </Reveal>

        <div className="flex flex-col gap-gutter-xl">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.title} delayMs={idx * 90}>
              <article className="bg-surface-container border border-border-subtle rounded-md p-gutter-lg lg:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center transition-colors duration-state-change hover:border-outline">
              <div
                className={`lg:col-span-7 overflow-hidden rounded-sm border border-border-subtle bg-surface ${
                  project.imageFirst ? '' : 'order-1 lg:order-2'
                }`}
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="w-full aspect-video object-cover"
                />
              </div>

              <div
                className={`lg:col-span-5 flex flex-col gap-gutter-md ${
                  project.imageFirst ? '' : 'order-2 lg:order-1'
                }`}
              >
                <span className="font-mono text-mono-sm text-blush uppercase">
                  {project.category}
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">{project.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center px-gutter-sm py-gutter-xs bg-surface border border-border-subtle rounded-sm text-on-surface-variant font-mono text-mono-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <footer className="flex flex-wrap items-center gap-gutter-lg pt-gutter-md mt-gutter-xs border-t border-border-subtle">
                  <a
                    href={project.liveUrl}
                    className="light-hover-pink-link rounded-sm px-2 -mx-2 py-1 -my-1 font-label text-label-lg text-accent hover:text-pink-hover transition-colors duration-state-change"
                  >
                    <span className="text-label-lg">View Project ↗</span>
                  </a>
                  <a
                    href={project.githubUrl}
                    className="light-hover-pink-link rounded-sm px-2 -mx-2 py-1 -my-1 font-label text-label-lg text-on-surface hover:text-pink-hover transition-colors duration-state-change"
                  >
                    <span className="text-label-lg">GitHub ↗</span>
                  </a>
                </footer>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
