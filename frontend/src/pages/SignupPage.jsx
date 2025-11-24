import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import GlassCard from '../components/GlassCard';
import SectionTitle from '../components/SectionTitle';
import { useAuth } from '../context/AuthContext';

const SignupPage = () => {
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      await register(form);
      navigate('/profile');
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to sign up');
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <SectionTitle
        align="left"
        eyebrow="First Class Access"
        title="Create your CulturaX identity"
        subtitle="Save itineraries, sync quizzes, and monitor AR learning gains."
      />
      <GlassCard>
        <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
          <div className="sm:col-span-1">
            <label className="text-xs uppercase tracking-[0.3em] text-white/70">
              First Name
            </label>
            <input
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-gold/60 focus:outline-none"
            />
          </div>
          <div className="sm:col-span-1">
            <label className="text-xs uppercase tracking-[0.3em] text-white/70">
              Last Name
            </label>
            <input
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-gold/60 focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs uppercase tracking-[0.3em] text-white/70">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-gold/60 focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs uppercase tracking-[0.3em] text-white/70">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              minLength={6}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-gold/60 focus:outline-none"
            />
          </div>
          {error && (
            <p className="sm:col-span-2 text-sm text-red-400">{error}</p>
          )}
          <div className="sm:col-span-2 space-y-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-gradient-to-tr from-gold to-gold-strong px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-midnight shadow-glow disabled:opacity-60"
            >
              {loading ? 'Creating profile...' : 'Create Account'}
            </button>
            <p className="text-center text-sm text-white/60">
              Already part of the circle?{' '}
              <Link to="/login" className="text-gold">
                Login instead
              </Link>
            </p>
          </div>
        </form>
      </GlassCard>
    </div>
  );
};

export default SignupPage;


