import { useEffect, useRef } from 'react';
import { SCROLL_RESTORED_EVENT } from './ScrollRestoration';

export interface TimelineStep {
  number: string;
  title: string;
  summary: string;
  output?: string;
}

interface ZigzagTimelineProps {
  steps: TimelineStep[];
  ariaLabel?: string;
}

export default function ZigzagTimeline({
  steps,
  ariaLabel = 'Process timeline',
}: ZigzagTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const basePathRef = useRef<SVGPathElement>(null);
  const activePathRef = useRef<SVGPathElement>(null);
  const cursorRef = useRef<SVGGElement>(null);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    const svg = svgRef.current;
    const basePath = basePathRef.current;
    const activePath = activePathRef.current;
    const cursor = cursorRef.current;

    if (!container || !svg || !basePath || !activePath || !cursor || steps.length === 0) {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = mediaQuery.matches;

    let totalLength = 0;
    let nodeProgress: number[] = [];
    let rafId: number | null = null;
    let lastProgress = -1;

    const applyProgress = (rawProgress: number) => {
      const progress = Math.max(0, Math.min(1, rawProgress));
      if (Math.abs(progress - lastProgress) < 0.0005) {
        return;
      }
      lastProgress = progress;

      if (totalLength > 0) {
        activePath.style.strokeDasharray = `${totalLength}`;
        activePath.style.strokeDashoffset = `${totalLength * (1 - progress)}`;

        const point = activePath.getPointAtLength(totalLength * progress);
        cursor.setAttribute('transform', `translate(${point.x}, ${point.y})`);
        cursor.style.opacity = '1';
      }

      stepRefs.current.forEach((stepEl, index) => {
        if (!stepEl) return;
        const threshold = nodeProgress[index] ?? 0;
        const isReached = reducedMotion || progress >= threshold - 0.008;
        const isCurrent =
          !reducedMotion &&
          isReached &&
          (index === steps.length - 1 || progress < (nodeProgress[index + 1] ?? 1) - 0.008);

        stepEl.classList.toggle('is-reached', isReached);
        stepEl.classList.toggle('is-current', isCurrent);
      });
    };

    const computeScrollProgress = (): number => {
      if (reducedMotion) return 1;

      const nodes = nodeRefs.current.filter((n): n is HTMLSpanElement => n !== null);
      if (nodes.length < 2) return 1;

      const firstRect = nodes[0].getBoundingClientRect();
      const lastRect = nodes[nodes.length - 1].getBoundingClientRect();
      const startY = firstRect.top + firstRect.height / 2;
      const endY = lastRect.top + lastRect.height / 2;
      const anchorY = window.innerHeight * 0.62;
      const span = endY - startY;

      if (span <= 0) return 1;
      return (anchorY - startY) / span;
    };

    const measurePath = () => {
      const containerRect = container.getBoundingClientRect();
      const width = containerRect.width;
      const height = containerRect.height;

      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
      svg.setAttribute('width', `${width}`);
      svg.setAttribute('height', `${height}`);

      const points = nodeRefs.current
        .slice(0, steps.length)
        .filter((n): n is HTMLSpanElement => n !== null)
        .map((node) => {
          const rect = node.getBoundingClientRect();
          return {
            x: rect.left - containerRect.left + rect.width / 2,
            y: rect.top - containerRect.top + rect.height / 2,
          };
        });

      if (points.length === 0) return;

      const d = points
        .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
        .join(' ');

      basePath.setAttribute('d', d);
      activePath.setAttribute('d', d);

      totalLength = activePath.getTotalLength();

      const cumulative: number[] = [0];
      for (let i = 1; i < points.length; i += 1) {
        const dx = points[i].x - points[i - 1].x;
        const dy = points[i].y - points[i - 1].y;
        cumulative.push(cumulative[i - 1] + Math.hypot(dx, dy));
      }
      const totalDist = cumulative[cumulative.length - 1] || 1;
      nodeProgress = cumulative.map((dist) => dist / totalDist);

      lastProgress = -1;
      applyProgress(computeScrollProgress());
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        applyProgress(computeScrollProgress());
      });
    };

    const handleResize = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      measurePath();
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      lastProgress = -1;
      applyProgress(computeScrollProgress());
    };

    measurePath();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            handleResize();
          })
        : null;
    resizeObserver?.observe(container);

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener(SCROLL_RESTORED_EVENT, handleResize);
    window.addEventListener('resize', handleResize, { passive: true });
    mediaQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener(SCROLL_RESTORED_EVENT, handleResize);
      window.removeEventListener('resize', handleResize);
      mediaQuery.removeEventListener('change', handleMotionChange);
      resizeObserver?.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [steps]);

  return (
    <div ref={containerRef} className="relative py-3">
      <svg
        ref={svgRef}
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full overflow-visible"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <filter id="zigzag-cursor-glow" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          ref={basePathRef}
          className="zigzag-path-base"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          ref={activePathRef}
          className="zigzag-path-active"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g
          ref={cursorRef}
          style={{ opacity: 0 }}
          filter="url(#zigzag-cursor-glow)"
        >
          <circle r="13" className="zigzag-cursor-halo" />
          <circle r="7" className="zigzag-cursor-core" />
        </g>
      </svg>

      <ol
        className="relative z-[2] m-0 grid list-none gap-5 p-0 min-[721px]:gap-7"
        aria-label={ariaLabel}
      >
        {steps.map((step, index) => {
          const isLeft = index % 2 === 0;
          return (
            <li
              key={step.number}
              ref={(el) => {
                stepRefs.current[index] = el;
              }}
              className={`zigzag-item relative grid grid-cols-[minmax(0,1fr)_128px_minmax(0,1fr)] items-center ${
                isLeft ? 'is-left' : 'is-right'
              }`}
            >
              <span
                ref={(el) => {
                  nodeRefs.current[index] = el;
                }}
                data-zigzag-node
                className="zigzag-node absolute top-1/2 z-[3] h-[18px] w-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-ink/28 bg-sand transition-[background-color,border-color,box-shadow,transform] duration-300 ease-out motion-reduce:transition-none"
                aria-hidden="true"
              />

              <div className="zigzag-card-wrap group h-full">
                <article className="zigzag-card flex h-full flex-col gap-3.5 rounded-[20px] border border-ink/14 border-t-[3px] border-t-ink/14 bg-sand p-[clamp(22px,3vw,30px)] opacity-72 shadow-[0_8px_24px_-18px_rgba(15,42,46,0.25)] transition-transform duration-300 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none">
                  <span className="process-num w-fit rounded-full bg-lime px-2.5 py-1 font-mono text-[0.84rem] font-medium text-deep-green">
                    {step.number}
                  </span>
                  <h3>{step.title}</h3>
                  <p className="text-[0.95rem] text-ink/72">{step.summary}</p>
                  {step.output ? (
                    <div className="mt-auto border-t border-dashed border-ink/14 pt-3 font-mono text-[0.74rem] text-ink/72">
                      Deliverable: {step.output}
                    </div>
                  ) : null}
                </article>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
