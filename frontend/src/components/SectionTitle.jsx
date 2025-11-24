import PropTypes from 'prop-types';

const alignment = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

const SectionTitle = ({ eyebrow, title, subtitle, align = 'center' }) => (
  <div className={`mb-10 ${alignment[align]}`}>
    {eyebrow && (
      <p className="text-xs uppercase tracking-[0.4em] text-gold/80">
        {eyebrow}
      </p>
    )}
    <h2 className="mt-2 font-display text-3xl text-white md:text-4xl">{title}</h2>
    {subtitle && (
      <p className="mt-4 text-base text-white/70 md:text-lg">{subtitle}</p>
    )}
  </div>
);

SectionTitle.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  align: PropTypes.oneOf(['center', 'left', 'right']),
};

export default SectionTitle;

