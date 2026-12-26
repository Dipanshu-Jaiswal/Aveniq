import { useRef } from 'react';
import { useInViewport } from '../../hooks/useInViewport';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import type { SimplePoint } from '../../constants/cloudDevops';

interface CloudServicesGridProps {
  items: SimplePoint[];
}

function ServiceIcon({ index, running }: { index: number; running: boolean }) {
  const cls = running ? 'is-running' : '';

  if (index === 0) {
    // Cloud setup
    return (
      <svg viewBox="0 0 32 32" className="h-8 w-8 text-teal" fill="none" aria-hidden="true">
        <path
          d="M9 22h14.5a4.5 4.5 0 0 0 .9-8.9A6.5 6.5 0 0 0 11.8 11 4.5 4.5 0 0 0 9 22Z"
          stroke="currentColor"
          strokeWidth="2"
          fill="#E8DCC4"
          fillOpacity="0.6"
          className={`cd-svc-float ${cls}`}
        />
      </svg>
    );
  }
  if (index === 1) {
    // CI/CD pipelines
    return (
      <svg viewBox="0 0 32 32" className="h-8 w-8 text-teal" fill="none" aria-hidden="true">
        <circle cx="7" cy="16" r="3" fill="#173D32" />
        <circle cx="16" cy="16" r="3" fill="currentColor" />
        <circle cx="25" cy="16" r="3" fill="#173D32" />
        <path
          d="M10 16h3M19 16h3"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          className={`cd-svc-pulse ${cls}`}
        />
      </svg>
    );
  }
  if (index === 2) {
    // Containers
    return (
      <svg viewBox="0 0 32 32" className="h-8 w-8 text-teal" fill="none" aria-hidden="true">
        <rect x="6" y="10" width="9" height="9" rx="2" stroke="#173D32" strokeWidth="1.8" fill="#E8DCC4" className={`cd-svc-float ${cls}`} />
        <rect x="17" y="10" width="9" height="9" rx="2" stroke="currentColor" strokeWidth="1.8" fill="#F5EEDF" className={`cd-svc-float-delay ${cls}`} />
        <path d="M4 22h24" stroke="#173D32" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (index === 3) {
    // Monitoring
    return (
      <svg viewBox="0 0 32 32" className="h-8 w-8 text-teal" fill="none" aria-hidden="true">
        <rect x="4" y="6" width="24" height="20" rx="4" stroke="#173D32" strokeWidth="1.8" fill="#E8DCC4" fillOpacity="0.45" />
        <path
          d="M8 17h4l2.5-5 3.5 9 2.5-4H24"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`cd-svc-wave ${cls}`}
        />
      </svg>
    );
  }
  // Backups
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8 text-teal" fill="none" aria-hidden="true">
      <ellipse cx="16" cy="9" rx="9" ry="3.5" stroke="#173D32" strokeWidth="1.8" fill="#E8DCC4" />
      <path d="M7 9v7c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5V9" stroke="#173D32" strokeWidth="1.8" />
      <path d="M7 16v7c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5v-7" stroke="currentColor" strokeWidth="1.8" className={`cd-svc-pulse ${cls}`} />
    </svg>
  );
}

export default function CloudServicesGrid({ items }: CloudServicesGridProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInViewport(ref, { threshold: 0.12 });
  const inViewOnce = useInViewport(ref, { threshold: 0.12, once: true });
  const reducedMotion = usePrefersReducedMotion();
  const flipTrigger = inViewOnce && !reducedMotion;
  const loopRunning = inView && !reducedMotion;

  return (
    <div
      ref={ref}
      className="mb-14 grid grid-cols-1 gap-4 min-[721px]:grid-cols-2 min-[1024px]:grid-cols-5"
      style={{ perspective: '1000px' }}
    >
      {items.map((item, index) => (
        <article
          key={item.title}
          className={`flex h-full flex-col gap-3 rounded-[20px] border border-ink/14 bg-sand p-5 shadow-soft ${
            flipTrigger ? 'cd-card-flip' : ''
          }`}
          style={{ animationDelay: flipTrigger ? `${index * 80}ms` : undefined }}
        >
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-deep-green/12 bg-beige/55">
            <ServiceIcon index={index} running={loopRunning} />
          </span>
          <h3 className="text-[1.08rem] text-deep-green">{item.title}</h3>
          <p className="text-[0.88rem] leading-[1.56] text-ink/72">{item.text}</p>
        </article>
      ))}
    </div>
  );
}
