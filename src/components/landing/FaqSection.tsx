import SectionHeader from '../common/SectionHeader';
import StackedFaq from '../common/StackedFaq';
import { faqs } from '../../constants/content';

export default function FaqSection() {
  return (
    <section id="faq" className="py-[clamp(56px,8vw,96px)]" aria-labelledby="faq-heading">
      <div className="site-container">
        <div className="grid grid-cols-1 items-start gap-[clamp(24px,5vw,56px)] min-[981px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="self-start min-[981px]:sticky min-[981px]:top-[104px]">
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
