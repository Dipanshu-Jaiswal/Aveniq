import { useEffect, useState, type RefObject } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';
import { SCROLL_RESTORED_EVENT } from '../components/common/ScrollRestoration';

export function useElementScrollProgress(ref: RefObject<HTMLElement | null>): number {
  const reducedMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState(reducedMotion ? 1 : 0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reducedMotion) {
      setProgress(1);
      return;
    }

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const rect = el.getBoundingClientRect();
      const anchor = window.innerHeight * 0.58;
      const span = Math.max(1, rect.height - window.innerHeight * 0.25);
      const raw = (anchor - rect.top) / span;
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress((prev) => (Math.abs(prev - clamped) < 0.002 ? prev : clamped));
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
  }, [ref, reducedMotion]);

  return progress;
}
