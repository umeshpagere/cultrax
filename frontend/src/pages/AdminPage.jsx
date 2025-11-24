import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import SectionTitle from '../components/SectionTitle';
import GlassCard from '../components/GlassCard';
import { createQuestion, createQuiz } from '../services/quizService';
import { fetchAdminStats } from '../services/adminService';
import { useAuth } from '../context/AuthContext';

const AdminPage = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [quizPayload, setQuizPayload] = useState({
    title: '',
    description: '',
    category: '',
    duration: 8,
  });
  const [questionPayload, setQuestionPayload] = useState({
    quizId: '',
    prompt: '',
    correctOption: 'A',
    options: [
      { label: 'A', text: '' },
      { label: 'B', text: '' },
      { label: 'C', text: '' },
      { label: 'D', text: '' },
    ],
  });

  const { data: stats } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: async () => {
      const response = await fetchAdminStats();
      return response.data;
    },
  });

  const quizMutation = useMutation({
    mutationFn: createQuiz,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quizzes'] });
      setQuizPayload({ title: '', description: '', category: '', duration: 8 });
    },
  });

  const questionMutation = useMutation({
    mutationFn: ({ quizId, payload }) => createQuestion(quizId, payload),
    onSuccess: () => {
      setQuestionPayload((prev) => ({
        ...prev,
        prompt: '',
        options: prev.options.map((option) => ({ ...option, text: '' })),
      }));
    },
  });

  const handleQuizChange = (event) => {
    const { name, value } = event.target;
    setQuizPayload((prev) => ({ ...prev, [name]: value }));
  };

  const handleQuestionChange = (event) => {
    const { name, value } = event.target;
    setQuestionPayload((prev) => ({ ...prev, [name]: value }));
  };

  const handleOptionChange = (index, text) => {
    setQuestionPayload((prev) => {
      const next = [...prev.options];
      next[index] = { ...next[index], text };
      return { ...prev, options: next };
    });
  };

  const submitQuiz = (event) => {
    event.preventDefault();
    quizMutation.mutate(quizPayload);
  };

  const submitQuestion = (event) => {
    event.preventDefault();
    questionMutation.mutate({
      quizId: questionPayload.quizId,
      payload: questionPayload,
    });
  };

  const summary = stats || {
    users: 2400,
    quizzes: 28,
    attempts: 422,
    feedback: 54,
  };

  if (user?.role !== 'admin') {
    return (
      <GlassCard>
        <p className="text-center text-white/70">
          This console is reserved for CulturaX admins. Reach out to your program owner to gain access.
        </p>
      </GlassCard>
    );
  }

  return (
    <div className="space-y-10">
      <SectionTitle
        align="left"
        eyebrow="Admin"
        title="CulturaX Control Tower"
        subtitle="Manage quizzes, monitor attempts, and seed fresh content."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {Object.entries(summary).map(([label, value]) => (
          <GlassCard key={label} className="text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-white/60">
              {label}
            </p>
            <p className="mt-4 font-display text-3xl text-gold">{value}</p>
          </GlassCard>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <GlassCard>
          <h3 className="font-display text-2xl text-white">Create Quiz</h3>
          <form className="mt-6 space-y-4" onSubmit={submitQuiz}>
            {['title', 'description', 'category', 'duration'].map((key) => (
              <div key={key}>
                <label className="text-xs uppercase tracking-[0.3em] text-white/70">
                  {key}
                </label>
                <input
                  name={key}
                  value={quizPayload[key]}
                  onChange={handleQuizChange}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-gold/60 focus:outline-none"
                />
              </div>
            ))}
            <button
              type="submit"
              disabled={quizMutation.isPending}
              className="w-full rounded-full bg-gradient-to-tr from-gold to-gold-strong px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-midnight disabled:opacity-60"
            >
              {quizMutation.isPending ? 'Saving...' : 'Publish Quiz'}
            </button>
          </form>
        </GlassCard>

        <GlassCard>
          <h3 className="font-display text-2xl text-white">Add Question</h3>
          <form className="mt-6 space-y-4" onSubmit={submitQuestion}>
            <div>
              <label className="text-xs uppercase tracking-[0.3em] text-white/70">
                Quiz ID
              </label>
              <input
                name="quizId"
                value={questionPayload.quizId}
                onChange={handleQuestionChange}
                required
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-gold/60 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.3em] text-white/70">
                Prompt
              </label>
              <textarea
                name="prompt"
                value={questionPayload.prompt}
                onChange={handleQuestionChange}
                rows="3"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-gold/60 focus:outline-none"
              />
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {questionPayload.options.map((option, index) => (
                <div key={option.label}>
                  <label className="text-xs uppercase tracking-[0.3em] text-white/50">
                    Option {option.label}
                  </label>
                  <input
                    value={option.text}
                    onChange={(event) => handleOptionChange(index, event.target.value)}
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-gold/60 focus:outline-none"
                  />
                </div>
              ))}
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.3em] text-white/70">
                Correct Option
              </label>
              <select
                name="correctOption"
                value={questionPayload.correctOption}
                onChange={handleQuestionChange}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-gold/60 focus:outline-none"
              >
                {['A', 'B', 'C', 'D'].map((label) => (
                  <option key={label} value={label}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              disabled={questionMutation.isPending}
              className="w-full rounded-full bg-gradient-to-tr from-gold to-gold-strong px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-midnight disabled:opacity-60"
            >
              {questionMutation.isPending ? 'Saving...' : 'Add Question'}
            </button>
          </form>
        </GlassCard>
      </div>
    </div>
  );
};

export default AdminPage;

