import Reveal from '../common/Reveal';
import { aboutContent } from '../../constants/content';

export default function AboutSection() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <Reveal>
          <div className="about-band">
            <div className="about-copy">
              <span className="eyebrow">{aboutContent.eyebrow}</span>
              <h2 id="about-heading">{aboutContent.headline}</h2>
              <p className="section-lead">{aboutContent.description}</p>
              <p className="placeholder-note">{aboutContent.placeholderNote}</p>
            </div>

            <div className="pillars-grid">
              {aboutContent.pillars.map((pillar, index) => (
                <Reveal key={pillar.title} delay={index * 70}>
                  <article className="pillar-card">
                    <h3>{pillar.title}</h3>
                    <p>{pillar.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
