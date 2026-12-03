import PropTypes from 'prop-types';

export default function CourseTag({ courseName, color = '#2563eb' }) {
  return (
    <span className="tag" style={{ '--tag-color': color }}>
      {courseName}
    </span>
  );
}

CourseTag.propTypes = {
  courseName: PropTypes.string.isRequired,
  color: PropTypes.string,
};
