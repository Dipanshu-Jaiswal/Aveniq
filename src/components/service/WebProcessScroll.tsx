import { useRef } from 'react';
import { useElementScrollProgress } from '../../hooks/useElementScrollProgress';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import type { SimplePoint } from '../../constants/webPlatforms';

interface WebProcessScrollProps {
  steps: SimplePoint[];
}

function ProcessVisualSvg({ index }: { index: number }) {
  if (index === 0) {
    // Step 1: Structure — notes and a sitemap appearing
    return (
      <svg viewBox="0 0 360 240" className="h-auto w-full max-w-[360px]" fill="none" aria-hidden="true">
        {/* Note card on left */}
        <rect x="24" y="34" width="108" height="172" rx="14" fill="#F5EEDF" stroke="#173D32" strokeWidth="2" />
        <line x1="42" y1="64" x2="108" y2="64" stroke="#173D32" strokeWidth="3" strokeLinecap="round" className="wp-note-1" />
        <line x1="42" y1="90" x2="112" y2="90" stroke="#0F6B66" strokeWidth="2.4" strokeLinecap="round" className="wp-note-2" />
        <line x1="42" y1="114" x2="100" y2="114" stroke="#173D32" strokeOpacity="0.45" strokeWidth="2.4" strokeLinecap="round" className="wp-note-3" />
        <line x1="42" y1="138" x2="110" y2="138" stroke="#173D32" strokeOpacity="0.45" strokeWidth="2.4" strokeLinecap="round" className="wp-note-4" />
        <rect x="42" y="160" width="52" height="22" rx="11" fill="#0F6B66" />
        {/* Sitemap tree on right */}
        <path d="M248 64V94M248 94H188V118M248 94H248V118M248 94H308V118" stroke="#173D32" strokeOpacity="0.35" strokeWidth="2.2" strokeLinecap="round" />
        <rect x="210" y="36" width="76" height="32" rx="9" fill="#173D32" className="wp-node-1" />
        <text x="248" y="56" textAnchor="middle" fill="#F5EEDF" fontSize="11" fontFamily="JetBrains Mono, monospace">Home</text>
        <rect x="158" y="118" width="60" height="30" rx="8" fill="#0F6B66" className="wp-node-2" />
        <rect x="220" y="118" width="56" height="30" rx="8" fill="#E8DCC4" stroke="#173D32" strokeWidth="1.8" className="wp-node-3" />
        <rect x="278" y="118" width="60" height="30" rx="8" fill="#E8DCC4" stroke="#173D32" strokeWidth="1.8" className="wp-node-4" />
        <rect x="196" y="168" width="104" height="30" rx="8" fill="#F5EEDF" stroke="#0F6B66" strokeWidth="1.8" strokeDasharray="4 4" />
        <text x="248" y="187" textAnchor="middle" fill="#0F6B66" fontSize="10" fontFamily="JetBrains Mono, monospace">Contact Flow</text>
      </svg>
    );
  }

  if (index === 1) {
    // Step 2: Design — wireframe drawing itself
    return (
      <svg viewBox="0 0 360 240" className="h-auto w-full max-w-[360px]" fill="none" aria-hidden="true">
        <rect x="34" y="28" width="292" height="184" rx="16" fill="#F5EEDF" stroke="#173D32" strokeWidth="2.2" className="wp-wire-rect" />
        <line x1="34" y1="60" x2="326" y2="60" stroke="#173D32" strokeOpacity="0.35" strokeWidth="2" />
        <circle cx="56" cy="44" r="4" fill="#173D32" fillOpacity="0.5" />
        <circle cx="70" cy="44" r="4" fill="#0F6B66" />
        <rect x="54" y="76" width="252" height="44" rx="9" stroke="#0F6B66" strokeWidth="2.2" className="wp-wire-hero" />
        <rect x="54" y="134" width="76" height="58" rx="9" stroke="#173D32" strokeWidth="2" className="wp-wire-c1" />
        <rect x="142" y="134" width="76" height="58" rx="9" stroke="#173D32" strokeWidth="2" className="wp-wire-c2" />
        <rect x="230" y="134" width="76" height="58" rx="9" stroke="#173D32" strokeWidth="2" className="wp-wire-c3" />
      </svg>
    );
  }

  if (index === 2) {
    // Step 3: Build — code typing while the page builds
    return (
      <svg viewBox="0 0 360 240" className="h-auto w-full max-w-[360px]" fill="none" aria-hidden="true">
        {/* Code editor panel */}
        <rect x="22" y="34" width="148" height="172" rx="14" fill="#0F2A2E" />
        <line x1="40" y1="68" x2="122" y2="68" stroke="#E8DCC4" strokeWidth="3" strokeLinecap="round" className="wp-code-1" />
        <line x1="48" y1="92" x2="146" y2="92" stroke="#0F6B66" strokeWidth="3" strokeLinecap="round" className="wp-code-2" />
        <line x1="48" y1="116" x2="132" y2="116" stroke="#E8DCC4" strokeOpacity="0.7" strokeWidth="3" strokeLinecap="round" className="wp-code-3" />
        <line x1="40" y1="140" x2="114" y2="140" stroke="#E8DCC4" strokeWidth="3" strokeLinecap="round" className="wp-code-4" />
        <line x1="48" y1="164" x2="96" y2="164" stroke="#0F6B66" strokeWidth="3" strokeLinecap="round" />
        {/* Building preview panel */}
        <rect x="190" y="34" width="148" height="172" rx="14" fill="#F5EEDF" stroke="#173D32" strokeWidth="2" />
        <rect x="206" y="52" width="116" height="44" rx="8" fill="#173D32" className="wp-build-b1" />
        <rect x="206" y="108" width="54" height="42" rx="8" fill="#0F6B66" className="wp-build-b2" />
        <rect x="268" y="108" width="54" height="42" rx="8" fill="#E8DCC4" stroke="#173D32" strokeWidth="1.5" className="wp-build-b3" />
        <rect x="206" y="162" width="116" height="28" rx="8" fill="#E8DCC4" className="wp-build-b4" />
      </svg>
    );
  }

  // Step 4: Launch — rocket launch and a "Live" badge
  return (
    <svg viewBox="0 0 360 240" className="h-auto w-full max-w-[360px]" fill="none" aria-hidden="true">
      <rect x="34" y="28" width="292" height="184" rx="18" fill="#173D32" />
      {/* Launch path */}
      <path d="M180 184V72" stroke="#E8DCC4" strokeOpacity="0.24" strokeWidth="2.5" strokeDasharray="5 6" />
      {/* Rocket */}
      <g className="wp-launch-rocket">
        <path d="M180 128l-9 22h18l-9-22Z" fill="#0F6B66" className="scene-flame" style={{ transformOrigin: '180px 128px' }} />
        <path d="M180 56c16 16 21 36 21 58v16h-42v-16c0-22 5-42 21-58Z" fill="#F5EEDF" />
        <circle cx="180" cy="96" r="10" fill="#173D32" stroke="#0F6B66" strokeWidth="3" />
        <path d="M159 108l-16 18h16M201 108l16 18h-16" fill="#E8DCC4" />
      </g>
      {/* Live badge */}
      <g transform="translate(226, 46)">
        <rect width="78" height="30" rx="15" fill="#E8DCC4" />
        <circle cx="19" cy="15" r="4.5" fill="#0F6B66" />
        <text x="45" y="19.5" textAnchor="middle" fill="#0F2A2E" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          LIVE
        </text>
      </g>
    </svg>
  );
}

