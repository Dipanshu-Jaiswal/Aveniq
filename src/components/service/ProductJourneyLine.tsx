import { useEffect, useRef, useState } from 'react';
import { useElementScrollProgress } from '../../hooks/useElementScrollProgress';
import { useInViewport } from '../../hooks/useInViewport';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import type { ProductPoint } from '../../constants/productEngineering';

interface ProductJourneyLineProps {
  steps: ProductPoint[];
}

interface PathGeometry {
  width: number;
  height: number;
  d: string;
  thresholds: number[];
}

function StepSceneIcon({ index, active }: { index: number; active: boolean }) {
  const cls = active ? 'is-running' : '';

  if (index === 0) {
    // Idea: light bulb switching on with small sparks
    return (
      <svg viewBox="0 0 64 48" className="h-12 w-16" fill="none" aria-hidden="true">
        <g className={`pj-sparks ${cls}`} stroke="#0F6B66" strokeWidth="2" strokeLinecap="round">
          <path d="M32 3v5" />
          <path d="M16 10l3.5 3.5" />
          <path d="M48 10l-3.5 3.5" />
          <path d="M11 23h5" />
          <path d="M48 23h5" />
        </g>
        <circle className={`pj-bulb-glow ${cls}`} cx="32" cy="22" r="14" fill="#0F6B66" fillOpacity="0.16" />
        <path
          className={`pj-bulb-glass ${cls}`}
          d="M32 11c-6.1 0-11 4.8-11 10.7 0 3.7 1.9 6.9 4.8 8.9 1.1.8 1.8 2 1.9 3.4h8.6c.1-1.4.8-2.6 1.9-3.4 2.9-2 4.8-5.2 4.8-8.9C43 15.8 38.1 11 32 11Z"
          fill="#E8DCC4"
          stroke="#173D32"
          strokeWidth="2"
        />
        <path d="M27.5 37h9M28.5 41h7" stroke="#173D32" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M29 22l3-4 3 4" stroke="#0F6B66" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (index === 1) {
    // MVP: simple blocks assembling into a phone screen
    return (
      <svg viewBox="0 0 64 48" className="h-12 w-16" fill="none" aria-hidden="true">
        <rect x="20" y="4" width="24" height="40" rx="5" fill="#F5EEDF" stroke="#173D32" strokeWidth="2" />
        <rect x="24" y="10" width="16" height="6" rx="2" fill="#0F6B66" className={`pj-mvp-top ${cls}`} />
        <rect x="24" y="19" width="7" height="10" rx="2" fill="#173D32" className={`pj-mvp-left ${cls}`} />
        <rect x="33" y="19" width="7" height="10" rx="2" fill="#E8DCC4" stroke="#173D32" strokeWidth="1.4" className={`pj-mvp-right ${cls}`} />
        <rect x="24" y="32" width="16" height="5" rx="2" fill="#0F6B66" fillOpacity="0.65" className={`pj-mvp-bot ${cls}`} />
        <circle cx="32" cy="40.5" r="1.4" fill="#173D32" />
      </svg>
    );
  }

  if (index === 2) {
    // Launch: rocket lifting off with smoke
    return (
      <svg viewBox="0 0 64 48" className="h-12 w-16" fill="none" aria-hidden="true">
        <g className={`pj-smoke ${cls}`} fill="#0F2A2E" fillOpacity="0.22">
          <circle cx="24" cy="41" r="4" />
          <circle cx="32" cy="42" r="5" />
          <circle cx="40" cy="41" r="4" />
        </g>
        <g className={`pj-rocket ${cls}`}>
          <path d="M32 5c5 4 7.5 11 7.5 19H24.5C24.5 16 27 9 32 5Z" fill="#173D32" />
          <circle cx="32" cy="17" r="3.2" fill="#E8DCC4" />
          <path d="M24.5 19l-5 6.5h5M39.5 19l5 6.5h-5" fill="#0F6B66" />
          <path d="M29 24l3 9 3-9" fill="#0F6B66" className="scene-flame" style={{ transformOrigin: '32px 24px' }} />
        </g>
      </svg>
    );
  }

  // Growth: chart bars and trend line rising, without numbers
  return (
    <svg viewBox="0 0 64 48" className="h-12 w-16" fill="none" aria-hidden="true">
      <path d="M10 40h44" stroke="#173D32" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
      <rect x="14" y="29" width="7" height="11" rx="2" fill="#173D32" fillOpacity="0.45" className={`pj-bar pj-bar-1 ${cls}`} />
      <rect x="25" y="23" width="7" height="17" rx="2" fill="#173D32" fillOpacity="0.72" className={`pj-bar pj-bar-2 ${cls}`} />
      <rect x="36" y="17" width="7" height="23" rx="2" fill="#0F6B66" fillOpacity="0.85" className={`pj-bar pj-bar-3 ${cls}`} />
      <rect x="47" y="10" width="7" height="30" rx="2" fill="#0F6B66" className={`pj-bar pj-bar-4 ${cls}`} />
      <path
        className={`pj-trend ${cls}`}
        d="M15 24l12-6 12-6 12-7"
        stroke="#173D32"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className={`pj-trend-head ${cls}`}
        d="M46 5h5v5"
        stroke="#173D32"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MarkerIcon({ stepIndex }: { stepIndex: number }) {
  if (stepIndex === 0) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M12 3a6 6 0 0 0-3.7 10.7c.7.6 1.2 1.4 1.2 2.3h5c0-.9.5-1.7 1.2-2.3A6 6 0 0 0 12 3Z"
          fill="#E8DCC4"
          stroke="#E8DCC4"
          strokeWidth="1.4"
        />
        <path d="M9.5 19h5M10.5 21.5h3" stroke="#E8DCC4" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (stepIndex === 1) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <rect x="6.5" y="3" width="11" height="18" rx="2.5" stroke="#E8DCC4" strokeWidth="1.8" />
        <rect x="9" y="6.5" width="6" height="3" rx="0.8" fill="#E8DCC4" />
        <rect x="9" y="11" width="2.6" height="4" rx="0.6" fill="#E8DCC4" />
        <rect x="12.4" y="11" width="2.6" height="4" rx="0.6" fill="#E8DCC4" fillOpacity="0.65" />
      </svg>
    );
  }
  if (stepIndex === 2) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path d="M12 3c3 2.6 4.5 6.8 4.5 11.5h-9C7.5 9.8 9 5.6 12 3Z" fill="#E8DCC4" />
        <circle cx="12" cy="10" r="1.5" fill="#0F6B66" />
        <path d="M7.5 11.5l-3 4h3M16.5 11.5l3 4h-3" fill="#E8DCC4" />
        <path d="M10.2 14.5 12 20l1.8-5.5" fill="#E8DCC4" fillOpacity="0.7" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <rect x="4" y="14" width="3.5" height="6" rx="1" fill="#E8DCC4" fillOpacity="0.7" />
      <rect x="10.2" y="10" width="3.5" height="10" rx="1" fill="#E8DCC4" fillOpacity="0.88" />
      <rect x="16.5" y="5" width="3.5" height="15" rx="1" fill="#E8DCC4" />
    </svg>
  );
}

