import { useCallback, useEffect, useState } from 'react';
import DashboardHeader from './components/DashboardHeader.jsx';
import StudentCard from './components/StudentCard.jsx';
import StatBadge from './components/StatBadge.jsx';
import SearchBar from './components/SearchBar.jsx';
import SortControls from './components/SortControls.jsx';
import Spinner from './components/Spinner.jsx';
import AddStudentForm from './components/AddStudentForm.jsx';
import Notification from './components/Notification.jsx';
import { useStudents } from './context/StudentContext.jsx';

export default function App() {
  const { students, visibleStudents, loading, favoriteCount } = useStudents();
  const [notice, setNotice] = useState('');
  // Stable reference so re-renders (e.g. toggling a favorite) don't restart the 3 s dismiss timer.
  const closeNotice = useCallback(() => setNotice(''), []);

  // Lab 02, Task 4: tab title reflects how many students are currently displayed.
  useEffect(() => {
    const n = visibleStudents.length;
    document.title = loading ? 'Dashboard — Loading…' : `Dashboard — ${n} Student${n === 1 ? '' : 's'}`;
  }, [visibleStudents.length, loading]);

  const avgGpa = students.length
    ? (students.reduce((sum, s) => sum + s.gpa, 0) / students.length).toFixed(2)
    : '—';

  return (
    <div className="app">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Track students, courses and performance in one place"
        favoriteCount={favoriteCount}
      />

      <main className="container">
        <section id="overview" className="summary">
          <StatBadge label="Total Students" value={students.length} />
          <StatBadge label="Showing" value={visibleStudents.length} />
          <StatBadge label="Average GPA" value={avgGpa} />
          <StatBadge label="Favorites" value={favoriteCount} />
        </section>

        <section id="students">
          <div className="toolbar">
            <SearchBar />
            <SortControls />
          </div>

          {loading ? (
            <Spinner label="Loading students…" />
          ) : visibleStudents.length === 0 ? (
            <p className="empty">No students match your search.</p>
          ) : (
            <div className="grid">
              {visibleStudents.map((s) => (
                <StudentCard
                  key={s.id}
                  id={s.id}
                  name={s.name}
                  avatar={s.avatar}
                  gpa={s.gpa}
                  major={s.major}
                  credits={s.credits}
                  courses={s.courses}
                />
              ))}
            </div>
          )}
        </section>

        <section id="add-student">
          <AddStudentForm onSuccess={(name) => setNotice(`${name} was added successfully.`)} />
        </section>
      </main>

      <Notification message={notice} onClose={closeNotice} />
    </div>
  );
}
