import { Link } from 'react-router-dom';
import Seo from '../components/common/Seo';
import Reveal from '../components/common/Reveal';
import SectionHeader from '../components/common/SectionHeader';
import StackedFaq from '../components/common/StackedFaq';
import ServiceHeroVisual from '../components/service/ServiceHeroVisual';
import { servicePages, type ServiceSlug } from '../constants/servicePages';

interface ServicePageProps {
  slug: ServiceSlug;
}

export default function ServicePage({ slug }: ServicePageProps) {
  const page = servicePages[slug];
  const contactHref = `/contact?projectType=${encodeURIComponent(page.projectType)}#contact`;

  return (
    <>
      <Seo path={page.path} title={page.seoTitle} description={page.seoDescription} />

      {/* 1. Hero */}
      <section className="pb-[clamp(28px,5vw,48px)] pt-[clamp(20px,4vw,36px)]">
        <div className="site-container">
          <div className="hero-surface hero-focus relative grid grid-cols-1 items-center gap-[clamp(32px,5vw,56px)] overflow-hidden rounded-[32px] border border-beige/16 p-[clamp(28px,5vw,60px)] text-sand shadow-soft min-[981px]:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div className="hero-copy-stagger relative z-[1] grid gap-5">
              <span className="eyebrow-pill eyebrow-pill-dark inline-flex w-fit items-center gap-2 rounded-full border border-beige/30 bg-ink/45 px-3 py-1.5 font-mono text-[0.78rem] font-medium uppercase tracking-[0.08em] text-beige">
                {page.eyebrow}
              </span>
              <h1>{page.headline}</h1>
              <p className="max-w-[52ch] text-[clamp(1rem,1.45vw,1.12rem)] text-sand/78">
                {page.lead}
              </p>
              <div className="mt-1 flex flex-wrap gap-3">
                <Link to={contactHref} className="group inline-flex min-h-[44px] rounded-full">
                  <span className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent bg-beige px-6 py-[13px] text-[0.95rem] font-semibold text-ink shadow-soft transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:bg-sand motion-reduce:transition-none">
                    {page.ctaLabel}
                  </span>
                </Link>
                <Link to="/services" className="group inline-flex min-h-[44px] rounded-full">
                  <span className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-sand/30 bg-sand/8 px-6 py-[13px] text-[0.95rem] font-semibold text-sand transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:border-beige group-hover:bg-sand/16 motion-reduce:transition-none">
                    All services
                  </span>
                </Link>
              </div>
            </div>

            <div className="relative z-[1]">
              <ServiceHeroVisual slug={page.slug} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Problems we solve */}
      <section className="py-[clamp(48px,7vw,84px)]" aria-labelledby="problems-heading">
        <div className="site-container">
          <SectionHeader
            id="problems-heading"
            eyebrow="Problems we solve"
            title="Common roadblocks we help clear."
          />
          <div className="grid grid-cols-1 gap-4 min-[761px]:grid-cols-3">
            {page.problems.map((problem, index) => (
              <Reveal key={problem.title} delay={index * 70}>
                <article className="flex h-full flex-col gap-2.5 rounded-[20px] border border-ink/14 bg-sand p-6 shadow-soft">
                  <h3 className="text-deep-green">{problem.title}</h3>
                  <p className="text-[0.94rem] leading-[1.6] text-ink/72">{problem.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What we deliver */}
      <section className="py-[clamp(48px,7vw,84px)]" aria-labelledby="deliverables-heading">
        <div className="site-container">
          <SectionHeader
            id="deliverables-heading"
            eyebrow="What we deliver"
            title="Clear outputs built to last."
          />
          <div className="grid grid-cols-1 gap-4 min-[721px]:grid-cols-2">
            {page.deliverables.map((item, index) => (
              <Reveal key={item.title} delay={index * 70}>
                <div className="group h-full">
                  <article className="flex h-full flex-col gap-2 rounded-[20px] border border-ink/14 border-t-[3px] border-t-teal bg-sand p-6 shadow-soft transition-transform duration-250 ease-out group-hover:-translate-y-1 motion-reduce:transition-none">
                    <h3 className="text-deep-green">{item.title}</h3>
                    <p className="text-[0.94rem] leading-[1.6] text-ink/72">{item.text}</p>
                  </article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Process */}
      <section className="py-[clamp(48px,7vw,84px)]" aria-labelledby="service-process-heading">
        <div className="site-container">
          <SectionHeader
            id="service-process-heading"
            eyebrow="Process"
            title="How we work on this."
          />
          <ol className="m-0 grid list-none grid-cols-1 gap-4 p-0 min-[721px]:grid-cols-2 min-[1024px]:grid-cols-4">
            {page.process.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 70}>
                  <article className="flex h-full flex-col gap-2 rounded-[20px] border border-ink/14 bg-sand p-6 shadow-soft">
                    <span className="font-mono text-[0.76rem] font-medium uppercase tracking-[0.08em] text-teal">
                      Step {index + 1}
                    </span>
                    <h3 className="text-deep-green">{step.title}</h3>
                    <p className="text-[0.92rem] leading-[1.58] text-ink/72">{step.text}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Technologies */}
      <section className="py-[clamp(40px,6vw,72px)]" aria-labelledby="tech-heading">
        <div className="site-container">
          <div className="grid gap-5 rounded-[28px] border border-ink/14 bg-sand p-[clamp(24px,4vw,44px)] shadow-soft">
            <h2 id="tech-heading" className="text-[clamp(1.4rem,2.4vw,2rem)] text-deep-green">
              Technologies &amp; practices
            </h2>
            <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
              {page.technologies.map((tech) => (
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

      {/* 6. 4 FAQs */}
      <section className="py-[clamp(48px,7vw,84px)]" aria-labelledby="service-faq-heading">
        <div className="site-container">
          <div className="grid grid-cols-1 items-start gap-[clamp(24px,5vw,56px)] min-[981px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div className="self-start min-[981px]:sticky min-[981px]:top-[104px]">
              <SectionHeader
                id="service-faq-heading"
                eyebrow="FAQ"
                title="Questions about this service."
                lead="Have another question? Reach out directly and we will give you a clear answer."
              />
            </div>
            <StackedFaq items={page.faqs} ariaLabel={`${page.eyebrow} frequently asked questions`} />
          </div>
        </div>
      </section>

      {/* 7. Final Call-to-Action */}
      <section className="pb-10 pt-[clamp(32px,5vw,60px)]" aria-labelledby="service-cta-heading">
        <div className="site-container">
          <Reveal>
            <div className="contact-surface grid justify-items-center gap-5 rounded-[32px] border border-beige/20 p-[clamp(32px,6vw,64px)] text-center text-sand shadow-soft">
              <h2 id="service-cta-heading" className="max-w-[20ch]">
                {page.finalCta.title}
              </h2>
              <p className="max-w-[54ch] text-[clamp(1rem,1.4vw,1.1rem)] text-sand/78">
                {page.finalCta.lead}
              </p>
              <Link to={contactHref} className="group mt-1 inline-flex min-h-[44px] rounded-full">
                <span className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent bg-beige px-7 py-3.5 text-[0.96rem] font-semibold text-ink shadow-soft transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:bg-sand motion-reduce:transition-none">
                  {page.finalCta.buttonLabel}
                </span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
