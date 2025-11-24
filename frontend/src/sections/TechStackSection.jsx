import { techStack } from '../data/homeContent';
import SectionTitle from '../components/SectionTitle';
import GlassCard from '../components/GlassCard';

const TechStackSection = () => (
  <section id="techstack" className="mt-24">
    <SectionTitle
      eyebrow="Stack"
      title="Tech Stack"
      subtitle="Battle-tested choices from pipeline to production."
    />
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {techStack.map((tech) => (
        <GlassCard key={tech.title}>
          <h3 className="font-display text-xl text-gold">{tech.title}</h3>
          <p className="mt-3 text-sm text-white/70">{tech.copy}</p>
        </GlassCard>
      ))}
    </div>
  </section>
);

export default TechStackSection;


