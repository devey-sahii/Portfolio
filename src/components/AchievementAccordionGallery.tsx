import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import type { AchievementItem } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface AchievementAccordionGalleryProps {
  items: AchievementItem[];
}

const BADGE_CLASSES: Record<AchievementItem['badgeVariant'], string> = {
  'primary-container': 'bg-accent-container text-on-accent-container',
  accent: 'bg-surface text-accent',
  neutral: 'bg-surface text-on-surface',
};

const PANEL_TONES = [
  'from-accent-container/45 via-surface-container to-surface-container-high',
  'from-pink-surface/65 via-surface-container to-surface-container-high',
  'from-surface-container-high via-surface-container to-accent-container/30',
  'from-surface-container via-surface-container-high to-surface-container',
  'from-accent-container/30 via-surface-container-high to-surface-container',
  'from-surface-container-high via-pink-surface/40 to-surface-container',
];

/**
 * Interactive horizontal expanding image accordion gallery (adapts to a vertical
 * touch-friendly accordion on narrow mobile screens to prevent horizontal overflow).
 */
export function AchievementAccordionGallery({ items }: AchievementAccordionGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const isPointerInteractionRef = useRef(false);
  const galleryRef = useRef<HTMLDivElement>(null);
  const { pause, resume, prefersReducedMotion } = useSmoothScroll();

  // Scroll-driven one-by-one accordion progression on mobile & tablets (desktop untouched)
  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion || items.length <= 1) return;

    const isDesktop =
      window.matchMedia?.('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches ??
      false;
    if (isDesktop) return;

    const galleryEl = galleryRef.current;
    if (!galleryEl) return;

    let lastStep = -1;
    const trigger = ScrollTrigger.create({
      trigger: galleryEl,
      start: 'top 72%',
      end: 'bottom 32%',
      onUpdate: (self) => {
        const nextStep = Math.min(items.length - 1, Math.floor(self.progress * items.length));
        if (nextStep !== lastStep) {
          lastStep = nextStep;
          setActiveIndex(nextStep);
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, [items.length, prefersReducedMotion]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    pause();
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      resume();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, pause, resume]);

  if (items.length === 0) return null;

  const lightboxItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  const handleImageError = (idx: number) => {
    setFailedImages((prev) => ({ ...prev, [idx]: true }));
  };

  return (
    <div
      ref={galleryRef}
      role="region"
      aria-label="Achievements & Recognition gallery"
      className="flex flex-col sm:flex-row items-stretch w-full h-auto sm:h-[400px] md:h-[430px] lg:h-[460px] gap-2.5 sm:gap-3"
    >
      {items.map((item, idx) => {
        const isActive = idx === activeIndex;
        const indexLabel = String(idx + 1).padStart(2, '0');
        const hasImage = Boolean(item.image) && !failedImages[idx];
        const toneClass = PANEL_TONES[idx % PANEL_TONES.length];

        return (
          <button
            key={`${item.title}-${item.subtitle}`}
            type="button"
            aria-expanded={isActive}
            onPointerDown={() => {
              isPointerInteractionRef.current = true;
            }}
            onClick={() => {
              isPointerInteractionRef.current = false;
              if (isActive && hasImage) {
                setLightboxIndex(idx);
              } else {
                setActiveIndex(idx);
              }
            }}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') {
                setActiveIndex(idx);
              }
            }}
            onFocus={() => {
              if (isPointerInteractionRef.current) {
                isPointerInteractionRef.current = false;
                return;
              }
              setActiveIndex(idx);
            }}
            className={`group relative min-w-0 min-h-0 overflow-hidden text-left rounded-lg border bg-surface-container transition-[flex-grow,height,border-color,box-shadow] duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${isActive
                ? `h-[272px] min-[420px]:h-[256px] sm:h-auto sm:flex-[6_1_0%] lg:flex-[5.2_1_0%] border-accent light-hover-pink-card shadow-sm ${hasImage ? 'cursor-zoom-in' : ''
                }`
                : 'h-14 sm:h-auto sm:flex-[1_1_0%] border-border-subtle hover:border-accent/60'
              }`}
          >
            {/* Visual / Image Layer */}
            {hasImage ? (
              <>
                <img
                  src={item.image}
                  alt={item.imageAlt ?? item.title}
                  onError={() => handleImageError(idx)}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isActive ? 'scale-100' : 'scale-105 group-hover:scale-[1.03]'
                    }`}
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${isActive
                      ? 'bg-gradient-to-t from-surface/95 via-surface/55 to-surface/15 opacity-100'
                      : 'bg-surface/45 opacity-90 group-hover:opacity-75'
                    }`}
                />
              </>
            ) : (
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-gradient-to-br ${toneClass}`}
              >
                <div className="editorial-grid-bg absolute inset-0 opacity-45" />
                <div
                  className={`absolute -right-8 -top-8 w-44 h-44 rounded-full bg-accent/10 blur-2xl transition-opacity duration-500 motion-reduce:transition-none ${isActive ? 'opacity-100' : 'opacity-30'
                    }`}
                />
                <span
                  className={`pointer-events-none select-none absolute right-5 top-4 font-headline font-bold leading-none text-on-surface/[0.05] transition-all duration-500 motion-reduce:transition-none ${isActive ? 'text-[88px] sm:text-[116px] opacity-100' : 'text-[56px] opacity-0'
                    }`}
                >
                  {indexLabel}
                </span>
              </div>
            )}

            {/* Collapsed Preview (Desktop / Tablet vertical strip) */}
            <div
              className={`hidden sm:flex absolute inset-0 flex-col items-center justify-between py-5 px-2 transition-opacity duration-200 motion-reduce:transition-none ${isActive ? 'opacity-0 pointer-events-none' : 'opacity-100 delay-150'
                }`}
            >
              <span className="font-mono text-mono-xs text-on-surface-variant">{indexLabel}</span>

              <div className="flex flex-col items-center gap-3 min-h-0 overflow-hidden">
                <span
                  className="font-mono text-mono-xs uppercase tracking-wider text-on-surface-variant/90 truncate max-h-44 [writing-mode:vertical-rl] rotate-180"
                  title={item.title}
                >
                  {item.title}
                </span>
                <span
                  className={`material-symbols-outlined text-title-lg shrink-0 ${item.iconAccent ? 'text-accent' : 'text-on-surface-variant'
                    }`}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
              </div>
            </div>

            {/* Collapsed Preview (Mobile horizontal bar) */}
            <div
              className={`flex sm:hidden absolute inset-0 items-center justify-between gap-3 px-4 transition-opacity duration-200 motion-reduce:transition-none ${isActive ? 'opacity-0 pointer-events-none' : 'opacity-100 delay-100'
                }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-mono-xs text-on-surface-variant shrink-0">
                  {indexLabel}
                </span>
                <span
                  className={`material-symbols-outlined text-title-md shrink-0 ${item.iconAccent ? 'text-accent' : 'text-on-surface-variant'
                    }`}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <span className="font-headline text-title-md text-on-surface truncate">
                  {item.title}
                </span>
              </div>
              <span
                className={`shrink-0 inline-flex items-center px-2 py-0.5 border border-border-subtle rounded-sm font-mono text-mono-xs ${BADGE_CLASSES[item.badgeVariant]}`}
              >
                {item.badge}
              </span>
            </div>

            {/* Expanded Content */}
            <div
              className={`relative z-10 h-full w-full flex flex-col justify-between p-4 sm:p-6 lg:p-8 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isActive ? 'opacity-100 delay-100' : 'opacity-0 pointer-events-none delay-0'
                }`}
            >
              <div
                className={`flex items-center justify-between gap-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isActive
                    ? 'opacity-100 translate-y-0 delay-100'
                    : 'opacity-0 -translate-y-3 delay-0'
                  }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-mono-sm text-accent">{indexLabel}</span>
                  {item.year && (
                    <>
                      <span className="text-on-surface-variant/50" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-mono text-mono-sm text-on-surface-variant">
                        {item.year}
                      </span>
                    </>
                  )}
                </div>

                <span
                  className={`inline-flex items-center px-gutter-sm py-gutter-xs border border-border-subtle rounded-sm font-mono text-mono-xs sm:text-mono-sm whitespace-nowrap ${BADGE_CLASSES[item.badgeVariant]}`}
                >
                  {item.badge}
                </span>
              </div>

              <div className="flex flex-col gap-2 max-w-lg">
                <span
                  className={`material-symbols-outlined text-headline-md w-fit transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${item.iconAccent ? 'text-accent' : 'text-on-surface-variant'
                    } ${isActive
                      ? 'opacity-100 translate-y-0 delay-150'
                      : 'opacity-0 translate-y-6 delay-0'
                    }`}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <h3
                  className={`font-headline text-headline-sm sm:text-headline-md text-on-surface text-balance transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isActive
                      ? 'opacity-100 translate-y-0 delay-200'
                      : 'opacity-0 translate-y-7 delay-0'
                    }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`font-body text-body-md text-on-surface-variant text-pretty transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isActive
                      ? 'opacity-100 translate-y-0 delay-[260ms]'
                      : 'opacity-0 translate-y-8 delay-0'
                    }`}
                >
                  {item.subtitle}
                </p>
              </div>
            </div>
          </button>
        );
      })}

      {lightboxItem?.image &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-surface/90 backdrop-blur-md p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex flex-col items-center justify-center gap-4 max-w-5xl w-full max-h-[90vh]"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image preview"
                className="self-end inline-flex items-center justify-center w-10 h-10 rounded-full border border-border-subtle bg-surface-container text-on-surface hover:border-accent hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  close
                </span>
              </button>

              <img
                src={lightboxItem.image}
                alt={lightboxItem.imageAlt ?? lightboxItem.title}
                className="max-h-[72vh] w-auto max-w-full object-contain rounded-lg border border-border-subtle bg-surface-container shadow-lg"
              />

              <div className="flex flex-col items-center text-center gap-1 max-w-2xl">
                <span
                  className={`inline-flex items-center px-gutter-sm py-gutter-xs border border-border-subtle rounded-sm font-mono text-mono-xs ${BADGE_CLASSES[lightboxItem.badgeVariant]}`}
                >
                  {lightboxItem.badge}
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {lightboxItem.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {lightboxItem.subtitle}
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
