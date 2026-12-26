import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SCROLL_RESTORED_EVENT } from '../common/ScrollRestoration';

export default function BrowserAssembly() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);
  const col3Ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const pieces = [
      { el: navRef.current, start: 0.0, end: 0.3, from: 'translate3d(0, -18px, 0)' },
      { el: heroRef.current, start: 0.12, end: 0.5, from: 'scale(0.92) translate3d(0, 14px, 0)' },
      { el: col1Ref.current, start: 0.3, end: 0.68, from: 'translate3d(-18px, 22px, 0)' },
      { el: col2Ref.current, start: 0.4, end: 0.78, from: 'translate3d(0, 26px, 0)' },
      { el: col3Ref.current, start: 0.5, end: 0.88, from: 'translate3d(18px, 22px, 0)' },
    ];

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      if (reducedMotion) {
        pieces.forEach(({ el }) => {
          if (!el) return;
          el.style.opacity = '1';
          el.style.transform = 'none';
        });
        return;
      }

      const rect = wrap.getBoundingClientRect();
      const total = window.innerHeight * 0.75;
      const raw = (window.innerHeight * 0.9 - rect.top) / Math.max(1, total);
      const p = Math.max(0, Math.min(1, raw));

      pieces.forEach(({ el, start, end, from }) => {
        if (!el) return;
        const local = Math.max(0, Math.min(1, (p - start) / (end - start)));
        const eased = 1 - Math.pow(1 - local, 3);
        el.style.opacity = eased.toFixed(3);
        el.style.transform = local >= 0.99 ? 'none' : from;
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
  }, [reducedMotion]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="mx-auto w-full max-w-[820px] overflow-hidden rounded-[22px] border border-deep-green/20 bg-sand shadow-soft"
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-ink/12 bg-beige/65 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-deep-green/30" />
        <span className="h-2.5 w-2.5 rounded-full bg-deep-green/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-teal/60" />
        <span className="ml-3 h-5 flex-1 max-w-[240px] rounded-full bg-sand/85 border border-ink/10" />
      </div>

      {/* Assembling layout canvas */}
      <div className="grid gap-4 p-5 sm:p-7">
        <div
          ref={navRef}
          className="flex items-center justify-between rounded-[12px] border border-ink/10 bg-beige/55 px-4 py-3 transition-[transform,opacity] duration-300 ease-out will-change-transform motion-reduce:transition-none"
        >
          <span className="h-3.5 w-20 rounded-full bg-deep-green" />
          <div className="hidden gap-3 sm:flex">
            <span className="h-2.5 w-10 rounded-full bg-ink/25" />
            <span className="h-2.5 w-10 rounded-full bg-ink/25" />
            <span className="h-2.5 w-10 rounded-full bg-ink/25" />
          </div>
          <span className="h-6 w-20 rounded-full bg-teal" />
        </div>

        <div
          ref={heroRef}
          className="grid gap-3 rounded-[16px] bg-deep-green p-6 text-sand transition-[transform,opacity] duration-300 ease-out will-change-transform motion-reduce:transition-none"
        >
          <span className="h-3 w-24 rounded-full bg-beige/40" />
          <span className="h-6 w-4/5 rounded-full bg-beige/90" />
          <span className="h-3.5 w-3/5 rounded-full bg-sand/45" />
          <span className="mt-1 h-8 w-28 rounded-full bg-beige" />
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
          <div
            ref={col1Ref}
            className="grid gap-2.5 rounded-[14px] border border-ink/12 bg-beige/55 p-4 transition-[transform,opacity] duration-300 ease-out will-change-transform motion-reduce:transition-none"
          >
            <span className="h-8 w-8 rounded-[9px] bg-teal/15 border border-teal/30" />
            <span className="h-3 w-3/4 rounded-full bg-deep-green/70" />
            <span className="h-2.5 w-full rounded-full bg-ink/20" />
            <span className="h-2.5 w-2/3 rounded-full bg-ink/20" />
          </div>
          <div
            ref={col2Ref}
            className="grid gap-2.5 rounded-[14px] border border-ink/12 bg-beige/55 p-4 transition-[transform,opacity] duration-300 ease-out will-change-transform motion-reduce:transition-none"
          >
            <span className="h-8 w-8 rounded-[9px] bg-deep-green/15 border border-deep-green/25" />
            <span className="h-3 w-2/3 rounded-full bg-deep-green/70" />
            <span className="h-2.5 w-full rounded-full bg-ink/20" />
            <span className="h-2.5 w-4/5 rounded-full bg-ink/20" />
          </div>
          <div
            ref={col3Ref}
            className="grid gap-2.5 rounded-[14px] border border-ink/12 bg-beige/55 p-4 transition-[transform,opacity] duration-300 ease-out will-change-transform motion-reduce:transition-none"
          >
            <span className="h-8 w-8 rounded-[9px] bg-teal/15 border border-teal/30" />
            <span className="h-3 w-3/5 rounded-full bg-deep-green/70" />
            <span className="h-2.5 w-full rounded-full bg-ink/20" />
            <span className="h-2.5 w-1/2 rounded-full bg-ink/20" />
          </div>
        </div>
      </div>
    </div>
  );
}
