import { techStack } from '../../constants/content';

export default function TechStrip() {
  const repeated = [...techStack, ...techStack];

  return (
    <section className="tech-strip" aria-label="Technologies we work with">
      <p className="tech-strip-label">Core stack &amp; capabilities</p>
      <div className="marquee">
        {repeated.map((item, idx) => (
          <span
            key={`${item.name}-${idx}`}
            className="tech-pill"
            aria-hidden={idx >= techStack.length}
          >
            <span className="tech-pill-dot" aria-hidden="true" />
            {item.name}
            <span className="tech-pill-cat">{item.category}</span>
          </span>
        ))}
      </div>
    </section>
  );
}
