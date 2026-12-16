import { useEffect, useRef } from 'react';

/**
 * Minimal desktop-only cursor follower ring.
 * Hidden on touch devices and when prefers-reduced-motion is enabled.
 */
export function CursorRing() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring || !window.matchMedia?.('(pointer: fine)').matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      ring.style.opacity = '0.65';
      ring.style.transform = `translate3d(${e.clientX - 12}px, ${e.clientY - 12}px, 0)`;
    };

    const handleMouseLeave = () => {
      ring.style.opacity = '0';
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return <div ref={ringRef} id="cursor-ring" className="cursor-ring" aria-hidden="true" />;
}
