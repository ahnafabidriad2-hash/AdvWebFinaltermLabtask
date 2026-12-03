import { useContext } from 'react';
import PropTypes from 'prop-types';
import { ThemeContext } from '../context/ThemeContext.jsx';
import StatBadge from './StatBadge.jsx';

const NAV_LINKS = [
  { href: '#overview', label: 'Overview' },
  { href: '#students', label: 'Students' },
  { href: '#add-student', label: 'Add Student' },
];

export default function DashboardHeader({ title, tagline, favoriteCount }) {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header className="header">
      <div className="container header__inner">
        <div>
          <h1 className="header__title">{title}</h1>
          <p className="header__tagline">{tagline}</p>
        </div>

        <div className="header__actions">
          <StatBadge label="★ Favorites" value={favoriteCount} />
          <button type="button" className="btn btn--ghost" onClick={toggleTheme}>
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
        </div>
      </div>

      <nav className="nav">
        <ul className="container nav__list">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a className="nav__link" href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  favoriteCount: PropTypes.number.isRequired,
};