export default function WebProcessScroll({ steps }: WebProcessScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const progress = useElementScrollProgress(containerRef);

  const activeIndex = reducedMotion
    ? steps.length - 1
    : Math.min(steps.length - 1, Math.floor(progress * steps.length + 0.05));

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-1 items-start gap-10 min-[901px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] min-[901px]:gap-14"
    >
      {/* Left column: vertical progress line + numbered steps */}
      <div className="relative pl-10">
        {/* Track */}
        <div
          aria-hidden="true"
          className="absolute bottom-6 left-[15px] top-6 w-[3px] rounded-full bg-ink/15"
        >
          <div
            className="h-full w-full origin-top rounded-full bg-teal will-change-transform motion-reduce:scale-y-100"
            style={{ transform: `scaleY(${reducedMotion ? 1 : progress.toFixed(4)})` }}
          />
        </div>

        <ol className="m-0 grid list-none gap-6 p-0 min-[901px]:gap-10">
          {steps.map((step, index) => {
            const isActive = reducedMotion || index === activeIndex;
            const isReached = reducedMotion || index <= activeIndex;

            return (
              <li key={step.title} className="relative">
                {/* Step dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-10 top-6 grid h-8 w-8 place-items-center rounded-full border-2 font-mono text-[0.74rem] font-semibold transition-[background-color,border-color,color] duration-300 motion-reduce:transition-none ${
                    isReached
                      ? 'border-teal bg-teal text-sand'
                      : 'border-ink/25 bg-sand text-deep-green'
                  }`}
                >
                  {index + 1}
                </span>

                <article
                  className={`grid gap-2.5 rounded-[22px] border p-6 transition-[opacity,transform,border-color,box-shadow] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-x-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                    isActive
                      ? 'translate-x-0 border-teal/55 bg-sand opacity-100 shadow-soft'
                      : 'border-ink/14 bg-sand/75 opacity-60 min-[901px]:translate-x-2'
                  }`}
                >
                  <span className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.08em] text-teal">
                    Step 0{index + 1}
                  </span>
                  <h3 className="text-[1.3rem] text-deep-green">{step.title}</h3>
                  <p className="text-[0.95rem] leading-[1.6] text-ink/75">{step.text}</p>

                  {/* Mobile inline visual directly beneath step text */}
                  <div className="mt-3 grid place-items-center overflow-hidden rounded-[16px] border border-ink/10 bg-beige/60 p-4 min-[901px]:hidden">
                    <ProcessVisualSvg index={index} />
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Right column: sticky crossfading visual panel (desktop) */}
      <div className="hidden min-[901px]:sticky min-[901px]:top-[112px] min-[901px]:block">
        <div className="grid overflow-hidden rounded-[28px] border border-ink/14 bg-sand p-8 shadow-soft">
          {steps.map((step, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={step.title}
                aria-hidden={!isActive}
                className={`col-start-1 row-start-1 grid justify-items-center gap-4 transition-[opacity,transform] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  isActive ? 'scale-100 opacity-100' : 'pointer-events-none scale-[0.96] opacity-0'
                }`}
              >
                <div className="grid w-full place-items-center rounded-[20px] border border-ink/10 bg-beige/55 p-6">
                  <ProcessVisualSvg index={index} />
                </div>
                <div className="text-center">
                  <span className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-teal">
                    0{index + 1} · {step.title}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
