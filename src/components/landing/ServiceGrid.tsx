import Reveal from '../common/Reveal';
import SectionHeader from '../common/SectionHeader';
import { services, type ServiceIconName } from '../../constants/content';

function ServiceIcon({ name }: { name: ServiceIconName }) {
  switch (name) {
    case 'automation':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 7h6m4 0h6M4 17h10m4 0h2M10 7a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm4 10a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'ai':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3l2.1 5.2L19 10l-4.9 1.8L12 17l-2.1-5.2L5 10l4.9-1.8L12 3Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M19 16l.8 2 .8.8-.8.8-.8 2-.8-2-.8-.8.8-.8.8-2Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'web':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="3"
            y="4"
            width="18"
            height="16"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M3 9h18M8 6.5h.01M11 6.5h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'apps':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <rect x="13" y="4" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <rect x="4" y="13" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <rect x="13" y="13" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'seo':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 17l5-5 4 3 7-8"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M15 7h5v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export default function ServiceGrid() {
  return (
    <section id="services" className="section" aria-labelledby="services-heading">
      <div className="container">
        <SectionHeader
          id="services-heading"
          eyebrow="Services"
          title="Everything needed to automate, launch, and scale."
          lead="Focused engineering across five disciplines—shipped as standalone builds or combined into one cohesive system."
        />

        <div className="services-grid">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={service.featured ? 'service-col-featured' : 'service-col'}
            >
              <Reveal delay={index * 70}>
                <article
                  className={`card ${service.featured ? 'service-card--featured' : ''}`}
                >
                  <div className="service-icon">
                    <ServiceIcon name={service.icon} />
                  </div>
                  <h3>{service.title}</h3>
                  <p className="service-desc">{service.summary}</p>
                  <div className="chip-list">
                    {service.deliverables.map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
