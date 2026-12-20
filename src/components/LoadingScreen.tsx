import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useSmoothScroll } from '../context/SmoothScrollContext';

interface LoadingScreenProps {
  onComplete: () => void;
}

const GREETINGS = [
  'Hello',
  'নমস্কার',
  'Bonjour',
  'Hola',
  'नमस्ते',
  'नमस्कार',
  'Konichiwa',
];

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const emblemGroupRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const { prefersReducedMotion, pause, resume } = useSmoothScroll();
  const completedRef = useRef(false);

  useEffect(() => {
    pause();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevOverflow;
      resume();
    };
  }, [pause, resume]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const finish = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      onComplete();
    };

    if (prefersReducedMotion) {
      const timer = window.setTimeout(() => {
        gsap.to(container, {
          opacity: 0,
          duration: 0.25,
          ease: 'power2.out',
          onComplete: finish,
        });
      }, 320);
      return () => window.clearTimeout(timer);
    }

    const counter = { value: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Entrance of inner emblem
      tl.from('[data-loader-reveal]', {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power3.out',
      });

      // Smooth circular ring fill
      tl.to(
        counter,
        {
          value: 100,
          duration: 2.1,
          ease: 'power1.inOut',
          onUpdate: () => {
            if (ringRef.current) {
              const circumference = 2 * Math.PI * 54;
              ringRef.current.style.strokeDashoffset = `${circumference * (1 - counter.value / 100)}`;
            }
          },
        },
        '-=0.2'
      );

      // Choreographed editorial fade-out exit
      tl.addLabel('exit', '+=0.25');

      if (emblemGroupRef.current) {
        tl.to(
          emblemGroupRef.current,
          {
            opacity: 0,
            scale: 1.05,
            filter: 'blur(8px)',
            duration: 0.55,
            ease: 'power2.inOut',
          },
          'exit'
        );
      }

      tl.to(
        '[data-loader-exit-top]',
        {
          y: -16,
          opacity: 0,
          duration: 0.5,
          ease: 'power2.in',
        },
        'exit'
      );

      tl.to(
        '[data-loader-exit-bottom]',
        {
          y: 16,
          opacity: 0,
          duration: 0.5,
          ease: 'power2.in',
        },
        'exit'
      );

      tl.to(
        container,
        {
          opacity: 0,
          scale: 1.02,
          duration: 0.72,
          ease: 'power2.inOut',
          onComplete: finish,
        },
        'exit+=0.15'
      );
    }, container);

    return () => ctx.revert();
  }, [onComplete, prefersReducedMotion]);

  const circumference = 2 * Math.PI * 54;

  return (
    <div
      ref={containerRef}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-surface text-on-surface px-6 py-8 sm:px-10 sm:py-10 select-none overflow-hidden"
    >
      {/* Subtle ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-30"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgb(var(--color-accent) / 0.14) 0%, transparent 58%)',
        }}
      />

      {/* Architectural corner brackets */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-4 sm:inset-8">
        <span className="absolute top-0 left-0 h-5 w-5 border-t border-l border-outline/60" />
        <span className="absolute top-0 right-0 h-5 w-5 border-t border-r border-outline/60" />
        <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-outline/60" />
        <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-outline/60" />
      </div>

      {/* Top micro-header */}
      <div
        data-loader-reveal
        data-loader-exit-top
        className="relative z-10 flex w-full max-w-5xl items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-on-surface-variant"
      >
        <span>Portfolio &apos;26</span>
        <span className="hidden sm:inline">Software Developer &amp; UI/UX Designer</span>
        <span>SP—01</span>
      </div>

      {/* Centerpiece: SP concentric loader */}
      <div className="relative z-10 flex w-screen items-center justify-center">
        <div
          ref={emblemGroupRef}
          data-loader-reveal
          className="relative flex h-44 w-44 items-center justify-center sm:h-56 sm:w-56 will-change-[transform,opacity]"
        >
          {/* Outer circle: loading progress ring */}
          <svg
            className="absolute inset-0 z-0 h-full w-full -rotate-90"
            viewBox="0 0 120 120"
            aria-hidden="true"
          >
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="rgb(var(--color-border-subtle))"
              strokeWidth="1.5"
            />
            <circle
              ref={ringRef}
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="rgb(var(--color-accent))"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={prefersReducedMotion ? 0 : circumference}
            />
          </svg>

          {/* Inner concentric circle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 sm:inset-7 z-10 rounded-full border border-dashed border-outline/45 bg-transparent animate-[spin_18s_linear_infinite]"
          />

          {/* Centered SP monogram */}
          <span className="relative z-20 font-cinzel text-6xl sm:text-7xl font-bold tracking-[0.12em] text-on-surface">
            SP
          </span>
        </div>
      </div>

      {/* Bottom 7-Language Greetings Marquee */}
      <div
        data-loader-reveal
        data-loader-exit-bottom
        className="relative z-10 mb-6 sm:mb-10 w-screen overflow-hidden"
      >
        <div
          className={`flex w-max items-center ${
            prefersReducedMotion ? 'mx-auto justify-center' : 'animate-loader-marquee'
          }`}
        >
          {(prefersReducedMotion ? [0] : [0, 1]).map((loopIdx) => (
            <div
              key={loopIdx}
              aria-hidden={loopIdx === 1}
              className="flex shrink-0 items-center gap-8 sm:gap-12 pr-8 sm:pr-12"
            >
              {(prefersReducedMotion ? GREETINGS : [...GREETINGS, ...GREETINGS]).map(
                (greeting, idx) => (
                  <span
                    key={`${loopIdx}-${idx}-${greeting}`}
                    className="inline-flex items-center gap-8 sm:gap-12 font-playfair text-2xl sm:text-3xl italic tracking-wide text-on-surface-variant whitespace-nowrap"
                  >
                    <span>{greeting}</span>
                    <span aria-hidden="true" className="text-sm text-accent">
                      •
                    </span>
                  </span>
                )
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
