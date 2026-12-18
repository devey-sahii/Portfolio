import { useEffect, useRef, useState } from 'react';

export interface PortraitPose {
  id: string;
  src: string;
  alt: string;
}

export const DEFAULT_PORTRAIT_POSES: PortraitPose[] = [
  {
    id: 'front',
    src: '/portraits/01-front-Photoroom.png',
    alt: 'Sahina Parveen portrait looking forward',
  },
  {
    id: 'looking-left',
    src: '/portraits/02-looking-left-Photoroom.png',
    alt: 'Sahina Parveen portrait looking left',
  },
  {
    id: 'looking-right',
    src: '/portraits/03-looking-right-Photoroom.png',
    alt: 'Sahina Parveen portrait looking right',
  },
  {
    id: 'smiling',
    src: '/portraits/04-smiling-Photoroom.png',
    alt: 'Sahina Parveen portrait smiling',
  },
  {
    id: 'looking-down',
    src: '/portraits/05-looking-down-Photoroom.png',
    alt: 'Sahina Parveen portrait looking down',
  },
  {
    id: 'head-tilt',
    src: '/portraits/06-head-tilt-Photoroom.png',
    alt: 'Sahina Parveen portrait with head tilt',
  },
];

export interface PortraitAnimationProps {
  poses?: PortraitPose[];
  /** Optional fixed width and height in pixels. When omitted, scales fluidly with its container. */
  size?: number;
  /** Crossfade duration in milliseconds. */
  transitionDurationMs?: number;
  className?: string;
}

/**
 * Maps normalized cursor offset (nx, ny in [-1, 1] relative to the portrait center)
 * to the matching portrait pose index so the face naturally follows cursor direction:
 * - center       -> 0 (01-front-Photoroom.png — looking straight ahead)
 * - hover/inner  -> 4 (05-looking-down-Photoroom.png — smiling, hand behind ear)
 * - left         -> 2 (03-looking-right-Photoroom.png — gaze directed toward viewer's left)
 * - right        -> 1 (02-looking-left-Photoroom.png — gaze directed toward viewer's right)
 * - down         -> 3 (04-smiling-Photoroom.png — eyes looking downward)
 * - up           -> 5 (06-head-tilt-Photoroom.png — looking up, chin on hand)
 */
function selectPoseForCursor(nx: number, ny: number, isHovering: boolean): number {
  const dist = Math.hypot(nx, ny);

  if (dist < 0.14) {
    return 0;
  }

  if (isHovering && dist < 0.28) {
    return 4;
  }

  if (Math.abs(ny) > Math.abs(nx)) {
    return ny > 0 ? 3 : 5;
  }

  return nx < 0 ? 2 : 1;
}

