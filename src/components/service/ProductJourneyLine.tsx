import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SCROLL_RESTORED_EVENT } from '../common/ScrollRestoration';
import type { ProductPoint } from '../../constants/productEngineering';

interface ProductJourneyLineProps {
  steps: ProductPoint[];
}

export default function ProductJourneyLine({ steps }: ProductJourneyLineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const lineFill = lineFillRef.current;
    if (!container || !lineFill) return;

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      if (reducedMotion) {
        lineFill.style.transform = 'scaleX(1)';
        dotRefs.current.forEach((dot) => dot?.classList.add('bg-teal', 'border-sand'));
        return;
      }

      const rect = container.getBoundingClientRect();
      const start = window.innerHeight * 0.85;
      const end = window.innerHeight * 0.3;
      const raw = (start - rect.top) / Math.max(1, start - end + rect.height * 0.35);
      const progress = Math.max(0, Math.min(1, raw));

      lineFill.style.transform = `scaleX(${progress.toFixed(4)})`;

      dotRefs.current.forEach((dot, idx) => {
        if (!dot) return;
        const threshold = steps.length > 1 ? idx / (steps.length - 1) : 0;
        const reached = progress >= threshold - 0.04;
        dot.classList.toggle('is-reached', reached);
      });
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
  }, [steps.length, reducedMotion]);

  return (
    <div ref={containerRef} className="relative pt-4">
      {/* Desktop horizontal track */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 right-6 top-[31px] hidden h-[3px] rounded-full bg-ink/14 min-[901px]:block"
      >
        <div
          ref={lineFillRef}
          className="h-full w-full origin-left rounded-full bg-teal will-change-transform motion-reduce:scale-x-100"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <ol className="relative z-[1] m-0 grid list-none grid-cols-1 gap-5 p-0 min-[901px]:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.title} className="grid content-start gap-4">
            <span
              ref={(el) => {
                dotRefs.current[index] = el;
              }}
              className="journey-dot grid h-8 w-8 place-items-center rounded-full border-2 border-ink/25 bg-sand font-mono text-[0.72rem] font-semibold text-deep-green transition-colors duration-300 [&.is-reached]:border-teal [&.is-reached]:bg-teal [&.is-reached]:text-sand"
            >
              {index + 1}
            </span>
            <article className="grid gap-2 rounded-[20px] border border-ink/14 bg-sand p-6 shadow-soft">
              <h3 className="text-deep-green">{step.title}</h3>
              <p className="text-[0.92rem] leading-[1.58] text-ink/72">{step.text}</p>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}
