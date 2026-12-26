import { useCallback, useEffect, useRef, useState } from 'react';
import { useInViewport } from '../../hooks/useInViewport';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SCROLL_RESTORED_EVENT } from '../common/ScrollRestoration';
import type { ProductCapability } from '../../constants/productEngineering';

interface PlatformTowerProps {
  items: ProductCapability[];
}

function clamp(n: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, n));
}

function FloorIcon({ index, active }: { index: number; active: boolean }) {
  const cls = active ? 'is-running' : '';

  if (index === 0) {
    // MVPs: core app blocks
    return (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="20" height="6" rx="2" fill="currentColor" className={`pt-mvp-1 ${cls}`} />
        <rect x="4" y="13" width="9" height="11" rx="2" fill="currentColor" fillOpacity="0.6" className={`pt-mvp-2 ${cls}`} />
        <rect x="15" y="13" width="9" height="11" rx="2" fill="currentColor" fillOpacity="0.35" className={`pt-mvp-3 ${cls}`} />
      </svg>
    );
  }
  if (index === 1) {
    // SaaS Platforms: multi-user nodes
    return (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" fill="none" aria-hidden="true">
        <path d="M8 9h12M8 9l6 11M20 9l-6 11" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.8" />
        <circle cx="8" cy="9" r="3" fill="currentColor" className={`pt-dot-1 ${cls}`} />
        <circle cx="20" cy="9" r="3" fill="currentColor" className={`pt-dot-2 ${cls}`} />
        <circle cx="14" cy="20" r="3.2" fill="currentColor" className={`pt-dot-3 ${cls}`} />
      </svg>
    );
  }
  if (index === 2) {
    // Admin Dashboards: animated mini bars
    return (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" fill="none" aria-hidden="true">
        <rect x="4" y="15" width="4.5" height="9" rx="1.2" fill="currentColor" fillOpacity="0.55" className={`pt-bar pt-bar-1 ${cls}`} />
        <rect x="11.7" y="10" width="4.5" height="14" rx="1.2" fill="currentColor" fillOpacity="0.8" className={`pt-bar pt-bar-2 ${cls}`} />
        <rect x="19.5" y="5" width="4.5" height="19" rx="1.2" fill="currentColor" className={`pt-bar pt-bar-3 ${cls}`} />
      </svg>
    );
  }
  // Payments & Subscriptions: card + check
  return (
    <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" fill="none" aria-hidden="true">
      <rect x="3" y="6" width="22" height="16" rx="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 11h22" stroke="currentColor" strokeWidth="1.8" />
      <path
        className={`pt-pay-tick ${cls}`}
        d="M15 16.5l2 2 4-4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const SHORT_NAMES = ['MVPs', 'SaaS Platforms', 'Admin Dashboards', 'Payments & Subscriptions'];

export default function PlatformTower({ items }: PlatformTowerProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const inView = useInViewport(wrapperRef, { threshold: 0.05 });

  const [activeIndex, setActiveIndex] = useState(0);
  const [floorCount, setFloorCount] = useState(1); // how many floors are visible (1..items.length)
  const activeIdxRef = useRef(0);

  useEffect(() => {
    if (reducedMotion) {
      setFloorCount(items.length);
      return;
    }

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
        activeIdxRef.current = nextIdx;
        setActiveIndex(nextIdx);
      }

      // Floors drop in sequentially as scroll advances; scrolling up removes them in reverse
      const count = Math.max(1, Math.min(items.length, nextIdx + 1));
      setFloorCount(count);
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
  }, [items.length, reducedMotion]);

  const jumpToFloor = useCallback(
    (index: number) => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;
      const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const targetProgress = items.length > 0 ? (index + 0.14) / items.length : 0;
      const wrapperTop = wrapper.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: wrapperTop + clamp(targetProgress, 0, 1) * scrollable,
        behavior: 'smooth',
      });
    },
    [items.length]
  );

  // Reduced motion: simple clean list
  if (reducedMotion) {
    return (
      <div className="mx-auto w-full max-w-7xl px-6 py-16 lg:py-24">
        <div className="mb-10 grid gap-2.5">
          <span className="font-mono text-[0.76rem] font-medium uppercase tracking-[0.12em] text-teal">
            What we build
          </span>
          <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold tracking-[-0.025em] text-ink">
            From first release to full platform.
          </h2>
          <p className="max-w-[54ch] text-[1rem] leading-[1.64] text-ink/75">
            Start with the core product flow, then layer on team features, admin tools, and billing as your needs grow.
          </p>
        </div>

        <div className="grid gap-10">
          {items.map((item, idx) => (
            <article
              key={item.id}
              id={item.id}
              className="grid grid-cols-1 items-center gap-8 rounded-[26px] border border-ink/14 bg-sand p-6 shadow-soft lg:grid-cols-2 lg:gap-12 lg:p-8"
            >
              <div className="grid min-w-0 gap-3">
                <div className="flex items-center gap-2.5 text-teal">
                  <FloorIcon index={idx} active={false} />
                  <span className="font-mono text-[0.76rem] font-medium uppercase tracking-[0.1em]">
                    {item.label}
                  </span>
                </div>
                <h3 className="text-[clamp(1.3rem,2.1vw,1.75rem)] font-bold leading-[1.2] text-deep-green">
                  {item.title}
                </h3>
                <p className="text-[0.96rem] leading-[1.62] text-ink/75">{item.summary}</p>
                <ul className="m-0 grid list-none gap-1.5 p-0">
                  {item.points.map((point) => (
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
                  src={item.image}
                  alt={item.imageAlt}
                  className="aspect-[16/10] w-full object-cover"
                  loading="lazy"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

  const activeItem = items[activeIndex] ?? items[0];
  const loopsActive = inView;

  return (
    <div ref={wrapperRef} className="relative lg:h-[320vh]">
      {/* Deep-link anchor IDs */}
      {items.map((item) => (
        <span key={item.id} id={item.id} className="sr-only" aria-hidden="true" />
      ))}

      {/* ================= DESKTOP: Pinned Isometric Floor-by-Floor Tower ================= */}
      <div className="hidden lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-full lg:items-center lg:pt-20 lg:pb-8">
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            {/* LEFT COLUMN: section heading + active copy (line-by-line) + curtain-wipe image */}
            <div className="grid min-w-0 gap-4">
              <div className="grid gap-1">
                <span className="font-mono text-[0.76rem] font-medium uppercase tracking-[0.12em] text-teal">
                  What we build
                </span>
                <h2 className="text-[clamp(1.75rem,2.5vw,2.35rem)] font-bold leading-[1.08] tracking-[-0.025em] text-ink">
                  From first release to full platform.
                </h2>
              </div>

              {/* Active text rising line by line */}
              <div key={activeItem.id} className="grid gap-2">
                <span className="pt-line pt-line-1 font-mono text-[0.76rem] font-semibold uppercase tracking-[0.1em] text-teal">
                  {activeItem.label}
                </span>
                <h3 className="pt-line pt-line-2 text-[clamp(1.2rem,1.75vw,1.55rem)] font-bold leading-[1.2] tracking-[-0.02em] text-deep-green">
                  {activeItem.title}
                </h3>
                <p className="pt-line pt-line-3 max-w-[50ch] text-[0.94rem] leading-[1.55] text-ink/75">
                  {activeItem.summary}
                </p>
              </div>

              {/* Image container — always visible by default, smooth slide & fade across preloaded images */}
              <div className="relative aspect-[16/10] w-full max-w-[520px] overflow-hidden rounded-[20px] border border-deep-green/18 bg-sand shadow-soft">
                {items.map((item, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <img
                      key={`img-${item.id}`}
                      src={item.image}
                      alt={item.imageAlt}
                      aria-hidden={!isCurrent}
                      className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                        isCurrent
                          ? 'z-10 scale-100 opacity-100'
                          : 'pointer-events-none z-0 scale-[1.03] opacity-0'
                      }`}
                      decoding="async"
                    />
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN: Isometric 3D Tower building itself floor by floor */}
            <div className="flex min-w-0 flex-col items-center justify-center">
              <div
                className="relative flex w-full max-w-[460px] flex-col-reverse items-center gap-3 pb-10 pt-6"
                style={{ perspective: '1100px' }}
                role="tablist"
                aria-label="Platform layers"
              >
                {/* Ground shadow under tower foundation */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-1/2 h-9 w-[300px] -translate-x-1/2 rounded-full bg-deep-green/20 blur-xl transition-transform duration-500"
                  style={{
                    transform: `translate(-50%, 0) scale(${0.8 + floorCount * 0.06})`,
                  }}
                />

                {items.map((item, idx) => {
                  const isPlaced = idx < floorCount;
                  const isActive = idx === activeIndex;
                  const shortName = SHORT_NAMES[idx] ?? item.title;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => jumpToFloor(idx)}
                      className="group relative w-full max-w-[390px] cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-4 focus-visible:ring-offset-beige"
                      style={{
                        zIndex: idx + 1,
                        opacity: isPlaced ? 1 : 0,
                        pointerEvents: isPlaced ? 'auto' : 'none',
                        transform: isPlaced
                          ? `translate3d(${isActive ? '-18px' : '0px'}, 0px, 0px)`
                          : 'translate3d(0px, -110px, 0px) scale(0.94)',
                        transition: isPlaced
                          ? 'transform 560ms cubic-bezier(0.34, 1.38, 0.5, 1), opacity 320ms ease'
                          : 'transform 340ms ease, opacity 220ms ease',
                      }}
                    >
                      {/* 3D Isometric slab card */}
                      <div
                        className={`relative flex items-center justify-between gap-4 rounded-[18px] border px-5 py-4 transition-[background-color,border-color,color,box-shadow] duration-300 ${
                          isActive
                            ? 'border-teal bg-deep-green text-sand shadow-[0_18px_34px_-16px_rgba(15,42,46,0.48),0_6px_0_0_#0f6b66]'
                            : 'border-deep-green/25 bg-sand text-deep-green shadow-[0_14px_26px_-16px_rgba(15,42,46,0.32),0_5px_0_0_#173d32]'
                        }`}
                        style={{
                          transform: 'rotateX(14deg) skewX(-6deg)',
                          transformStyle: 'preserve-3d',
                        }}
                      >
                        <div className="flex min-w-0 items-center gap-3.5" style={{ transform: 'skewX(6deg)' }}>
                          <span
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 ${
                              isActive
                                ? 'border-beige/25 bg-teal text-beige'
                                : 'border-deep-green/15 bg-beige/70 text-deep-green'
                            }`}
                          >
                            <FloorIcon index={idx} active={loopsActive && isActive} />
                          </span>
                          <div className="grid min-w-0 gap-0.5">
                            <span
                              className={`font-mono text-[0.68rem] font-medium uppercase tracking-[0.1em] ${
                                isActive ? 'text-beige/80' : 'text-teal'
                              }`}
                            >
                              Floor 0{idx + 1}
                            </span>
                            <span className="truncate text-[1.02rem] font-bold tracking-[-0.01em]">
                              {shortName}
                            </span>
                          </div>
                        </div>

                        <span
                          className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.08em] ${
                            isActive
                              ? 'bg-beige text-deep-green'
                              : 'bg-beige/70 text-deep-green/75'
                          }`}
                          style={{ transform: 'skewX(6deg)' }}
                        >
                          {isActive ? 'Active' : 'View'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <p className="mt-1 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink/50">
                Scroll to build · Click a floor to jump
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MOBILE / TABLET: Stacked parts with floor badge animating in ================= */}
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-14 lg:hidden">
        <div className="grid gap-2">
          <span className="font-mono text-[0.76rem] font-medium uppercase tracking-[0.12em] text-teal">
            What we build
          </span>
          <h2 className="text-[clamp(1.65rem,6.5vw,2.2rem)] font-bold leading-[1.12] tracking-[-0.025em] text-ink">
            From first release to full platform.
          </h2>
          <p className="text-[0.95rem] leading-[1.6] text-ink/75">
            Start with the core product flow, then layer on team features, admin tools, and billing as your needs grow.
          </p>
        </div>

        <div className="grid gap-6">
          {items.map((item, idx) => (
            <article
              key={item.id}
              className="grid gap-4 rounded-[22px] border border-ink/14 bg-sand p-5 shadow-soft"
            >
              {/* Compact floor header */}
              <div className="flex items-center gap-3 rounded-2xl border border-teal/30 bg-deep-green px-4 py-3 text-sand shadow-[0_4px_0_0_#0f6b66]">
                <FloorIcon index={idx} active={loopsActive} />
                <div className="grid gap-0.5">
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-beige/80">
                    Floor 0{idx + 1}
                  </span>
                  <span className="text-[0.95rem] font-bold">
                    {SHORT_NAMES[idx] ?? item.title}
                  </span>
                </div>
              </div>

              <div className="overflow-hidden rounded-[16px] border border-ink/12 bg-beige">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="aspect-[16/10] w-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="grid gap-2">
                <h3 className="text-[1.22rem] font-bold leading-[1.2] text-deep-green">
                  {item.title}
                </h3>
                <p className="text-[0.92rem] leading-[1.6] text-ink/75">{item.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
