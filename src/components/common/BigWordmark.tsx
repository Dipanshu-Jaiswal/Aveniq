import { useEffect, useRef, useState } from 'react';
import { SCROLL_RESTORED_EVENT } from './ScrollRestoration';

interface BigWordmarkProps {
  word?: string;
  ariaLabel?: string;
  className?: string;
}

export default function BigWordmark({
  word = 'AVENIQ',
  ariaLabel = 'Aveniq',
  className = '',
}: BigWordmarkProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const letters = Array.from(word);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);

    const handleMotionChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    mq.addEventListener('change', handleMotionChange);

    if (mq.matches) {
      setRevealed(true);
      return () => mq.removeEventListener('change', handleMotionChange);
    }

    const node = sectionRef.current;
    if (!node) {
      return () => mq.removeEventListener('change', handleMotionChange);
    }

    const revealIfVisible = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        setRevealed(true);
        return true;
      }
      return false;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    const handleRestored = () => {
      if (revealIfVisible()) observer.disconnect();
    };

    observer.observe(node);
    window.addEventListener(SCROLL_RESTORED_EVENT, handleRestored);

    return () => {
      observer.disconnect();
      window.removeEventListener(SCROLL_RESTORED_EVENT, handleRestored);
      mq.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel}
      className={`w-full overflow-x-clip py-6 min-[721px]:py-12 ${className}`.trim()}
    >
      <div
        role="img"
        aria-label={ariaLabel}
        className="mx-auto flex w-[90%] items-end justify-center gap-0 font-sans font-bold leading-none tracking-[-0.01em] min-[721px]:w-[62%]"
        style={{ fontSize: 'clamp(4rem, 14vw, 13rem)' }}
      >
        {letters.map((letter, index) => (
          /* Outer stationary hit area with its own isolated named group */
          <span
            key={`${letter}-${index}`}
            aria-hidden="true"
            className="group/letter inline-block cursor-pointer select-none"
          >
            {/* Middle layer: scroll-in entrance transform (no delay leaked to hover) */}
            <span
              className={`inline-block transition-[opacity,transform] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                revealed ? 'translate-y-0 opacity-100' : 'translate-y-7 opacity-0'
              }`}
              style={{
                transitionDelay: reducedMotion ? '0ms' : `${index * 65}ms`,
              }}
            >
              {/* Inner layer: only this hovered letter lifts 14px and fades its overlay */}
              <span className="relative inline-block will-change-transform transition-transform duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] delay-0 group-hover/letter:-translate-y-[14px] motion-reduce:transition-none motion-reduce:group-hover/letter:translate-y-0">
                <span className="wordmark-base inline-block">{letter}</span>
                <span className="wordmark-overlay pointer-events-none absolute inset-0 inline-block opacity-0 transition-opacity duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] delay-0 group-hover/letter:opacity-100">
                  {letter}
                </span>
              </span>
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
