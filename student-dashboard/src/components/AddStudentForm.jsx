import { useState } from 'react';
import PropTypes from 'prop-types';
import { useStudents } from '../context/StudentContext.jsx';
import { avatarFor, colorForCourse } from '../data/students.js';

const EMPTY_FORM = { name: '', id: '', major: '', gpa: '', courses: '' };

const MAJORS = [
  'Computer Science',
  'Electrical Engineering',
  'Mathematics',
  'Physics',
  'Business Administration',
  'Architecture',
];

// Lab 03, Task 3: field rules. Returns an object of { field: message } for every invalid field.
function validate(values, existingIds) {
  const errors = {};

  if (!values.name.trim()) errors.name = 'Full name is required.';

  const id = values.id.trim();
  if (!id) errors.id = 'Student ID is required.';
  else if (!/^\d+$/.test(id)) errors.id = 'Student ID must contain digits only.';
  else if (existingIds.includes(id)) errors.id = `Student ID ${id} is already taken.`;

  if (!values.major) errors.major = 'Please select a major.';

  const gpaText = values.gpa.trim();
  const gpa = Number(gpaText);
  if (!gpaText) errors.gpa = 'GPA is required.';
  else if (Number.isNaN(gpa) || gpa < 0 || gpa > 4) errors.gpa = 'GPA must be a number between 0 and 4.0.';

  return errors;
}

export default function AddStudentForm({ onSuccess = () => {} }) {
  const { students, addStudent } = useStudents();
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const existingIds = students.map((s) => s.id);

  const handleChange = (e) => {
    const next = { ...values, [e.target.name]: e.target.value };
    setValues(next);
    // After the first submit attempt, re-validate live so errors clear as the user fixes them.
    if (submitted) setErrors(validate(next, existingIds));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const found = validate(values, existingIds);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const name = values.name.trim();
    const courses = values.courses
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean)
      .map((c) => ({ name: c, color: colorForCourse(c) }));

    addStudent({
      id: values.id.trim(),
      name,
      avatar: avatarFor(name),
      major: values.major,
      gpa: Number(values.gpa),
      credits: 0,
      courses,
    });

    setValues(EMPTY_FORM);
    setErrors({});
    setSubmitted(false);
    onSuccess(name);
  };

  const fieldClass = (field) => `input${errors[field] ? ' input--error' : ''}`;

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <h2 className="form__title">Add New Student</h2>

      <div className="form__grid">
        <label className="field">
          <span className="field__label">Full Name *</span>
          <input name="name" className={fieldClass('name')} value={values.name} onChange={handleChange} />
          {errors.name && <span className="field__error">{errors.name}</span>}
        </label>

        <label className="field">
          <span className="field__label">Student ID *</span>
          <input
            name="id"
            inputMode="numeric"
            className={fieldClass('id')}
            value={values.id}
            onChange={handleChange}
          />
          {errors.id && <span className="field__error">{errors.id}</span>}
        </label>

        <label className="field">
          <span className="field__label">Major *</span>
          <select name="major" className={fieldClass('major')} value={values.major} onChange={handleChange}>
            <option value="">— Select a major —</option>
            {MAJORS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          {errors.major && <span className="field__error">{errors.major}</span>}
        </label>

        <label className="field">
          <span className="field__label">GPA (0 – 4.0) *</span>
          <input
            name="gpa"
            type="number"
            step="0.01"
            min="0"
            max="4"
            className={fieldClass('gpa')}
            value={values.gpa}
            onChange={handleChange}
          />
          {errors.gpa && <span className="field__error">{errors.gpa}</span>}
        </label>

        <label className="field field--wide">
          <span className="field__label">Courses (comma-separated)</span>
          <input
            name="courses"
            className="input"
            placeholder="React, Databases, Networks"
            value={values.courses}
            onChange={handleChange}
          />
        </label>
      </div>

      <button type="submit" className="btn btn--primary">
        Add Student
      </button>
    </form>
  );
}

AddStudentForm.propTypes = {
  onSuccess: PropTypes.func,
};
