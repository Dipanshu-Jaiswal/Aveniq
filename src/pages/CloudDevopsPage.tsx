import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/common/Seo';
import Reveal from '../components/common/Reveal';
import ImageSlot from '../components/common/ImageSlot';
import SectionHeader from '../components/common/SectionHeader';
import WordRevealHeading from '../components/common/WordRevealHeading';
import FaqAccordion from '../components/common/FaqAccordion';
import TechMarquee from '../components/common/TechMarquee';
import CloudHeroPipeline from '../components/service/CloudHeroPipeline';
import CloudProblemCards from '../components/service/CloudProblemCards';
import CloudPipeline from '../components/service/CloudPipeline';
import CloudServicesGrid from '../components/service/CloudServicesGrid';
import CloudChecklist from '../components/service/CloudChecklist';
import DevOpsOrbit from '../components/service/DevOpsOrbit';
import { useInViewport } from '../hooks/useInViewport';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { cloudDevopsContent } from '../constants/cloudDevops';

export default function CloudDevopsPage() {
  const { seo, hero, problems, pipeline, services, featureMedia, checklist, technologies, orbit, faqs, finalCta } =
    cloudDevopsContent;
  const contactHref = `/contact?projectType=${encodeURIComponent(finalCta.projectType)}#contact`;

  const ctaRef = useRef<HTMLDivElement>(null);
  const ctaInView = useInViewport(ctaRef, { threshold: 0.15, once: true });
  const reducedMotion = usePrefersReducedMotion();
  const ctaActive = ctaInView && !reducedMotion;

  return (
    <>
      <Seo {...seo} />

      {/* 1. Centered Hero with drawing pipeline + data pulses and wide 21:9 image */}
      <section className="py-[clamp(40px,6vw,80px)]" aria-labelledby="cd-hero-heading">
        <div className="site-container">
          <div className="mx-auto mb-[clamp(28px,5vw,48px)] grid max-w-[780px] justify-items-center gap-5 text-center">
            <span className="eyebrow-pill inline-flex w-fit items-center gap-2 rounded-full border border-ink/14 bg-sand/85 px-3 py-1.5 font-mono text-[0.78rem] font-medium uppercase tracking-[0.08em] text-deep-green">
              {hero.eyebrow}
            </span>
            <WordRevealHeading
              as="h1"
              id="cd-hero-heading"
              text={hero.headline}
              className="justify-center text-[clamp(2.3rem,5vw,4.2rem)] font-bold leading-[1.04] tracking-[-0.03em] text-ink"
            />
            <CloudHeroPipeline />
            <p className="max-w-[56ch] text-[clamp(1rem,1.5vw,1.16rem)] leading-[1.64] text-ink/75">
              {hero.lead}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <Link to={contactHref} className="group inline-flex min-h-[44px] rounded-full">
                <span className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent bg-deep-green px-7 py-3.5 text-[0.95rem] font-semibold text-sand shadow-soft transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:bg-ink motion-reduce:transition-none">
                  {hero.primaryCta}
                </span>
              </Link>
              <a href="#cloud-pipeline" className="group inline-flex min-h-[44px] rounded-full">
                <span className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-deep-green/30 bg-sand px-7 py-3.5 text-[0.95rem] font-semibold text-deep-green transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:border-deep-green motion-reduce:transition-none">
                  {hero.secondaryCta}
                </span>
              </a>
            </div>
          </div>

          <Reveal delay={100}>
            <ImageSlot
              src={hero.image}
              alt={hero.imageAlt}
              aspect="21/9"
              placeholder={hero.placeholder}
              parallax
              priority
            />
          </Reveal>
        </div>
      </section>

      {/* 2. Common problems: alert shake once, settle with resolved teal tick */}
      <section className="py-[clamp(48px,7vw,88px)]" aria-labelledby="cd-problems-heading">
        <div className="site-container">
          <SectionHeader
            id="cd-problems-heading"
            eyebrow="Common problems"
            title="What breaks when releases rely on guesswork."
          />
          <CloudProblemCards items={problems} />
        </div>
      </section>

      {/* 3. Interactive Pipeline: lights up on scroll, reverses on scroll up */}
      <section id="cloud-pipeline" className="py-[clamp(48px,7vw,88px)]" aria-labelledby="cd-pipeline-heading">
        <div className="site-container">
          <SectionHeader
            id="cd-pipeline-heading"
            eyebrow="Release pipeline"
            title="Code, build, test, deploy, monitor."
            lead="Scroll through to light up each stage as data moves through the pipeline."
          />
          <CloudPipeline stages={pipeline} />
        </div>
      </section>

      {/* 4. Services: flip-in cards with animated icons + CI/CD & Monitoring feature splits */}
      <section className="py-[clamp(48px,7vw,88px)]" aria-labelledby="cd-services-heading">
        <div className="site-container">
          <SectionHeader
            id="cd-services-heading"
            eyebrow="Services"
            title="Practical infrastructure without unnecessary complexity."
          />
          <CloudServicesGrid items={services} />

          <div className="grid gap-12">
            <article className="grid grid-cols-1 items-center gap-8 min-[921px]:grid-cols-2">
              <div className="grid gap-3">
                <span className="font-mono text-[0.76rem] font-medium uppercase tracking-[0.1em] text-teal">
                  {featureMedia.cicd.label}
                </span>
                <h3 className="text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold tracking-[-0.02em] text-ink">
                  {featureMedia.cicd.title}
                </h3>
                <p className="max-w-[48ch] text-[0.98rem] leading-[1.64] text-ink/75">
                  {featureMedia.cicd.text}
                </p>
              </div>
              <Reveal delay={80}>
                <ImageSlot
                  src={featureMedia.cicd.image}
                  alt={featureMedia.cicd.imageAlt}
                  aspect="16/10"
                  placeholder={featureMedia.cicd.placeholder}
                  parallax
                />
              </Reveal>
            </article>

            <article className="grid grid-cols-1 items-center gap-8 min-[921px]:grid-cols-2">
              <div className="grid gap-3 min-[921px]:order-2">
                <span className="font-mono text-[0.76rem] font-medium uppercase tracking-[0.1em] text-teal">
                  {featureMedia.monitoring.label}
                </span>
                <h3 className="text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold tracking-[-0.02em] text-ink">
                  {featureMedia.monitoring.title}
                </h3>
                <p className="max-w-[48ch] text-[0.98rem] leading-[1.64] text-ink/75">
                  {featureMedia.monitoring.text}
                </p>
              </div>
              <div className="min-[921px]:order-1">
                <Reveal delay={80}>
                  <ImageSlot
                    src={featureMedia.monitoring.image}
                    alt={featureMedia.monitoring.imageAlt}
                    aspect="16/10"
                    placeholder={featureMedia.monitoring.placeholder}
                    parallax
                  />
                </Reveal>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 5. Reliability & Security checklist: ticks draw + shield fills */}
      <section className="py-[clamp(48px,7vw,88px)]" aria-labelledby="cd-checklist-heading">
        <div className="site-container">
          <div className="rounded-[32px] border border-ink/14 bg-sand p-[clamp(28px,5vw,56px)] shadow-soft">
            <CloudChecklist items={checklist} />
          </div>
        </div>
      </section>

      {/* 5b. Rotating DevOps tools orbit (kept unchanged) */}
      <DevOpsOrbit {...orbit} />

      {/* 6. Technologies: two slow marquee rows moving in opposite directions */}
      <section className="py-[clamp(36px,6vw,60px)]" aria-labelledby="cd-tech-heading">
        <div className="site-container">
          <div className="grid gap-5 rounded-[28px] border border-ink/14 bg-sand p-[clamp(24px,4vw,44px)] shadow-soft">
            <h2 id="cd-tech-heading" className="text-[clamp(1.45rem,2.4vw,2rem)] text-deep-green">
              Technologies &amp; practices
            </h2>
            <TechMarquee items={technologies} />
          </div>
        </div>
      </section>

      {/* 7. 5 FAQs: smooth height/opacity accordion with rotating plus icon */}
      <section className="py-[clamp(48px,7vw,88px)]" aria-labelledby="cd-faq-heading">
        <div className="site-container">
          <div className="grid grid-cols-1 items-start gap-[clamp(24px,5vw,56px)] min-[981px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div className="self-start min-[981px]:sticky min-[981px]:top-[104px]">
              <SectionHeader id="cd-faq-heading" eyebrow="FAQ" title="Questions about cloud & DevOps." />
            </div>
            <FaqAccordion items={faqs} ariaLabel="Cloud and DevOps frequently asked questions" />
          </div>
        </div>
      </section>

      {/* 8. Final CTA: background slides in and button rises */}
      <section className="pb-10 pt-[clamp(28px,5vw,56px)]" aria-labelledby="cd-cta-heading">
        <div className="site-container">
          <div
            ref={ctaRef}
            className={`contact-surface grid justify-items-center gap-5 overflow-hidden rounded-[32px] border border-beige/20 p-[clamp(32px,6vw,68px)] text-center text-sand shadow-soft ${
              ctaActive ? 'cd-cta-slide' : ''
            }`}
          >
            <h2 id="cd-cta-heading" className="max-w-[20ch]">{finalCta.title}</h2>
            <p className="max-w-[54ch] text-[clamp(1rem,1.4vw,1.1rem)] text-sand/78">{finalCta.lead}</p>
            <Link
              to={contactHref}
              className={`group mt-1 inline-flex min-h-[44px] rounded-full ${ctaActive ? 'cd-cta-btn' : ''}`}
            >
              <span className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent bg-beige px-7 py-3.5 text-[0.96rem] font-semibold text-ink shadow-soft transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:bg-sand motion-reduce:transition-none">
                {finalCta.buttonLabel}
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
