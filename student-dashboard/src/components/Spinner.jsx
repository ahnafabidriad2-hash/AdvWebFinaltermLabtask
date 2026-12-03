import PropTypes from 'prop-types';

export default function Spinner({ label = 'Loading…' }) {
  return (
    <div className="spinner" role="status">
      <div className="spinner__circle" />
      <p>{label}</p>
    </div>
  );
}

Spinner.propTypes = {
  label: PropTypes.string,
};