const DESKTOP_STAGGER = [
  'min-[960px]:mt-[144px]',
  'min-[960px]:mt-[96px]',
  'min-[960px]:mt-[48px]',
  'min-[960px]:mt-0',
];

export default function ProductJourneyLine({ steps }: ProductJourneyLineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const anchorRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const basePathRef = useRef<SVGPathElement>(null);
  const activePathRef = useRef<SVGPathElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);

  const reducedMotion = usePrefersReducedMotion();
  const inView = useInViewport(containerRef, { threshold: 0.08 });
  const scrollProgress = useElementScrollProgress(containerRef);
  const progress = reducedMotion ? 1 : scrollProgress;

  const [geo, setGeo] = useState<PathGeometry>({
    width: 1000,
    height: 280,
    d: '',
    thresholds: steps.map((_, i) => (steps.length > 1 ? i / (steps.length - 1) : 0)),
  });

  // Recalculate SVG path on mount & resize (uses useEffect to avoid SSR warnings)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      const cRect = container.getBoundingClientRect();
      if (cRect.width === 0 || cRect.height === 0) return;

      const isDesktop = window.innerWidth >= 960;
      const pts = anchorRefs.current
        .slice(0, steps.length)
        .map((el) => {
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return {
            x: r.left - cRect.left + r.width / 2,
            y: r.top - cRect.top + r.height / 2,
          };
        })
        .filter((p): p is { x: number; y: number } => p !== null);

      if (pts.length < 2) return;

      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        if (isDesktop) {
          // Smooth rising S-curve from bottom-left toward top-right
          const dx = b.x - a.x;
          const cx1 = a.x + dx * 0.45;
          const cy1 = a.y;
          const cx2 = b.x - dx * 0.45;
          const cy2 = b.y;
          d += ` C ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
        } else {
          d += ` L ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
        }
      }

      const thresholds = pts.map((_, i) =>
        pts.length > 1 ? Math.max(0.02, Math.min(0.94, (i / (pts.length - 1)) * 0.94)) : 0
      );

      setGeo({
        width: Math.max(1, cRect.width),
        height: Math.max(1, cRect.height),
        d,
        thresholds,
      });
    };

    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (ro) ro.observe(container);
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [steps.length]);

  // Draw active line & move glowing teal marker along the exact path
  useEffect(() => {
    const activePath = activePathRef.current;
    const basePath = basePathRef.current;
    const marker = markerRef.current;
    if (!activePath || !basePath || !geo.d) return;

    const total = basePath.getTotalLength();
    if (!total || !Number.isFinite(total)) return;

    activePath.style.strokeDasharray = `${total}`;
    activePath.style.strokeDashoffset = `${total * (1 - progress)}`;

    if (marker) {
      const clampedDist = Math.max(0, Math.min(total, total * progress));
      const pt = basePath.getPointAtLength(clampedDist);
      marker.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) translate(-50%, -50%)`;
      marker.style.opacity = progress > 0.005 || reducedMotion ? '1' : '0.9';
    }
  }, [geo, progress, reducedMotion]);

  // Active step index drives the marker icon
  const activeStepIndex = reducedMotion
    ? steps.length - 1
    : geo.thresholds.reduce((acc, t, idx) => (progress >= t - 0.02 ? idx : acc), 0);

  const loopsActive = inView && !reducedMotion;

  return (
    <div ref={containerRef} className="relative pt-2">
      {/* Curved rising SVG path on desktop / vertical line on mobile */}
      {geo.d && (
        <svg
          className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
          viewBox={`0 0 ${geo.width} ${geo.height}`}
          fill="none"
          aria-hidden="true"
        >
          <path
            ref={basePathRef}
            d={geo.d}
            stroke="#0F2A2E"
            strokeOpacity="0.18"
            strokeWidth="3"
            strokeDasharray="6 8"
            strokeLinecap="round"
          />
          <path
            ref={activePathRef}
            d={geo.d}
            stroke="#0F6B66"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      )}

      {/* Glowing teal marker whose icon changes with the active step */}
      <div
        ref={markerRef}
        className="pointer-events-none absolute left-0 top-0 z-20 flex h-10 w-10 items-center justify-center rounded-full border-2 border-sand bg-teal text-sand shadow-[0_0_0_5px_rgba(15,107,102,0.2),0_10px_24px_-8px_rgba(15,42,46,0.45)] will-change-transform"
        aria-hidden="true"
      >
        <div
          key={activeStepIndex}
          className={reducedMotion ? '' : 'pj-marker-icon-swap'}
        >
          <MarkerIcon stepIndex={activeStepIndex} />
        </div>
      </div>

      {/* Steps */}
      <ol className="relative z-10 m-0 grid list-none grid-cols-1 gap-5 p-0 min-[960px]:grid-cols-4 min-[960px]:gap-6">
        {steps.map((step, index) => {
          const threshold = geo.thresholds[index] ?? 0;
          const isLit = reducedMotion || progress >= threshold - 0.02;
          const staggerClass = DESKTOP_STAGGER[index] ?? '';

          return (
            <li
              key={step.title}
              className={`relative pl-12 min-[960px]:pl-0 ${staggerClass}`}
            >
              {/* Node anchor resting directly on the path */}
              <span
                ref={(el) => {
                  anchorRefs.current[index] = el;
                }}
                aria-hidden="true"
                className={`absolute left-3.5 top-9 z-10 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-colors duration-300 min-[960px]:left-1/2 min-[960px]:top-0 ${
                  isLit
                    ? 'border-sand bg-teal shadow-[0_0_0_4px_rgba(15,107,102,0.16)]'
                    : 'border-sand bg-ink/25'
                }`}
              />

              {/* Step card pops in and highlights when marker reaches it */}
              <div
                className={`transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:transition-none ${
                  isLit
                    ? 'translate-y-0 scale-100 opacity-100'
                    : 'translate-y-5 scale-[0.97] opacity-50'
                }`}
              >
                <article
                  className={`grid gap-3 rounded-[22px] border p-6 shadow-soft transition-colors duration-300 min-[960px]:mt-6 ${
                    isLit
                      ? 'border-teal/40 bg-sand'
                      : 'border-ink/12 bg-sand/75'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`inline-flex h-14 w-20 items-center justify-center rounded-2xl border transition-colors duration-300 ${
                        isLit
                          ? 'border-teal/25 bg-beige/65'
                          : 'border-ink/10 bg-beige/35'
                      }`}
                    >
                      <StepSceneIcon index={index} active={loopsActive && isLit} />
                    </div>
                    <span
                      className={`font-mono text-[0.76rem] font-semibold tracking-[0.08em] transition-colors duration-300 ${
                        isLit ? 'text-teal' : 'text-ink/40'
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="text-[1.15rem] font-bold tracking-[-0.015em] text-deep-green">
                    {step.title}
                  </h3>
                  <p className="text-[0.91rem] leading-[1.6] text-ink/75">{step.text}</p>
                </article>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
