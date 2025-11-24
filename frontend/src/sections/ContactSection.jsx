import SectionTitle from '../components/SectionTitle';
import GlassCard from '../components/GlassCard';

const ContactSection = () => (
  <section id="contact" className="mt-24">
    <SectionTitle
      eyebrow="Connect"
      title="Contact CulturaX"
      subtitle="Collaborate on pilots, licensing, or research engagements."
    />
    <GlassCard className="text-center text-lg text-white/80">
      <p>Reach us for demos, data rooms, or AR concierge pilots:</p>
      <p className="mt-4 font-display text-2xl text-gold">hello@culturax.io</p>
    </GlassCard>
  </section>
);

export default ContactSection;


