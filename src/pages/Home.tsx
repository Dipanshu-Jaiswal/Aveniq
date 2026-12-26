import Seo from '../components/common/Seo';
import HeroSection from '../components/landing/HeroSection';
import TechStrip from '../components/landing/TechStrip';
import ServiceGrid from '../components/landing/ServiceGrid';
import WorkSection from '../components/landing/WorkSection';
import HowItWorks from '../components/landing/HowItWorks';
import SecuritySection from '../components/landing/SecuritySection';
import AboutSection from '../components/landing/AboutSection';
import FounderSection from '../components/landing/FounderSection';
import FaqSection from '../components/landing/FaqSection';
import ContactSection from '../components/landing/ContactSection';
import { pageSeo } from '../constants/seo';

export default function Home() {
  return (
    <>
      <Seo {...pageSeo.home} />
      <HeroSection />
      <TechStrip />
      <ServiceGrid />
      <WorkSection />
      <HowItWorks />
      <SecuritySection />
      <AboutSection />
      <FounderSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
