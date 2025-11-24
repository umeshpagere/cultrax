import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import GlassCard from './GlassCard';

const QuizCard = ({ quiz }) => {
  const questionCount =
    quiz.questionCount ??
    (Array.isArray(quiz.questions) ? quiz.questions.length : quiz.questions) ??
    0;

  return (
    <GlassCard className="flex flex-col gap-4">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-gold/70">{quiz.category}</p>
        <h3 className="mt-2 font-display text-2xl text-white">{quiz.title}</h3>
      </div>
      <p className="text-sm text-white/70">{quiz.description}</p>
      <div className="flex items-center justify-between text-xs uppercase text-white/50">
        <span>{questionCount} Questions</span>
        <span>{quiz.duration} mins</span>
      </div>
      <Link
        to={`/quizzes/${quiz._id}`}
        className="rounded-full border border-gold/40 px-4 py-2 text-center text-sm uppercase tracking-[0.2em] text-gold"
      >
        Play Quiz
      </Link>
    </GlassCard>
  );
};

QuizCard.propTypes = {
  quiz: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    category: PropTypes.string,
    questions: PropTypes.oneOfType([PropTypes.number, PropTypes.array]),
    questionCount: PropTypes.number,
    duration: PropTypes.number,
  }).isRequired,
};

export default QuizCard;

