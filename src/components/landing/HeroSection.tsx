import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { heroContent, workflowSteps } from '../../constants/content';

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % workflowSteps.length);
    }, 2200);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const progressPercent = ((activeIndex + 1) / workflowSteps.length) * 100;

  return (
    <section className="pb-[clamp(28px,5vw,48px)] pt-[clamp(20px,4vw,36px)]">
      <div className="site-container">
        <div className="hero-surface hero-focus relative grid grid-cols-1 items-center gap-[clamp(32px,5vw,56px)] overflow-hidden rounded-[32px] border border-lime/16 p-[clamp(28px,5vw,64px)] text-sand shadow-soft min-[981px]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.95fr)]">
          <div className="hero-copy-stagger relative z-[1] grid gap-5">
            <span className="eyebrow-pill eyebrow-pill-dark inline-flex w-fit items-center gap-2 rounded-full border border-lime/30 bg-ink/45 px-3 py-1.5 font-mono text-[0.78rem] font-medium uppercase tracking-[0.08em] text-lime">
              {heroContent.eyebrow}
            </span>
            <h1>{heroContent.headline}</h1>
            <p className="max-w-[50ch] text-[clamp(1rem,1.45vw,1.12rem)] text-sand/78">
              {heroContent.subheadline}
            </p>
            <div className="mt-1 flex flex-wrap gap-3">
              <Link to="/#contact" className="group inline-flex rounded-full">
                <span className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent bg-lime px-6 py-[13px] text-[0.95rem] font-semibold text-ink shadow-[0_8px_24px_-10px_rgba(198,243,107,0.7)] transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:bg-lime-bright group-hover:shadow-[0_12px_28px_-10px_rgba(198,243,107,0.85)] motion-reduce:transition-none">
                  {heroContent.primaryCta}
                </span>
              </Link>
              <Link to="/#work" className="group inline-flex rounded-full">
                <span className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-sand/30 bg-sand/8 px-6 py-[13px] text-[0.95rem] font-semibold text-sand transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:border-lime group-hover:bg-sand/16 motion-reduce:transition-none">
                  {heroContent.secondaryCta}
                </span>
              </Link>
            </div>
            <div
              className="mt-1 flex flex-wrap gap-4 font-mono text-[0.78rem] text-sand/65"
              aria-label="Studio focus areas"
            >
              <span className="hero-meta-dot inline-flex items-center gap-1.5">Automation</span>
              <span className="hero-meta-dot inline-flex items-center gap-1.5">AI Integration</span>
              <span className="hero-meta-dot inline-flex items-center gap-1.5">Web &amp; Apps</span>
            </div>
          </div>

          <aside
            className="workflow-anim relative z-[1] grid animate-[var(--animate-workflow-rise)] gap-3.5 rounded-[20px] border border-sand/18 bg-ink/72 p-5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55)] backdrop-blur-[10px]"
            aria-label="Animated example workflow: Order, Check, Invoice, Team update"
          >
            <div className="flex items-center justify-between gap-3 border-b border-sand/14 pb-3">
              <div className="grid gap-0.5">
                <span className="text-[0.95rem] font-semibold text-sand">
                  {heroContent.workflowTitle}
                </span>
                <span className="font-mono text-[0.72rem] text-sand/60">
                  {heroContent.workflowSubtitle}
                </span>
              </div>
              <button
                type="button"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-lime/30 bg-lime/12 px-2.5 py-1 font-mono text-[0.72rem] text-lime"
                aria-pressed={isPaused}
                onClick={() => setIsPaused((prev) => !prev)}
              >
                <span
                  className={`h-[7px] w-[7px] rounded-full bg-lime ${
                    isPaused ? 'opacity-55' : 'live-dot-anim animate-[var(--animate-pulse-dot)]'
                  }`}
                  aria-hidden="true"
                />
                {isPaused ? 'Paused' : 'Simulating'}
              </button>
            </div>

            <ol className="m-0 grid list-none gap-2.5 p-0">
              {workflowSteps.map((step, index) => {
                const isActive = index === activeIndex;
                const isDone = index < activeIndex;
                return (
                  <li key={step.id}>
                    <button
                      type="button"
                      className={`relative grid w-full cursor-pointer grid-cols-[28px_minmax(0,1fr)] items-start gap-3 rounded-[14px] border p-3 text-left transition-[border-color,background-color,transform] duration-250 ease-out hover:border-lime/35 min-[721px]:grid-cols-[32px_minmax(0,1fr)_auto] motion-reduce:transition-none ${
                        isActive
                          ? 'translate-x-1 border-lime bg-lime/11'
                          : isDone
                            ? 'border-lime/28 bg-sand/4'
                            : 'border-sand/10 bg-sand/4'
                      }`}
                      aria-current={isActive ? 'step' : undefined}
                      onClick={() => {
                        setActiveIndex(index);
                        setIsPaused(true);
                      }}
                    >
                      <span
                        className={`grid h-8 w-8 place-items-center rounded-[9px] font-mono text-[0.78rem] font-medium transition-[background-color,color] duration-250 ease-out motion-reduce:transition-none ${
                          isActive
                            ? 'bg-lime text-ink'
                            : isDone
                              ? 'bg-lime/22 text-lime'
                              : 'bg-sand/10 text-sand'
                        }`}
                      >
                        {step.index}
                      </span>
                      <span className="grid gap-0.5">
                        <span className="text-[0.92rem] font-semibold text-sand">{step.title}</span>
                        <span className="text-[0.78rem] leading-[1.4] text-sand/68">
                          {step.detail}
                        </span>
                        <span className="mt-1 font-mono text-[0.7rem] text-lime opacity-90">
                          {step.payload}
                        </span>
                      </span>
                      <span
                        className={`col-start-2 w-fit whitespace-nowrap rounded-full bg-ink/60 px-2 py-[3px] font-mono text-[0.68rem] min-[721px]:col-start-auto ${
                          isActive || isDone ? 'text-lime' : 'text-sand/55'
                        }`}
                      >
                        {isActive ? 'Active' : isDone ? step.statusLabel : 'Queued'}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="flex items-center justify-between gap-3 pt-1 font-mono text-[0.72rem] text-sand/58">
              <span>
                Step {activeIndex + 1} of {workflowSteps.length}
              </span>
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-sand/14" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-lime transition-[width] duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span>Demo flow</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
