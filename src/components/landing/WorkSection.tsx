import { Link } from 'react-router-dom';
import Reveal from '../common/Reveal';
import SectionHeader from '../common/SectionHeader';
import ProjectCard from '../common/ProjectCard';
import { projects } from '../../constants/projects';
import { workItems, type WorkPreviewKind } from '../../constants/content';

function ConceptPreview({ kind }: { kind: WorkPreviewKind }) {
  if (kind === 'automation') {
    return (
      <div className="mock-nodes" aria-hidden="true">
        <div className="mock-node">Order</div>
        <span className="mock-arrow">→</span>
        <div className="mock-node is-highlight">Check</div>
        <span className="mock-arrow">→</span>
        <div className="mock-node">Invoice</div>
      </div>
    );
  }

  if (kind === 'assistant') {
    return (
      <div className="mock-chat" aria-hidden="true">
        <div className="mock-bubble mock-bubble--user">
          Summarize onboarding steps for tier B accounts.
        </div>
        <div className="mock-bubble mock-bubble--ai">
          Found 3 steps from SOP v2.4 · Cited source attached.
        </div>
      </div>
    );
  }

  if (kind === 'commerce') {
    return (
      <div className="mock-store" aria-hidden="true">
        <div className="mock-tile">
          <div className="mock-tile-line" />
          <div className="mock-tile-line short" />
        </div>
        <div className="mock-tile">
          <div className="mock-tile-line" />
          <div className="mock-tile-line short" />
        </div>
        <div className="mock-tile">
          <div className="mock-tile-line" />
          <div className="mock-tile-line short" />
        </div>
      </div>
    );
  }

  return (
    <div className="mock-dash" aria-hidden="true">
      <div className="mock-dash-bars">
        <div className="mock-bar" style={{ height: '38%' }} />
        <div className="mock-bar" style={{ height: '58%' }} />
        <div className="mock-bar is-lime" style={{ height: '86%' }} />
        <div className="mock-bar" style={{ height: '52%' }} />
        <div className="mock-bar is-lime" style={{ height: '74%' }} />
        <div className="mock-bar" style={{ height: '44%' }} />
      </div>
    </div>
  );
}

export default function WorkSection() {
  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="container">
        <div className="work-section-top">
          <SectionHeader
            id="work-heading"
            eyebrow="Work"
            title="Live projects and example concepts."
            lead="Explore live projects below, followed by clearly labelled Concept demos showing how we approach architecture."
          />
          <Link to="/work" className="btn btn--dark btn--sm work-all-link">
            View all work
          </Link>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} delay={index * 90} />
          ))}
        </div>

        <div className="concepts-divider">
          <h3 className="concepts-subheading">Concept demos</h3>
        </div>

        <div className="work-grid">
          {workItems.map((item, index) => (
            <Reveal key={item.id} delay={index * 90}>
              <article className="card work-card">
                <div className="work-preview">
                  <span className="concept-badge">{item.badge}</span>
                  <ConceptPreview kind={item.preview} />
                </div>
                <div className="work-body">
                  <span className="work-meta">{item.category}</span>
                  <h3>{item.title}</h3>
                  <p className="service-desc">{item.summary}</p>
                  <p className="work-note">{item.note}</p>
                  <div className="chip-list">
                    {item.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
