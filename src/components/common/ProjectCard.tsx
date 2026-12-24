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
  const coverClass = [
    'project-cover',
    project.image ? 'has-image' : '',
    project.coverVariant === 'edtech' ? 'project-cover--edtech' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Reveal delay={delay}>
      <article className="card project-card">
        <div className={coverClass}>
          {project.status ? (
            <span className="project-badge">{project.status}</span>
          ) : null}

          {project.image ? (
            <img
              src={project.image}
              alt={project.imageAlt ?? `${project.name} screenshot`}
              className="project-cover-img"
              loading="lazy"
            />
          ) : (
            <div className="project-cover-graphic" aria-hidden="true">
              {project.coverVariant === 'edtech' ? (
                <div className="project-cover-frame">
                  <span className="project-cover-play">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5.5v13l10-6.5L8 5.5Z" />
                    </svg>
                  </span>
                  <div className="project-cover-lines">
                    <span className="project-cover-line is-wide" />
                    <span className="project-cover-line is-short" />
                  </div>
                </div>
              ) : (
                <span className="project-cover-monogram">{monogram}</span>
              )}
              <span className="project-cover-name">{shortTitle}</span>
              {displayDomain ? (
                <span className="project-cover-url">{displayDomain}</span>
              ) : null}
            </div>
          )}
        </div>

        <div className="project-body">
          <h3>{project.name}</h3>
          <p className="service-desc">{project.description}</p>

          {project.features && project.features.length > 0 ? (
            <ul className="project-features" aria-label={`${project.name} key features`}>
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          ) : null}

          {liveUrl ? (
            <div className="project-actions">
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--dark btn--sm"
              >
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
              </a>
            </div>
          ) : null}
        </div>
      </article>
    </Reveal>
  );
}
