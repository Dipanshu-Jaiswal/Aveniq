import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface ImageSlotProps {
  src?: string;
  alt?: string;
  aspect: '4/5' | '16/10' | '4/3' | '21/9';
  placeholder: string;
  parallax?: boolean;
  dark?: boolean;
  priority?: boolean;
  className?: string;
}

export default function ImageSlot({
  src,
  alt,
  aspect,
  placeholder,
  parallax = false,
  dark = false,
  priority = false,
  className = '',
}: ImageSlotProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!parallax || reducedMotion) return;
    const frame = frameRef.current;
    const inner = innerRef.current;
    if (!frame || !inner) return;

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const rect = frame.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const frameCenter = rect.top + rect.height / 2;
      const offset = Math.max(-18, Math.min(18, (viewportCenter - frameCenter) * 0.04));
      inner.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    };

    const schedule = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [parallax, reducedMotion]);

  const aspectClass =
    aspect === '4/5'
      ? 'aspect-[4/5]'
      : aspect === '4/3'
        ? 'aspect-[4/3]'
        : aspect === '21/9'
          ? 'aspect-[21/9]'
          : 'aspect-[16/10]';
  const hasImage = Boolean(src && src.trim());

  const surfaceClass = dark
    ? 'border-beige/35 bg-ink/45 text-beige/80'
    : 'border-deep-green/35 bg-sand/75 text-deep-green/75';

  return (
    <div
      ref={frameRef}
      className={`relative w-full overflow-hidden rounded-[24px] ${aspectClass} ${className}`.trim()}
    >
      <div
        ref={innerRef}
        className="h-full w-full will-change-transform motion-reduce:transform-none"
      >
        {hasImage ? (
          <img
            src={src}
            alt={alt ?? placeholder}
            className="block h-full w-full object-cover"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            {...(priority ? ({ fetchpriority: 'high' } as Record<string, string>) : {})}
          />
        ) : (
          <div
            role="img"
            aria-label={`Image placeholder: ${placeholder}`}
            className={`flex h-full w-full flex-col items-center justify-center gap-3 rounded-[24px] border-2 border-dashed p-6 text-center ${surfaceClass}`}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="opacity-65">
              <rect x="3" y="4" width="18" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
              <circle cx="8.5" cy="9.5" r="1.6" fill="currentColor" />
              <path d="M4 17l5-5 4 4 3-3 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="max-w-[24ch] font-sans text-[0.9rem] font-medium leading-snug">
              {placeholder}
            </span>
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.08em] opacity-60">
              {aspect.replace('/', ':')} image slot
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
