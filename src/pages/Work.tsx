import SectionHeader from '../components/common/SectionHeader';
import ProjectCard from '../components/common/ProjectCard';
import ContactSection from '../components/landing/ContactSection';
import { projects } from '../constants/projects';

export default function Work() {
  return (
    <>
      <section className="section work-page-section" aria-labelledby="work-page-heading">
        <div className="container">
          <SectionHeader
            id="work-page-heading"
            eyebrow="Work"
            title="Live projects we have built."
            lead="Browse shipped projects from Aveniq. To add a new project, append an entry in src/constants/projects.ts."
          />

          <div className="projects-grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} delay={index * 90} />
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
