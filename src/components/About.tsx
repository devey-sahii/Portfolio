import { ABOUT_STATS } from '../data/portfolio';

export function About() {
  return (
    <section id="about" className="border-b border-border-subtle">
      <div className="max-w-6xl mx-auto px-page-margin py-section-sm lg:py-section">
        <div className="flex flex-col gap-gutter-md mb-gutter-xl">
          <span className="font-mono text-mono-sm text-accent uppercase">
            01 — A LITTLE ABOUT ME
          </span>
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface max-w-3xl text-balance">
            Curiosity drives me. Code brings ideas to life.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Narrative Column */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg max-w-prose">
            <p className="font-body text-body-lg text-on-surface text-pretty">
              I&apos;m Sahina Parveen, a software developer, full-stack web engineer, cybersecurity
              enthusiast, and UI/UX designer based in Kolkata, India. I enjoy bridging the gap
              between resilient backend systems and calm, deliberate user interfaces.
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              My work sits at the intersection of practical software engineering, security-minded
              architecture, and human-centered design. Whether I am designing component systems in
              Figma, routing data across APIs, or exploring Linux and CTF challenges, I care deeply
              about how systems behave under real-world constraints.
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Collaborating across multidisciplinary teams—from startup ventures to technical clubs
              and fast-paced hackathons—has shaped how I ship: listen closely, structure the
              problem clearly, and iterate with precision. I believe the best engineering comes
              from staying curious and treating every project as an opportunity to learn something
              foundational.
            </p>
          </div>

          {/* Statistics Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-gutter-md items-stretch">
            {ABOUT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-surface-container border border-border-subtle rounded p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <span
                  className={`font-display text-headline-lg tabular-nums ${
                    stat.accentColor === 'accent' ? 'text-accent' : 'text-blush'
                  }`}
                >
                  {stat.value}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
