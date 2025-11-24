import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import SectionTitle from '../components/SectionTitle';
import GlassCard from '../components/GlassCard';
import { fetchLeaderboard } from '../services/leaderboardService';

const ranges = ['weekly', 'monthly', 'all-time'];

const placeholder = {
  weekly: [
    { user: 'Aanya', score: 920, attempts: 6 },
    { user: 'Kabir', score: 870, attempts: 5 },
    { user: 'Rehan', score: 840, attempts: 7 },
  ],
  monthly: [
    { user: 'Nisha', score: 3200, attempts: 18 },
    { user: 'Aarav', score: 3010, attempts: 16 },
    { user: 'Tanvi', score: 2980, attempts: 20 },
  ],
  'all-time': [
    { user: 'CulturaX Labs', score: 10200, attempts: 80 },
    { user: 'Heritage Squad', score: 9200, attempts: 72 },
    { user: 'Tourism Guild', score: 8900, attempts: 70 },
  ],
};

const LeaderboardPage = () => {
  const [range, setRange] = useState('weekly');

  const { data } = useQuery({
    queryKey: ['leaderboard', range],
    queryFn: async () => {
      const response = await fetchLeaderboard(range);
      return response.data;
    },
  });

  const rows = data?.entries || placeholder[range];

  return (
    <div className="space-y-10">
      <SectionTitle
        align="left"
        eyebrow="Leaderboard"
        title="Top CulturaX explorers"
        subtitle="Points are derived from accuracy, streaks, and quiz complexity."
      />
      <div className="flex flex-wrap gap-4">
        {ranges.map((item) => (
          <button
            type="button"
            key={item}
            onClick={() => setRange(item)}
            className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.3em] ${
              range === item
                ? 'border-gold bg-gold/10 text-gold'
                : 'border-white/15 text-white/60'
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <GlassCard>
        <table className="w-full text-left text-sm text-white/70">
          <thead className="text-xs uppercase tracking-[0.3em] text-white/40">
            <tr>
              <th className="pb-3">Rank</th>
              <th className="pb-3">Explorer</th>
              <th className="pb-3">Points</th>
              <th className="pb-3">Attempts</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((entry, index) => (
              <tr key={entry.user} className="border-t border-white/5">
                <td className="py-3 font-display text-2xl text-gold">
                  #{index + 1}
                </td>
                <td className="py-3">{entry.user}</td>
                <td className="py-3 text-gold">{entry.score}</td>
                <td className="py-3">{entry.attempts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>
    </div>
  );
};

export default LeaderboardPage;


