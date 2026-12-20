import { CONTACT_CHANNELS, getEmailHref } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Contact() {
  return (
    <section id="contact">
      <div className="max-w-6xl mx-auto px-page-margin py-section-sm lg:py-section">
        <Reveal>
          <div className="bg-surface-container border border-border-subtle rounded-md p-gutter-lg lg:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-accent uppercase">GET IN TOUCH</span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Have an idea? Let&apos;s make it happen.
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Always open to interesting collaborations, innovative projects and meaningful
              conversations.
            </p>
            <div className="pt-gutter-sm">
              {(() => {
                const emailHref = getEmailHref();
                const isExternal = emailHref.startsWith('http');
                return (
                  <a
                    href={emailHref}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="light-hover-pink inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md bg-primary text-on-primary rounded-sm font-label transition-colors duration-state-change ease-state-change hover:bg-secondary hover:text-on-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span className="text-label-lg">Start a Conversation ↗</span>
                  </a>
                );
              })()}
            </div>
          </div>

          {/* Direct Channels */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-gutter-sm">
            {CONTACT_CHANNELS.map((channel) => {
              const isExternal = channel.href.startsWith('http');
              return (
                <a
                  key={channel.label}
                  href={channel.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="group bg-transparent border border-border-subtle rounded p-gutter-md flex items-center justify-between gap-gutter-md transition-colors duration-state-change ease-state-change hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span className="font-title text-title-md text-on-surface transition-colors duration-state-change ease-state-change group-hover:text-accent">
                    {channel.label}
                  </span>
                  <span
                    className={`material-symbols-outlined text-title-md transition-colors duration-state-change ease-state-change ${
                      channel.primary
                        ? 'text-accent'
                        : 'text-on-surface-variant group-hover:text-accent'
                    }`}
                    aria-hidden="true"
                  >
                    arrow_outward
                  </span>
                </a>
              );
            })}
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
