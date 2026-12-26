import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useInViewport } from '../../hooks/useInViewport';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SCROLL_RESTORED_EVENT } from '../common/ScrollRestoration';
import type { ProductPoint } from '../../constants/productEngineering';

interface HandoverBoxProps {
  items: ProductPoint[];
  contactHref: string;
}

function DeliverableIcon({ index, active }: { index: number; active: boolean }) {
  const cls = active ? 'is-running' : '';

  if (index === 0) {
    // Scope checklist
    return (
      <svg viewBox="0 0 48 40" className="h-9 w-11 shrink-0" fill="none" aria-hidden="true">
        <rect x="6" y="3" width="36" height="34" rx="5" fill="#F5EEDF" stroke="#173D32" strokeWidth="1.8" />
        <path className={`hb-check hb-c1 ${cls}`} d="M12 13l2 2 4-4" stroke="#0F6B66" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 13h13" stroke="#0F2A2E" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
        <path className={`hb-check hb-c2 ${cls}`} d="M12 21l2 2 4-4" stroke="#0F6B66" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 21h11" stroke="#0F2A2E" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
        <path className={`hb-check hb-c3 ${cls}`} d="M12 29l2 2 4-4" stroke="#0F6B66" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 29h9" stroke="#0F2A2E" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (index === 1) {
    // Design frames
    return (
      <svg viewBox="0 0 48 40" className="h-9 w-11 shrink-0" fill="none" aria-hidden="true">
        <rect className={`hb-frame-back ${cls}`} x="5" y="7" width="24" height="22" rx="4" fill="#E8DCC4" stroke="#173D32" strokeWidth="1.6" />
        <rect className={`hb-frame-front ${cls}`} x="17" y="11" width="25" height="22" rx="4" fill="#F5EEDF" stroke="#0F6B66" strokeWidth="1.8" />
        <rect x="21" y="15" width="17" height="4" rx="1.5" fill="#173D32" />
        <rect x="21" y="22" width="7" height="7" rx="1.5" fill="#0F6B66" fillOpacity="0.7" />
        <rect x="31" y="22" width="7" height="7" rx="1.5" fill="#E8DCC4" stroke="#173D32" strokeWidth="1" />
      </svg>
    );
  }

  if (index === 2) {
    // Code brackets with blinking cursor
    return (
      <svg viewBox="0 0 48 40" className="h-9 w-11 shrink-0" fill="none" aria-hidden="true">
        <rect x="5" y="5" width="38" height="30" rx="5" fill="#173D32" />
        <path d="M16 14l-6 6 6 6" stroke="#E8DCC4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32 14l6 6-6 6" stroke="#E8DCC4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M26 13l-4 14" stroke="#0F6B66" strokeWidth="2.2" strokeLinecap="round" />
        <rect className={`hb-cursor ${cls}`} x="22" y="29" width="4" height="2" rx="1" fill="#E8DCC4" />
      </svg>
    );
  }

  if (index === 3) {
    // Document pages
    return (
      <svg viewBox="0 0 48 40" className="h-9 w-11 shrink-0" fill="none" aria-hidden="true">
        <rect x="13" y="4" width="26" height="30" rx="4" fill="#E8DCC4" stroke="#173D32" strokeOpacity="0.55" strokeWidth="1.5" />
        <rect x="8" y="8" width="26" height="28" rx="4" fill="#F5EEDF" stroke="#173D32" strokeWidth="1.8" />
        <path className={`hb-doc-line hb-d1 ${cls}`} d="M14 16h14" stroke="#0F6B66" strokeWidth="2" strokeLinecap="round" />
        <path className={`hb-doc-line hb-d2 ${cls}`} d="M14 22h12" stroke="#0F2A2E" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
        <path className={`hb-doc-line hb-d3 ${cls}`} d="M14 28h9" stroke="#0F2A2E" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  // Support shield
  return (
    <svg viewBox="0 0 48 40" className="h-9 w-11 shrink-0" fill="none" aria-hidden="true">
      <circle className={`hb-shield-ring ${cls}`} cx="24" cy="20" r="16" stroke="#0F6B66" strokeOpacity="0.35" strokeWidth="1.6" />
      <path
        d="M24 5l13 5v9.5c0 7.6-5.4 13.2-13 15.5-7.6-2.3-13-7.9-13-15.5V10l13-5Z"
        fill="#173D32"
        stroke="#0F6B66"
        strokeWidth="1.8"
      />
      <path d="M18.5 20l3.8 3.8 7.5-7.5" stroke="#E8DCC4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Smooth true elliptical arc offsets relative to box center (at reference desktop width 1180px)
const ARC_RX = 350;
const ARC_RY = 224;
const ARC_BASE_Y = 14;
const ARC_ANGLES = [
  Math.PI * 0.96,
  Math.PI * 0.72,
  Math.PI * 0.5,
  Math.PI * 0.28,
  Math.PI * 0.04,
];

const ARC_OFFSETS = ARC_ANGLES.map((angle) => ({
  x: Math.cos(angle) * ARC_RX,
  y: ARC_BASE_Y - Math.sin(angle) * ARC_RY,
}));

const ARC_SVG_W = 860;
const ARC_SVG_H = 380;
const ARC_CX = ARC_SVG_W / 2;
const ARC_CY = 265;

const ARC_PATH_D = `M ${(ARC_CX + ARC_OFFSETS[0].x).toFixed(1)} ${(
  ARC_CY + ARC_OFFSETS[0].y
).toFixed(1)} A ${ARC_RX} ${ARC_RY} 0 0 1 ${(ARC_CX + ARC_OFFSETS[4].x).toFixed(1)} ${(
  ARC_CY + ARC_OFFSETS[4].y
).toFixed(1)}`;

function clamp01(n: number) {
  return Math.max(0, Math.min(1, n));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export default function HandoverBox({ items, contactHref }: HandoverBoxProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const arcPathRef = useRef<SVGPathElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const inView = useInViewport(wrapperRef, { threshold: 0.04 });

  const [progress, setProgress] = useState(0);
  const [scaleFactor, setScaleFactor] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      const vw = window.innerWidth;
      setScaleFactor(Math.max(0.66, Math.min(1, vw / 1180)));
    };
    updateScale();
    window.addEventListener('resize', updateScale, { passive: true });
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    if (reducedMotion) {
      setProgress(1);
      return;
    }

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const rect = el.getBoundingClientRect();
      const isDesktop = window.innerWidth >= 960;
      if (isDesktop) {
        // Track sticky travel cleanly from top=0 to bottom=100dvh
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        const raw = -rect.top / scrollable;
        const clamped = clamp01(raw);
        setProgress((prev) => (Math.abs(prev - clamped) < 0.002 ? prev : clamped));
      } else {
        // Mobile: progress as the section enters & scrolls through viewport
        const start = window.innerHeight * 0.85;
        const span = Math.max(1, rect.height * 0.72);
        const raw = (start - rect.top) / span;
        const clamped = clamp01(raw);
        setProgress((prev) => (Math.abs(prev - clamped) < 0.002 ? prev : clamped));
      }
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
  }, [reducedMotion]);

  // Draw SVG arc line joining the settled cards
  const lineProgress = clamp01((progress - 0.24) / 0.56);
  useEffect(() => {
    const path = arcPathRef.current;
    if (!path) return;
    const total = path.getTotalLength();
    if (!total || !Number.isFinite(total)) return;
    path.style.strokeDasharray = `${total}`;
    path.style.strokeDashoffset = `${total * (1 - lineProgress)}`;
  }, [lineProgress]);

  // Reduced motion: simple clean grid + stamp + CTA
  if (reducedMotion) {
    return (
      <div className="grid gap-8">
        <div className="grid grid-cols-1 gap-4 min-[721px]:grid-cols-2 min-[1024px]:grid-cols-5">
          {items.map((item, index) => (
            <article
              key={item.title}
              className="flex h-full flex-col gap-3 rounded-[20px] border border-ink/14 bg-sand p-5 shadow-soft"
            >
              <div className="flex items-center justify-between gap-2">
                <DeliverableIcon index={index} active={false} />
                <span className="font-mono text-[0.74rem] font-medium uppercase tracking-[0.08em] text-teal">
                  0{index + 1}
                </span>
              </div>
              <h3 className="text-[1.08rem] text-deep-green">{item.title}</h3>
              <p className="text-[0.88rem] leading-[1.56] text-ink/72">{item.text}</p>
            </article>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-teal bg-sand px-5 py-2 font-mono text-[0.8rem] font-semibold uppercase tracking-[0.08em] text-deep-green shadow-soft">
            Ready to run and extend
          </span>
          <Link to={contactHref} className="group inline-flex min-h-[44px] rounded-full">
            <span className="inline-flex cursor-pointer items-center justify-center rounded-full bg-deep-green px-6 py-3 text-[0.92rem] font-semibold text-sand shadow-soft">
              Start your project
            </span>
          </Link>
        </div>
      </div>
    );
  }

  // Timeline choreography
  const lidOpen = easeOutCubic(clamp01(progress / 0.24));
  const lidAngle = -118 * lidOpen;
  const glowOpacity = easeOutCubic(clamp01((progress - 0.06) / 0.2));
  const boxDrop = 16 + lidOpen * 64; // Box settles gently lower on desktop to frame the arc above it

  // Per-card flight progress
  const cardStarts = [0.2, 0.32, 0.44, 0.56, 0.68];
  const cardProgresses = items.map((_, i) => {
    const start = cardStarts[i] ?? 0.68;
    return easeOutCubic(clamp01((progress - start) / 0.14));
  });

  // Newest card index currently highlighted
  let activeCardIndex = -1;
  for (let i = 0; i < cardProgresses.length; i++) {
    if (cardProgresses[i] > 0.15) activeCardIndex = i;
  }

  const stampP = easeOutCubic(clamp01((progress - 0.82) / 0.14));
  const loopsActive = inView;

  return (
    <div ref={wrapperRef} className="relative min-[960px]:h-[280vh]">
      {/* Desktop pinned 3D handover stage */}
      <div className="hidden min-[960px]:sticky min-[960px]:top-0 min-[960px]:flex min-[960px]:h-[100dvh] min-[960px]:flex-col min-[960px]:items-center min-[960px]:justify-center min-[960px]:overflow-x-clip">
        <div
          className="relative flex w-full max-w-[1120px] flex-col items-center"
          style={{ minHeight: '620px' }}
        >
          {/* Centered header inside the pinned view so user never loses context */}
          <div className="mb-2 text-center">
            <span className="font-mono text-[0.76rem] font-medium uppercase tracking-[0.12em] text-teal">
              What you receive
            </span>
            <h2 className="mt-1 text-[clamp(1.6rem,2.8vw,2.35rem)] font-bold tracking-[-0.025em] text-ink">
              Everything needed to run and extend your product.
            </h2>
          </div>

          {/* Stage anchor: center of the 3D box */}
          <div
            className="relative flex w-full flex-1 items-center justify-center"
            style={{ transform: `translate3d(0, ${boxDrop}px, 0)` }}
          >
            {/* Drawing arc connector SVG */}
            <svg
              className="pointer-events-none absolute left-1/2 top-1/2 z-0 overflow-visible"
              style={{
                width: `${ARC_SVG_W}px`,
                height: `${ARC_SVG_H}px`,
                transform: `translate(-50%, -265px) scale(${scaleFactor})`,
                transformOrigin: 'center 265px',
              }}
              viewBox={`0 0 ${ARC_SVG_W} ${ARC_SVG_H}`}
              fill="none"
              aria-hidden="true"
            >
              <path
                d={ARC_PATH_D}
                stroke="#0F2A2E"
                strokeOpacity="0.14"
                strokeWidth="2.5"
                strokeDasharray="6 8"
                strokeLinecap="round"
              />
              <path
                ref={arcPathRef}
                d={ARC_PATH_D}
                stroke="#0F6B66"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            {/* 3D Deep Green Handover Box */}
            <div
              className="relative z-10 select-none"
              style={{ perspective: '950px', width: '220px', height: '126px' }}
              aria-hidden="true"
            >
              {/* Soft light beam emerging from box when open */}
              <div
                className="pointer-events-none absolute -top-28 left-1/2 h-40 w-[260px] rounded-full blur-2xl"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(245,238,223,0.92) 0%, rgba(15,107,102,0.28) 52%, transparent 78%)',
                  opacity: glowOpacity,
                  transform: `translate3d(-50%, 0, 0) scale(${0.7 + glowOpacity * 0.45})`,
                }}
              />

              {/* Box cavity / interior */}
              <div
                className="relative h-full w-full rounded-[16px] border border-beige/25 bg-deep-green shadow-[0_28px_50px_-20px_rgba(15,42,46,0.48)]"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Warm interior opening lip */}
                <div
                  className="absolute inset-x-3 top-2 h-10 rounded-[10px] border border-beige/30"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(15,42,46,0.85) 0%, rgba(15,107,102,0.55) 100%)',
                    opacity: 0.35 + lidOpen * 0.65,
                  }}
                />

                {/* Front face accent & label */}
                <div className="absolute inset-x-0 bottom-0 flex h-[76px] flex-col items-center justify-center gap-1 rounded-b-[16px] border-t border-beige/20 bg-deep-green">
                  <span className="h-[2px] w-14 rounded-full bg-beige/45" />
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-beige/80">
                    Handover Kit
                  </span>
                </div>

                {/* 3D Hinged Lid */}
                <div
                  className="absolute inset-x-0 top-0 flex h-[62px] items-center justify-center rounded-t-[16px] border border-beige/30 bg-[#1c4b3d] shadow-[0_8px_18px_-8px_rgba(15,42,46,0.45)]"
                  style={{
                    transformOrigin: 'center top',
                    transform: `rotateX(${lidAngle.toFixed(1)}deg)`,
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'visible',
                  }}
                >
                  <span
                    className="font-display text-[1.15rem] font-bold tracking-[0.22em] text-beige"
                    style={{ opacity: Math.max(0.18, 1 - lidOpen * 0.85) }}
                  >
                    AVENIQ
                  </span>
                </div>
              </div>
            </div>

            {/* Flying Deliverable Cards settled in an arc */}
            <div className="pointer-events-none absolute inset-0 z-20">
              {items.map((item, index) => {
                const cp = cardProgresses[index] ?? 0;
                const target = ARC_OFFSETS[index] ?? { x: 0, y: -180 };
                const tx = target.x * scaleFactor * cp;
                const ty = (1 - cp) * 16 + target.y * scaleFactor * cp;
                const scale = 0.32 + cp * 0.68;
                const isHighlighted = index === activeCardIndex;

                return (
                  <article
                    key={item.title}
                    className={`pointer-events-auto absolute left-1/2 top-1/2 w-[198px] rounded-[20px] border p-4 shadow-soft transition-[border-color,background-color] duration-300 will-change-transform ${
                      isHighlighted
                        ? 'z-30 border-teal bg-sand shadow-[0_18px_36px_-18px_rgba(15,107,102,0.42)]'
                        : 'border-ink/14 bg-sand/95'
                    }`}
                    style={{
                      opacity: clamp01(cp * 1.45),
                      transform: `translate(-50%, -50%) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${(
                        scale * (isHighlighted ? 1.04 : 1)
                      ).toFixed(3)})`,
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <DeliverableIcon index={index} active={loopsActive && cp > 0.4} />
                      <span
                        className={`font-mono text-[0.7rem] font-semibold tracking-[0.08em] ${
                          isHighlighted ? 'text-teal' : 'text-ink/45'
                        }`}
                      >
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-[1rem] font-bold tracking-[-0.015em] text-deep-green">
                      {item.title}
                    </h3>
                    <p
                      className={`mt-1 text-[0.8rem] leading-[1.48] transition-opacity duration-300 ${
                        isHighlighted ? 'text-ink/85 opacity-100' : 'text-ink/68 opacity-90'
                      }`}
                    >
                      {item.text}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Stamp + CTA revealed at the end of the scroll */}
          <div
            className="relative z-30 flex items-center justify-center gap-4 pt-6 will-change-transform"
            style={{
              opacity: stampP,
              transform: `translate3d(0, ${(1 - stampP) * 18}px, 0) scale(${0.92 + stampP * 0.08})`,
            }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-teal bg-sand px-5 py-2.5 font-mono text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-deep-green shadow-soft">
              <svg viewBox="0 0 18 18" className="h-4 w-4 text-teal" fill="none" aria-hidden="true">
                <circle cx="9" cy="9" r="7.5" stroke="currentColor" strokeWidth="1.8" />
                <path d="M5.6 9.2l2.2 2.2 4.6-4.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Ready to run and extend
            </span>
            <Link
              to={contactHref}
              className="group inline-flex min-h-[44px] rounded-full"
            >
              <span className="inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-deep-green px-6 py-3 text-[0.9rem] font-semibold text-sand shadow-soft transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:bg-ink motion-reduce:transition-none">
                Start your project
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile layout: smaller 3D box on top, cards stacked cleanly below */}
      <div className="grid gap-6 min-[960px]:hidden">
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="font-mono text-[0.76rem] font-medium uppercase tracking-[0.12em] text-teal">
            What you receive
          </span>
          <h2 className="text-[clamp(1.5rem,6vw,2rem)] font-bold tracking-[-0.025em] text-ink">
            Everything needed to run and extend your product.
          </h2>
        </div>

        {/* Compact mobile 3D box */}
        <div className="flex justify-center py-4" style={{ perspective: '700px' }} aria-hidden="true">
          <div className="relative h-[88px] w-[164px] rounded-[14px] border border-beige/25 bg-deep-green shadow-soft">
            <div
              className="pointer-events-none absolute -top-14 left-1/2 h-24 w-44 -translate-x-1/2 rounded-full blur-xl"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(245,238,223,0.9) 0%, rgba(15,107,102,0.25) 55%, transparent 80%)',
                opacity: glowOpacity,
              }}
            />
            <div className="absolute inset-x-0 bottom-0 flex h-[50px] items-center justify-center rounded-b-[14px] border-t border-beige/20">
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-beige/80">
                Handover Kit
              </span>
            </div>
            <div
              className="absolute inset-x-0 top-0 flex h-[44px] items-center justify-center rounded-t-[14px] border border-beige/30 bg-[#1c4b3d]"
              style={{
                transformOrigin: 'center top',
                transform: `rotateX(${lidAngle.toFixed(1)}deg)`,
              }}
            >
              <span className="font-display text-[0.9rem] font-bold tracking-[0.2em] text-beige">
                AVENIQ
              </span>
            </div>
          </div>
        </div>

        {/* Vertical stack of deliverable cards */}
        <div className="grid grid-cols-1 gap-3.5">
          {items.map((item, index) => {
            const cp = cardProgresses[index] ?? 1;
            const isHighlighted = index === activeCardIndex;
            return (
              <article
                key={item.title}
                className={`flex items-start gap-4 rounded-[20px] border p-5 shadow-soft transition-[transform,opacity,border-color] duration-300 ${
                  isHighlighted ? 'border-teal bg-sand' : 'border-ink/14 bg-sand/90'
                }`}
                style={{
                  opacity: Math.max(0.35, cp),
                  transform: `translate3d(0, ${(1 - cp) * 14}px, 0)`,
                }}
              >
                <DeliverableIcon index={index} active={loopsActive && cp > 0.35} />
                <div className="grid gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[0.7rem] font-semibold tracking-[0.08em] text-teal">
                      0{index + 1}
                    </span>
                    <h3 className="text-[1.04rem] font-bold text-deep-green">{item.title}</h3>
                  </div>
                  <p className="text-[0.88rem] leading-[1.55] text-ink/75">{item.text}</p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Mobile stamp + CTA */}
        <div className="flex flex-col items-center gap-3 pt-2 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-teal bg-sand px-4 py-2 font-mono text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-deep-green shadow-soft">
            Ready to run and extend
          </span>
          <Link to={contactHref} className="group inline-flex min-h-[44px] rounded-full">
            <span className="inline-flex cursor-pointer items-center justify-center rounded-full bg-deep-green px-6 py-3 text-[0.92rem] font-semibold text-sand shadow-soft">
              Start your project
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
