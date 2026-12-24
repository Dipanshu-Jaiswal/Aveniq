import Seo from '../components/common/Seo';
import ContactSection from '../components/landing/ContactSection';
import FaqSection from '../components/landing/FaqSection';
import { pageSeo } from '../constants/seo';

export default function Contact() {
  return (
    <>
      <Seo {...pageSeo.contact} />
      <ContactSection headingLevel="h1" />
      <FaqSection />
    </>
  );
}
