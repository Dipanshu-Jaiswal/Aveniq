import { useCallback, useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SCROLL_RESTORED_EVENT } from '../common/ScrollRestoration';
import type { AiCapability } from '../../constants/aiSolutions';

interface AiCapabilitiesCubeProps {
  items: AiCapability[];
}

function clamp(n: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, n));
}

const SECTION_BG = ['#E8DCC4', '#F5EEDF', '#E8DCC4', '#F5EEDF'];

export default function AiCapabilitiesCube({ items }: AiCapabilitiesCubeProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [segmentProgress, setSegmentProgress] = useState<number[]>(() =>
    items.map((_, i) => (i === 0 ? 0.1 : 0))
  );
  const [direction, setDirection] = useState<1 | -1>(1);

  // Mobile swipe state
  const touchStartX = useRef<number | null>(null);
  const activeIdxRef = useRef(0);

  // Scroll -> active part + equal progress bar fills (desktop pinned section)
  useEffect(() => {
    if (reducedMotion) return;
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    let rafId: number | null = null;
    const maxIndex = Math.max(0, items.length - 1);

    const update = () => {
      rafId = null;
      if (window.innerWidth < 1024) return;

      const rect = wrapper.getBoundingClientRect();
      const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const raw = clamp(-rect.top / scrollable, 0, 1);

      const nextIdx = Math.max(0, Math.min(maxIndex, Math.floor(raw * items.length)));
      if (nextIdx !== activeIdxRef.current) {
        setDirection(nextIdx >= activeIdxRef.current ? 1 : -1);
        activeIdxRef.current = nextIdx;
        setActiveIndex(nextIdx);
      }

      const fills = items.map((_, i) => clamp(raw * items.length - i, 0, 1));
      // Ensure active bar always shows visible progress once section starts
      if (raw === 0 && fills.length > 0) fills[0] = 0.08;
      setSegmentProgress(fills);
    };

    const schedule = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener(SCROLL_RESTORED_EVENT, schedule);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener(SCROLL_RESTORED_EVENT, schedule);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [items, reducedMotion]);

  // Jump smoothly to a part when clicking a progress bar
  const jumpToIndex = useCallback(
    (index: number) => {
      setDirection(index >= activeIdxRef.current ? 1 : -1);

      if (window.innerWidth < 1024) {
        activeIdxRef.current = index;
        setActiveIndex(index);
        setSegmentProgress(items.map((_, i) => (i <= index ? 1 : 0)));
        return;
      }

      const wrapper = wrapperRef.current;
      if (!wrapper) return;
      const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      // Aim just inside the target segment so active state lands accurately
      const targetProgress = items.length > 1 ? (index + 0.12) / items.length : 0;
      const wrapperTop = wrapper.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: wrapperTop + clamp(targetProgress, 0, 1) * scrollable,
        behavior: 'smooth',
      });
    },
    [items]
  );

  // Mobile swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const dx = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 42) return;
    if (dx < 0 && activeIndex < items.length - 1) {
      jumpToIndex(activeIndex + 1);
    } else if (dx > 0 && activeIndex > 0) {
      jumpToIndex(activeIndex - 1);
    }
  };

  // Reduced motion: simple clean vertical list
  if (reducedMotion) {
    return (
      <div className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        <div className="mb-10 grid gap-3">
          <span className="font-mono text-[0.76rem] font-medium uppercase tracking-[0.12em] text-teal">
            Capabilities
          </span>
          <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.025em] text-ink">
            Four practical ways we put AI to work.
          </h2>
          <p className="max-w-[54ch] text-[1rem] leading-[1.64] text-ink/75">
            Start with the single capability that solves your biggest bottleneck, then expand smoothly.
          </p>
        </div>

        <div className="grid gap-10">
          {items.map((cap) => (
            <article
              key={cap.id}
              id={cap.id}
              className="grid grid-cols-1 items-center gap-8 rounded-[28px] border border-ink/14 bg-sand p-6 shadow-soft lg:grid-cols-2 lg:gap-12 lg:p-8"
            >
              <div className="grid min-w-0 gap-3">
                <span className="font-mono text-[0.76rem] font-medium uppercase tracking-[0.1em] text-teal">
                  {cap.label}
                </span>
                <h3 className="text-[clamp(1.35rem,2.2vw,1.8rem)] font-bold leading-[1.18] tracking-[-0.02em] text-ink">
                  {cap.title}
                </h3>
                <p className="text-[0.98rem] leading-[1.65] text-ink/75">{cap.summary}</p>
                <ul className="m-0 grid list-none gap-2 p-0 pt-1">
                  {cap.points.map((point) => (
                    <li
                      key={point}
                      className="relative pl-5 text-[0.92rem] text-deep-green before:absolute before:left-0 before:top-[0.52em] before:h-2 before:w-2 before:rounded-full before:bg-teal before:content-['']"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="min-w-0 overflow-hidden rounded-[20px] border border-ink/12 bg-beige">
                <img
                  src={cap.image}
                  alt={cap.imageAlt}
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

  const activeCap = items[activeIndex] ?? items[0];
  const currentBg = SECTION_BG[activeIndex % SECTION_BG.length];

  return (
    <div ref={wrapperRef} className="relative lg:h-[320vh]">
      {/* Hidden anchor IDs for deep links */}
      {items.map((cap) => (
        <span key={cap.id} id={cap.id} className="sr-only" aria-hidden="true" />
      ))}

      {/* ================= DESKTOP: Pinned h-dvh two-column showcase ================= */}
      <div
        className="hidden transition-colors duration-700 ease-out lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-full lg:items-center lg:pt-20 lg:pb-8"
        style={{ backgroundColor: currentBg }}
      >
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            {/* LEFT COLUMN: section heading (larger than part title) + active copy + 4 equal progress bars */}
            <div className="grid min-w-0 gap-5">
              <div className="grid gap-2">
                <span className="font-mono text-[0.76rem] font-medium uppercase tracking-[0.12em] text-teal">
                  Capabilities
                </span>
                <h2 className="text-[clamp(1.85rem,2.7vw,2.5rem)] font-bold leading-[1.08] tracking-[-0.028em] text-ink">
                  Four practical ways we put AI to work.
                </h2>
              </div>

              {/* Active capability copy with word-by-word slide-up on change */}
              <div
                key={`${activeCap.id}-${direction}`}
                className="grid min-h-[210px] content-start gap-3"
              >
                <span className="ai-cube-fade font-mono text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-teal">
                  {activeCap.label}
                </span>

                <h3 className="flex flex-wrap gap-x-[0.26em] text-[clamp(1.3rem,1.9vw,1.72rem)] font-bold leading-[1.18] tracking-[-0.02em] text-deep-green">
                  {activeCap.title.split(' ').map((word, idx) => (
                    <span key={`${word}-${idx}`} className="inline-block overflow-hidden pb-0.5">
                      <span
                        className="ai-cube-word inline-block"
                        style={{ animationDelay: `${idx * 35}ms` }}
                      >
                        {word}
                      </span>
                    </span>
                  ))}
                </h3>

                <p className="ai-cube-fade max-w-[48ch] text-[0.98rem] leading-[1.6] text-ink/76">
                  {activeCap.summary}
                </p>

                <ul className="ai-cube-fade m-0 grid list-none gap-1.5 p-0 pt-1">
                  {activeCap.points.map((point) => (
                    <li
                      key={point}
                      className="relative pl-5 text-[0.91rem] text-deep-green before:absolute before:left-0 before:top-[0.52em] before:h-2 before:w-2 before:rounded-full before:bg-teal before:content-['']"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 4 equal clickable progress bars inside left column */}
              <div
                className="grid w-full grid-cols-4 gap-3 pt-2"
                role="tablist"
                aria-label="AI capability slides"
              >
                {items.map((cap, idx) => {
                  const isActive = idx === activeIndex;
                  const fill = segmentProgress[idx] ?? 0;
                  return (
                    <button
                      key={cap.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Jump to ${cap.label}`}
                      onClick={() => jumpToIndex(idx)}
                      className="group grid min-w-0 cursor-pointer gap-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-4 focus-visible:ring-offset-beige"
                    >
                      <span className="block h-1.5 w-full overflow-hidden rounded-full bg-ink/15">
                        <span
                          className="block h-full w-full origin-left rounded-full bg-teal transition-transform duration-150 will-change-transform"
                          style={{ transform: `scaleX(${fill.toFixed(3)})` }}
                        />
                      </span>
                      <span
                        className={`font-mono text-[0.72rem] font-medium uppercase tracking-[0.06em] transition-colors duration-200 ${
                          isActive ? 'text-deep-green' : 'text-ink/50 group-hover:text-teal'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN: Large 4:3 image (up to 600px wide) with smooth slide & fade */}
            <div className="flex min-w-0 items-center justify-center lg:justify-end">
              <div className="relative aspect-[4/3] w-full max-w-[600px] overflow-hidden rounded-[24px] border border-deep-green/18 bg-sand shadow-[0_24px_48px_-22px_rgba(15,42,46,0.34)]">
                {items.map((cap, idx) => {
                  const isCurrent = idx === activeIndex;
                  const offsetPct = (idx - activeIndex) * 8;
                  return (
                    <figure
                      key={cap.id}
                      aria-hidden={!isCurrent}
                      className="absolute inset-0 m-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                      style={{
                        opacity: isCurrent ? 1 : 0,
                        transform: `translate3d(${offsetPct}%, 0, 0) scale(${isCurrent ? 1 : 0.98})`,
                        pointerEvents: isCurrent ? 'auto' : 'none',
                      }}
                    >
                      <img
                        src={cap.image}
                        alt={cap.imageAlt}
                        className="h-full w-full object-cover"
                        decoding="async"
                      />
                      <figcaption className="absolute bottom-3 left-3 rounded-full border border-beige/25 bg-deep-green/90 px-3.5 py-1.5 font-mono text-[0.7rem] font-medium uppercase tracking-[0.08em] text-beige backdrop-blur-sm">
                        {cap.label}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MOBILE / TABLET: Swipeable slide & fade (no pinning) ================= */}
      <div
        className="py-14 transition-colors duration-500 lg:hidden"
        style={{ backgroundColor: currentBg }}
      >
        <div className="mx-auto grid w-full max-w-7xl gap-6 px-6">
          <div className="grid gap-2">
            <span className="font-mono text-[0.76rem] font-medium uppercase tracking-[0.12em] text-teal">
              Capabilities
            </span>
            <h2 className="text-[clamp(1.65rem,6.5vw,2.2rem)] font-bold leading-[1.12] tracking-[-0.025em] text-ink">
              Four practical ways we put AI to work.
            </h2>
            <p className="text-[0.95rem] leading-[1.6] text-ink/75">
              Swipe or tap a bar below to explore all four capabilities.
            </p>
          </div>

          <div onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
            <article
              key={`${activeCap.id}-${direction}`}
              className={`grid gap-5 rounded-[24px] border border-ink/14 bg-sand p-5 shadow-soft ${
                direction === 1 ? 'ai-mobile-flip-next' : 'ai-mobile-flip-prev'
              }`}
            >
              <div className="overflow-hidden rounded-[16px] border border-ink/12 bg-beige">
                <img
                  src={activeCap.image}
                  alt={activeCap.imageAlt}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="grid min-w-0 gap-2.5">
                <span className="font-mono text-[0.74rem] font-semibold uppercase tracking-[0.1em] text-teal">
                  {activeCap.label}
                </span>
                <h3 className="text-[1.28rem] font-bold leading-[1.2] tracking-[-0.02em] text-deep-green">
                  {activeCap.title}
                </h3>
                <p className="text-[0.93rem] leading-[1.6] text-ink/75">
                  {activeCap.summary}
                </p>
                <ul className="m-0 grid list-none gap-1.5 p-0 pt-1">
                  {activeCap.points.map((point) => (
                    <li
                      key={point}
                      className="relative pl-5 text-[0.89rem] text-deep-green before:absolute before:left-0 before:top-[0.52em] before:h-2 before:w-2 before:rounded-full before:bg-teal before:content-['']"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>

          {/* 4 equal mobile progress bars */}
          <div
            className="grid w-full grid-cols-4 gap-2.5"
            role="tablist"
            aria-label="AI capability slides"
          >
            {items.map((cap, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={cap.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show ${cap.label}`}
                  onClick={() => jumpToIndex(idx)}
                  className="grid min-h-[44px] min-w-0 cursor-pointer content-center gap-1.5 text-left"
                >
                  <span
                    className={`block h-1.5 w-full rounded-full transition-colors duration-300 ${
                      isActive ? 'bg-teal' : 'bg-ink/18'
                    }`}
                  />
                  <span
                    className={`font-mono text-[0.7rem] font-medium ${
                      isActive ? 'text-deep-green' : 'text-ink/50'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
