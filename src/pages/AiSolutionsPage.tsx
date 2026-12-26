import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/common/Seo';
import Reveal from '../components/common/Reveal';
import ImageSlot from '../components/common/ImageSlot';
import SectionHeader from '../components/common/SectionHeader';
import StackedFaq from '../components/common/StackedFaq';
import RagFlowDiagram from '../components/service/RagFlowDiagram';
import { useInViewport } from '../hooks/useInViewport';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { aiSolutionsContent } from '../constants/aiSolutions';

function WordRevealHeading({
  text,
  as = 'h2',
  id,
  className = '',
}: {
  text: string;
  as?: 'h1' | 'h2';
  id?: string;
  className?: string;
}) {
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

export default function AiSolutionsPage() {
  const { seo, hero, problems, capabilities, guardrails, process, technologies, faqs, finalCta } =
    aiSolutionsContent;
  const contactHref = `/contact?projectType=${encodeURIComponent(finalCta.projectType)}#contact`;

  return (
    <>
      <Seo {...seo} />

      {/* 1. Editorial Hero */}
      <section className="py-[clamp(36px,6vw,76px)]" aria-labelledby="ai-hero-heading">
        <div className="site-container">
          <div className="grid grid-cols-1 items-center gap-[clamp(32px,5vw,64px)] min-[981px]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <div className="grid gap-6">
              <span className="eyebrow-pill inline-flex w-fit items-center gap-2 rounded-full border border-ink/14 bg-sand/85 px-3 py-1.5 font-mono text-[0.78rem] font-medium uppercase tracking-[0.08em] text-deep-green">
                {hero.eyebrow}
              </span>

              <WordRevealHeading
                as="h1"
                id="ai-hero-heading"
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
                <a href="#rag-flow" className="group inline-flex min-h-[44px] rounded-full">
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
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Problems we solve: 3 cards */}
      <section className="py-[clamp(56px,8vw,96px)]" aria-labelledby="ai-problems-heading">
        <div className="site-container">
          <SectionHeader
            id="ai-problems-heading"
            eyebrow="Problems we solve"
            title="Moving past demos to dependable AI."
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

      {/* 3. Capabilities: sticky alternating text and image blocks */}
      <section className="py-[clamp(56px,8vw,104px)]" aria-labelledby="ai-capabilities-heading">
        <div className="site-container">
          <SectionHeader
            id="ai-capabilities-heading"
            eyebrow="Capabilities"
            title="Four practical ways we put AI to work."
            lead="Start with the single capability that solves your biggest bottleneck, then expand smoothly."
          />

          <div className="grid gap-[clamp(48px,8vw,96px)]">
            {capabilities.map((cap, index) => {
              const reversed = index % 2 === 1;
              return (
                <article
                  key={cap.id}
                  id={cap.id}
                  className="grid grid-cols-1 items-start gap-[clamp(24px,4vw,56px)] min-[921px]:grid-cols-2"
                >
                  <div
                    className={`grid gap-4 min-[921px]:sticky min-[921px]:top-[112px] ${
                      reversed ? 'min-[921px]:order-2' : ''
                    }`}
                  >
                    <span className="font-mono text-[0.76rem] font-medium uppercase tracking-[0.1em] text-teal">
                      {cap.label}
                    </span>
                    <h3 className="text-[clamp(1.65rem,2.8vw,2.35rem)] font-bold leading-[1.12] tracking-[-0.025em] text-ink">
                      {cap.title}
                    </h3>
                    <p className="max-w-[48ch] text-[1rem] leading-[1.66] text-ink/75">
                      {cap.summary}
                    </p>
                    <ul className="m-0 grid list-none gap-2 pt-2 p-0">
                      {cap.points.map((point) => (
                        <li
                          key={point}
                          className="relative pl-5 text-[0.94rem] text-deep-green before:absolute before:left-0 before:top-[0.52em] before:h-2 before:w-2 before:rounded-full before:bg-teal before:content-['']"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={reversed ? 'min-[921px]:order-1' : ''}>
                    <Reveal delay={90}>
                      <ImageSlot
                        src={cap.image}
                        alt={cap.imageAlt}
                        aspect="16/10"
                        placeholder={cap.placeholder}
                        parallax
                      />
                    </Reveal>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. How a RAG system works: animated SVG flow */}
      <section id="rag-flow" className="py-[clamp(56px,8vw,96px)]" aria-labelledby="rag-heading">
        <div className="site-container">
          <SectionHeader
            id="rag-heading"
            eyebrow="Architecture"
            title="How a RAG system works."
            lead="Approved documents are indexed once, searched per user role, and passed to the model with citations before the final reply."
          />
          <Reveal>
            <RagFlowDiagram />
          </Reveal>
        </div>
      </section>

      {/* 5. Guardrails */}
      <section className="py-[clamp(56px,8vw,96px)]" aria-labelledby="guardrails-heading">
        <div className="site-container">
          <div className="rounded-[32px] border border-ink/14 bg-deep-green p-[clamp(28px,5vw,60px)] text-sand shadow-soft">
            <SectionHeader
              id="guardrails-heading"
              dark
              eyebrow="Guardrails"
              title="Built with control, visibility, and review."
              lead="No AI system can promise zero mistakes—so we pair automation with clear human oversight and practical engineering limits."
            />
            <div className="grid grid-cols-1 gap-4 min-[721px]:grid-cols-2 min-[1024px]:grid-cols-4">
              {guardrails.map((item, index) => (
                <Reveal key={item.title} delay={index * 70}>
                  <article className="flex h-full flex-col gap-2.5 rounded-[20px] border border-beige/20 bg-ink/45 p-6">
                    <h3 className="text-beige">{item.title}</h3>
                    <p className="text-[0.92rem] leading-[1.58] text-sand/78">{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Process: Discover, Prototype, Evaluate, Deploy, Improve */}
      <section className="py-[clamp(56px,8vw,96px)]" aria-labelledby="ai-process-heading">
        <div className="site-container">
          <SectionHeader
            id="ai-process-heading"
            eyebrow="Process"
            title="Discover, prototype, evaluate, deploy, improve."
          />
          <ol className="m-0 grid list-none grid-cols-1 gap-4 p-0 min-[721px]:grid-cols-2 min-[1024px]:grid-cols-5">
            {process.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 65}>
                  <article className="flex h-full flex-col gap-2 rounded-[20px] border border-ink/14 bg-sand p-6 shadow-soft">
                    <span className="font-mono text-[0.74rem] font-medium uppercase tracking-[0.08em] text-teal">
                      0{index + 1}
                    </span>
                    <h3 className="text-deep-green">{step.title}</h3>
                    <p className="text-[0.9rem] leading-[1.56] text-ink/72">{step.text}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7a. Technologies */}
      <section className="py-[clamp(36px,6vw,64px)]" aria-labelledby="ai-tech-heading">
        <div className="site-container">
          <div className="grid gap-5 rounded-[28px] border border-ink/14 bg-sand p-[clamp(24px,4vw,44px)] shadow-soft">
            <h2 id="ai-tech-heading" className="text-[clamp(1.45rem,2.4vw,2rem)] text-deep-green">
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
      <section className="py-[clamp(56px,8vw,96px)]" aria-labelledby="ai-faq-heading">
        <div className="site-container">
          <div className="grid grid-cols-1 items-start gap-[clamp(24px,5vw,56px)] min-[981px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div className="self-start min-[981px]:sticky min-[981px]:top-[104px]">
              <SectionHeader
                id="ai-faq-heading"
                eyebrow="FAQ"
                title="Questions about AI solutions."
                lead="If you want to talk through your documents or workflow first, send us a short note."
              />
            </div>
            <StackedFaq items={faqs} ariaLabel="AI solutions frequently asked questions" />
          </div>
        </div>
      </section>

      {/* 7c. Final Call-to-Action */}
      <section className="pb-10 pt-[clamp(28px,5vw,56px)]" aria-labelledby="ai-cta-heading">
        <div className="site-container">
          <Reveal>
            <div className="contact-surface grid justify-items-center gap-5 rounded-[32px] border border-beige/20 p-[clamp(32px,6vw,68px)] text-center text-sand shadow-soft">
              <h2 id="ai-cta-heading" className="max-w-[20ch]">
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
