import HeroSection from '../components/landing/HeroSection';
import TechStrip from '../components/landing/TechStrip';
import ServiceGrid from '../components/landing/ServiceGrid';
import WorkSection from '../components/landing/WorkSection';
import HowItWorks from '../components/landing/HowItWorks';
import AboutSection from '../components/landing/AboutSection';
import FaqSection from '../components/landing/FaqSection';
import ContactSection from '../components/landing/ContactSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <TechStrip />
      <ServiceGrid />
      <WorkSection />
      <HowItWorks />
      <AboutSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
