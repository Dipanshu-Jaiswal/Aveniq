import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { preloadServiceRoute } from '../../lib/serviceRoutes';
import { engineeringLedger } from '../../constants/services';
import { useInViewport } from '../../hooks/useInViewport';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface ServiceGridProps {
  headingLevel?: 'h1' | 'h2';
}

function LedgerIcon({ number }: { number: string }) {
  switch (number) {
    case '01':
      // AI nodes
      return (
        <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none" aria-hidden="true">
          <path
            d="M8 14l6-6m-6 6l6 6m0-12l6 6m-6 6l6-6M8 14h12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeOpacity="0.65"
          />
          <circle cx="8" cy="14" r="2.6" fill="currentColor" className="ledger-node-1" />
          <circle cx="14" cy="8" r="2.6" fill="currentColor" className="ledger-node-2" />
          <circle cx="14" cy="20" r="2.6" fill="currentColor" className="ledger-node-3" />
          <circle cx="20" cy="14" r="2.6" fill="currentColor" className="ledger-node-2" />
        </svg>
      );
    case '02':
      // Product blocks
      return (
        <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none" aria-hidden="true">
          <rect x="4" y="13" width="9" height="9" rx="2" stroke="currentColor" strokeWidth="1.8" className="ledger-block-1" />
          <rect x="15" y="13" width="9" height="9" rx="2" stroke="currentColor" strokeWidth="1.8" className="ledger-block-2" />
          <rect x="9.5" y="5" width="9" height="9" rx="2" stroke="currentColor" strokeWidth="1.8" className="ledger-block-3" />
        </svg>
      );
    case '03':
      // Browser window
      return (
        <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none" aria-hidden="true">
          <rect x="3.5" y="5.5" width="21" height="17" rx="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M3.5 10.5h21" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="7" cy="8" r="1" fill="currentColor" />
          <circle cx="10.2" cy="8" r="1" fill="currentColor" />
          <path d="M8 15h8M8 18.5h12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className="ledger-browser-bar" />
        </svg>
      );
    case '04':
      // Cloud
      return (
        <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none" aria-hidden="true">
          <g className="ledger-cloud">
            <path
              d="M8.5 19.5h11a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 9.6 9.9a4.5 4.5 0 0 0-1.1 9.6Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path d="M14 14v5m0-5l-2 2m2-2l2 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );
    default:
      // Compass
      return (
        <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="9.5" stroke="currentColor" strokeWidth="1.8" />
          <g className="ledger-compass-needle">
            <path d="M17.8 10.2l-2.3 5.3-5.3 2.3 2.3-5.3 5.3-2.3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            <circle cx="14" cy="14" r="1.2" fill="currentColor" />
          </g>
        </svg>
      );
  }
}

