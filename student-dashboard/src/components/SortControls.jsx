import PropTypes from 'prop-types';
import { useStudents } from '../context/StudentContext.jsx';

const DEFAULT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'name', label: 'Name (A–Z)' },
  { value: 'gpa', label: 'GPA (High → Low)' },
];

export default function SortControls({ options = DEFAULT_OPTIONS }) {
  const { sortBy, setSortBy } = useStudents();

  return (
    <div className="sort" role="group" aria-label="Sort students">
      <span className="sort__label">Sort:</span>
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className={`btn btn--small${sortBy === opt.value ? ' btn--active' : ' btn--ghost'}`}
          onClick={() => setSortBy(opt.value)}
          aria-pressed={sortBy === opt.value}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

SortControls.propTypes = {
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    })
  ),
};
