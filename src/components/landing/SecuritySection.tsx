import Reveal from '../common/Reveal';
import SectionHeader from '../common/SectionHeader';
import { securityContent } from '../../constants/content';

function SecurityIcon({ id }: { id: string }) {
  switch (id) {
    case 'secure-login':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8 11V8a4 4 0 1 1 8 0v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'role-based-access':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M3.5 19a5.5 5.5 0 0 1 11 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M16 11h5M18.5 8.5v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'https':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'input-validation':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8.5 12l2.3 2.3L15.5 9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 12a8 8 0 1 1 2.3 5.7M4 17v-5h5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export default function SecuritySection() {
  return (
    <section id="security" className="py-[clamp(56px,8vw,96px)]" aria-labelledby="security-heading">
      <div className="site-container">
        <SectionHeader
          id="security-heading"
          eyebrow={securityContent.eyebrow}
          title={securityContent.headline}
          lead={securityContent.lead}
        />

        <div className="grid grid-cols-1 gap-4 min-[721px]:grid-cols-2 min-[981px]:grid-cols-3">
          {securityContent.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 65}>
              <div className="group h-full">
                <article className="flex h-full flex-col gap-3 rounded-[20px] border border-ink/14 bg-sand p-6 shadow-[0_8px_24px_-18px_rgba(15,42,46,0.2)] transition-transform duration-250 ease-out group-hover:-translate-y-1 group-hover:border-deep-green motion-reduce:transition-none">
                  <div className="grid h-10 w-10 place-items-center rounded-[11px] bg-deep-green text-beige">
                    <SecurityIcon id={item.id} />
                  </div>
                  <h3>{item.title}</h3>
                  <p className="text-[0.93rem] text-ink/72">{item.text}</p>
                </article>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
