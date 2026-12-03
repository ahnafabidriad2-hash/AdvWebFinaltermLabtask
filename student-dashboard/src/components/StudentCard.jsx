import { useState } from 'react';
import PropTypes from 'prop-types';
import CourseTag from './CourseTag.jsx';
import StatBadge from './StatBadge.jsx';
import { useStudents } from '../context/StudentContext.jsx';

export default function StudentCard({ id, name, avatar, gpa, major, credits = 0, courses = [] }) {
  const { isFavorite, toggleFavorite, removeStudent } = useStudents();

  // Lab 02, Task 3: local toggle state drives the icon/color; the change is lifted to the
  // shared store (StudentContext since Lab 03) so the header can show the total.
  const [favorite, setFavorite] = useState(() => isFavorite(id));

  const handleFavorite = () => {
    setFavorite((f) => !f);
    toggleFavorite(id);
  };

  return (
    <article className={`card${favorite ? ' card--favorite' : ''}`}>
      <div className="card__top">
        <img className="card__avatar" src={avatar} alt={`${name} avatar`} />
        <div className="card__info">
          <h3 className="card__name">{name}</h3>
          <p className="card__meta">ID #{id} · {major}</p>
        </div>
        <button
          type="button"
          className={`fav-btn${favorite ? ' fav-btn--on' : ''}`}
          onClick={handleFavorite}
          aria-pressed={favorite}
          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {favorite ? '★' : '☆'}
        </button>
      </div>

      <div className="card__stats">
        <StatBadge label="GPA" value={gpa.toFixed(2)} />
        <StatBadge label="Credits" value={credits} />
      </div>

      <div className="card__tags">
        {courses.map((c) => (
          <CourseTag key={c.name} courseName={c.name} color={c.color} />
        ))}
      </div>

      <button type="button" className="btn btn--danger btn--small" onClick={() => removeStudent(id)}>
        Remove Student
      </button>
    </article>
  );
}

StudentCard.propTypes = {
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  credits: PropTypes.number,
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      color: PropTypes.string,
    })
  ),
};
