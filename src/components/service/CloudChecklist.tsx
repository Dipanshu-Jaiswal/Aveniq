import { useRef } from 'react';
import { useInViewport } from '../../hooks/useInViewport';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface CloudChecklistProps {
  items: string[];
}

export default function CloudChecklist({ items }: CloudChecklistProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInViewport(ref, { threshold: 0.16, once: true });
  const reducedMotion = usePrefersReducedMotion();
  const active = inView && !reducedMotion;

  return (
    <div ref={ref} className="grid gap-6">
      {/* Header shield that fills smoothly as the checklist animates */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="grid gap-2">
          <span className="font-mono text-[0.76rem] font-medium uppercase tracking-[0.12em] text-teal">
            Reliability &amp; security
          </span>
          <h2 id="cd-checklist-heading" className="text-[clamp(1.6rem,3vw,2.35rem)] font-bold tracking-[-0.025em] text-ink">
            Practical checklist for every production setup.
          </h2>
        </div>

        <svg viewBox="0 0 56 60" className="h-14 w-14 shrink-0" fill="none" aria-hidden="true">
          <defs>
            <clipPath id="cd-shield-clip">
              <path d="M28 5l20 7.5V27c0 12.2-8.5 21.4-20 25-11.5-3.6-20-12.8-20-25V12.5L28 5Z" />
            </clipPath>
          </defs>
          <path
            d="M28 5l20 7.5V27c0 12.2-8.5 21.4-20 25-11.5-3.6-20-12.8-20-25V12.5L28 5Z"
            fill="#E8DCC4"
            stroke="#173D32"
            strokeWidth="2.2"
          />
          <rect
            x="6"
            y="4"
            width="44"
            height="50"
            fill="#0F6B66"
            clipPath="url(#cd-shield-clip)"
            className={active ? 'cd-shield-fill' : ''}
            style={
              reducedMotion
                ? undefined
                : active
                  ? undefined
                  : { transform: 'translateY(0%)', opacity: 0.9 }
            }
          />
          <path
            d="M19 29.5l6.2 6.2L37.5 23.5"
            stroke="#F5EEDF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={active ? 'cd-shield-check' : ''}
          />
        </svg>
      </div>

      <ul className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 min-[721px]:grid-cols-2">
        {items.map((item, idx) => (
          <li
            key={item}
            className="flex items-start gap-3 rounded-[14px] border border-ink/10 bg-beige/65 px-4 py-3.5 text-[0.94rem] text-deep-green"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-teal"
            >
              <path
                d="M5 12.5l4.5 4.5L19 7.5"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={active ? 'cd-check-draw' : ''}
                style={{ animationDelay: active ? `${idx * 75}ms` : undefined }}
              />
            </svg>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
