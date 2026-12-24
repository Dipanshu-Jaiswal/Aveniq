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
    <section className="hero-section">
      <div className="container">
        <div className="hero">
          <div className="hero-copy">
            <span className="eyebrow eyebrow--dark">{heroContent.eyebrow}</span>
            <h1>{heroContent.headline}</h1>
            <p className="hero-lead">{heroContent.subheadline}</p>
            <div className="hero-actions">
              <Link to="/#contact" className="btn btn--primary">
                {heroContent.primaryCta}
              </Link>
              <Link to="/#work" className="btn btn--secondary-dark">
                {heroContent.secondaryCta}
              </Link>
            </div>
            <div className="hero-meta" aria-label="Studio focus areas">
              <span>Automation</span>
              <span>AI Integration</span>
              <span>Web &amp; Apps</span>
            </div>
          </div>

          <aside
            className="workflow-card"
            aria-label="Animated example workflow: Order, Check, Invoice, Team update"
          >
            <div className="workflow-header">
              <div className="workflow-title-group">
                <span className="workflow-title">{heroContent.workflowTitle}</span>
                <span className="workflow-sub">{heroContent.workflowSubtitle}</span>
              </div>
              <button
                type="button"
                className="workflow-live"
                aria-pressed={isPaused}
                onClick={() => setIsPaused((prev) => !prev)}
              >
                <span
                  className={`live-dot ${isPaused ? 'is-paused' : ''}`}
                  aria-hidden="true"
                />
                {isPaused ? 'Paused' : 'Simulating'}
              </button>
            </div>

            <ol className="workflow-list">
              {workflowSteps.map((step, index) => {
                const isActive = index === activeIndex;
                const isDone = index < activeIndex;
                return (
                  <li key={step.id}>
                    <button
                      type="button"
                      className={`workflow-step ${isActive ? 'is-active' : ''} ${
                        isDone ? 'is-done' : ''
                      }`}
                      style={{ width: '100%', textAlign: 'left' }}
                      aria-current={isActive ? 'step' : undefined}
                      onClick={() => {
                        setActiveIndex(index);
                        setIsPaused(true);
                      }}
                    >
                      <span className="workflow-index">{step.index}</span>
                      <span className="workflow-step-body">
                        <span className="workflow-step-title">{step.title}</span>
                        <span className="workflow-step-detail">{step.detail}</span>
                        <span className="workflow-step-code">{step.payload}</span>
                      </span>
                      <span className="workflow-status">
                        {isActive ? 'Active' : isDone ? step.statusLabel : 'Queued'}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="workflow-footer">
              <span>
                Step {activeIndex + 1} of {workflowSteps.length}
              </span>
              <div className="workflow-bar" aria-hidden="true">
                <div
                  className="workflow-bar-fill"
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
