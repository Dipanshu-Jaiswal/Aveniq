import SectionHeader from '../common/SectionHeader';
import ZigzagTimeline from '../common/ZigzagTimeline';
import { processSteps } from '../../constants/content';

interface HowItWorksProps {
  headingLevel?: 'h1' | 'h2';
}

export default function HowItWorks({ headingLevel = 'h2' }: HowItWorksProps) {
  return (
    <section id="process" className="py-[clamp(56px,8vw,96px)]" aria-labelledby="process-heading">
      <div className="site-container">
        <SectionHeader
          id="process-heading"
          as={headingLevel}
          eyebrow="Process"
          title="Idea, Plan, Design, Develop, Launch, Maintain."
          lead="Six straightforward stages so you always know what is happening next and what you will receive."
        />

        <ZigzagTimeline steps={processSteps} ariaLabel="Project process steps" />
      </div>
    </section>
  );
}
