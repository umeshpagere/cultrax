import PropTypes from 'prop-types';
import clsx from 'clsx';

const QuizQuestion = ({ question, selected, onSelect }) => (
  <div className="space-y-4">
    <div>
      <p className="text-xs uppercase tracking-[0.3em] text-white/50">
        Question {question.order}
      </p>
      <h3 className="mt-2 font-display text-2xl text-white">{question.prompt}</h3>
    </div>
    <div className="grid gap-4">
      {question.options.map((option) => (
        <button
          type="button"
          key={option.value}
          onClick={() => onSelect(option.value)}
          className={clsx(
            'rounded-2xl border px-4 py-3 text-left text-white transition',
            selected === option.value
              ? 'border-gold bg-gold/10'
              : 'border-white/10 bg-white/5 hover:border-gold/40',
          )}
        >
          <span className="font-semibold text-gold">{option.label}</span>
          <p className="text-sm text-white/70">{option.text}</p>
        </button>
      ))}
    </div>
  </div>
);

QuizQuestion.propTypes = {
  question: PropTypes.shape({
    order: PropTypes.number,
    prompt: PropTypes.string,
    options: PropTypes.arrayOf(
      PropTypes.shape({
        label: PropTypes.string.isRequired,
        text: PropTypes.string.isRequired,
        value: PropTypes.string.isRequired,
      }),
    ),
  }).isRequired,
  selected: PropTypes.string,
  onSelect: PropTypes.func.isRequired,
};

export default QuizQuestion;


