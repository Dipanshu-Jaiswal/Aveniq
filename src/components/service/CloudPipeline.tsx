import { useRef } from 'react';
import { useElementScrollProgress } from '../../hooks/useElementScrollProgress';
import { useInViewport } from '../../hooks/useInViewport';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import type { SimplePoint } from '../../constants/cloudDevops';

interface CloudPipelineProps {
  stages: SimplePoint[];
}

export default function CloudPipeline({ stages }: CloudPipelineProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const inView = useInViewport(wrapRef, { threshold: 0.08 });
  const scrollProgress = useElementScrollProgress(wrapRef);

  const progress = reducedMotion ? 1 : scrollProgress;
  const activeCount = reducedMotion
    ? stages.length
    : Math.max(1, Math.min(stages.length, Math.ceil(progress * stages.length * 1.15)));
  const running = inView && !reducedMotion;

  return (
    <div ref={wrapRef} className="grid gap-6">
      <div className="relative overflow-hidden rounded-[26px] border border-beige/20 bg-deep-green p-6 text-sand shadow-soft sm:p-8">
        <svg
          viewBox="0 0 900 32"
          aria-hidden="true"
          className="mb-5 hidden h-8 w-full min-[901px]:block"
          fill="none"
        >
          <line x1="90" y1="16" x2="810" y2="16" stroke="#E8DCC4" strokeOpacity="0.22" strokeWidth="3" strokeLinecap="round" />
          <line
            x1="90"
            y1="16"
            x2="810"
            y2="16"
            stroke="#E8DCC4"
            strokeWidth="3.5"
            strokeLinecap="round"
            className={running ? 'rag-flow-line' : ''}
          />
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
                    ? 'translate-y-0 border-beige/55 bg-ink/55 opacity-100'
                    : 'translate-y-1 border-beige/14 bg-ink/25 opacity-60'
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
