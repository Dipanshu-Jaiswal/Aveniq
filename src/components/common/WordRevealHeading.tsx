import { useRef } from 'react';
import { useInViewport } from '../../hooks/useInViewport';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface WordRevealHeadingProps {
  text: string;
  as?: 'h1' | 'h2';
  id?: string;
  className?: string;
}

export default function WordRevealHeading({
  text,
  as = 'h2',
  id,
  className = '',
}: WordRevealHeadingProps) {
  const Heading = as;
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInViewport(ref, { threshold: 0.15, once: true });
  const reducedMotion = usePrefersReducedMotion();
  const visible = reducedMotion || inView;
  const words = text.split(' ');

  return (
    <Heading ref={ref} id={id} className={`flex flex-wrap gap-x-[0.26em] ${className}`.trim()}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden pb-1">
          <span
            className={`inline-block transition-[opacity,transform] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
              visible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
            }`}
            style={{ transitionDelay: reducedMotion ? '0ms' : `${index * 65}ms` }}
          >
            {word}
          </span>
        </span>
      ))}
    </Heading>
  );
}
