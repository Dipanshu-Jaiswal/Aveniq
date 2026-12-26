import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SCROLL_RESTORED_EVENT } from '../common/ScrollRestoration';
import type { SimplePoint } from '../../constants/cloudDevops';

interface CloudPipelineProps {
  stages: SimplePoint[];
}

export default function CloudPipeline({ stages }: CloudPipelineProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [activeCount, setActiveCount] = useState(1);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      if (reducedMotion) {
        setActiveCount(stages.length);
        return;
      }

      const rect = wrap.getBoundingClientRect();
      const start = window.innerHeight * 0.88;
      const span = Math.max(1, window.innerHeight * 0.55);
      const p = Math.max(0, Math.min(1, (start - rect.top) / span));
      const count = Math.max(1, Math.min(stages.length, Math.ceil(p * stages.length)));
      setActiveCount((prev) => (prev === count ? prev : count));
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
  }, [stages.length, reducedMotion]);

  return (
    <div ref={wrapRef} className="grid gap-6">
      {/* Animated data pulse connector bar (desktop) */}
      <div className="relative overflow-hidden rounded-[26px] border border-beige/20 bg-deep-green p-6 text-sand shadow-soft sm:p-8">
        <svg
          viewBox="0 0 900 32"
          aria-hidden="true"
          className="mb-5 hidden h-8 w-full min-[901px]:block"
          fill="none"
        >
          <line x1="90" y1="16" x2="810" y2="16" stroke="#E8DCC4" strokeOpacity="0.22" strokeWidth="3" strokeLinecap="round" />
          <line x1="90" y1="16" x2="810" y2="16" stroke="#E8DCC4" strokeWidth="3.5" strokeLinecap="round" className="rag-flow-line" />
          {stages.map((s, i) => {
            const x = 90 + i * 180;
            const lit = i < activeCount;
            return (
              <circle
                key={s.title}
                cx={x}
                cy="16"
                r="8"
                fill={lit ? '#E8DCC4' : '#173D32'}
                stroke="#E8DCC4"
                strokeWidth="2.5"
                style={{ transition: 'fill 300ms ease' }}
              />
            );
          })}
        </svg>

        <ol className="m-0 grid list-none grid-cols-1 gap-4 p-0 min-[901px]:grid-cols-5">
          {stages.map((stage, index) => {
            const lit = index < activeCount;
            return (
              <li
                key={stage.title}
                className={`flex flex-col gap-2 rounded-[18px] border p-5 transition-[background-color,border-color,opacity,transform] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  lit
                    ? 'border-beige/55 bg-ink/55 opacity-100'
                    : 'border-beige/14 bg-ink/25 opacity-55'
                }`}
              >
                <span className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.08em] text-beige">
                  0{index + 1}
                </span>
                <h3 className="text-[1.12rem] text-sand">{stage.title}</h3>
                <p className="text-[0.88rem] leading-[1.55] text-sand/76">{stage.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
