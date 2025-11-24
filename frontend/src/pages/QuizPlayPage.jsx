import { useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import SectionTitle from '../components/SectionTitle';
import GlassCard from '../components/GlassCard';
import QuizQuestion from '../components/QuizQuestion';
import QuizTimer from '../components/QuizTimer';
import { fetchQuizById, submitAttempt } from '../services/quizService';

const fallbackQuiz = {
  _id: 'demo',
  title: 'UNESCO Monuments Deep Dive',
  duration: 8,
  questions: [
    {
      order: 1,
      prompt: 'Which monument uses optical illusions to stay cool?',
      options: [
        { label: 'A', value: 'a', text: 'Hawa Mahal, Jaipur' },
        { label: 'B', value: 'b', text: 'Sun Temple, Konark' },
        { label: 'C', value: 'c', text: 'Golconda Fort' },
        { label: 'D', value: 'd', text: 'Victoria Memorial' },
      ],
    },
    {
      order: 2,
      prompt: 'Find the UNESCO site aligned with the Silk Route.',
      options: [
        { label: 'A', value: 'a', text: 'Ajanta Caves' },
        { label: 'B', value: 'b', text: 'Fatehpur Sikri' },
        { label: 'C', value: 'c', text: 'Nalanda Mahavihara' },
        { label: 'D', value: 'd', text: 'Qutb Minar' },
      ],
    },
  ],
};

const QuizPlayPage = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const [responses, setResponses] = useState({});
  const [status, setStatus] = useState(null);

  const { data: quizData } = useQuery({
    queryKey: ['quiz', quizId],
    queryFn: async () => {
      const response = await fetchQuizById(quizId);
      return response.data;
    },
    enabled: Boolean(quizId),
  });

  const quiz = quizData?.quiz || fallbackQuiz;

  const mutation = useMutation({
    mutationFn: (payload) => submitAttempt(quiz._id, payload),
    onSuccess: ({ data }) => {
      setStatus({
        message: 'Attempt saved!',
        score: data.score,
        accuracy: data.accuracy,
      });
    },
  });

  const handleSelect = (questionOrder, answer) => {
    setResponses((prev) => ({ ...prev, [questionOrder]: answer }));
  };

  const answeredCount = useMemo(
    () => Object.keys(responses).length,
    [responses],
  );

  const handleSubmit = async () => {
    try {
      await mutation.mutateAsync({
        answers: responses,
        elapsedSeconds: quiz.duration * 60,
      });
    } catch (error) {
      setStatus({ message: error?.response?.data?.message || 'Failed to submit' });
    }
  };

  return (
    <div className="space-y-10">
      <SectionTitle
        align="left"
        eyebrow="Quiz"
        title={quiz.title}
        subtitle="Answer quickly to boost streaks and climb the leaderboard."
      />

      <GlassCard className="flex flex-wrap items-center justify-between gap-4">
        <QuizTimer duration={quiz.duration} onExpire={handleSubmit} />
        <p className="text-sm text-white/60">
          {answeredCount}/{quiz.questions?.length || quiz.questions} answered
        </p>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={mutation.isPending}
          className="rounded-full bg-gradient-to-tr from-gold to-gold-strong px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-midnight disabled:opacity-50"
        >
          Submit
        </button>
      </GlassCard>

      {quiz.questions?.map((question) => (
        <GlassCard key={question.order}>
          <QuizQuestion
            question={question}
            selected={responses[question.order]}
            onSelect={(value) => handleSelect(question.order, value)}
          />
        </GlassCard>
      ))}

      {status && (
        <GlassCard className="border-gold/20 text-gold">
          <p>{status.message}</p>
          {status.score && (
            <p>
              Score {status.score}% • Accuracy {status.accuracy}%
            </p>
          )}
          <button
            type="button"
            className="mt-3 rounded-full border border-gold/40 px-4 py-2 text-xs uppercase tracking-[0.2em] text-gold"
            onClick={() => navigate('/leaderboard')}
          >
            View Leaderboard
          </button>
        </GlassCard>
      )}
    </div>
  );
};

export default QuizPlayPage;


