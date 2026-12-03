import PropTypes from 'prop-types';

const NAV_LINKS = [
  { href: '#overview', label: 'Overview' },
  { href: '#students', label: 'Students' },
];

export default function DashboardHeader({ title, tagline }) {
  return (
    <header className="header">
      <div className="container header__inner">
        <div>
          <h1 className="header__title">{title}</h1>
          <p className="header__tagline">{tagline}</p>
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
};
