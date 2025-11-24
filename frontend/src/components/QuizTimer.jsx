import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';

const QuizTimer = ({ duration, onExpire }) => {
  const [timeLeft, setTimeLeft] = useState(duration * 60);
  const expiredRef = useRef(false);

  useEffect(() => {
    setTimeLeft(duration * 60);
    expiredRef.current = false;
  }, [duration]);

  useEffect(() => {
    if (timeLeft <= 0) {
      if (!expiredRef.current) {
        expiredRef.current = true;
        onExpire();
      }
      return undefined;
    }
    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft, onExpire]);

  const minutes = Math.floor(timeLeft / 60)
    .toString()
    .padStart(2, '0');
  const seconds = (timeLeft % 60).toString().padStart(2, '0');

  return (
    <div className="rounded-full border border-gold/40 px-4 py-2 text-sm font-semibold text-gold">
      Timer {minutes}:{seconds}
    </div>
  );
};

QuizTimer.propTypes = {
  duration: PropTypes.number.isRequired,
  onExpire: PropTypes.func,
};

QuizTimer.defaultProps = {
  onExpire: () => {},
};

export default QuizTimer;

