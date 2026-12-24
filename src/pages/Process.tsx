import Seo from '../components/common/Seo';
import HowItWorks from '../components/landing/HowItWorks';
import SecuritySection from '../components/landing/SecuritySection';
import FaqSection from '../components/landing/FaqSection';
import ContactSection from '../components/landing/ContactSection';
import { pageSeo } from '../constants/seo';

export default function Process() {
  return (
    <>
      <Seo {...pageSeo.process} />
      <HowItWorks headingLevel="h1" />
      <SecuritySection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
