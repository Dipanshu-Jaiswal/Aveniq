import { useRef } from 'react';
import { useInViewport } from '../../hooks/useInViewport';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface TechMarqueeProps {
  items: string[];
}

export default function TechMarquee({ items }: TechMarqueeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInViewport(ref, { threshold: 0.05 });
  const reducedMotion = usePrefersReducedMotion();
  const running = inView && !reducedMotion;

  const half = Math.ceil(items.length / 2);
  const rowA = items.slice(0, half);
  const rowB = items.slice(half);

  if (reducedMotion) {
    return (
      <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
        {items.map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-deep-green/20 bg-beige px-4 py-2 font-mono text-[0.8rem] font-medium text-deep-green"
          >
            {tech}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div ref={ref} className="grid gap-3 overflow-hidden" aria-label="Technologies and practices">
      {/* Row 1: moves left, pauses on hover */}
      <div className="group flex overflow-hidden">
        <div
          className={`flex shrink-0 items-center gap-3 pr-3 ${
            running ? 'cd-marquee-left' : ''
          } group-hover:[animation-play-state:paused]`}
        >
          {[...rowA, ...rowA, ...rowA].map((tech, idx) => (
            <span
              key={`a-${tech}-${idx}`}
              className="whitespace-nowrap rounded-full border border-deep-green/20 bg-beige px-4 py-2 font-mono text-[0.8rem] font-medium text-deep-green"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Row 2: moves right, pauses on hover */}
      <div className="group flex overflow-hidden">
        <div
          className={`flex shrink-0 items-center gap-3 pr-3 ${
            running ? 'cd-marquee-right' : ''
          } group-hover:[animation-play-state:paused]`}
        >
          {[...rowB, ...rowB, ...rowB].map((tech, idx) => (
            <span
              key={`b-${tech}-${idx}`}
              className="whitespace-nowrap rounded-full border border-teal/25 bg-sand px-4 py-2 font-mono text-[0.8rem] font-medium text-deep-green shadow-soft"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
