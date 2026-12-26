import { Link } from 'react-router-dom';
import Seo from '../components/common/Seo';
import Reveal from '../components/common/Reveal';
import ImageSlot from '../components/common/ImageSlot';
import SectionHeader from '../components/common/SectionHeader';
import WordRevealHeading from '../components/common/WordRevealHeading';
import StackedFaq from '../components/common/StackedFaq';
import ProductJourneyLine from '../components/service/ProductJourneyLine';
import HandoverBox from '../components/service/HandoverBox';
import PlatformTower from '../components/service/PlatformTower';
import { productEngineeringContent } from '../constants/productEngineering';

export default function ProductEngineeringPage() {
  const { seo, hero, problems, builds, journey, quality, deliverables, technologies, faqs, finalCta } =
    productEngineeringContent;
  const contactHref = `/contact?projectType=${encodeURIComponent(finalCta.projectType)}#contact`;

  return (
    <>
      <Seo {...seo} />

      {/* 1. Editorial Hero with assembling app blocks watermark in background */}
      <section className="relative overflow-x-clip py-[clamp(36px,6vw,76px)]" aria-labelledby="pe-hero-heading">
        {/* Subtle blocks assembling into an app screen (hero background decoration) */}
        <svg
          viewBox="0 0 420 300"
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 top-6 hidden w-[420px] opacity-[0.12] min-[981px]:block"
          fill="none"
        >
          <rect x="24" y="20" width="372" height="260" rx="22" stroke="#173D32" strokeWidth="2.5" />
          <rect x="46" y="42" width="328" height="34" rx="8" fill="#173D32" className="sh-prod-top" />
          <rect x="46" y="92" width="144" height="86" rx="12" fill="#0F6B66" className="sh-prod-left" />
          <rect x="206" y="92" width="168" height="86" rx="12" fill="#173D32" className="sh-prod-right" />
          <rect x="46" y="194" width="328" height="62" rx="12" fill="#173D32" className="sh-prod-bottom" />
        </svg>

        <div className="site-container relative z-[1]">
          <div className="grid grid-cols-1 items-center gap-[clamp(32px,5vw,64px)] min-[981px]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <div className="grid gap-6">
              <span className="eyebrow-pill inline-flex w-fit items-center gap-2 rounded-full border border-ink/14 bg-sand/85 px-3 py-1.5 font-mono text-[0.78rem] font-medium uppercase tracking-[0.08em] text-deep-green">
                {hero.eyebrow}
              </span>

              <WordRevealHeading
                as="h1"
                id="pe-hero-heading"
                text={hero.headline}
                className="text-[clamp(2.5rem,5.4vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.03em] text-ink"
              />

              <p className="max-w-[50ch] text-[clamp(1.04rem,1.5vw,1.18rem)] leading-[1.65] text-ink/75">
                {hero.lead}
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link to={contactHref} className="group inline-flex min-h-[44px] rounded-full">
                  <span className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent bg-deep-green px-7 py-3.5 text-[0.95rem] font-semibold text-sand shadow-soft transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:bg-ink motion-reduce:transition-none">
                    {hero.primaryCta}
                  </span>
                </Link>
                <a href="#product-journey" className="group inline-flex min-h-[44px] rounded-full">
                  <span className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-deep-green/30 bg-sand px-7 py-3.5 text-[0.95rem] font-semibold text-deep-green transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:border-deep-green motion-reduce:transition-none">
                    {hero.secondaryCta}
                  </span>
                </a>
              </div>
            </div>

            <Reveal delay={120}>
              <ImageSlot
                src={hero.image}
                alt={hero.imageAlt}
                aspect="4/5"
                placeholder={hero.placeholder}
                parallax
                priority
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Problems we solve */}
      <section className="py-[clamp(56px,8vw,96px)]" aria-labelledby="pe-problems-heading">
        <div className="site-container">
          <SectionHeader
            id="pe-problems-heading"
            eyebrow="Problems we solve"
            title="Clear structure before code piles up."
          />
          <div className="grid grid-cols-1 gap-5 min-[761px]:grid-cols-3">
            {problems.map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
                <article className="flex h-full flex-col gap-3 rounded-[22px] border border-ink/14 border-t-[3px] border-t-teal bg-sand p-7 shadow-soft">
                  <h3 className="text-[1.22rem] text-deep-green">{item.title}</h3>
                  <p className="text-[0.95rem] leading-[1.62] text-ink/72">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What we build: floor-by-floor isometric tower */}
      <section aria-label="From first release to full platform">
        <PlatformTower items={builds} />
      </section>

      {/* 4. Product journey: scroll-drawn line */}
      <section id="product-journey" className="py-[clamp(56px,8vw,96px)]" aria-labelledby="pe-journey-heading">
        <div className="site-container">
          <SectionHeader
            id="pe-journey-heading"
            eyebrow="Product journey"
            title="Idea, MVP, launch, growth."
            lead="One steady path from initial planning through post-launch iteration."
          />
          <ProductJourneyLine steps={journey} />
        </div>
      </section>

      {/* 5. Engineering quality */}
      <section className="py-[clamp(56px,8vw,96px)]" aria-labelledby="pe-quality-heading">
        <div className="site-container">
          <div className="rounded-[32px] border border-ink/14 bg-deep-green p-[clamp(28px,5vw,60px)] text-sand shadow-soft">
            <SectionHeader
              id="pe-quality-heading"
              dark
              eyebrow="Engineering quality"
              title="Practical habits that keep your product dependable."
            />
            <div className="grid grid-cols-1 gap-4 min-[721px]:grid-cols-2 min-[1024px]:grid-cols-5">
              {quality.map((item, index) => (
                <Reveal key={item.title} delay={index * 65}>
                  <article className="flex h-full flex-col gap-2 rounded-[20px] border border-beige/20 bg-ink/45 p-5">
                    <h3 className="text-[1.08rem] text-beige">{item.title}</h3>
                    <p className="text-[0.88rem] leading-[1.56] text-sand/78">{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. What you receive: 3D product handover box */}
      <section className="py-[clamp(48px,6vw,72px)]" aria-label="What you receive">
        <div className="site-container">
          <HandoverBox items={deliverables} contactHref={contactHref} />
        </div>
      </section>

      {/* 7a. Technologies */}
      <section className="py-[clamp(36px,6vw,64px)]" aria-labelledby="pe-tech-heading">
        <div className="site-container">
          <div className="grid gap-5 rounded-[28px] border border-ink/14 bg-sand p-[clamp(24px,4vw,44px)] shadow-soft">
            <h2 id="pe-tech-heading" className="text-[clamp(1.45rem,2.4vw,2rem)] text-deep-green">
              Technologies we use
            </h2>
            <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
              {technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-deep-green/20 bg-beige px-4 py-2 font-mono text-[0.8rem] font-medium text-deep-green"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7b. 5 FAQs */}
      <section className="py-[clamp(56px,8vw,96px)]" aria-labelledby="pe-faq-heading">
        <div className="site-container">
          <div className="grid grid-cols-1 items-start gap-[clamp(24px,5vw,56px)] min-[981px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div className="self-start min-[981px]:sticky min-[981px]:top-[104px]">
              <SectionHeader
                id="pe-faq-heading"
                eyebrow="FAQ"
                title="Questions about product engineering."
                lead="Still deciding what to build first? Send us a short note and we will reply clearly."
              />
            </div>
            <StackedFaq items={faqs} ariaLabel="Product engineering frequently asked questions" />
          </div>
        </div>
      </section>

      {/* 7c. Final Call-to-Action */}
      <section className="pb-10 pt-[clamp(28px,5vw,56px)]" aria-labelledby="pe-cta-heading">
        <div className="site-container">
          <Reveal>
            <div className="contact-surface grid justify-items-center gap-5 rounded-[32px] border border-beige/20 p-[clamp(32px,6vw,68px)] text-center text-sand shadow-soft">
              <h2 id="pe-cta-heading" className="max-w-[20ch]">
                {finalCta.title}
              </h2>
              <p className="max-w-[54ch] text-[clamp(1rem,1.4vw,1.1rem)] text-sand/78">
                {finalCta.lead}
              </p>
              <Link to={contactHref} className="group mt-1 inline-flex min-h-[44px] rounded-full">
                <span className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent bg-beige px-7 py-3.5 text-[0.96rem] font-semibold text-ink shadow-soft transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:bg-sand motion-reduce:transition-none">
                  {finalCta.buttonLabel}
                </span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
