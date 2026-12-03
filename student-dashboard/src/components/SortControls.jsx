import PropTypes from 'prop-types';

const DEFAULT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'name', label: 'Name (A–Z)' },
  { value: 'gpa', label: 'GPA (High → Low)' },
];

export default function SortControls({ sortBy, onSortChange, options = DEFAULT_OPTIONS }) {
  return (
    <div className="sort" role="group" aria-label="Sort students">
      <span className="sort__label">Sort:</span>
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className={`btn btn--small${sortBy === opt.value ? ' btn--active' : ' btn--ghost'}`}
          onClick={() => onSortChange(opt.value)}
          aria-pressed={sortBy === opt.value}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

SortControls.propTypes = {
  sortBy: PropTypes.string.isRequired,
  onSortChange: PropTypes.func.isRequired,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    })
  ),
};
