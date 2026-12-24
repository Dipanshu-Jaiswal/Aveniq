import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const STORAGE_PREFIX = 'aveniq:scroll:';
const RESTORE_EVENT = 'aveniq:scroll-restored';
const MAX_RESTORE_WAIT_MS = 1200;

function getStorageKey(pathname: string, search: string): string {
  return `${STORAGE_PREFIX}${pathname}${search}`;
}

function readSavedScroll(key: string): number | null {
  try {
    const raw = window.sessionStorage.getItem(key);
    if (raw === null) return null;
    const value = Number(raw);
    return Number.isFinite(value) && value >= 0 ? value : null;
  } catch {
    return null;
  }
}

function writeSavedScroll(key: string, y: number): void {
  try {
    window.sessionStorage.setItem(key, String(Math.max(0, Math.round(y))));
  } catch {
    // Ignore storage quota or privacy mode errors.
  }
}

function getDocumentNavigationType(): NavigationTimingType | null {
  try {
    const entries = window.performance.getEntriesByType('navigation');
    const navEntry = entries[0] as PerformanceNavigationTiming | undefined;
    return navEntry?.type ?? null;
  } catch {
    return null;
  }
}

function jumpToY(y: number): void {
  // Use instant scrolling so html { scroll-behavior: smooth } never causes visible jumps.
  window.scrollTo({ top: y, left: 0, behavior: 'instant' as ScrollBehavior });
}

function notifyRestored(): void {
  window.dispatchEvent(new Event(RESTORE_EVENT));
  window.dispatchEvent(new Event('scroll'));
}

export default function ScrollRestoration() {
  const { pathname, search, hash } = useLocation();
  const navigationType = useNavigationType();
  const routeKey = getStorageKey(pathname, search);

  const isFirstRenderRef = useRef(true);
  const restoringRef = useRef(false);
  const activeKeyRef = useRef(routeKey);

  activeKeyRef.current = routeKey;

  useIsomorphicLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  // Save scroll position for the active route without clobbering during restore.
  useEffect(() => {
    let rafId: number | null = null;

    const persistNow = () => {
      if (restoringRef.current) return;
      writeSavedScroll(activeKeyRef.current, window.scrollY);
    };

    const handleScroll = () => {
      if (restoringRef.current) return;
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        persistNow();
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pagehide', persistNow);
    window.addEventListener('beforeunload', persistNow);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pagehide', persistNow);
      window.removeEventListener('beforeunload', persistNow);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  // Restore scroll position on reload / back-forward, or reset to top on new link clicks.
  useIsomorphicLayoutEffect(() => {
    const isInitialMount = isFirstRenderRef.current;
    isFirstRenderRef.current = false;

    const navTimingType = isInitialMount ? getDocumentNavigationType() : null;
    const shouldRestore = isInitialMount
      ? navTimingType === 'reload' || navTimingType === 'back_forward'
      : navigationType === 'POP';

    const savedY = shouldRestore ? readSavedScroll(routeKey) : null;

    let cancelled = false;
    let rafId: number | null = null;
    let resizeObserver: ResizeObserver | null = null;

    const finish = () => {
      restoringRef.current = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      resizeObserver?.disconnect();
      resizeObserver = null;
      notifyRestored();
    };

    // Case 1: Restore saved scroll position once page height is ready.
    if (shouldRestore && savedY !== null) {
      restoringRef.current = true;
      const startTime = performance.now();

      const tryRestore = () => {
        if (cancelled) return;
        const maxScrollable = Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight
        );

        if (maxScrollable >= savedY || performance.now() - startTime >= MAX_RESTORE_WAIT_MS) {
          jumpToY(Math.min(savedY, maxScrollable));
          finish();
          return;
        }

        rafId = window.requestAnimationFrame(tryRestore);
      };

      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(() => {
          if (cancelled || !restoringRef.current) return;
          const maxScrollable = Math.max(
            0,
            document.documentElement.scrollHeight - window.innerHeight
          );
          if (maxScrollable >= savedY) {
            jumpToY(savedY);
            finish();
          }
        });
        resizeObserver.observe(document.documentElement);
      }

      tryRestore();

      return () => {
        cancelled = true;
        restoringRef.current = false;
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
        }
        resizeObserver?.disconnect();
      };
    }

    // Case 2: Hash navigation on a link click or fresh load.
    if (hash) {
      const targetId = hash.slice(1);
      const scrollToHash = () => {
        if (cancelled) return;
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
          notifyRestored();
        }
      };

      scrollToHash();
      rafId = window.requestAnimationFrame(scrollToHash);

      return () => {
        cancelled = true;
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
        }
      };
    }

    // Case 3: New page link click or first visit -> start cleanly at the top.
    restoringRef.current = false;
    jumpToY(0);
    writeSavedScroll(routeKey, 0);
    notifyRestored();

    return () => {
      cancelled = true;
    };
  }, [routeKey, hash, navigationType]);

  return null;
}

export { RESTORE_EVENT as SCROLL_RESTORED_EVENT };
