import { useEffect, useRef, useState, type ReactNode } from 'react';
import { SCROLL_RESTORED_EVENT } from './ScrollRestoration';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export default function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setInstant(true);
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const revealIfPastViewport = () => {
      const rect = node.getBoundingClientRect();
      // Reveal immediately (no fade delay/flicker) if element is already above or inside view.
      if (rect.top < window.innerHeight) {
        setInstant(true);
        setVisible(true);
        return true;
      }
      return false;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );

    const handleScrollRestored = () => {
      if (revealIfPastViewport()) {
        observer.disconnect();
      }
    };

    observer.observe(node);
    window.addEventListener(SCROLL_RESTORED_EVENT, handleScrollRestored);

    return () => {
      observer.disconnect();
      window.removeEventListener(SCROLL_RESTORED_EVENT, handleScrollRestored);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${instant ? 'is-instant' : ''} ${className}`.trim()}
      style={{ transitionDelay: instant ? '0ms' : `${delay}ms` }}
    >
      {children}
    </div>
  );
}
