import Reveal from '../common/Reveal';
import SectionHeader from '../common/SectionHeader';
import { services, type ServiceIconName } from '../../constants/content';

interface ServiceGridProps {
  headingLevel?: 'h1' | 'h2';
}

function ServiceIcon({ name }: { name: ServiceIconName }) {
  switch (name) {
    case 'web-apps':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M3 9h18M9 14l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'mobile-apps':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="7" y="2.5" width="10" height="19" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M10.5 18.5h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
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
          <path d="M19 16l.8 2 .8.8-.8.8-.8 2-.8-2-.8-.8.8-.8.8-2Z" fill="currentColor" />
        </svg>
      );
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
    case 'websites':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'maintenance':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M9 12h6M12 9v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function ServiceGrid({ headingLevel = 'h2' }: ServiceGridProps) {
  return (
    <section id="services" className="py-[clamp(56px,8vw,96px)]" aria-labelledby="services-heading">
      <div className="site-container">
        <SectionHeader
          id="services-heading"
          as={headingLevel}
          eyebrow="Services"
          title="Custom web application development, mobile apps, and ongoing care."
          lead="We handle full stack development, AI solutions, automation, websites, and software maintenance so you can keep one reliable team."
        />

        <div className="grid grid-cols-1 gap-[18px] min-[721px]:grid-cols-2 min-[981px]:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 65}>
              <div className="group h-full">
                <article className="flex h-full flex-col gap-3.5 rounded-[20px] border border-ink/14 bg-sand p-[clamp(22px,3vw,30px)] text-ink shadow-[0_8px_24px_-18px_rgba(15,42,46,0.25)] transition-transform duration-250 ease-out group-hover:-translate-y-1.5 group-hover:border-deep-green group-hover:shadow-hover motion-reduce:transition-none">
                  <div className="grid h-11 w-11 place-items-center rounded-[12px] bg-deep-green/10 text-deep-green transition-transform duration-250 ease-out group-hover:scale-[1.06] motion-reduce:transition-none">
                    <ServiceIcon name={service.icon} />
                  </div>
                  <h3>{service.title}</h3>
                  <p className="text-[0.95rem] text-ink/72">{service.summary}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-1.5">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-ink/14 bg-ink/6 px-2.5 py-[5px] font-mono text-[0.72rem] text-ink"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
