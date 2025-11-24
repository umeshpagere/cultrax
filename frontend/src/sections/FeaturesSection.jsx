import { features } from '../data/homeContent';
import SectionTitle from '../components/SectionTitle';
import GlassCard from '../components/GlassCard';

const FeaturesSection = () => (
  <section id="features" className="mt-24">
    <SectionTitle
      eyebrow="Capabilities"
      title="Core Features"
      subtitle="Every interaction is tuned for a premium concierge-grade cultural journey."
    />
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {features.map((feature) => (
        <GlassCard key={feature.title}>
          <h3 className="font-display text-xl text-gold">{feature.title}</h3>
          <p className="mt-3 text-sm text-white/70">{feature.copy}</p>
        </GlassCard>
      ))}
    </div>
  </section>
);

export default FeaturesSection;


