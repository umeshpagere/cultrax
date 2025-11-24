import { team } from '../data/homeContent';
import SectionTitle from '../components/SectionTitle';
import GlassCard from '../components/GlassCard';

const TeamSection = () => (
  <section id="team" className="mt-24">
    <SectionTitle
      eyebrow="Crew"
      title="Meet the Team"
      subtitle="Multidisciplinary squad blending creative, technical, and cultural expertise."
    />
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {team.map((member) => (
        <GlassCard key={member.name} className="space-y-3">
          <div className="h-32 rounded-2xl border border-white/10 bg-white/5" />
          <div>
            <h3 className="font-display text-xl text-white">{member.name}</h3>
            <p className="text-xs uppercase tracking-[0.3em] text-gold/70">
              {member.role}
            </p>
          </div>
          <p className="text-sm text-white/70">{member.bio}</p>
        </GlassCard>
      ))}
    </div>
  </section>
);

export default TeamSection;


