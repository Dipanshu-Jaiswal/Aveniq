import { useRef } from 'react';
import { useInViewport } from '../../hooks/useInViewport';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function CloudHeroPipeline() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInViewport(ref, { threshold: 0.1 });
  const reducedMotion = usePrefersReducedMotion();
  const running = inView && !reducedMotion;

  return (
    <svg
      ref={ref}
      viewBox="0 0 640 36"
      fill="none"
      aria-hidden="true"
      className="mx-auto mt-1 h-9 w-full max-w-[540px]"
    >
      {/* Track */}
      <line
        x1="40"
        y1="18"
        x2="600"
        y2="18"
        stroke="#0F2A2E"
        strokeOpacity="0.16"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Drawing line with moving data pulses */}
      <line
        x1="40"
        y1="18"
        x2="600"
        y2="18"
        stroke="#0F6B66"
        strokeWidth="3"
        strokeLinecap="round"
        className={running ? 'cd-hero-pulse' : ''}
      />
      {[40, 180, 320, 460, 600].map((cx, i) => (
        <g key={cx}>
          <circle cx={cx} cy="18" r="7" fill="#F5EEDF" stroke="#173D32" strokeWidth="2" />
          <circle
            cx={cx}
            cy="18"
            r="3"
            fill="#0F6B66"
            className={running ? `cd-hero-node cd-hn-${i}` : ''}
          />
        </g>
      ))}
    </svg>
  );
}
