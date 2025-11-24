import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import SectionTitle from '../components/SectionTitle';
import GlassCard from '../components/GlassCard';
import { fetchFeedback, submitFeedback } from '../services/feedbackService';
import { useAuth } from '../context/AuthContext';

const FeedbackPage = () => {
  const { user } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', message: '', sentiment: 'love' });
  const queryClient = useQueryClient();
  const [status, setStatus] = useState('');

  const { data } = useQuery({
    queryKey: ['feedback'],
    queryFn: async () => {
      const response = await fetchFeedback();
      return response.data;
    },
    enabled: user?.role === 'admin',
  });

  const mutation = useMutation({
    mutationFn: submitFeedback,
    onSuccess: () => {
      setStatus('Thanks for sharing feedback. The team will review it shortly.');
      queryClient.invalidateQueries({ queryKey: ['feedback'] });
      setForm({ name: '', email: '', message: '', sentiment: 'love' });
    },
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    mutation.mutate(form);
  };

  const fallbackEntries = [
    { name: 'Tanvi', message: 'Loved the 3D reconstructions in Konark trail.' },
    { name: 'Pranav', message: 'Leaderboard motivates our tourism interns.' },
  ];
  const entries = data?.feedback || fallbackEntries;

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div>
        <SectionTitle
          align="left"
          eyebrow="Feedback"
          title="Tell us how CulturaX can improve"
          subtitle="We co-create features with educators, tourism boards, and travelers."
        />
        <GlassCard>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="text-xs uppercase tracking-[0.3em] text-white/70">
                Name
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-gold/60 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.3em] text-white/70">
                Email
              </label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-gold/60 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.3em] text-white/70">
                Sentiment
              </label>
              <select
                name="sentiment"
                value={form.sentiment}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-gold/60 focus:outline-none"
              >
                <option value="love">Love it</option>
                <option value="idea">Idea</option>
                <option value="issue">Issue</option>
              </select>
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.3em] text-white/70">
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="4"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-gold/60 focus:outline-none"
              />
            </div>
            {status && <p className="text-sm text-gold">{status}</p>}
            <button
              type="submit"
              disabled={mutation.isPending}
              className="w-full rounded-full bg-gradient-to-tr from-gold to-gold-strong px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-midnight shadow-glow disabled:opacity-60"
            >
              {mutation.isPending ? 'Submitting...' : 'Send Feedback'}
            </button>
          </form>
        </GlassCard>
      </div>
      <div className="space-y-4">
        {entries.map((entry) => (
          <GlassCard key={entry.name} className="space-y-2">
            <p className="text-sm text-gold">{entry.name}</p>
            <p className="text-white/75">{entry.message}</p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};

export default FeedbackPage;

