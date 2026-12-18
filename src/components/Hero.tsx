import { Bot, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { OrbitalSphere } from './OrbitalSphere';
import { Reveal } from './Reveal';
import { TypewriterText } from './TypewriterText';

const HERO_SOCIALS = [
  { label: 'Email', href: '#contact', Icon: Mail },
  { label: 'LinkedIn', href: '#contact', Icon: Linkedin },
  { label: 'GitHub', href: '#contact', Icon: Github },
  { label: 'Instagram', href: '#contact', Icon: Instagram },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border-subtle w-full min-h-[calc(100svh-72px)] md:min-h-[calc(100svh-76px)] flex flex-col"
    >
      {/* Full-viewport positioning wrapper for OrbitalSphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 w-full h-full z-0"
      >
        <OrbitalSphere className="w-full h-full" />
      </div>
      <div className="relative z-10 flex-1 flex flex-col w-full px-6 sm:px-[50px] pt-8 sm:pt-12 lg:pt-16 pb-6 sm:pb-8">
        {/* Editorial Column */}
        <Reveal className="flex-1 flex flex-col justify-between gap-gutter-lg">
          {/* Upper Hero Identity */}
          <div className="mt-6 sm:mt-10 lg:mt-14 flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center gap-gutter-md">
              <TypewriterText
                text="INDEPENDENT DEVELOPER · CREATIVE THINKER"
                className="font-mono text-mono-sm text-blush uppercase tracking-wider"
              />
            </div>

            <h1 className="flex flex-wrap items-baseline gap-x-[50px] text-left select-none max-w-full">
              <span className="hero-name-sahina text-[81px] sm:text-[143px] lg:text-[189px] leading-[1.0] tracking-normal whitespace-nowrap">
                SAHINA
              </span>
              <span className="hero-name-parveen text-[51px] sm:text-[83px] lg:text-[113px] leading-[1.08] whitespace-nowrap">
                parveen
              </span>
            </h1>
          </div>

          {/* Bottom Section: Brief Space + Right-Side Pill CTA & Social Icons Above Footer */}
          <div className="flex flex-col gap-gutter-lg">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-lg pb-4 sm:pb-8">
              {/* Brief personal introduction */}
              <div className="flex-1 max-w-xl">
                <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant">
                  A <strong className="font-semibold text-on-surface">tech enthusiast</strong> passionate about{' '}
                  <strong className="font-semibold text-on-surface">software development</strong>,{' '}
                  <strong className="font-semibold text-on-surface">UI/UX design</strong>, and{' '}
                  <strong className="font-semibold text-on-surface">cybersecurity</strong> — turning creative ideas into{' '}
                  <span className="font-semibold text-accent">innovative solutions</span> through code and design.
                </p>
              </div>

              {/* Right-Side Pill CTA & Social Icons Stack */}
              <div className="flex flex-col items-start sm:items-end gap-[28px]">
                <a
                  href="#projects"
                  className="light-hover-pink inline-flex items-center justify-between gap-gutter-lg min-w-[216px] px-6 py-3.5 bg-accent text-on-accent rounded-full font-display font-semibold tracking-wide transition-colors duration-state-change ease-state-change hover:bg-on-accent-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span className="text-[15px] leading-5">Explore My Work</span>
                  <span aria-hidden="true">→</span>
                </a>

                <div className="flex items-center justify-between gap-3 w-[216px]" aria-label="Social links">
                  {HERO_SOCIALS.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      title={label}
                      className="glass-button light-hover-pink-link inline-flex items-center justify-center w-11 h-11 rounded-full text-on-surface-variant hover:text-accent hover:border-accent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Hero Viewport Footer: Availability, Specialization, Location & AI Agent Space */}
            <div className="pt-gutter-md border-t border-border-subtle grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-center">
              <div className="flex flex-col gap-1">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-on-surface-variant uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
                  <span>Available for</span>
                </span>
                <span className="font-mono text-mono-sm text-on-surface">
                  COLLABORATIONS
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wider">
                  Specialization
                </span>
                <span className="font-mono text-mono-sm text-on-surface">
                  CYBERSECURITY &amp; UI/UX
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-on-surface-variant uppercase tracking-wider">
                  <span className="material-symbols-outlined text-[14px] text-blush" aria-hidden="true">
                    location_on
                  </span>
                  <span>Location</span>
                </span>
                <span className="font-mono text-mono-sm text-on-surface">
                  KOLKATA, INDIA
                </span>
              </div>

              {/* AI Agent Trigger Circle */}
              <div className="flex justify-end">
                <button
                  type="button"
                  aria-label="AI Agent"
                  title="AI Agent"
                  className="ai-agent-float glass-button light-hover-pink-link inline-flex items-center justify-center w-14 h-14 rounded-full text-accent hover:border-accent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <Bot className="w-6 h-6" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
