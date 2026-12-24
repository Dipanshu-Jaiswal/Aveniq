import Reveal from '../common/Reveal';
import OrbitCards from '../common/OrbitCards';
import { aboutContent } from '../../constants/content';

export default function AboutSection() {
  return (
    <section id="about" className="py-[clamp(56px,8vw,96px)]" aria-labelledby="about-heading">
      <div className="site-container">
        <Reveal>
          <div className="grid gap-[clamp(24px,4vw,40px)] rounded-[32px] border border-ink/14 bg-sand p-[clamp(28px,5vw,56px)] shadow-soft">
            <div className="mx-auto grid max-w-[700px] justify-items-center gap-4 text-center">
              <span className="eyebrow-pill inline-flex w-fit items-center gap-2 rounded-full border border-ink/14 bg-sand/85 px-3 py-1.5 font-mono text-[0.78rem] font-medium uppercase tracking-[0.08em] text-deep-green">
                {aboutContent.eyebrow}
              </span>
              <h2 id="about-heading">{aboutContent.headline}</h2>
              <p className="max-w-[60ch] text-[clamp(1rem,1.4vw,1.1rem)] text-ink/72">
                {aboutContent.description}
              </p>
              <p className="rounded-[10px] border border-deep-green/20 bg-lime/25 px-3.5 py-2 font-mono text-[0.76rem] text-deep-green">
                {aboutContent.placeholderNote}
              </p>
            </div>

            <OrbitCards items={aboutContent.pillars} ariaLabel="Why choose Aveniq" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
