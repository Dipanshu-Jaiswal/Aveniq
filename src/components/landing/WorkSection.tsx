import { Link } from 'react-router-dom';
import SectionHeader from '../common/SectionHeader';
import ProjectCard from '../common/ProjectCard';
import { projects } from '../../constants/projects';

export default function WorkSection() {
  return (
    <section id="work" className="py-[clamp(56px,8vw,96px)]" aria-labelledby="work-heading">
      <div className="site-container">
        <div className="mb-[clamp(24px,4vw,36px)] flex flex-wrap items-end justify-between gap-5 [&>div]:mb-0">
          <SectionHeader
            id="work-heading"
            eyebrow="Work"
            title="Live projects we have built."
            lead="Explore shipped work from Aveniq."
          />
          <Link to="/work" className="group mb-1 inline-flex rounded-full">
            <span className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent bg-deep-green px-[18px] py-[9px] text-[0.88rem] font-semibold text-sand transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:bg-ink motion-reduce:transition-none">
              View all work
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(290px,1fr))] gap-5">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} delay={index * 90} />
          ))}
        </div>
      </div>
    </section>
  );
}
