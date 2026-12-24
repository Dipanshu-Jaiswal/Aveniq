import { techStack } from '../../constants/content';

export default function TechStrip() {
  const repeated = [...techStack, ...techStack];

  return (
    <section
      className="tech-strip overflow-hidden border-y border-ink/14 bg-sand/60 py-5"
      aria-label="Technologies we work with"
    >
      <p className="mb-3.5 text-center font-mono text-[0.74rem] uppercase tracking-[0.08em] text-ink/52">
        Core stack &amp; capabilities
      </p>
      <div className="marquee-track flex w-max animate-[var(--animate-marquee)] gap-3.5">
        {repeated.map((item, idx) => (
          <span
            key={`${item.name}-${idx}`}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-ink/14 bg-sand px-4 py-[9px] text-[0.88rem] font-medium text-ink"
            aria-hidden={idx >= techStack.length}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-deep-green" aria-hidden="true" />
            {item.name}
            <span className="font-mono text-[0.7rem] text-ink/52">{item.category}</span>
          </span>
        ))}
      </div>
    </section>
  );
}