export function PortraitAnimation({
  poses = DEFAULT_PORTRAIT_POSES,
  size,
  transitionDurationMs = 700,
  className = '',
}: PortraitAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [baseIndex, setBaseIndex] = useState(0);
  const [incomingIndex, setIncomingIndex] = useState<number | null>(null);
  const [incomingVisible, setIncomingVisible] = useState(false);
  const [loadedCount, setLoadedCount] = useState(0);

  const baseIndexRef = useRef(0);
  const isTransitioningRef = useRef(false);
  const pendingIndexRef = useRef<number | null>(null);
  const lastSwitchTimeRef = useRef(0);
  const transitionTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);
  const deltaAccumRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const allLoaded = loadedCount >= poses.length;

  const startTransition = (targetIndex: number) => {
    if (targetIndex < 0 || targetIndex >= poses.length) return;

    if (isTransitioningRef.current) {
      pendingIndexRef.current = targetIndex;
      return;
    }

    if (targetIndex === baseIndexRef.current) {
      return;
    }

    isTransitioningRef.current = true;
    lastSwitchTimeRef.current = performance.now();
    setIncomingIndex(targetIndex);
    setIncomingVisible(false);

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }

    // Double-rAF ensures the browser paints opacity: 0 before starting the fade-in
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = window.requestAnimationFrame(() => {
        setIncomingVisible(true);
      });
    });

    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
    }

    transitionTimerRef.current = window.setTimeout(() => {
      baseIndexRef.current = targetIndex;
      setBaseIndex(targetIndex);
      setIncomingIndex(null);
      setIncomingVisible(false);
      isTransitioningRef.current = false;

      const queued = pendingIndexRef.current;
      pendingIndexRef.current = null;
      if (queued !== null && queued !== targetIndex) {
        startTransition(queued);
      }
    }, transitionDurationMs);
  };

  // Preload and decode all portrait images to prevent flickering during crossfades
  useEffect(() => {
    let cancelled = false;
    let count = 0;

    poses.forEach((pose) => {
      const img = new Image();
      const markReady = () => {
        if (cancelled) return;
        count += 1;
        setLoadedCount(count);
      };
      img.onload = () => {
        if (typeof img.decode === 'function') {
          img.decode().then(markReady, markReady);
        } else {
          markReady();
        }
      };
      img.onerror = markReady;
      img.src = pose.src;
    });

    return () => {
      cancelled = true;
    };
  }, [poses]);

  // Cleanup pending timers and animation frames on unmount
  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  // Respond to mouse cursor movement across the entire viewport; stay still when inactive
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const isHovering =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      let nextIndex: number | null = null;

      if (isHovering) {
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const nx = Math.max(-1, Math.min(1, (event.clientX - centerX) / (rect.width / 2)));
        const ny = Math.max(-1, Math.min(1, (event.clientY - centerY) / (rect.height / 2)));
        nextIndex = selectPoseForCursor(nx, ny, true);
        lastPointerRef.current = { x: event.clientX, y: event.clientY };
        deltaAccumRef.current = { x: 0, y: 0 };
      } else {
        const prev = lastPointerRef.current;
        lastPointerRef.current = { x: event.clientX, y: event.clientY };
        if (prev) {
          deltaAccumRef.current.x += event.clientX - prev.x;
          deltaAccumRef.current.y += event.clientY - prev.y;

          const { x: adx, y: ady } = deltaAccumRef.current;
          if (Math.hypot(adx, ady) >= 18) {
            if (Math.abs(ady) > Math.abs(adx)) {
              nextIndex = ady > 0 ? 3 : 5;
            } else {
              nextIndex = adx < 0 ? 2 : 1;
            }
            deltaAccumRef.current = { x: 0, y: 0 };
          }
        }
      }

      if (nextIndex === null) return;

      const now = performance.now();

      if (nextIndex < poses.length && now - lastSwitchTimeRef.current >= 140) {
        startTransition(nextIndex);
      } else if (nextIndex < poses.length && isTransitioningRef.current) {
        pendingIndexRef.current = nextIndex;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [poses.length, transitionDurationMs]);

  const activePoseId = poses[incomingIndex ?? baseIndex]?.id ?? '';

  return (
    <div
      ref={containerRef}
      style={
        size !== undefined
          ? {
            width: `${size}px`,
            height: `${size}px`,
            maxWidth: '100%',
            aspectRatio: '1 / 1',
          }
          : {
            aspectRatio: '1 / 1',
          }
      }
      className={`relative select-none overflow-hidden ${className}`}
      aria-label="Interactive portrait of Sahina Parveen"
      data-testid="portrait-animation"
      data-loaded={allLoaded ? 'true' : 'false'}
      data-active-pose={activePoseId}
    >
      <div
        className="relative w-full h-full"
        style={{
          maskImage:
            'radial-gradient(ellipse 74% 78% at 50% 48%, #000 56%, rgba(0, 0, 0, 0.75) 72%, transparent 95%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 74% 78% at 50% 48%, #000 56%, rgba(0, 0, 0, 0.75) 72%, transparent 95%)',
        }}
      >
        <div className="relative w-full h-full">
          {poses.map((pose, index) => {
            const isBase = index === baseIndex;
            const isIncoming = index === incomingIndex;

            let opacity = 0;
            let zIndex = 0;
            let transition = 'none';

            if (isBase) {
              opacity = incomingIndex !== null && incomingVisible ? 0 : 1;
              zIndex = 1;
              if (incomingIndex !== null) {
                transition = `opacity ${transitionDurationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`;
              }
            } else if (isIncoming) {
              opacity = incomingVisible ? 1 : 0;
              zIndex = 2;
              transition = `opacity ${transitionDurationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`;
            }

            return (
              <img
                key={pose.id}
                src={pose.src}
                alt={pose.alt}
                draggable={false}
                className="absolute inset-0 w-full h-full object-contain object-center pointer-events-none select-none"
                style={{
                  opacity,
                  zIndex,
                  transition,
                  visibility: isBase || isIncoming ? 'visible' : 'hidden',
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
