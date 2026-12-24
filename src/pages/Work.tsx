import Seo from '../components/common/Seo';
import SectionHeader from '../components/common/SectionHeader';
import ProjectCard from '../components/common/ProjectCard';
import ContactSection from '../components/landing/ContactSection';
import { projects } from '../constants/projects';
import { pageSeo } from '../constants/seo';

export default function Work() {
  return (
    <>
      <Seo {...pageSeo.work} />
      <section className="py-[clamp(56px,8vw,96px)]" aria-labelledby="work-page-heading">
        <div className="site-container">
          <SectionHeader
            id="work-page-heading"
            as="h1"
            eyebrow="Work"
            title="Live applications we have built."
            lead="Browse shipped projects from Aveniq, from initial idea through full stack development and launch."
          />

          <div className="grid grid-cols-[repeat(auto-fit,minmax(290px,1fr))] gap-5">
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
