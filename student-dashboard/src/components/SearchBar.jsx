import PropTypes from 'prop-types';
import { useStudents } from '../context/StudentContext.jsx';

export default function SearchBar({ placeholder = 'Search by name or major…' }) {
  const { query, setQuery } = useStudents();

  return (
    <div className="search">
      <span className="search__icon" aria-hidden="true">🔍</span>
      <input
        type="search"
        className="input"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        aria-label="Search students"
      />
    </div>
  );
}

SearchBar.propTypes = {
  placeholder: PropTypes.string,
};
