import SectionHeader from '../common/SectionHeader';
import StackedFaq from '../common/StackedFaq';
import { faqs } from '../../constants/content';

export default function FaqSection() {
  return (
    <section id="faq" className="section" aria-labelledby="faq-heading">
      <div className="container">
        <div className="faq-layout faq-layout--stacked">
          <div className="faq-sticky-head">
            <SectionHeader
              id="faq-heading"
              eyebrow="FAQ"
              title="Common questions before we start."
              lead="Still unsure whether your project is a fit? Send a quick note in the form below and we will reply with a direct answer."
            />
          </div>

          <StackedFaq items={faqs} ariaLabel="Common questions before we start" />
        </div>
      </div>
    </section>
  );
}
