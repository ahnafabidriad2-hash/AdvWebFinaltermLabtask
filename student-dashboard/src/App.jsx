import { useEffect, useMemo, useState } from 'react';
import DashboardHeader from './components/DashboardHeader.jsx';
import StudentCard from './components/StudentCard.jsx';
import StatBadge from './components/StatBadge.jsx';
import SearchBar from './components/SearchBar.jsx';
import SortControls from './components/SortControls.jsx';
import Spinner from './components/Spinner.jsx';
import { fetchStudents } from './data/students.js';

export default function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('default'); // 'default' | 'name' | 'gpa'
  const [favorites, setFavorites] = useState([]);

  // Lab 02, Task 1: simulated API fetch (1.5 s).
  useEffect(() => {
    const request = fetchStudents(1500);
    request.promise.then((data) => {
      setStudents(data);
      setLoading(false);
    });
    return request.cancel; // cleanup if App unmounts before the "request" finishes
  }, []);

  const toggleFavorite = (id) =>
    setFavorites((favs) => (favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id]));

  // Lab 02, Tasks 2 & 5: derived filtering + sorting (the original array is never mutated).
  const visibleStudents = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? students.filter(
          (s) => s.name.toLowerCase().includes(q) || s.major.toLowerCase().includes(q)
        )
      : students;
    if (sortBy === 'name') return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'gpa') return [...filtered].sort((a, b) => b.gpa - a.gpa);
    return filtered;
  }, [students, query, sortBy]);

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
        favoriteCount={favorites.length}
      />

      <main className="container">
        <section id="overview" className="summary">
          <StatBadge label="Total Students" value={students.length} />
          <StatBadge label="Showing" value={visibleStudents.length} />
          <StatBadge label="Average GPA" value={avgGpa} />
          <StatBadge label="Favorites" value={favorites.length} />
        </section>

        <section id="students">
          <div className="toolbar">
            <SearchBar value={query} onChange={setQuery} />
            <SortControls sortBy={sortBy} onSortChange={setSortBy} />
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
                  isFavorite={favorites.includes(s.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
