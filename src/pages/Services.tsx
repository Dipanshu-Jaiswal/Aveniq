import Seo from '../components/common/Seo';
import ServiceGrid from '../components/landing/ServiceGrid';
import SecuritySection from '../components/landing/SecuritySection';
import TechStrip from '../components/landing/TechStrip';
import ContactSection from '../components/landing/ContactSection';
import { pageSeo } from '../constants/seo';

export default function Services() {
  return (
    <>
      <Seo {...pageSeo.services} />
      <ServiceGrid headingLevel="h1" />
      <SecuritySection />
      <TechStrip />
      <ContactSection />
    </>
  );
}
