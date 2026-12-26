import { useEffect, useRef, useState } from 'react';
import { useElementScrollProgress } from '../../hooks/useElementScrollProgress';
import { useInViewport } from '../../hooks/useInViewport';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import type { ConsultingPoint } from '../../constants/consulting';

interface ConsultingProcessFlowProps {
  steps: ConsultingPoint[];
}

interface PathGeometry {
  width: number;
  height: number;
  d: string;
  isDesktop: boolean;
  thresholds: number[];
}

function StepIcon({ index, active }: { index: number; active: boolean }) {
  const cls = active ? 'is-running' : '';

  if (index === 0) {
    // Discovery call: two chat bubbles exchanging
    return (
      <svg viewBox="0 0 64 44" className="h-11 w-16" fill="none" aria-hidden="true">
        <g className={`cp-bubble-a ${cls}`}>
          <rect x="4" y="5" width="30" height="20" rx="8" fill="#173D32" />
          <path d="M10 25l-2 6 7-4" fill="#173D32" />
          <path d="M12 13h14M12 18h9" stroke="#E8DCC4" strokeWidth="2" strokeLinecap="round" />
        </g>
        <g className={`cp-bubble-b ${cls}`}>
          <rect x="30" y="18" width="30" height="19" rx="8" fill="#0F6B66" />
          <path d="M54 37l2 5-7-3" fill="#0F6B66" />
          <path d="M38 25h14M38 30h10" stroke="#F5EEDF" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (index === 1) {
    // Review: magnifier scanning a system diagram
    return (
      <svg viewBox="0 0 64 44" className="h-11 w-16" fill="none" aria-hidden="true">
        <rect x="5" y="7" width="14" height="11" rx="3" stroke="#173D32" strokeWidth="1.8" fill="#E8DCC4" fillOpacity="0.4" />
        <rect x="45" y="7" width="14" height="11" rx="3" stroke="#173D32" strokeWidth="1.8" fill="#E8DCC4" fillOpacity="0.4" />
        <rect x="25" y="26" width="14" height="11" rx="3" stroke="#173D32" strokeWidth="1.8" fill="#E8DCC4" fillOpacity="0.4" />
        <path d="M19 12h26M12 18v13h13M52 18v13H39" stroke="#0F2A2E" strokeOpacity="0.32" strokeWidth="1.6" strokeLinecap="round" />
        <g className={`cp-magnifier ${cls}`}>
          <circle cx="24" cy="20" r="8" stroke="#0F6B66" strokeWidth="2.4" fill="#F5EEDF" fillOpacity="0.55" />
          <path d="M30 26l6 6" stroke="#173D32" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (index === 2) {
    // Written recommendations: document lines writing, then a tick
    return (
      <svg viewBox="0 0 64 44" className="h-11 w-16" fill="none" aria-hidden="true">
        <rect x="14" y="4" width="32" height="36" rx="5" fill="#F5EEDF" stroke="#173D32" strokeWidth="1.8" />
        <path className={`cp-doc-line cp-doc-1 ${cls}`} d="M21 13h18" stroke="#0F2A2E" strokeWidth="2" strokeLinecap="round" />
        <path className={`cp-doc-line cp-doc-2 ${cls}`} d="M21 20h15" stroke="#0F2A2E" strokeWidth="2" strokeLinecap="round" />
        <path className={`cp-doc-line cp-doc-3 ${cls}`} d="M21 27h11" stroke="#0F2A2E" strokeWidth="2" strokeLinecap="round" />
        <g className={`cp-doc-badge ${cls}`}>
          <circle cx="44" cy="30" r="9" fill="#0F6B66" stroke="#F5EEDF" strokeWidth="2" />
          <path className={`cp-doc-tick ${cls}`} d="M40 30.2l2.6 2.6 5.4-5.4" stroke="#E8DCC4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    );
  }

  // Support: shield with a gentle heartbeat line
  return (
    <svg viewBox="0 0 64 44" className="h-11 w-16" fill="none" aria-hidden="true">
      <path
        d="M32 4l16 6v11c0 9.6-6.7 16.7-16 19-9.3-2.3-16-9.4-16-19V10l16-6Z"
        fill="#173D32"
        stroke="#0F6B66"
        strokeWidth="1.8"
      />
      <path
        className={`cp-heartbeat ${cls}`}
        d="M21 22h5l3-6 4 12 3-6h7"
        stroke="#E8DCC4"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ConsultingProcessFlow({ steps }: ConsultingProcessFlowProps) {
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
    height: 160,
    d: '',
    isDesktop: true,
    thresholds: steps.map((_, i) => (steps.length > 1 ? i / (steps.length - 1) : 0)),
  });

  // Recalculate SVG connector path on mount & resize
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
          const midX = (a.x + b.x) / 2;
          const arc = i % 2 === 0 ? -34 : 34;
          const cpY = (a.y + b.y) / 2 + arc;
          d += ` Q ${midX.toFixed(1)} ${cpY.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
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
        isDesktop,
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

  // Update drawn stroke and compass marker position along the measured SVG path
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
      const angle = reducedMotion ? 0 : progress * 360 * 0.35;
      marker.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) translate(-50%, -50%) rotate(${angle.toFixed(1)}deg)`;
      marker.style.opacity = progress > 0.005 || reducedMotion ? '1' : '0.85';
    }
  }, [geo, progress, reducedMotion]);

  const loopsActive = inView && !reducedMotion;

  return (
    <div ref={containerRef} className="relative">
      {/* Connector SVG (behind cards on desktop, along left rail on mobile) */}
      {geo.d && (
        <svg
          className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
          viewBox={`0 0 ${geo.width} ${geo.height}`}
          fill="none"
          aria-hidden="true"
        >
          {/* Base muted dashed guide line */}
          <path
            ref={basePathRef}
            d={geo.d}
            stroke="#0F2A2E"
            strokeOpacity="0.2"
            strokeWidth="2.4"
            strokeDasharray="6 8"
            strokeLinecap="round"
          />
          {/* Scroll-drawn teal line */}
          <path
            ref={activePathRef}
            d={geo.d}
            stroke="#0F6B66"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      )}

      {/* Travelling compass marker */}
      <div
        ref={markerRef}
        className="pointer-events-none absolute left-0 top-0 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-teal/40 bg-sand shadow-soft will-change-transform"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <circle cx="12" cy="12" r="9.5" stroke="#173D32" strokeOpacity="0.28" strokeWidth="1.4" />
          <path d="M12 4.5l2.5 7.5L12 19.5 9.5 12 12 4.5Z" fill="#0F6B66" />
          <path d="M12 4.5l2.5 7.5h-5L12 4.5Z" fill="#173D32" />
          <circle cx="12" cy="12" r="1.4" fill="#E8DCC4" />
        </svg>
      </div>

      {/* Cards */}
      <ol className="relative z-10 grid list-none grid-cols-1 gap-5 min-[960px]:grid-cols-4 min-[960px]:gap-6">
        {steps.map((step, index) => {
          const threshold = geo.thresholds[index] ?? 0;
          const isLit = reducedMotion || progress >= threshold - 0.015;

          return (
            <li
              key={step.title}
              className="group relative pl-10 min-[960px]:pl-0"
            >
              {/* Node anchor positioned directly on the connector line */}
              <span
                ref={(el) => {
                  anchorRefs.current[index] = el;
                }}
                aria-hidden="true"
                className={`absolute left-2.5 top-8 z-10 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-colors duration-300 min-[960px]:left-1/2 min-[960px]:top-0 ${
                  isLit
                    ? 'border-sand bg-teal shadow-[0_0_0_4px_rgba(15,107,102,0.16)]'
                    : 'border-sand bg-ink/25'
                }`}
              />

              {/* Inner card moves on scroll reveal AND hover/tap — outer <li> stays still to prevent shaking */}
              <div
                className={`h-full transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  isLit
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-5 opacity-55'
                }`}
              >
                <article
                  tabIndex={0}
                  className={`flex h-full flex-col gap-4 rounded-[22px] border p-6 shadow-soft outline-none transition-[transform,border-color,background-color] duration-200 ease-out group-hover:-translate-y-1.5 group-active:-translate-y-1 focus-visible:-translate-y-1.5 focus-visible:ring-2 focus-visible:ring-teal motion-reduce:transform-none motion-reduce:transition-none ${
                    isLit
                      ? 'border-teal/40 bg-sand'
                      : 'border-ink/12 bg-sand/80'
                  } min-[960px]:mt-5`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`inline-flex h-14 w-20 items-center justify-center rounded-2xl border transition-colors duration-300 ${
                        isLit
                          ? 'border-teal/25 bg-beige/65'
                          : 'border-ink/10 bg-beige/35'
                      }`}
                    >
                      <StepIcon index={index} active={loopsActive && isLit} />
                    </div>
                    <span
                      className={`font-mono text-[0.76rem] font-semibold tracking-[0.08em] transition-colors duration-300 ${
                        isLit ? 'text-teal' : 'text-ink/40'
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="grid gap-1.5">
                    <h3 className="text-[1.12rem] font-bold tracking-[-0.015em] text-deep-green">
                      {step.title}
                    </h3>
                    <p className="text-[0.9rem] leading-[1.6] text-ink/75">
                      {step.text}
                    </p>
                  </div>
                </article>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
