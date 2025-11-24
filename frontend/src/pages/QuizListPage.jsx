import { useQuery } from '@tanstack/react-query';
import SectionTitle from '../components/SectionTitle';
import QuizCard from '../components/QuizCard';
import { fetchQuizzes } from '../services/quizService';
import GlassCard from '../components/GlassCard';

const fallbackQuizzes = [
  {
    _id: '1',
    title: 'UNESCO Monuments',
    description: 'Identify Indian UNESCO sites and their cultural trivia.',
    category: 'Heritage',
    questions: 10,
    duration: 8,
  },
  {
    _id: '2',
    title: 'NEP Policy Deep Dive',
    description: 'Assess how CulturaX integrates NEP 2020 outcomes.',
    category: 'NEP',
    questions: 12,
    duration: 10,
  },
  {
    _id: '3',
    title: 'Travel Etiquette',
    description: 'Know dos and don’ts for heritage travel circuits.',
    category: 'Travel',
    questions: 8,
    duration: 6,
  },
];

const QuizListPage = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['quizzes'],
    queryFn: async () => {
      const response = await fetchQuizzes();
      return response.data;
    },
  });

  const quizzes = data?.quizzes || fallbackQuizzes;

  return (
    <div className="space-y-10">
      <SectionTitle
        align="left"
        eyebrow="Experiences"
        title="Curated Quiz Library"
        subtitle="Take NEP-aligned quizzes that unlock special AR experiences."
      />
      {isLoading && <p className="text-white/60">Loading quizzes...</p>}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {quizzes.map((quiz) => (
          <QuizCard key={quiz._id} quiz={quiz} />
        ))}
      </div>
      <GlassCard className="text-sm text-white/70">
        Need more quizzes or custom tracks? Curators can add them via the Admin
        Panel and push to cohorts instantly.
      </GlassCard>
    </div>
  );
};

export default QuizListPage;