export default function ServiceGrid({ headingLevel = 'h2' }: ServiceGridProps) {
  const Heading = headingLevel;
  const headingRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const headingInView = useInViewport(headingRef, { threshold: 0.2, once: true });
  const listInView = useInViewport(listRef, { threshold: 0.08, once: true });
  const [activeRow, setActiveRow] = useState<string | null>(null);

  const headingVisible = reducedMotion || headingInView;
  const rowsVisible = reducedMotion || listInView;
  const headingWords = ['What', 'we', 'build.'];

  return (
    <section id="services" className="py-[clamp(56px,8vw,96px)]" aria-labelledby="services-heading">
      <div className="site-container">
        <div ref={headingRef} className="mb-[clamp(28px,4vw,44px)] grid gap-3">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-ink/14 bg-sand/85 px-3 py-1.5 font-mono text-[0.76rem] font-medium uppercase tracking-[0.12em] text-deep-green before:h-1.5 before:w-1.5 before:rounded-full before:bg-teal before:shadow-[0_0_0_3px_rgba(15,107,102,0.16)] before:content-['']">
            THE ENGINEERING LEDGER
          </span>

          <Heading
            id="services-heading"
            className="flex flex-wrap gap-x-[0.28em] text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-[1.04] tracking-[-0.03em] text-ink"
          >
            {headingWords.map((word, index) => (
              <span key={word} className="inline-block overflow-hidden pb-1">
                <span
                  className={`inline-block transition-[opacity,transform] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                    headingVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                  }`}
                  style={{ transitionDelay: reducedMotion ? '0ms' : `${index * 90}ms` }}
                >
                  {word}
                </span>
              </span>
            ))}
          </Heading>
        </div>

        <ol ref={listRef} className="m-0 list-none p-0">
          {/* Top drawing divider */}
          <li aria-hidden="true" className="overflow-hidden">
            <span
              className={`block h-px w-full origin-left bg-ink/18 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:scale-x-100 motion-reduce:transition-none ${
                rowsVisible ? 'scale-x-100' : 'scale-x-0'
              }`}
            />
          </li>

          {engineeringLedger.map((item, index) => {
            const isActive = activeRow === item.number;
            const rowDelay = reducedMotion ? '0ms' : `${index * 90}ms`;

            return (
              <li
                key={item.number}
                className="relative"
              >
                {/* Stationary outer row wrapper — prevents hover shaking */}
                <div
                  className={`group/row relative overflow-hidden transition-[opacity,transform] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                    rowsVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                  }`}
                  style={{ transitionDelay: rowDelay }}
                  onTouchStart={() => setActiveRow((prev) => (prev === item.number ? null : item.number))}
                >
                  {/* Deep green fill sweeping left-to-right on hover or tap */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 origin-left bg-deep-green transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover/row:scale-x-100'
                    }`}
                  />

                  <div className="relative z-[1] grid grid-cols-1 gap-4 px-3 py-7 sm:px-5 min-[901px]:grid-cols-[96px_minmax(0,0.95fr)_minmax(0,1.25fr)_auto] min-[901px]:items-center min-[901px]:gap-7 min-[901px]:py-9">
                    {/* Large faded row number sharpening into view */}
                    <div className="flex items-center gap-4 min-[901px]:block">
                      <span
                        className={`block font-sans text-[clamp(2.2rem,4vw,3.3rem)] font-bold leading-none tracking-[-0.04em] transition-[opacity,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                          rowsVisible ? 'opacity-90' : 'opacity-20'
                        } ${
                          isActive
                            ? 'text-beige'
                            : 'text-deep-green/30 group-hover/row:text-beige'
                        }`}
                      >
                        {item.number}
                      </span>
                    </div>

                    <div className="grid gap-1.5">
                      <div
                        className={`flex items-center gap-2.5 transition-colors duration-300 ${
                          isActive
                            ? 'text-beige'
                            : 'text-teal group-hover/row:text-beige'
                        }`}
                      >
                        <LedgerIcon number={item.number} />
                        <span className="font-mono text-[0.76rem] font-medium uppercase tracking-[0.08em]">
                          {item.category}
                        </span>
                      </div>
                      <h3
                        className={`text-[clamp(1.25rem,2.1vw,1.6rem)] font-semibold leading-[1.22] tracking-[-0.02em] transition-colors duration-300 ${
                          isActive ? 'text-sand' : 'text-ink group-hover/row:text-sand'
                        }`}
                      >
                        {item.headline}
                      </h3>
                    </div>

                    <p
                      className={`max-w-[50ch] text-[0.96rem] leading-[1.6] transition-colors duration-300 ${
                        isActive ? 'text-sand/85' : 'text-ink/72 group-hover/row:text-sand/85'
                      }`}
                    >
                      {item.description}
                    </p>

                    <div className="pt-1 min-[901px]:justify-self-end min-[901px]:pt-0">
                      <Link
                        to={item.to}
                        onMouseEnter={() => preloadServiceRoute(item.to)}
                        onFocus={() => preloadServiceRoute(item.to)}
                        onTouchStart={() => preloadServiceRoute(item.to)}
                        className="group/cta inline-flex min-h-[44px] items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-teal"
                      >
                        <span
                          className={`inline-flex items-center gap-2 whitespace-nowrap font-sans text-[0.92rem] font-semibold transition-colors duration-300 ${
                            isActive ? 'text-beige' : 'text-deep-green group-hover/row:text-beige'
                          }`}
                        >
                          <span>{item.ctaLabel}</span>
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            aria-hidden="true"
                            className={`shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                              isActive
                                ? 'translate-x-2'
                                : 'group-hover/row:translate-x-1.5 group-hover/cta:translate-x-2.5'
                            }`}
                          >
                            <path
                              d="M5 12h14m-5-5 5 5-5 5"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Drawing divider line beneath each row */}
                <span
                  aria-hidden="true"
                  className={`block h-px w-full origin-left bg-ink/18 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:scale-x-100 motion-reduce:transition-none ${
                    rowsVisible ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  style={{ transitionDelay: reducedMotion ? '0ms' : `${index * 90 + 120}ms` }}
                />
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
