import PropTypes from 'prop-types';

const GlassCard = ({ children, className = '' }) => (
  <div
    className={`glass-sheen relative overflow-hidden rounded-3xl border border-white/5 p-6 shadow-glass ${className}`}
  >
    <div className="pointer-events-none absolute inset-0 opacity-30 mix-blend-screen" />
    {children}
  </div>
);

GlassCard.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
};

export default GlassCard;


