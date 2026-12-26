import { Link } from 'react-router-dom';
import Seo from '../components/common/Seo';
import Reveal from '../components/common/Reveal';
import ImageSlot from '../components/common/ImageSlot';
import SectionHeader from '../components/common/SectionHeader';
import WordRevealHeading from '../components/common/WordRevealHeading';
import StackedFaq from '../components/common/StackedFaq';
import ConsultingTabs from '../components/service/ConsultingTabs';
import ConsultingProcessFlow from '../components/service/ConsultingProcessFlow';
import ArchitectureScanDiagram from '../components/service/ArchitectureScanDiagram';
import { consultingContent } from '../constants/consulting';

export default function ConsultingPage() {
  const { seo, hero, stages, services, media, howItWorks, deliverables, faqs, finalCta } =
    consultingContent;
  const contactHref = `/contact?projectType=${encodeURIComponent(finalCta.projectType)}#contact`;

  return (
    <>
      <Seo {...seo} />

      {/* 1. Calm Advisory Hero with settling compass */}
      <section className="relative overflow-x-clip py-[clamp(40px,6vw,84px)]" aria-labelledby="cons-hero-heading">
        <div className="site-container">
          <div className="grid grid-cols-1 items-center gap-[clamp(32px,5vw,64px)] min-[981px]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <div className="grid gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="eyebrow-pill inline-flex w-fit items-center gap-2 rounded-full border border-ink/14 bg-sand/85 px-3 py-1.5 font-mono text-[0.78rem] font-medium uppercase tracking-[0.08em] text-deep-green">
                  {hero.eyebrow}
                </span>
                {/* Subtle settling compass icon */}
                <svg viewBox="0 0 40 40" className="h-9 w-9 text-deep-green" fill="none" aria-hidden="true">
                  <circle cx="20" cy="20" r="16" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.6" />
                  <g className="sh-compass-needle" style={{ transformOrigin: '20px 20px' }}>
                    <path d="M20 8l3.6 12L20 32l-3.6-12L20 8Z" fill="#0F6B66" />
                    <path d="M20 8l3.6 12h-7.2L20 8Z" fill="#173D32" />
                    <circle cx="20" cy="20" r="2" fill="#E8DCC4" />
                  </g>
                </svg>
              </div>

              <WordRevealHeading
                as="h1"
                id="cons-hero-heading"
                text={hero.headline}
                className="text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink"
              />

              <p className="max-w-[50ch] text-[clamp(1.04rem,1.5vw,1.18rem)] leading-[1.68] text-ink/75">
                {hero.lead}
              </p>

              <div className="pt-1">
                <Link to={contactHref} className="group inline-flex min-h-[44px] rounded-full">
                  <span className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent bg-deep-green px-7 py-3.5 text-[0.95rem] font-semibold text-sand shadow-soft transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:bg-ink motion-reduce:transition-none">
                    {hero.ctaLabel}
                  </span>
                </Link>
              </div>
            </div>

            <Reveal delay={100}>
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

      {/* 2. "Where are you now?" interactive tabs */}
      <section className="py-[clamp(56px,8vw,96px)]" aria-labelledby="cons-stages-heading">
        <div className="site-container">
          <SectionHeader
            id="cons-stages-heading"
            eyebrow="Where are you now?"
            title="Advice matched to your current stage."
            lead="Select your stage below to see the decisions we commonly help teams untangle."
          />
          <ConsultingTabs stages={stages} />
        </div>
      </section>

      {/* 3. Services + Architecture & Roadmap image splits */}
      <section className="py-[clamp(56px,8vw,96px)]" aria-labelledby="cons-services-heading">
        <div className="site-container">
          <SectionHeader
            id="cons-services-heading"
            eyebrow="Advisory services"
            title="Focused guidance without long retainers."
          />
          <div className="mb-14 grid grid-cols-1 gap-4 min-[721px]:grid-cols-2 min-[1024px]:grid-cols-5">
            {services.map((item, index) => (
              <Reveal key={item.title} delay={index * 65}>
                <article className="flex h-full flex-col gap-2 rounded-[20px] border border-ink/14 bg-sand p-5 shadow-soft">
                  <h3 className="text-[1.06rem] text-deep-green">{item.title}</h3>
                  <p className="text-[0.88rem] leading-[1.58] text-ink/72">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="grid gap-12">
            <div className="grid gap-6">
              <article className="grid grid-cols-1 items-center gap-8 min-[921px]:grid-cols-2">
                <div className="grid gap-3">
                  <span className="font-mono text-[0.76rem] font-medium uppercase tracking-[0.1em] text-teal">
                    {media.architecture.label}
                  </span>
                  <WordRevealHeading
                    as="h2"
                    text={media.architecture.title}
                    className="text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold tracking-[-0.02em] text-ink"
                  />
                  <p className="max-w-[48ch] text-[0.98rem] leading-[1.64] text-ink/75">
                    {media.architecture.text}
                  </p>
                </div>
                <Reveal delay={80}>
                  <ImageSlot
                    src={media.architecture.image}
                    alt={media.architecture.imageAlt}
                    aspect="16/10"
                    placeholder={media.architecture.placeholder}
                    parallax
                  />
                </Reveal>
              </article>

              <ArchitectureScanDiagram />
            </div>

            <article className="grid grid-cols-1 items-center gap-8 min-[921px]:grid-cols-2">
              <div className="grid gap-3 min-[921px]:order-2">
                <span className="font-mono text-[0.76rem] font-medium uppercase tracking-[0.1em] text-teal">
                  {media.roadmap.label}
                </span>
                <h3 className="text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold tracking-[-0.02em] text-ink">
                  {media.roadmap.title}
                </h3>
                <p className="max-w-[48ch] text-[0.98rem] leading-[1.64] text-ink/75">
                  {media.roadmap.text}
                </p>
              </div>
              <div className="min-[921px]:order-1">
                <Reveal delay={80}>
                  <ImageSlot
                    src={media.roadmap.image}
                    alt={media.roadmap.imageAlt}
                    aspect="16/10"
                    placeholder={media.roadmap.placeholder}
                    parallax
                  />
                </Reveal>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. How it works: curved dashed line with travelling compass marker */}
      <section className="py-[clamp(56px,8vw,96px)]" aria-labelledby="cons-process-heading">
        <div className="site-container">
          <SectionHeader
            id="cons-process-heading"
            eyebrow="How it works"
            title="Discovery call, review, written recommendations, support."
          />
          <ConsultingProcessFlow steps={howItWorks} />
        </div>
      </section>

      {/* 5. What you receive */}
      <section className="py-[clamp(48px,7vw,88px)]" aria-labelledby="cons-receive-heading">
        <div className="site-container">
          <div className="rounded-[32px] border border-ink/14 bg-deep-green p-[clamp(28px,5vw,56px)] text-sand shadow-soft">
            <SectionHeader
              id="cons-receive-heading"
              dark
              eyebrow="What you receive"
              title="Concrete notes you can act on immediately."
            />
            <div className="grid grid-cols-1 gap-4 min-[761px]:grid-cols-3">
              {deliverables.map((item, index) => (
                <Reveal key={item.title} delay={index * 75}>
                  <article className="flex h-full flex-col gap-2 rounded-[20px] border border-beige/20 bg-ink/45 p-6">
                    <h3 className="text-beige">{item.title}</h3>
                    <p className="text-[0.92rem] leading-[1.6] text-sand/78">{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. 5 FAQs */}
      <section className="py-[clamp(56px,8vw,96px)]" aria-labelledby="cons-faq-heading">
        <div className="site-container">
          <div className="grid grid-cols-1 items-start gap-[clamp(24px,5vw,56px)] min-[981px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div className="self-start min-[981px]:sticky min-[981px]:top-[104px]">
              <SectionHeader id="cons-faq-heading" eyebrow="FAQ" title="Questions about consulting." />
            </div>
            <StackedFaq items={faqs} ariaLabel="Technical consulting frequently asked questions" />
          </div>
        </div>
      </section>

      {/* 7. Final Call-to-Action */}
      <section className="pb-10 pt-[clamp(28px,5vw,56px)]" aria-labelledby="cons-cta-heading">
        <div className="site-container">
          <Reveal>
            <div className="contact-surface grid justify-items-center gap-5 rounded-[32px] border border-beige/20 p-[clamp(32px,6vw,68px)] text-center text-sand shadow-soft">
              <h2 id="cons-cta-heading" className="max-w-[20ch]">{finalCta.title}</h2>
              <p className="max-w-[54ch] text-[clamp(1rem,1.4vw,1.1rem)] text-sand/78">{finalCta.lead}</p>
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
