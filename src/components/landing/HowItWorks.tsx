import SectionHeader from '../common/SectionHeader';
import ZigzagTimeline from '../common/ZigzagTimeline';
import { processSteps } from '../../constants/content';

export default function HowItWorks() {
  return (
    <section id="process" className="section" aria-labelledby="process-heading">
      <div className="container">
        <SectionHeader
          id="process-heading"
          eyebrow="How we work"
          title="From rough idea to live system in four clear stages."
          lead="No black-box sprints. You see every screen, rule, and milestone before it goes live."
        />

        <ZigzagTimeline steps={processSteps} ariaLabel="How we work steps" />
      </div>
    </section>
  );
}
