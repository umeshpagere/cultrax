import { Link } from 'react-router-dom';
import GlassCard from '../components/GlassCard';

const NotFoundPage = () => (
  <div className="mx-auto max-w-2xl text-center">
    <GlassCard>
      <p className="text-xs uppercase tracking-[0.3em] text-white/60">404</p>
      <h1 className="mt-4 font-display text-4xl text-white">Lost in the nebula</h1>
      <p className="mt-6 text-white/70">
        The portal you seek is not mapped yet. Return home or choose another route.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link
          to="/"
          className="rounded-full bg-gradient-to-tr from-gold to-gold-strong px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-midnight"
        >
          Back Home
        </Link>
        <Link
          to="/quizzes"
          className="rounded-full border border-white/20 px-6 py-3 text-sm uppercase tracking-[0.3em] text-white/80"
        >
          View Quizzes
        </Link>
      </div>
    </GlassCard>
  </div>
);

export default NotFoundPage;


