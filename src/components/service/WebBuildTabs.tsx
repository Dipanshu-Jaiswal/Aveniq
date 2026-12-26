import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import ImageSlot from '../common/ImageSlot';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import type { WebBuildItem } from '../../constants/webPlatforms';

interface WebBuildTabsProps {
  items: WebBuildItem[];
}

export default function WebBuildTabs({ items }: WebBuildTabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pillRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const track = trackRef.current;
    const pill = pillRef.current;
    const activeTab = tabRefs.current[activeIndex];
    if (!track || !pill || !activeTab) return;

    const placePill = () => {
      const btn = tabRefs.current[activeIndex];
      if (!btn || !pill) return;
      pill.style.width = `${btn.offsetWidth}px`;
      pill.style.height = `${btn.offsetHeight}px`;
      pill.style.transform = `translate3d(${btn.offsetLeft}px, ${btn.offsetTop}px, 0)`;
      pill.style.opacity = '1';
    };

    placePill();

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(placePill) : null;
    ro?.observe(track);
    window.addEventListener('resize', placePill, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', placePill);
    };
  }, [activeIndex]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      next = (index + 1) % items.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      next = (index - 1 + items.length) % items.length;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = items.length - 1;
    }

    if (next !== null) {
      event.preventDefault();
      setActiveIndex(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <div className="grid gap-6">
      {/* Tab buttons: 2x2 grid on mobile, single row on desktop, sliding teal pill */}
      <div
        ref={trackRef}
        role="tablist"
        aria-label="Types of web platforms"
        className="relative grid w-full grid-cols-2 gap-1.5 rounded-[20px] border border-ink/14 bg-sand p-1.5 shadow-soft sm:inline-grid sm:w-fit sm:grid-cols-4 sm:rounded-full"
      >
        <span
          ref={pillRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 rounded-[14px] bg-teal opacity-0 transition-[transform,width,height,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform sm:rounded-full motion-reduce:transition-none"
        />

        {items.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={`web-build-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`web-build-panel-${item.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`relative z-[1] min-h-[44px] cursor-pointer whitespace-nowrap rounded-[14px] px-4 text-[0.88rem] font-semibold transition-colors duration-250 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-green sm:rounded-full sm:px-5 sm:text-[0.9rem] motion-reduce:transition-none ${
                isActive ? 'text-sand' : 'text-deep-green hover:text-ink'
              }`}
            >
              {item.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Stacked equal-height panels (zero height jump when switching tabs) */}
      <div className="grid rounded-[28px] border border-ink/14 bg-sand p-[clamp(20px,4vw,44px)] shadow-soft">
        {items.map((item, index) => {
          const isActive = index === activeIndex;
          const contactHref = `/contact?projectType=${encodeURIComponent(item.projectType)}#contact`;

          return (
            <div
              key={item.id}
              id={`web-build-panel-${item.id}`}
              role="tabpanel"
              aria-labelledby={`web-build-tab-${item.id}`}
              aria-hidden={!isActive}
              className={`col-start-1 row-start-1 grid grid-cols-1 items-center gap-[clamp(24px,4vw,48px)] transition-[opacity,transform] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] min-[901px]:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] motion-reduce:transition-none ${
                isActive
                  ? 'pointer-events-auto translate-y-0 opacity-100'
                  : 'pointer-events-none translate-y-3 opacity-0'
              }`}
            >
              {/* Text column (second on mobile, first on desktop) */}
              <div className="order-2 grid content-start gap-4 min-[901px]:order-1">
                <span className="font-mono text-[0.76rem] font-medium uppercase tracking-[0.1em] text-teal">
                  {item.label}
                </span>
                <h3 className="text-[clamp(1.4rem,2.4vw,2rem)] font-bold leading-[1.15] tracking-[-0.02em] text-ink">
                  {item.title}
                </h3>
                <p className="max-w-[48ch] text-[0.98rem] leading-[1.62] text-ink/75">
                  {item.summary}
                </p>

                <ul className="m-0 grid list-none gap-2.5 p-0 pt-1">
                  {item.features.map((feature, fIndex) => (
                    <li
                      key={feature}
                      className={`relative pl-5 text-[0.93rem] leading-[1.5] text-deep-green transition-[opacity,transform] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] before:absolute before:left-0 before:top-[0.52em] before:h-2 before:w-2 before:rounded-full before:bg-teal before:content-[''] motion-reduce:translate-x-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                        isActive ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'
                      }`}
                      style={{
                        transitionDelay:
                          reducedMotion || !isActive ? '0ms' : `${120 + fIndex * 80}ms`,
                      }}
                    >
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <Link
                    to={contactHref}
                    tabIndex={isActive ? 0 : -1}
                    className="group inline-flex min-h-[44px] rounded-full"
                  >
                    <span className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent bg-deep-green px-6 py-3 text-[0.92rem] font-semibold text-sand shadow-soft transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:bg-ink motion-reduce:transition-none">
                      Start this project
                    </span>
                  </Link>
                </div>
              </div>

              {/* Image column with soft wipe reveal (first on mobile, second on desktop) */}
              <div
                className="order-1 overflow-hidden rounded-[24px] min-[901px]:order-2"
                style={{
                  clipPath: reducedMotion
                    ? 'inset(0 0% 0 0)'
                    : isActive
                      ? 'inset(0 0% 0 0)'
                      : 'inset(0 100% 0 0)',
                  transition: reducedMotion
                    ? 'none'
                    : 'clip-path 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <ImageSlot
                  src={item.image}
                  alt={item.imageAlt}
                  aspect="4/3"
                  placeholder={item.placeholder}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
