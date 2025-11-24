import { impact } from '../data/homeContent';
import SectionTitle from '../components/SectionTitle';
import GlassCard from '../components/GlassCard';

const ImpactSection = () => (
  <section id="impact" className="mt-24">
    <SectionTitle
      eyebrow="Impact"
      title="Impact & Benefits"
      subtitle="Social-good metrics that matter for NEP, SDGs, and tourism growth."
    />
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {impact.map((statement) => (
        <GlassCard key={statement}>
          <p className="text-sm text-white/75">{statement}</p>
        </GlassCard>
      ))}
    </div>
  </section>
);

export default ImpactSection;


