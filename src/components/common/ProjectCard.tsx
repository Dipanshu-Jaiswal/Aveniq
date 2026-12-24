import Reveal from './Reveal';
import type { Project } from '../../constants/projects';

interface ProjectCardProps {
  project: Project;
  delay?: number;
}

export default function ProjectCard({ project, delay = 0 }: ProjectCardProps) {
  const shortTitle = project.name.split('(')[0].trim();
  const monogram = shortTitle.charAt(0).toUpperCase() || 'P';
  const liveUrl = project.liveUrl?.trim();
  const displayDomain = liveUrl
    ? liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : null;

  const coverBgClass = project.coverVariant === 'edtech' ? 'cover-edtech-bg' : 'cover-grid-bg';
  const coverPadClass = project.image ? 'p-0' : 'p-6';

  return (
    <Reveal delay={delay}>
      <div className="group/card h-full">
        <article className="flex h-full flex-col overflow-hidden rounded-[20px] border border-ink/14 bg-sand shadow-[0_8px_24px_-18px_rgba(15,42,46,0.25)] transition-transform duration-250 ease-out group-hover/card:-translate-y-1.5 group-hover/card:border-deep-green group-hover/card:shadow-hover motion-reduce:transition-none">
        <div
          className={`relative grid h-[220px] place-items-center overflow-hidden border-b border-ink/14 ${coverBgClass} ${coverPadClass}`}
        >
          {project.status ? (
            <span className="absolute right-3.5 top-3.5 z-[2] rounded-full bg-lime px-2.5 py-1 font-mono text-[0.7rem] font-medium uppercase tracking-[0.06em] text-ink">
              {project.status}
            </span>
          ) : null}

          {project.image ? (
            <img
              src={project.image}
              alt={project.imageAlt ?? `${project.name} screenshot`}
              className="block h-full w-full object-cover transition-transform duration-350 ease-out group-hover/card:scale-[1.03] motion-reduce:transition-none"
              loading="lazy"
            />
          ) : (
            <div className="relative z-[1] grid justify-items-center gap-2 text-center" aria-hidden="true">
              {project.coverVariant === 'edtech' ? (
                <div className="mb-1 flex w-[min(210px,100%)] items-center gap-3 rounded-[14px] border border-sand/22 bg-sand/10 px-4 py-3 backdrop-blur-[6px]">
                  <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-[10px] bg-lime text-ink">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5.5v13l10-6.5L8 5.5Z" />
                    </svg>
                  </span>
                  <div className="grid flex-1 gap-1.5">
                    <span className="block h-1.5 w-full rounded-full bg-sand/42" />
                    <span className="block h-1.5 w-[62%] rounded-full bg-lime/72" />
                  </div>
                </div>
              ) : (
                <span className="grid h-12 w-12 place-items-center rounded-[14px] bg-lime text-[1.35rem] font-bold text-ink shadow-[0_12px_28px_-12px_rgba(198,243,107,0.65)]">
                  {monogram}
                </span>
              )}
              <span className="text-[clamp(1.5rem,2.8vw,2.1rem)] font-bold leading-[1.1] tracking-[-0.03em] text-sand">
                {shortTitle}
              </span>
              {displayDomain ? (
                <span className="font-mono text-[0.74rem] text-sand/70">{displayDomain}</span>
              ) : null}
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-3 p-6">
          <h3>{project.name}</h3>
          <p className="text-[0.95rem] text-ink/72">{project.description}</p>

          {project.features && project.features.length > 0 ? (
            <ul
              className="m-0 grid list-none gap-2 p-0 pt-1"
              aria-label={`${project.name} key features`}
            >
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="feature-dot relative pl-5 text-[0.9rem] leading-[1.45] text-ink/72"
                >
                  {feature}
                </li>
              ))}
            </ul>
          ) : null}

          {liveUrl ? (
            <div className="mt-auto pt-2">
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex rounded-full"
              >
                <span className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent bg-deep-green px-[18px] py-[9px] text-[0.88rem] font-semibold text-sand transition-transform duration-200 ease-out group-hover/btn:-translate-y-0.5 group-hover/btn:bg-ink motion-reduce:transition-none">
                  View live
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M7 17L17 7M17 7H9M17 7v8"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>
            </div>
          ) : null}
        </div>
        </article>
      </div>
    </Reveal>
  );
}
