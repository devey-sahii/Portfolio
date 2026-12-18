import { useEffect, useRef, useState } from 'react';

interface TypewriterTextProps {
  text: string;
  className?: string;
  delayMs?: number;
  charIntervalMs?: number;
  eraseIntervalMs?: number;
  pauseMs?: number;
}

/**
 * Continuously types and erases text character-by-character with a horizontal
 * blinking cursor while the element is visible in the viewport.
 * Reserves full layout space (including cursor) to prevent wrapping or shifts,
 * and respects prefers-reduced-motion.
 */
export function TypewriterText({
  text,
  className = '',
  delayMs = 250,
  charIntervalMs = 50,
  eraseIntervalMs = 25,
  pauseMs = 1600,
}: TypewriterTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visibleCount, setVisibleCount] = useState(0);
  const [isInView, setIsInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    setReducedMotion(prefersReduced);
    if (prefersReduced) {
      setVisibleCount(text.length);
      return;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [text.length]);

  useEffect(() => {
    if (reducedMotion || !isInView) return;

    let timerId: number | undefined;
    let count = visibleCount;
    let direction: 'typing' | 'erasing' = count >= text.length ? 'erasing' : 'typing';
    let cancelled = false;

    const scheduleNext = (delay: number) => {
      timerId = window.setTimeout(tick, delay);
    };

    const tick = () => {
      if (cancelled) return;

      if (direction === 'typing') {
        count += 1;
        setVisibleCount(count);
        if (count >= text.length) {
          direction = 'erasing';
          scheduleNext(pauseMs);
        } else {
          scheduleNext(charIntervalMs);
        }
      } else {
        count -= 1;
        setVisibleCount(count);
        if (count <= 0) {
          direction = 'typing';
          scheduleNext(350);
        } else {
          scheduleNext(eraseIntervalMs);
        }
      }
    };

    scheduleNext(delayMs);

    return () => {
      cancelled = true;
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    };
  }, [text, delayMs, charIntervalMs, eraseIntervalMs, pauseMs, isInView, reducedMotion]);

  return (
    <span ref={ref} className={`relative inline-block ${className}`.trim()} aria-label={text}>
      <span aria-hidden="true" className="invisible">
        {text}
        <span className="inline-block w-[0.65em] h-[2px] ml-[3px]" />
      </span>
      <span aria-hidden="true" className="absolute inset-0">
        {text.slice(0, visibleCount)}
        {!reducedMotion && (
          <span className="typewriter-cursor inline-block w-[0.65em] h-[2px] align-baseline ml-[3px] bg-current" />
        )}
      </span>
    </span>
  );
}
