import { whyHighlights } from '../data/homeContent';
import SectionTitle from '../components/SectionTitle';
import GlassCard from '../components/GlassCard';

const WhySection = () => (
  <section id="why" className="mt-24">
    <SectionTitle
      eyebrow="Reasons"
      title="Why CulturaX?"
      subtitle="Designed for travelers, educators, and tourism boards seeking cinematic AR experiences."
    />
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {whyHighlights.map((item) => (
        <GlassCard key={item}>
          <p className="text-sm text-white/75">{item}</p>
        </GlassCard>
      ))}
    </div>
  </section>
);

export default WhySection;


