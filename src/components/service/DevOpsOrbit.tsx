import { useEffect, useMemo, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export interface DevOpsToolItem {
  id: string;
  label: string;
  short: string;
  file: string;
}

interface DevOpsOrbitProps {
  heading: string;
  centerPill: string;
  centerImage?: string;
  centerImageAlt: string;
  centerPlaceholder: string;
  innerRing: DevOpsToolItem[];
  outerRing: DevOpsToolItem[];
}

const ROTATION_PERIOD_MS = 40000;
const GRID_BREAKPOINT_PX = 375;

// Safely load any logo dropped into src/assets/devops/ without failing if the folder is empty.
const logoModules = import.meta.glob('../../assets/devops/*', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

function resolveLogoUrl(fileBase: string): string | null {
  const lower = fileBase.toLowerCase();
  for (const [path, url] of Object.entries(logoModules)) {
    const filename = path.split('/').pop()?.toLowerCase() ?? '';
    const stem = filename.replace(/\.[^.]+$/, '');
    if (stem === lower) return url;
  }
  return null;
}

export default function DevOpsOrbit({
  heading,
  centerPill,
  centerImage,
  centerImageAlt,
  centerPlaceholder,
  innerRing,
  outerRing,
}: DevOpsOrbitProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const innerItemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const outerItemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const innerRingSvgRef = useRef<SVGEllipseElement>(null);
  const outerRingSvgRef = useRef<SVGEllipseElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const reducedMotion = usePrefersReducedMotion();
  const [useGrid, setUseGrid] = useState(false);

  const resolvedInner = useMemo(
    () => innerRing.map((item) => ({ ...item, logoUrl: resolveLogoUrl(item.file) })),
    [innerRing]
  );
  const resolvedOuter = useMemo(
    () => outerRing.map((item) => ({ ...item, logoUrl: resolveLogoUrl(item.file) })),
    [outerRing]
  );

  useEffect(() => {
    const checkGrid = () => setUseGrid(window.innerWidth < GRID_BREAKPOINT_PX);
    checkGrid();
    window.addEventListener('resize', checkGrid, { passive: true });
    return () => window.removeEventListener('resize', checkGrid);
  }, []);

  useEffect(() => {
    if (useGrid) return;
    const stage = stageRef.current;
    const svg = svgRef.current;
    const innerEl = innerRingSvgRef.current;
    const outerEl = outerRingSvgRef.current;
    if (!stage || !svg || !innerEl || !outerEl) return;

    let isVisible = false;
    let paused = false;
    let highlightedKey: string | null = null;
    let innerAngle = -Math.PI / 6;
    let outerAngle = Math.PI / 8;
    let lastTs: number | null = null;
    let rafId: number | null = null;

    const placeRing = (
      refs: (HTMLDivElement | null)[],
      count: number,
      baseAngle: number,
      cx: number,
      cy: number,
      rx: number,
      ry: number,
      ringKey: string
    ) => {
      for (let i = 0; i < count; i += 1) {
        const el = refs[i];
        if (!el) continue;

        const theta = baseAngle + (i * Math.PI * 2) / count;
        const x = cx + Math.cos(theta) * rx;
        const y = cy + Math.sin(theta) * ry;

        // Depth: -1 at back (top), +1 at front (bottom)
        const depthNorm = (Math.sin(theta) + 1) / 2;
        const isHighlighted = highlightedKey === `${ringKey}-${i}`;
        const scale = isHighlighted ? 1.08 : 0.78 + depthNorm * 0.24;
        const opacity = isHighlighted ? 1 : 0.56 + depthNorm * 0.44;
        const zIndex = isHighlighted ? 30 : Math.sin(theta) < 0 ? 5 : 20;

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.classList.toggle('is-active', isHighlighted);
      }
    };

    const layout = () => {
      const rect = stage.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w === 0 || h === 0) return;

      const cx = w / 2;
      const cy = h / 2;
      const isCompact = w < 640;

      const innerRx = isCompact ? Math.max(92, w * 0.3) : Math.min(220, w * 0.27);
      const innerRy = isCompact ? 76 : 112;
      const outerRx = isCompact ? Math.max(132, w * 0.43) : Math.min(365, w * 0.43);
      const outerRy = isCompact ? 132 : 196;

      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      svg.setAttribute('width', `${w}`);
      svg.setAttribute('height', `${h}`);

      innerEl.setAttribute('cx', `${cx}`);
      innerEl.setAttribute('cy', `${cy}`);
      innerEl.setAttribute('rx', `${innerRx}`);
      innerEl.setAttribute('ry', `${innerRy}`);

      outerEl.setAttribute('cx', `${cx}`);
      outerEl.setAttribute('cy', `${cy}`);
      outerEl.setAttribute('rx', `${outerRx}`);
      outerEl.setAttribute('ry', `${outerRy}`);

      placeRing(innerItemRefs.current, resolvedInner.length, innerAngle, cx, cy, innerRx, innerRy, 'in');
      placeRing(outerItemRefs.current, resolvedOuter.length, outerAngle, cx, cy, outerRx, outerRy, 'out');
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTs = null;
    };

    const tick = (ts: number) => {
      if (!isVisible || paused || reducedMotion) {
        stopLoop();
        return;
      }
      if (lastTs !== null) {
        const dt = Math.min(64, ts - lastTs);
        const step = (dt / ROTATION_PERIOD_MS) * Math.PI * 2;
        innerAngle += step; // clockwise
        outerAngle -= step; // counter-clockwise
      }
      lastTs = ts;
      layout();
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId !== null || !isVisible || paused || reducedMotion) return;
      lastTs = null;
      rafId = window.requestAnimationFrame(tick);
    };

    const cleanups: (() => void)[] = [];
    const bindNode = (el: HTMLDivElement | null, key: string) => {
      if (!el) return;
      const enter = () => {
        paused = true;
        highlightedKey = key;
        stopLoop();
        layout();
      };
      const leave = () => {
        paused = false;
        highlightedKey = null;
        layout();
        startLoop();
      };
      el.addEventListener('pointerenter', enter);
      el.addEventListener('pointerleave', leave);
      el.addEventListener('focusin', enter);
      el.addEventListener('focusout', leave);
      cleanups.push(() => {
        el.removeEventListener('pointerenter', enter);
        el.removeEventListener('pointerleave', leave);
        el.removeEventListener('focusin', enter);
        el.removeEventListener('focusout', leave);
      });
    };

    innerItemRefs.current.forEach((el, i) => bindNode(el, `in-${i}`));
    outerItemRefs.current.forEach((el, i) => bindNode(el, `out-${i}`));

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = entry.isIntersecting;
              if (isVisible) {
                layout();
                startLoop();
              } else {
                stopLoop();
              }
            },
            { threshold: 0.08 }
          )
        : null;
    io?.observe(stage);

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => layout()) : null;
    ro?.observe(stage);

    layout();
    window.addEventListener('resize', layout, { passive: true });

    return () => {
      stopLoop();
      cleanups.forEach((fn) => fn());
      io?.disconnect();
      ro?.disconnect();
      window.removeEventListener('resize', layout);
    };
  }, [resolvedInner, resolvedOuter, reducedMotion, useGrid]);

  const renderBadge = (tool: DevOpsToolItem & { logoUrl: string | null }) => (
    <button
      type="button"
      className="flex cursor-pointer flex-col items-center gap-1.5 rounded-[16px] border border-ink/16 bg-sand px-3 py-2.5 text-deep-green shadow-soft outline-none transition-[border-color,background-color] duration-200 focus-visible:border-teal focus-visible:ring-2 focus-visible:ring-teal [.is-active_&]:border-teal [.is-active_&]:bg-beige"
    >
      <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-[10px] border border-ink/12 bg-beige/60 font-mono text-[0.72rem] font-bold text-deep-green">
        {tool.logoUrl ? (
          <img
            src={tool.logoUrl}
            alt={`${tool.label} logo`}
            className="h-7 w-7 object-contain"
            loading="lazy"
          />
        ) : (
          <span aria-hidden="true">{tool.short}</span>
        )}
      </span>
      <span className="whitespace-nowrap font-mono text-[0.68rem] font-medium tracking-[0.02em] text-ink">
        {tool.label}
      </span>
    </button>
  );

  return (
    <section id="devops-tools" className="py-[clamp(56px,8vw,96px)]" aria-labelledby="devops-orbit-heading">
      <div className="site-container">
        <div className="mx-auto mb-10 max-w-[660px] text-center">
          <span className="eyebrow-pill mx-auto mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-ink/14 bg-sand/85 px-3 py-1.5 font-mono text-[0.76rem] font-medium uppercase tracking-[0.1em] text-deep-green">
            DevOps tools
          </span>
          <h2 id="devops-orbit-heading" className="text-[clamp(1.75rem,3.4vw,2.7rem)] font-bold text-ink">
            {heading}
          </h2>
        </div>

        {useGrid ? (
          // Clean 2-column fallback below 375px
          <div className="grid justify-items-center gap-6">
            <div className="relative grid h-40 w-40 place-items-center rounded-full border-2 border-dashed border-deep-green/35 bg-sand p-4 text-center">
              {centerImage ? (
                <img src={centerImage} alt={centerImageAlt} className="h-full w-full rounded-full object-cover" />
              ) : (
                <span className="text-[0.72rem] leading-snug text-deep-green/75">{centerPlaceholder}</span>
              )}
              <span className="absolute -bottom-3 rounded-full bg-deep-green px-3 py-1 font-mono text-[0.64rem] font-medium tracking-[0.08em] text-beige">
                {centerPill}
              </span>
            </div>

            <div className="grid w-full grid-cols-2 gap-3">
              {[...resolvedInner, ...resolvedOuter].map((tool) => (
                <div key={tool.id} className="grid">
                  {renderBadge(tool)}
                </div>
              ))}
            </div>
          </div>
        ) : (
          // Rotating dual-ellipse orbit
          <div ref={stageRef} className="relative mx-auto h-[380px] w-full max-w-[920px] min-[640px]:h-[520px]">
            <svg
              ref={svgRef}
              aria-hidden="true"
              focusable="false"
              className="pointer-events-none absolute inset-0 z-[1] h-full w-full overflow-visible"
            >
              <ellipse
                ref={innerRingSvgRef}
                fill="none"
                stroke="#173D32"
                strokeOpacity="0.22"
                strokeWidth="1.6"
              />
              <ellipse
                ref={outerRingSvgRef}
                fill="none"
                stroke="#0F6B66"
                strokeOpacity="0.28"
                strokeWidth="1.6"
                strokeDasharray="6 8"
              />
            </svg>

            {/* Center circular image placeholder */}
            <div className="absolute left-1/2 top-1/2 z-10 grid h-[124px] w-[124px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-dashed border-deep-green/40 bg-sand p-4 text-center shadow-soft min-[640px]:h-[176px] min-[640px]:w-[176px] min-[640px]:p-6">
              {centerImage ? (
                <img
                  src={centerImage}
                  alt={centerImageAlt}
                  className="h-full w-full rounded-full object-cover"
                />
              ) : (
                <span className="font-sans text-[0.68rem] leading-snug text-deep-green/78 min-[640px]:text-[0.8rem]">
                  {centerPlaceholder}
                </span>
              )}
              <span className="absolute -bottom-3 whitespace-nowrap rounded-full bg-deep-green px-3 py-1 font-mono text-[0.64rem] font-medium uppercase tracking-[0.1em] text-beige shadow-soft min-[640px]:text-[0.68rem]">
                {centerPill}
              </span>
            </div>

            {/* Inner ring (AWS, Google Cloud, Azure) */}
            {resolvedInner.map((tool, index) => (
              <div
                key={tool.id}
                ref={(el) => {
                  innerItemRefs.current[index] = el;
                }}
                className="absolute left-0 top-0 will-change-transform"
              >
                {renderBadge(tool)}
              </div>
            ))}

            {/* Outer ring (Docker, Kubernetes, GitHub Actions, Jenkins, Terraform) */}
            {resolvedOuter.map((tool, index) => (
              <div
                key={tool.id}
                ref={(el) => {
                  outerItemRefs.current[index] = el;
                }}
                className="absolute left-0 top-0 will-change-transform"
              >
                {renderBadge(tool)}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
