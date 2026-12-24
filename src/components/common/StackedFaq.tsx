import { useEffect, useRef, useState } from 'react';
import type { FaqItem } from '../../constants/content';
import { SCROLL_RESTORED_EVENT } from './ScrollRestoration';

interface StackedFaqProps {
  items: FaqItem[];
  ariaLabel?: string;
}

const BASE_TOP_PX = 104;
const STEP_OFFSET_PX = 20;
const MOBILE_BREAKPOINT_PX = 640;

export default function StackedFaq({
  items,
  ariaLabel = 'Frequently asked questions',
}: StackedFaqProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [usePlainList, setUsePlainList] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list || items.length === 0) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = mediaQuery.matches;
    let plainMode = false;
    let rafId: number | null = null;

    const resetCardStyles = () => {
      cardRefs.current.forEach((card) => {
        if (!card) return;
        card.style.transform = '';
        card.style.opacity = '';
      });
    };

    const checkShouldUsePlain = (): boolean => {
      if (reducedMotion || window.innerWidth <= MOBILE_BREAKPOINT_PX) {
        return true;
      }

      const maxStackTop = BASE_TOP_PX + (items.length - 1) * STEP_OFFSET_PX;
      const availableHeight = window.innerHeight - maxStackTop - 28;
      if (availableHeight <= 180) return true;

      for (const card of cardRefs.current) {
        if (card && card.offsetHeight > availableHeight) {
          return true;
        }
      }
      return false;
    };

    const updateTransforms = () => {
      if (plainMode) {
        resetCardStyles();
        return;
      }

      const count = items.length;
      const rects = itemRefs.current.slice(0, count).map((el) => el?.getBoundingClientRect() ?? null);

      for (let i = 0; i < count; i += 1) {
        const card = cardRefs.current[i];
        const rectI = rects[i];
        if (!card || !rectI) continue;

        const targetTopI = BASE_TOP_PX + i * STEP_OFFSET_PX;
        let coveredDepth = 0;

        for (let j = i + 1; j < count; j += 1) {
          const rectJ = rects[j];
          if (!rectJ) continue;
          const targetTopJ = BASE_TOP_PX + j * STEP_OFFSET_PX;
          const startOverlap = targetTopI + rectI.height;
          const span = Math.max(1, startOverlap - targetTopJ);
          const progress = (startOverlap - rectJ.top) / span;
          const clamped = Math.max(0, Math.min(1, progress));
          coveredDepth += clamped;
        }

        const scale = Math.max(0.86, 1 - coveredDepth * 0.045);
        const opacity = Math.max(0.58, 1 - coveredDepth * 0.12);

        card.style.transform = `scale(${scale.toFixed(4)})`;
        card.style.opacity = `${opacity.toFixed(4)}`;
      }
    };

    const syncModeAndTransforms = () => {
      const nextPlain = checkShouldUsePlain();
      plainMode = nextPlain;
      setUsePlainList((prev) => (prev === nextPlain ? prev : nextPlain));
      updateTransforms();
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        updateTransforms();
      });
    };

    const handleResize = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      syncModeAndTransforms();
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      syncModeAndTransforms();
    };

    syncModeAndTransforms();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            handleResize();
          })
        : null;
    resizeObserver?.observe(list);

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener(SCROLL_RESTORED_EVENT, handleResize);
    window.addEventListener('resize', handleResize, { passive: true });
    mediaQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener(SCROLL_RESTORED_EVENT, handleResize);
      window.removeEventListener('resize', handleResize);
      mediaQuery.removeEventListener('change', handleMotionChange);
      resizeObserver?.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [items]);

  return (
    <ol
      ref={listRef}
      className={`stacked-faq ${usePlainList ? 'is-plain' : ''}`}
      aria-label={ariaLabel}
    >
      {items.map((item, index) => (
        <li
          key={item.id}
          ref={(el) => {
            itemRefs.current[index] = el;
          }}
          className="stacked-faq-item"
          style={
            usePlainList
              ? undefined
              : {
                  top: `${BASE_TOP_PX + index * STEP_OFFSET_PX}px`,
                  zIndex: index + 1,
                }
          }
        >
          <article
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
            className="stacked-faq-card"
          >
            <div className="stacked-faq-meta">
              <span className="stacked-faq-count">
                {index + 1}/{items.length}
              </span>
            </div>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </article>
        </li>
      ))}
    </ol>
  );
}
