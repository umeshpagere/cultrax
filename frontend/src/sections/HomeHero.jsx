import { Link } from 'react-router-dom';
import { hero } from '../data/homeContent';
import GlassCard from '../components/GlassCard';

const HomeHero = () => (
  <section id="home" className="grid gap-12 lg:grid-cols-2 lg:items-center">
    <div className="space-y-8">
      <p className="text-xs uppercase tracking-[0.4em] text-gold/80">
        CulturaX Concierge
      </p>
      <h1 className="font-display text-4xl leading-tight text-white md:text-5xl lg:text-6xl">
        {hero.title}
      </h1>
      <p className="text-lg text-white/70">{hero.subtitle}</p>
      <div className="flex flex-wrap gap-4">
        <Link
          to="/quizzes"
          className="rounded-full bg-gradient-to-tr from-gold to-gold-strong px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-midnight shadow-glow"
        >
          {hero.ctaPrimary}
        </Link>
        <Link
          to="/login"
          className="rounded-full border border-white/30 px-6 py-3 text-sm uppercase tracking-[0.2em] text-white/80"
        >
          {hero.ctaSecondary}
        </Link>
      </div>
    </div>
    <GlassCard className="grid h-full place-items-center border-white/10 bg-aurora/40 overflow-hidden">
      <video
        className="w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source
          src="C:\Users\praya\tanvi\curturalX\backend\video.mp4"
          type="video/mp4"
        />
        <div className="font-mono text-xs uppercase tracking-[0.6em] text-gold/80">
          Hologram Placeholder
        </div>
        <p className="mt-6 max-w-sm text-center text-sm text-white/60">
          Drop your custom AR banner or render here. Supports MP4, Lottie, or live
          telemetry from Unity Reflect.
        </p>
      </video>
    </GlassCard>
  </section>
);

export default HomeHero;


