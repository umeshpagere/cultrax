import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import GlassCard from '../components/GlassCard';
import SectionTitle from '../components/SectionTitle';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      await login(form);
      const redirect = location.state?.from?.pathname || '/profile';
      navigate(redirect, { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to login');
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <SectionTitle
        align="left"
        eyebrow="Portal Access"
        title="Login to your CulturaX concierge"
        subtitle="Unlock personalized journeys, quiz history, and AR concierge tips."
      />
      <GlassCard>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="text-sm uppercase tracking-[0.3em] text-white/70">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-gold/60 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-sm uppercase tracking-[0.3em] text-white/70">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              value={form.password}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-gold/60 focus:outline-none"
            />
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-gradient-to-tr from-gold to-gold-strong px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-midnight shadow-glow disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Login'}
          </button>
          <p className="text-center text-sm text-white/60">
            No account?{' '}
            <Link to="/signup" className="text-gold">
              Create one
            </Link>
          </p>
        </form>
      </GlassCard>
    </div>
  );
};

export default LoginPage;


