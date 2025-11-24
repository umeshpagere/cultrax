import HomeHero from '../sections/HomeHero';
import WhySection from '../sections/WhySection';
import FeaturesSection from '../sections/FeaturesSection';
import ImpactSection from '../sections/ImpactSection';
import TechStackSection from '../sections/TechStackSection';
import TeamSection from '../sections/TeamSection';
import ContactSection from '../sections/ContactSection';

const HomePage = () => (
  <div className="space-y-16">
    <HomeHero />
    <WhySection />
    <FeaturesSection />
    <ImpactSection />
    <TechStackSection />
    <TeamSection />
    <ContactSection />
  </div>
);

export default HomePage;


