import { Link } from 'react-router-dom';
import Seo from '../components/common/Seo';
import Reveal from '../components/common/Reveal';
import ImageSlot from '../components/common/ImageSlot';
import SectionHeader from '../components/common/SectionHeader';
import WordRevealHeading from '../components/common/WordRevealHeading';
import StackedFaq from '../components/common/StackedFaq';
import BrowserAssembly from '../components/service/BrowserAssembly';
import { webPlatformsContent } from '../constants/webPlatforms';

export default function WebPlatformsPage() {
  const { seo, hero, problems, builds, pillars, process, technologies, faqs, finalCta } =
    webPlatformsContent;
  const contactHref = `/contact?projectType=${encodeURIComponent(finalCta.projectType)}#contact`;

  return (
    <>
      <Seo {...seo} />

      {/* 1. Split Hero (16:10 image on right) */}
      <section className="py-[clamp(36px,6vw,76px)]" aria-labelledby="wp-hero-heading">
        <div className="site-container">
          <div className="grid grid-cols-1 items-center gap-[clamp(28px,5vw,56px)] min-[981px]:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
            <div className="grid gap-5">
              <span className="eyebrow-pill inline-flex w-fit items-center gap-2 rounded-full border border-ink/14 bg-sand/85 px-3 py-1.5 font-mono text-[0.78rem] font-medium uppercase tracking-[0.08em] text-deep-green">
                {hero.eyebrow}
              </span>
              <WordRevealHeading
                as="h1"
                id="wp-hero-heading"
                text={hero.headline}
                className="text-[clamp(2.3rem,4.8vw,4rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink"
              />
              <p className="max-w-[50ch] text-[clamp(1rem,1.45vw,1.14rem)] leading-[1.64] text-ink/75">
                {hero.lead}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link to={contactHref} className="group inline-flex min-h-[44px] rounded-full">
                  <span className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent bg-deep-green px-7 py-3.5 text-[0.95rem] font-semibold text-sand shadow-soft transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:bg-ink motion-reduce:transition-none">
                    {hero.primaryCta}
                  </span>
                </Link>
                <a href="#web-builds" className="group inline-flex min-h-[44px] rounded-full">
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
                aspect="16/10"
                placeholder={hero.placeholder}
                parallax
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Common problems */}
      <section className="py-[clamp(48px,7vw,88px)]" aria-labelledby="wp-problems-heading">
        <div className="site-container">
          <SectionHeader
            id="wp-problems-heading"
            eyebrow="Common problems"
            title="Why websites lose visitors before they enquire."
          />
          <div className="grid grid-cols-1 gap-5 min-[761px]:grid-cols-3">
            {problems.map((item, index) => (
              <Reveal key={item.title} delay={index * 75}>
                <article className="flex h-full flex-col gap-2.5 rounded-[22px] border border-ink/14 border-t-[3px] border-t-teal bg-sand p-7 shadow-soft">
                  <h3 className="text-deep-green">{item.title}</h3>
                  <p className="text-[0.94rem] leading-[1.6] text-ink/72">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Scroll-assembling browser window animation */}
      <section className="py-[clamp(40px,6vw,80px)]" aria-labelledby="wp-assembly-heading">
        <div className="site-container">
          <div className="mx-auto mb-8 max-w-[600px] text-center">
            <h2 id="wp-assembly-heading" className="text-[clamp(1.65rem,3vw,2.4rem)] text-ink">
              Clean structure assembled piece by piece.
            </h2>
            <p className="mt-2 text-ink/72">
              Scroll to watch navigation, hero hierarchy, and content cards lock into place.
            </p>
          </div>
          <BrowserAssembly />
        </div>
      </section>

      {/* 4. What we build: horizontal showcase on desktop, stacked on mobile */}
      <section id="web-builds" className="py-[clamp(56px,8vw,96px)]" aria-labelledby="wp-builds-heading">
        <div className="site-container">
          <SectionHeader
            id="wp-builds-heading"
            eyebrow="What we build"
            title="Business sites, web apps, e-commerce, and portals."
            lead="Scroll sideways on desktop or browse stacked cards on mobile."
          />
          <div className="grid grid-cols-1 gap-5 min-[901px]:flex min-[901px]:snap-x min-[901px]:snap-mandatory min-[901px]:overflow-x-auto min-[901px]:pb-4">
            {builds.map((item) => (
              <article
                key={item.id}
                className="grid gap-4 rounded-[24px] border border-ink/14 bg-sand p-5 shadow-soft min-[901px]:w-[min(420px,38vw)] min-[901px]:shrink-0 min-[901px]:snap-start"
              >
                <ImageSlot
                  src={item.image}
                  alt={item.imageAlt}
                  aspect="4/3"
                  placeholder={item.placeholder}
                />
                <div className="grid gap-1.5 px-1">
                  <span className="font-mono text-[0.74rem] font-medium uppercase tracking-[0.08em] text-teal">
                    {item.label}
                  </span>
                  <h3 className="text-[1.18rem] text-deep-green">{item.title}</h3>
                  <p className="text-[0.92rem] leading-[1.58] text-ink/72">{item.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Performance, Accessibility, SEO */}
      <section className="py-[clamp(48px,7vw,88px)]" aria-labelledby="wp-pillars-heading">
        <div className="site-container">
          <div className="rounded-[32px] border border-ink/14 bg-deep-green p-[clamp(28px,5vw,56px)] text-sand shadow-soft">
            <SectionHeader
              id="wp-pillars-heading"
              dark
              eyebrow="Built-in standards"
              title="Performance, accessibility, and SEO from the start."
            />
            <div className="grid grid-cols-1 gap-4 min-[761px]:grid-cols-3">
              {pillars.map((item, index) => (
                <Reveal key={item.title} delay={index * 75}>
                  <article className="flex h-full flex-col gap-2 rounded-[20px] border border-beige/20 bg-ink/45 p-6">
                    <h3 className="text-beige">{item.title}</h3>
                    <p className="text-[0.92rem] leading-[1.58] text-sand/78">{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Process */}
      <section className="py-[clamp(48px,7vw,88px)]" aria-labelledby="wp-process-heading">
        <div className="site-container">
          <SectionHeader id="wp-process-heading" eyebrow="Process" title="How we ship web platforms." />
          <ol className="m-0 grid list-none grid-cols-1 gap-4 p-0 min-[721px]:grid-cols-2 min-[1024px]:grid-cols-4">
            {process.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 65}>
                  <article className="flex h-full flex-col gap-2 rounded-[20px] border border-ink/14 bg-sand p-6 shadow-soft">
                    <span className="font-mono text-[0.74rem] font-medium uppercase tracking-[0.08em] text-teal">
                      0{index + 1}
                    </span>
                    <h3 className="text-deep-green">{step.title}</h3>
                    <p className="text-[0.92rem] leading-[1.56] text-ink/72">{step.text}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Technologies */}
      <section className="py-[clamp(36px,6vw,60px)]" aria-labelledby="wp-tech-heading">
        <div className="site-container">
          <div className="grid gap-5 rounded-[28px] border border-ink/14 bg-sand p-[clamp(24px,4vw,44px)] shadow-soft">
            <h2 id="wp-tech-heading" className="text-[clamp(1.45rem,2.4vw,2rem)] text-deep-green">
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

      {/* 8. 5 FAQs */}
      <section className="py-[clamp(48px,7vw,88px)]" aria-labelledby="wp-faq-heading">
        <div className="site-container">
          <div className="grid grid-cols-1 items-start gap-[clamp(24px,5vw,56px)] min-[981px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div className="self-start min-[981px]:sticky min-[981px]:top-[104px]">
              <SectionHeader id="wp-faq-heading" eyebrow="FAQ" title="Questions about web platforms." />
            </div>
            <StackedFaq items={faqs} ariaLabel="Web platforms frequently asked questions" />
          </div>
        </div>
      </section>

      {/* 9. Call-to-action */}
      <section className="pb-10 pt-[clamp(28px,5vw,56px)]" aria-labelledby="wp-cta-heading">
        <div className="site-container">
          <Reveal>
            <div className="contact-surface grid justify-items-center gap-5 rounded-[32px] border border-beige/20 p-[clamp(32px,6vw,68px)] text-center text-sand shadow-soft">
              <h2 id="wp-cta-heading" className="max-w-[20ch]">{finalCta.title}</h2>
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
