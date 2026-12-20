import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, ArrowUpRight, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { useEffect, useRef, type PointerEvent } from 'react';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { CONTACT_CHANNELS, NAV_ITEMS, type ChannelItem } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const FOOTER_NAV = NAV_ITEMS.filter((item) => item.href !== '#home' && item.href !== '#contact');

function getChannelIcon(label: string) {
  switch (label.toLowerCase()) {
    case 'email':
      return Mail;
    case 'linkedin':
      return Linkedin;
    case 'github':
      return Github;
    case 'instagram':
      return Instagram;
    default:
      return ArrowUpRight;
  }
}

function formatNavLabel(label: string) {
  return label.charAt(0).toUpperCase() + label.slice(1).toLowerCase();
}

interface ContactCardProps {
  channel: ChannelItem;
  cardRef: (el: HTMLAnchorElement | null) => void;
}

function ContactCard({ channel, cardRef }: ContactCardProps) {
  const Icon = getChannelIcon(channel.label);
  const isExternal = channel.href.startsWith('http');

  return (
    <a
      ref={cardRef}
      href={channel.href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className="light-hover-pink-card group relative flex flex-col justify-between gap-3 p-3.5 sm:p-4 rounded-md border border-border-subtle bg-surface-container/40 hover:border-accent hover:bg-surface-container/80 transition-colors duration-300 ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent will-change-transform"
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center justify-center w-8 h-8 rounded-full border transition-colors duration-300 ${channel.primary
            ? 'border-accent/40 bg-accent/10 text-accent'
            : 'border-border-subtle bg-surface text-on-surface-variant group-hover:border-accent/50 group-hover:text-accent'
            }`}
        >
          <Icon className="w-3.5 h-3.5" aria-hidden="true" />
        </span>

        <ArrowUpRight
          className="w-3.5 h-3.5 text-on-surface-variant/60 opacity-60 group-hover:opacity-100 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-col gap-0.5 pt-1">
        <span className="font-mono text-[10px] leading-none uppercase tracking-widest text-on-surface-variant/75">
          {channel.primary ? 'Primary' : 'Connect'}
        </span>
        <span className="font-oswald tracking-wide font-semibold text-base sm:text-[17px] text-on-surface group-hover:text-accent transition-colors duration-300">
          {channel.label}
        </span>
      </div>
    </a>
  );
}

export function Footer() {
  const triggerRef = useRef<HTMLSpanElement>(null);
  const footerInnerRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const subcopyRef = useRef<HTMLParagraphElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const wordmarkMotionRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const wordmarkRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLSpanElement>(null);
  const rafIdRef = useRef<number | null>(null);
  const targetCoordsRef = useRef<{ x: number; y: number } | null>(null);
  const currentCoordsRef = useRef<{ x: number; y: number } | null>(null);
  const ambientRafRef = useRef<number | null>(null);
  const resumeAmbientRef = useRef<(() => void) | null>(null);
  const isTouchTouchingRef = useRef(false);
  const isWordmarkVisibleRef = useRef(false);
  const { prefersReducedMotion, scrollTo } = useSmoothScroll();

  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      if (ambientRafRef.current !== null) {
        cancelAnimationFrame(ambientRafRef.current);
      }
    };
  }, []);

  // Ambient sweeping gradient spotlight on touch / non-hover devices (mobile & tablets)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isCoarseOrNoHover = window.matchMedia?.('(hover: none), (pointer: coarse)').matches ?? false;
    if (!isCoarseOrNoHover) return;

    const wordmarkEl = wordmarkRef.current;
    const spotlightEl = spotlightRef.current;
    if (!wordmarkEl || !spotlightEl) return;

    if (prefersReducedMotion) {
      spotlightEl.style.setProperty('--spot-x', '50%');
      spotlightEl.style.setProperty('--spot-y', '50%');
      spotlightEl.style.opacity = '1';
      return;
    }

    const startTime = performance.now();

    const tickAmbient = (now: number) => {
      ambientRafRef.current = null;
      if (!isWordmarkVisibleRef.current || isTouchTouchingRef.current) return;

      const rect = wordmarkEl.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const elapsed = (now - startTime) / 1000;
        // Smooth figure-8 / horizontal sweep across the wordmark
        const progress = (Math.sin(elapsed * 1.15 - Math.PI / 2) + 1) / 2;
        const x = rect.width * (0.12 + progress * 0.76);
        const y = rect.height * (0.5 + Math.sin(elapsed * 2.3) * 0.14);

        currentCoordsRef.current = { x, y };
        spotlightEl.style.setProperty('--spot-x', `${x.toFixed(2)}px`);
        spotlightEl.style.setProperty('--spot-y', `${y.toFixed(2)}px`);
        spotlightEl.style.opacity = '1';
      }

      ambientRafRef.current = requestAnimationFrame(tickAmbient);
    };

    const startAmbient = () => {
      if (isWordmarkVisibleRef.current && !isTouchTouchingRef.current && ambientRafRef.current === null) {
        ambientRafRef.current = requestAnimationFrame(tickAmbient);
      }
    };
    resumeAmbientRef.current = startAmbient;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isWordmarkVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          startAmbient();
        } else if (ambientRafRef.current !== null) {
          cancelAnimationFrame(ambientRafRef.current);
          ambientRafRef.current = null;
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(wordmarkEl);

    return () => {
      resumeAmbientRef.current = null;
      observer.disconnect();
      if (ambientRafRef.current !== null) {
        cancelAnimationFrame(ambientRafRef.current);
        ambientRafRef.current = null;
      }
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const trigger = triggerRef.current;
    const footerInner = footerInnerRef.current;
    if (!trigger || !footerInner || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger,
          start: 'top bottom',
          end: 'top 8%',
          scrub: 0.6,
        },
      });

      tl.fromTo(
        footerInner,
        { opacity: 0.25, scale: 0.965, y: 36 },
        { opacity: 1, scale: 1, y: 0, duration: 1, ease: 'none' },
        0
      );

      if (eyebrowRef.current) {
        tl.fromTo(
          eyebrowRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.36, ease: 'none' },
          0.04
        );
      }

      if (line1Ref.current) {
        tl.fromTo(
          line1Ref.current,
          { yPercent: 105 },
          { yPercent: 0, duration: 0.47, ease: 'none' },
          0.08
        );
      }

      if (line2Ref.current) {
        tl.fromTo(
          line2Ref.current,
          { yPercent: 105 },
          { yPercent: 0, duration: 0.49, ease: 'none' },
          0.16
        );
      }

      if (subcopyRef.current) {
        tl.fromTo(
          subcopyRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.47, ease: 'none' },
          0.25
        );
      }

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const start = 0.14 + index * 0.08;
        const duration = Math.min(0.92, start + 0.42) - start;
        tl.fromTo(
          card,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration, ease: 'none' },
          start
        );
      });

      if (wordmarkMotionRef.current) {
        tl.fromTo(
          wordmarkMotionRef.current,
          { y: 32, opacity: 0.15 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'none' },
          0.25
        );
      }

      if (bottomRef.current) {
        tl.fromTo(
          bottomRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.5, ease: 'none' },
          0.45
        );
      }
    }, footerInner);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  function animateSpotlight() {
    rafIdRef.current = null;
    const target = targetCoordsRef.current;
    const current = currentCoordsRef.current;
    const el = spotlightRef.current;
    if (!target || !current || !el) return;

    const ease = 0.16;
    const dx = target.x - current.x;
    const dy = target.y - current.y;

    current.x += dx * ease;
    current.y += dy * ease;

    el.style.setProperty('--spot-x', `${current.x.toFixed(2)}px`);
    el.style.setProperty('--spot-y', `${current.y.toFixed(2)}px`);

    if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
      rafIdRef.current = requestAnimationFrame(animateSpotlight);
    } else {
      current.x = target.x;
      current.y = target.y;
      el.style.setProperty('--spot-x', `${target.x.toFixed(2)}px`);
      el.style.setProperty('--spot-y', `${target.y.toFixed(2)}px`);
    }
  }

  function scheduleSpotlightUpdate(x: number, y: number, immediate = false) {
    targetCoordsRef.current = { x, y };
    if (immediate || !currentCoordsRef.current) {
      currentCoordsRef.current = { x, y };
      if (spotlightRef.current) {
        spotlightRef.current.style.setProperty('--spot-x', `${x.toFixed(2)}px`);
        spotlightRef.current.style.setProperty('--spot-y', `${y.toFixed(2)}px`);
      }
      return;
    }

    if (rafIdRef.current === null) {
      rafIdRef.current = requestAnimationFrame(animateSpotlight);
    }
  }

  function handleWordmarkPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'touch') return;
    if (!wordmarkRef.current || !spotlightRef.current) return;
    isTouchTouchingRef.current = true;
    if (ambientRafRef.current !== null) {
      cancelAnimationFrame(ambientRafRef.current);
      ambientRafRef.current = null;
    }
    const rect = wordmarkRef.current.getBoundingClientRect();
    scheduleSpotlightUpdate(event.clientX - rect.left, event.clientY - rect.top, true);
    spotlightRef.current.style.opacity = '1';
  }

  function handleWordmarkPointerEnter(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') return;
    if (!wordmarkRef.current || !spotlightRef.current) return;
    const rect = wordmarkRef.current.getBoundingClientRect();
    scheduleSpotlightUpdate(event.clientX - rect.left, event.clientY - rect.top, true);
    spotlightRef.current.style.opacity = '1';
  }

  function handleWordmarkPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!wordmarkRef.current) return;
    const rect = wordmarkRef.current.getBoundingClientRect();
    scheduleSpotlightUpdate(event.clientX - rect.left, event.clientY - rect.top, event.pointerType === 'touch');
  }

  function handleWordmarkPointerLeave(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') {
      isTouchTouchingRef.current = false;
      return;
    }
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = '0';
    }
  }

  function handleWordmarkPointerUpOrCancel(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'touch') return;
    isTouchTouchingRef.current = false;
    resumeAmbientRef.current?.();
  }

  return (
    <>
      {/* Scroll-spy & scroll-into-view anchor at the exact end of Selected Work */}
      <span
        id="contact"
        ref={triggerRef}
        aria-hidden="true"
        className="block h-0 w-full pointer-events-none"
      />

      <footer className="relative md:sticky md:bottom-0 z-0 bg-surface overflow-x-clip transition-colors duration-200 border-t border-border-subtle/70">
        <div
          ref={footerInnerRef}
          className="w-full page-gutter pt-20 sm:pt-24 lg:pt-24 pb-[max(5.5rem,calc(var(--safe-bottom)+5rem))] md:pb-6 flex flex-col gap-6 sm:gap-7 lg:gap-8 will-change-transform"
        >
          {/* 1. Main Contact Area — Two-Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 lg:gap-12 items-start md:items-end">
            {/* LEFT COLUMN — Heading & Supporting Copy */}
            <div className="md:col-span-6 lg:col-span-7 flex flex-col gap-4 sm:gap-5">
              <span
                ref={eyebrowRef}
                className="font-mono text-mono-sm text-accent uppercase tracking-wider"
              >
                06 — GET IN TOUCH
              </span>

              <h2 className="font-cinzel font-bold text-[clamp(1.75rem,4.4vw,3.35rem)] tracking-tight text-on-surface text-balance">
                <span className="block overflow-hidden pb-1.5 -mb-1.5">
                  <span ref={line1Ref} className="block will-change-transform">
                    Have a project?
                  </span>
                </span>
                <span className="block overflow-hidden pb-1.5 -mb-1.5">
                  <span ref={line2Ref} className="block text-accent will-change-transform">
                    Let&apos;s talk.
                  </span>
                </span>
              </h2>

              <p
                ref={subcopyRef}
                className="font-playfair text-body-md sm:text-body-lg text-on-surface-variant max-w-md lg:max-w-lg leading-relaxed text-pretty"
              >
                Always open to interesting collaborations, innovative projects, and meaningful
                conversations.
              </p>
            </div>

            {/* RIGHT COLUMN — 2 × 2 Compact Contact Cards */}
            <div className="md:col-span-6 lg:col-span-5 w-full md:max-w-md md:ml-auto">
              <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-3 sm:gap-3.5">
                {CONTACT_CHANNELS.map((channel, index) => (
                  <ContactCard
                    key={channel.label}
                    channel={channel}
                    cardRef={(el) => {
                      cardRefs.current[index] = el;
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* 2. Oversized Personal Wordmark */}
          <div className="w-full py-3 sm:py-4 lg:py-4 flex items-center justify-center overflow-visible select-none">
            <div
              ref={wordmarkRef}
              onPointerDown={handleWordmarkPointerDown}
              onPointerEnter={handleWordmarkPointerEnter}
              onPointerMove={handleWordmarkPointerMove}
              onPointerLeave={handleWordmarkPointerLeave}
              onPointerUp={handleWordmarkPointerUpOrCancel}
              onPointerCancel={handleWordmarkPointerUpOrCancel}
              className="relative inline-block max-w-full cursor-default overflow-visible py-2 sm:py-3 touch-pan-y"
            >
              <div
                ref={wordmarkMotionRef}
                className="relative w-max max-w-full whitespace-nowrap font-headline font-bold uppercase leading-[1.02] tracking-[-0.04em] text-[clamp(3.25rem,16vw,16.5rem)] will-change-transform"
              >
                {/* Base muted grey wordmark */}
                <span className="block text-on-surface-variant/30">SAHINA</span>

                {/* Cursor-following radial gradient spotlight overlay (extra horizontal padding prevents mask-image box clipping) */}
                <span
                  ref={spotlightRef}
                  aria-hidden="true"
                  style={{
                    opacity: 0,
                    WebkitMaskImage:
                      'radial-gradient(clamp(64px, 20vw, 340px) circle at calc(var(--spot-x, 50%) + 24px) var(--spot-y, 50%), rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.72) 28%, rgba(0, 0, 0, 0.32) 56%, transparent 88%)',
                    maskImage:
                      'radial-gradient(clamp(64px, 20vw, 340px) circle at calc(var(--spot-x, 50%) + 24px) var(--spot-y, 50%), rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.72) 28%, rgba(0, 0, 0, 0.32) 56%, transparent 88%)',
                  }}
                  className="pointer-events-none absolute inset-y-0 -inset-x-6 px-6 block text-pink dark:text-lime transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] drop-shadow-[0_0_18px_rgba(166,79,104,0.18)] dark:drop-shadow-[0_0_22px_rgba(186,214,44,0.2)]"
                >
                  SAHINA
                </span>
              </div>
            </div>
          </div>

          {/* 3. Minimal Footer Bottom Bar */}
          <div ref={bottomRef} className="flex flex-col gap-4">
            <p className="text-center font-mono text-mono-sm text-on-surface-variant/80 tracking-wide">
              Brewed with late-night commits
            </p>

            <div className="pt-5 border-t border-border-subtle flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href="#home"
                  className="font-display text-headline-sm text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-sm"
                >
                  <span>SP</span>
                  <span className="text-accent">.</span>
                </a>
                <span className="font-body text-body-sm text-on-surface-variant">
                  © 2026 Sahina Parveen. All rights reserved.
                </span>
              </div>

              <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <button
                  type="button"
                  onClick={() => scrollTo(0)}
                  className="hidden lg:inline-flex light-hover-pink-card group items-center gap-2 rounded-md border border-border-subtle bg-surface-container/60 px-3.5 py-2 font-oswald tracking-wide text-label-lg text-on-surface hover:border-accent hover:text-accent hover:bg-surface-container transition-all duration-300 ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <ArrowUp
                    className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span>Back to top</span>
                </button>

                {FOOTER_NAV.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="light-hover-pink-link rounded-sm px-2 -mx-2 py-1 -my-1 font-label text-label-md text-on-surface-variant hover:text-accent transition-colors duration-state-change"
                  >
                    <span>{formatNavLabel(item.label)}</span>
                  </a>
                ))}
              </nav>
            </div>

            <div className="flex lg:hidden justify-center pt-2">
              <button
                type="button"
                onClick={() => scrollTo(0)}
                className="light-hover-pink-card group inline-flex items-center gap-2 rounded-md border border-border-subtle bg-surface-container/60 px-3.5 py-2 font-oswald tracking-wide text-label-lg text-on-surface hover:border-accent hover:text-accent hover:bg-surface-container transition-all duration-300 ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <ArrowUp
                  className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <span>Back to top</span>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
