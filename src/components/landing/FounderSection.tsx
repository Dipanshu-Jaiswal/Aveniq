import Reveal from '../common/Reveal';
import SectionHeader from '../common/SectionHeader';
import { founders, type Founder } from '../../constants/founder';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'A';
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return `${parts[0].charAt(0)}${parts[parts.length - 1].charAt(0)}`.toUpperCase();
}

function FounderCard({ founder, delay }: { founder: Founder; delay: number }) {
  const linkedin = founder.links.linkedin?.trim();
  const github = founder.links.github?.trim();
  const email = founder.links.email?.trim();
  const hasLinks = Boolean(linkedin || github || email);

  return (
    <Reveal delay={delay}>
      <article className="grid grid-cols-1 items-center gap-[clamp(24px,4vw,44px)] rounded-[28px] border border-ink/14 bg-sand p-[clamp(24px,4vw,40px)] shadow-soft min-[761px]:grid-cols-[minmax(0,260px)_minmax(0,1fr)]">
        {/* Stationary hover wrapper around photo/avatar (prevents shaking) */}
        <div className="group mx-auto w-full max-w-[260px] min-[761px]:mx-0">
          <div className="relative aspect-square w-full overflow-hidden rounded-[22px] border border-deep-green/18 bg-deep-green shadow-[0_14px_30px_-18px_rgba(15,42,46,0.45)]">
            {founder.photo ? (
              <img
                src={founder.photo}
                alt={founder.photoAlt ?? `Portrait of ${founder.name}, ${founder.role} at Aveniq`}
                className="block h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:transition-none"
                loading="lazy"
              />
            ) : (
              <div
                className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_75%_20%,rgba(232,220,196,0.16),transparent_48%),linear-gradient(145deg,var(--color-deep-green)_0%,var(--color-ink)_100%)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:transition-none"
                role="img"
                aria-label={`${founder.name} initials avatar`}
              >
                <span className="font-sans text-[clamp(3.2rem,6vw,4.5rem)] font-bold leading-none tracking-[-0.03em] text-beige">
                  {getInitials(founder.name)}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Details column */}
        <div className="grid content-start gap-4 text-center min-[761px]:text-left">
          <div className="grid justify-items-center gap-1.5 min-[761px]:justify-items-start">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-teal px-3 py-1 font-mono text-[0.74rem] font-medium uppercase tracking-[0.06em] text-sand">
              {founder.role}
            </span>
            <h3 className="text-[clamp(1.5rem,2.6vw,2rem)] font-bold tracking-[-0.02em] text-deep-green">
              {founder.name}
            </h3>
          </div>

          <p className="max-w-[58ch] text-[0.98rem] leading-[1.68] text-deep-green/85">
            {founder.bio}
          </p>

          {founder.skills.length > 0 ? (
            <ul
              className="m-0 flex list-none flex-wrap justify-center gap-2 p-0 min-[761px]:justify-start"
              aria-label={`${founder.name} skills`}
            >
              {founder.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-deep-green/20 bg-beige/75 px-3 py-1 font-mono text-[0.74rem] font-medium text-deep-green"
                >
                  {skill}
                </li>
              ))}
            </ul>
          ) : null}

          {hasLinks ? (
            <div className="flex flex-wrap justify-center gap-2.5 pt-1 min-[761px]:justify-start">
              {linkedin ? (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${founder.name} on LinkedIn`}
                  className="group/link inline-flex rounded-full"
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-deep-green/20 bg-beige px-4 py-2 text-[0.86rem] font-semibold text-deep-green transition-transform duration-200 ease-out group-hover/link:-translate-y-0.5 group-hover/link:bg-deep-green group-hover/link:text-sand motion-reduce:transition-none">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.05 8.22C14.28 8.22 13.32 9.19 12.86 9.93V8.5H9.5C9.54 9.47 9.5 19.5 9.5 19.5H12.86V13.36C12.86 13.02 12.89 12.69 12.99 12.45C13.26 11.78 13.87 11.09 14.9 11.09C16.24 11.09 17.07 12.11 17.07 13.6V19.5H20.44V13.02Z" />
                    </svg>
                    LinkedIn
                  </span>
                </a>
              ) : null}

              {github ? (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${founder.name} on GitHub`}
                  className="group/link inline-flex rounded-full"
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-deep-green/20 bg-beige px-4 py-2 text-[0.86rem] font-semibold text-deep-green transition-transform duration-200 ease-out group-hover/link:-translate-y-0.5 group-hover/link:bg-deep-green group-hover/link:text-sand motion-reduce:transition-none">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.72 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.8 0 .27.18.6.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
                    </svg>
                    GitHub
                  </span>
                </a>
              ) : null}

              {email ? (
                <a
                  href={`mailto:${email}`}
                  aria-label={`Email ${founder.name}`}
                  className="group/link inline-flex rounded-full"
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-deep-green/20 bg-beige px-4 py-2 text-[0.86rem] font-semibold text-deep-green transition-transform duration-200 ease-out group-hover/link:-translate-y-0.5 group-hover/link:bg-deep-green group-hover/link:text-sand motion-reduce:transition-none">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.9" />
                      <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Email
                  </span>
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </article>
    </Reveal>
  );
}

export default function FounderSection() {
  return (
    <section id="founder" className="py-[clamp(56px,8vw,96px)]" aria-labelledby="founder-heading">
      <div className="site-container">
        <SectionHeader
          id="founder-heading"
          eyebrow="Meet the founder"
          title="The person behind Aveniq."
          lead="Direct communication with the person planning, designing, and building your solution."
        />

        <div className="grid gap-6">
          {founders.map((founder, index) => (
            <FounderCard key={founder.id} founder={founder} delay={index * 90} />
          ))}
        </div>
      </div>
    </section>
  );
}
