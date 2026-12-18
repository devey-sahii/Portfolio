import { ABOUT_STATS } from '../data/portfolio';
import { PortraitAnimation } from './PortraitAnimation';
import { Reveal } from './Reveal';

export function About() {
  return (
    <section id="about" className="border-b border-border-subtle">
      <div className="w-full px-page-margin lg:pl-[50px] lg:pr-[40px] py-section-sm lg:py-section">
        <div className="flex flex-col lg:flex-row items-center lg:items-center gap-gutter-lg xl:gap-gutter-xl">
          {/* Left Content Column */}
          <div className="w-full lg:flex-1 min-w-0">
            <Reveal className="flex flex-col gap-gutter-md mb-gutter-lg xl:mb-gutter-xl">
              <span className="font-mono text-mono-sm text-accent uppercase">
                01 — A LITTLE ABOUT ME
              </span>
              <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface max-w-3xl text-balance">
                Curiosity drives me. Code brings ideas to life.
              </h2>
            </Reveal>

            <div className="flex flex-col gap-gutter-lg xl:gap-gutter-xl">
              {/* Narrative Column */}
              <Reveal delayMs={80} className="flex flex-col gap-gutter-md xl:gap-gutter-lg max-w-prose">
                <p className="font-body text-body-lg text-on-surface text-pretty">
                  Based in Kolkata, India, I&apos;m a software developer and UI/UX designer passionate
                  about crafting thoughtful digital experiences and building products from the ground up.
                </p>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  I&apos;m currently pursuing my Bachelor&apos;s in Computer Applications at RCC Institute
                  of Information Technology (RCCIIT), with a focus on UI/UX design, frontend
                  development, and exploring the intersection of technology and cybersecurity.
                </p>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Beyond development, I work across graphic design, creative direction, and content
                  development, bringing ideas to life through technical execution and visual
                  storytelling. Having won and received recognition at several hackathons and
                  competitions, I enjoy taking on challenges that push me to think differently,
                  experiment, and build better.
                </p>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  I&apos;m always open to exciting internships, freelance projects, and collaborative
                  opportunities where I can contribute, learn, and create something meaningful alongside
                  like-minded people.
                </p>
              </Reveal>

              {/* Statistics Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm xl:gap-gutter-md items-stretch">
                {ABOUT_STATS.map((stat, idx) => (
                  <Reveal key={stat.label} delayMs={100 + idx * 70} className="h-full">
                    <div className="h-full bg-surface-container border border-border-subtle rounded p-gutter-md xl:p-gutter-lg flex flex-col justify-between gap-gutter-md">
                      <span
                        className={`font-display text-headline-lg tabular-nums ${
                          stat.accentColor === 'accent' ? 'text-accent' : 'text-blush'
                        }`}
                      >
                        {stat.value}
                      </span>
                      <span className="font-body text-body-sm text-on-surface-variant">
                        {stat.label}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          {/* Right Portrait Column — 50px gap from right edge on desktop */}
          <Reveal
            delayMs={40}
            className="w-full max-w-[460px] md:max-w-[560px] lg:max-w-none lg:w-[44%] xl:w-[46%] 2xl:w-[48%] shrink-0 mx-auto lg:mx-0 flex justify-center lg:justify-end"
          >
            <PortraitAnimation className="w-full max-w-[min(100%,80vh)]" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
