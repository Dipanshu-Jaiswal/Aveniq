import { useEffect, useRef } from 'react';

export interface OrbitCardItem {
  title: string;
  text: string;
}

interface OrbitCardsProps {
  items: OrbitCardItem[];
  ariaLabel?: string;
}

const ROTATION_PERIOD_MS = 40000;
const PULSE_PERIOD_MS = 2600;
const HUB_RADIUS = 46;
const DESKTOP_BREAKPOINT = 860;

export default function OrbitCards({
  items,
  ariaLabel = 'Why choose Aveniq',
}: OrbitCardsProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const cardWrapRefs = useRef<(HTMLLIElement | null)[]>([]);
  const cablePathRefs = useRef<(SVGPathElement | null)[]>([]);
  const hubPlugRefs = useRef<(SVGCircleElement | null)[]>([]);
  const cardPlugRefs = useRef<(SVGCircleElement | null)[]>([]);
  const pulseRefs = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    const stage = stageRef.current;
    const svg = svgRef.current;
    if (!stage || !svg || items.length === 0) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = mediaQuery.matches;
    let isDesktop = window.innerWidth > DESKTOP_BREAKPOINT;
    let isVisible = false;
    let pausedIndex: number | null = null;
    let angle = -Math.PI / 6;
    let pulseTime = 0;
    let lastTimestamp: number | null = null;
    let rafId: number | null = null;

    let stageW = 0;
    let stageH = 0;

    const setHighlight = (activeIndex: number | null) => {
      cardWrapRefs.current.forEach((wrap, idx) => {
        if (!wrap) return;
        wrap.classList.toggle('is-highlighted', activeIndex === idx);
        wrap.classList.toggle('is-dimmed', activeIndex !== null && activeIndex !== idx);
      });
      cablePathRefs.current.forEach((path, idx) => {
        if (!path) return;
        path.classList.toggle('is-highlighted', activeIndex === idx);
        path.classList.toggle('is-dimmed', activeIndex !== null && activeIndex !== idx);
      });
      hubPlugRefs.current.forEach((plug, idx) => {
        plug?.classList.toggle('is-highlighted', activeIndex === idx);
      });
      cardPlugRefs.current.forEach((plug, idx) => {
        plug?.classList.toggle('is-highlighted', activeIndex === idx);
      });
    };

    const layoutOrbit = () => {
      if (!isDesktop) return;

      const rect = stage.getBoundingClientRect();
      stageW = rect.width;
      stageH = rect.height;
      if (stageW === 0 || stageH === 0) return;

      svg.setAttribute('viewBox', `0 0 ${stageW} ${stageH}`);
      svg.setAttribute('width', `${stageW}`);
      svg.setAttribute('height', `${stageH}`);

      const cx = stageW / 2;
      const cy = stageH / 2;

      const count = items.length;
      const sampleCard = cardWrapRefs.current[0];
      const maxCardW = sampleCard ? sampleCard.offsetWidth : 236;
      const maxCardH = sampleCard ? sampleCard.offsetHeight : 140;

      const safeRx = Math.max(HUB_RADIUS + maxCardW / 2 + 34, (stageW - maxCardW) / 2 - 12);
      const safeRy = Math.max(HUB_RADIUS + maxCardH / 2 + 28, (stageH - maxCardH) / 2 - 12);
      const rx = Math.min(340, safeRx);
      const ry = Math.min(188, safeRy);

      for (let i = 0; i < count; i += 1) {
        const wrap = cardWrapRefs.current[i];
        const path = cablePathRefs.current[i];
        const hubPlug = hubPlugRefs.current[i];
        const cardPlug = cardPlugRefs.current[i];
        const pulse = pulseRefs.current[i];
        if (!wrap) continue;

        const theta = angle + (i * Math.PI * 2) / count;
        const px = cx + Math.cos(theta) * rx;
        const py = cy + Math.sin(theta) * ry;

        wrap.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -50%)`;

        if (path && hubPlug && cardPlug) {
          const dx = px - cx;
          const dy = py - cy;
          const dist = Math.hypot(dx, dy) || 1;
          const ux = dx / dist;
          const uy = dy / dist;

          // Plug on the hub perimeter
          const hx = cx + ux * HUB_RADIUS;
          const hy = cy + uy * HUB_RADIUS;

          // Plug flush on the card's bounding box edge facing the hub
          const halfW = (wrap.offsetWidth || maxCardW) / 2;
          const halfH = (wrap.offsetHeight || maxCardH) / 2;
          const tx = Math.abs(ux) > 0.001 ? halfW / Math.abs(ux) : Infinity;
          const ty = Math.abs(uy) > 0.001 ? halfH / Math.abs(uy) : Infinity;
          const edgeDist = Math.min(tx, ty);
          const ex = px - ux * edgeDist;
          const ey = py - uy * edgeDist;

          // Smooth curved cable
          const chordX = ex - hx;
          const chordY = ey - hy;
          const curveSign = i % 2 === 0 ? 1 : -1;
          const midX = (hx + ex) / 2 - chordY * 0.16 * curveSign;
          const midY = (hy + ey) / 2 + chordX * 0.16 * curveSign;

          path.setAttribute(
            'd',
            `M ${hx.toFixed(1)} ${hy.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`
          );

          hubPlug.setAttribute('cx', hx.toFixed(1));
          hubPlug.setAttribute('cy', hy.toFixed(1));
          cardPlug.setAttribute('cx', ex.toFixed(1));
          cardPlug.setAttribute('cy', ey.toFixed(1));

          if (pulse) {
            if (reducedMotion) {
              pulse.style.opacity = '0';
            } else {
              const totalLen = path.getTotalLength();
              const pulseT = (pulseTime / PULSE_PERIOD_MS + i / count) % 1;
              const pt = path.getPointAtLength(totalLen * pulseT);
              pulse.setAttribute('cx', pt.x.toFixed(1));
              pulse.setAttribute('cy', pt.y.toFixed(1));
              pulse.style.opacity = '1';
            }
          }
        }
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTimestamp = null;
    };

    const tick = (timestamp: number) => {
      if (!isDesktop || !isVisible || reducedMotion || pausedIndex !== null) {
        rafId = null;
        lastTimestamp = null;
        return;
      }

      if (lastTimestamp !== null) {
        const dt = Math.min(64, timestamp - lastTimestamp);
        angle += (dt / ROTATION_PERIOD_MS) * Math.PI * 2;
        pulseTime += dt;
      }
      lastTimestamp = timestamp;

      layoutOrbit();
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId !== null || !isDesktop || !isVisible || reducedMotion || pausedIndex !== null) {
        return;
      }
      lastTimestamp = null;
      rafId = window.requestAnimationFrame(tick);
    };

    const syncMode = () => {
      isDesktop = window.innerWidth > DESKTOP_BREAKPOINT;
      stage.classList.toggle('is-mobile', !isDesktop);
      if (isDesktop) {
        layoutOrbit();
        startLoop();
      } else {
        stopLoop();
        cardWrapRefs.current.forEach((wrap) => {
          if (wrap) wrap.style.transform = '';
        });
      }
    };

    const onEnterOrFocus = (index: number) => {
      pausedIndex = index;
      setHighlight(index);
      stopLoop();
    };

    const onLeaveOrBlur = () => {
      pausedIndex = null;
      setHighlight(null);
      startLoop();
    };

    const cleanupCardListeners: (() => void)[] = [];
    cardWrapRefs.current.forEach((wrap, idx) => {
      if (!wrap) return;
      const enter = () => onEnterOrFocus(idx);
      const leave = () => onLeaveOrBlur();
      const focusIn = () => onEnterOrFocus(idx);
      const focusOut = (e: FocusEvent) => {
        if (!wrap.contains(e.relatedTarget as Node | null)) {
          onLeaveOrBlur();
        }
      };

      wrap.addEventListener('pointerenter', enter);
      wrap.addEventListener('pointerleave', leave);
      wrap.addEventListener('focusin', focusIn);
      wrap.addEventListener('focusout', focusOut);

      cleanupCardListeners.push(() => {
        wrap.removeEventListener('pointerenter', enter);
        wrap.removeEventListener('pointerleave', leave);
        wrap.removeEventListener('focusin', focusIn);
        wrap.removeEventListener('focusout', focusOut);
      });
    });

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = entry.isIntersecting;
              if (isVisible) {
                layoutOrbit();
                startLoop();
              } else {
                stopLoop();
              }
            },
            { threshold: 0.08 }
          )
        : null;
    intersectionObserver?.observe(stage);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            syncMode();
          })
        : null;
    resizeObserver?.observe(stage);

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      if (reducedMotion) {
        stopLoop();
        layoutOrbit();
      } else {
        startLoop();
      }
    };

    syncMode();
    window.addEventListener('resize', syncMode, { passive: true });
    mediaQuery.addEventListener('change', handleMotionChange);

    return () => {
      stopLoop();
      cleanupCardListeners.forEach((fn) => fn());
      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener('resize', syncMode);
      mediaQuery.removeEventListener('change', handleMotionChange);
    };
  }, [items]);

  return (
    <div ref={stageRef} className="orbit-stage relative mx-auto w-full">
      {/* Desktop curved SVG cables */}
      <svg
        ref={svgRef}
        className="orbit-svg pointer-events-none absolute inset-0 z-[1] h-full w-full overflow-visible"
        aria-hidden="true"
        focusable="false"
      >
        {items.map((item, index) => (
          <g key={item.title}>
            <path
              ref={(el) => {
                cablePathRefs.current[index] = el;
              }}
              className="orbit-cable"
              fill="none"
              strokeLinecap="round"
            />
            <circle
              ref={(el) => {
                hubPlugRefs.current[index] = el;
              }}
              r="4.5"
              className="orbit-plug"
            />
            <circle
              ref={(el) => {
                cardPlugRefs.current[index] = el;
              }}
              r="4.5"
              className="orbit-plug"
            />
            <circle
              ref={(el) => {
                pulseRefs.current[index] = el;
              }}
              r="4"
              className="orbit-pulse"
              style={{ opacity: 0 }}
            />
          </g>
        ))}
      </svg>

      {/* Central Hub (Aveniq icon) */}
      <div
        ref={hubRef}
        className="orbit-hub z-[3] grid h-[92px] w-[92px] place-items-center rounded-[26px] border-2 border-beige/45 bg-deep-green shadow-[0_18px_38px_-16px_rgba(15,42,46,0.55)]"
        aria-hidden="true"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 128 128"
          width="68"
          height="68"
          className="block"
          aria-hidden="true"
          focusable="false"
        >
          <rect width="128" height="128" rx="24" fill="#173D32" />
          <g fill="none" stroke="#E8DCC4" strokeWidth="12" strokeLinecap="round">
            <path d="M32 98 56 36M72 48 96 98M42 76 82 70" />
          </g>
          <circle cx="64" cy="24" r="9" fill="#E8DCC4" />
        </svg>
      </div>

      {/* Orbiting cards (desktop) / vertical cable list (mobile) */}
      <ol className="orbit-list m-0 list-none p-0" aria-label={ariaLabel}>
        {items.map((item, index) => (
          <li
            key={item.title}
            ref={(el) => {
              cardWrapRefs.current[index] = el;
            }}
            className="orbit-card-wrap z-[2]"
          >
            <article
              tabIndex={0}
              className="orbit-card grid gap-1.5 rounded-[18px] border border-ink/14 bg-beige p-[18px] shadow-[0_12px_28px_-20px_rgba(15,42,46,0.38)] outline-none transition-[border-color,box-shadow,background-color] duration-250 ease-out focus-visible:border-deep-green focus-visible:ring-2 focus-visible:ring-deep-green focus-visible:ring-offset-2 motion-reduce:transition-none"
            >
              <h3 className="text-[1.02rem] leading-[1.28] text-ink">{item.title}</h3>
              <p className="text-[0.86rem] leading-[1.48] text-ink/72">{item.text}</p>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}
