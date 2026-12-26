import { useRef } from 'react';
import { useInViewport } from '../../hooks/useInViewport';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import type { SimplePoint } from '../../constants/cloudDevops';

interface CloudProblemCardsProps {
  items: SimplePoint[];
}

export default function CloudProblemCards({ items }: CloudProblemCardsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInViewport(ref, { threshold: 0.18, once: true });
  const reducedMotion = usePrefersReducedMotion();
  const trigger = inView && !reducedMotion;

  return (
    <div ref={ref} className="grid grid-cols-1 gap-5 min-[761px]:grid-cols-3">
      {items.map((item, index) => (
        <article
          key={item.title}
          className={`flex h-full flex-col gap-3 rounded-[22px] border border-ink/14 border-t-[3px] border-t-deep-green bg-sand p-7 shadow-soft ${
            trigger ? 'cd-alert-shake' : ''
          }`}
          style={{ animationDelay: trigger ? `${index * 110}ms` : undefined }}
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-deep-green">{item.title}</h3>
            <span
              className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-teal/30 bg-teal/12 text-teal ${
                trigger ? 'cd-resolved-badge' : ''
              }`}
              style={{ animationDelay: trigger ? `${index * 110 + 420}ms` : undefined }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 18 18" className="h-4 w-4" fill="none">
                <path
                  d="M4 9.5l3 3 7-7"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={trigger ? 'cd-resolved-tick' : ''}
                  style={{ animationDelay: trigger ? `${index * 110 + 460}ms` : undefined }}
                />
              </svg>
            </span>
          </div>
          <p className="text-[0.94rem] leading-[1.6] text-ink/72">{item.text}</p>
        </article>
      ))}
    </div>
  );
}
