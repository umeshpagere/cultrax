import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import SectionTitle from '../components/SectionTitle';
import GlassCard from '../components/GlassCard';
import ScoreTrendChart from '../components/charts/ScoreTrendChart';
import AccuracyDial from '../components/charts/AccuracyDial';
import { fetchProfileStats, fetchRecentAttempts } from '../services/profileService';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user } = useAuth();

  const { data: statsData } = useQuery({
    queryKey: ['profile-stats'],
    queryFn: async () => {
      const { data } = await fetchProfileStats();
      return data;
    },
  });

  const { data: attemptsData } = useQuery({
    queryKey: ['recent-attempts'],
    queryFn: async () => {
      const { data } = await fetchRecentAttempts();
      return data;
    },
  });

  const stats = statsData || {
    attempts: 12,
    avgScore: 78,
    accuracy: 84,
    streak: 5,
    chart: [
      { label: 'Week 1', score: 65 },
      { label: 'Week 2', score: 72 },
      { label: 'Week 3', score: 80 },
      { label: 'Week 4', score: 85 },
    ],
  };

  const attempts = attemptsData || [
    { quiz: 'Heritage 101', score: 85, accuracy: 82, date: '2025-11-15' },
    { quiz: 'NEP Policy', score: 78, accuracy: 80, date: '2025-11-12' },
    { quiz: 'UNESCO Sites', score: 92, accuracy: 95, date: '2025-11-08' },
  ];

  const summaryCards = useMemo(
    () => [
      { label: 'Total Attempts', value: stats.attempts },
      { label: 'Avg Score', value: `${stats.avgScore}%` },
      { label: 'Accuracy', value: `${stats.accuracy}%` },
      { label: 'Current Streak', value: `${stats.streak} days` },
    ],
    [stats],
  );

  return (
    <div className="space-y-12">
      <SectionTitle
        align="left"
        eyebrow="Profile"
        title={`Welcome back, ${user?.firstName || 'Explorer'}`}
        subtitle="Monitor your quiz history, progress charts, and concierge status tiers."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {summaryCards.map((card) => (
          <GlassCard key={card.label} className="text-center">
            <p className="text-xs uppercase tracking-[0.4em] text-white/60">
              {card.label}
            </p>
            <p className="mt-4 font-display text-3xl text-gold">{card.value}</p>
          </GlassCard>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <GlassCard className="lg:col-span-2">
          <h3 className="font-display text-2xl text-white">Score over time</h3>
          <ScoreTrendChart data={stats.chart} />
        </GlassCard>
        <GlassCard>
          <h3 className="font-display text-2xl text-white">Accuracy</h3>
          <AccuracyDial value={stats.accuracy} />
        </GlassCard>
      </div>

      <GlassCard>
        <h3 className="font-display text-2xl text-white">Recent activity</h3>
        <table className="mt-6 w-full text-left text-sm text-white/70">
          <thead className="text-xs uppercase tracking-[0.3em] text-white/40">
            <tr>
              <th className="pb-3">Quiz</th>
              <th className="pb-3">Score</th>
              <th className="pb-3">Accuracy</th>
              <th className="pb-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {attempts.map((attempt) => (
              <tr key={`${attempt.quiz}-${attempt.date}`} className="border-t border-white/5">
                <td className="py-3">{attempt.quiz}</td>
                <td className="py-3 text-gold">{attempt.score}%</td>
                <td className="py-3">{attempt.accuracy}%</td>
                <td className="py-3">
                  {new Date(attempt.date).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>
    </div>
  );
};

export default ProfilePage;

