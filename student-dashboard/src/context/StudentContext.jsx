import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { fetchStudents } from '../data/students.js';

// Lab 03, Task 2: global student state (list, search query, sort preference, favorites).
export const StudentContext = createContext(null);

const STORAGE_KEY = 'student-dashboard:students';
const FAVORITES_KEY = 'student-dashboard:favorites';

function readStorage(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function StudentProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('default'); // 'default' | 'name' | 'gpa'
  const [favorites, setFavorites] = useState(() => readStorage(FAVORITES_KEY) || []);

  // Lab 02, Task 1 + Lab 03, Task 5: simulated API fetch (1.5 s), or rehydrate from localStorage.
  useEffect(() => {
    const saved = readStorage(STORAGE_KEY);
    if (saved) {
      setStudents(saved);
      setLoading(false);
      return undefined;
    }
    const request = fetchStudents(1500);
    request.promise.then((data) => {
      setStudents(data);
      setLoading(false);
    });
    return request.cancel; // cleanup if the provider unmounts before the "request" finishes
  }, []);

  // Lab 03, Task 5: persist the list whenever it changes (only once the first load is done).
  useEffect(() => {
    if (!loading) localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students, loading]);

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const addStudent = (student) => setStudents((list) => [...list, student]);

  const removeStudent = (id) => {
    setStudents((list) => list.filter((s) => s.id !== id));
    setFavorites((favs) => favs.filter((f) => f !== id));
  };

  const toggleFavorite = (id) =>
    setFavorites((favs) => (favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id]));

  const isFavorite = (id) => favorites.includes(id);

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

  const value = {
    students,
    visibleStudents,
    loading,
    query,
    setQuery,
    sortBy,
    setSortBy,
    favorites,
    favoriteCount: favorites.length,
    toggleFavorite,
    isFavorite,
    addStudent,
    removeStudent,
  };

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>;
}

StudentProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useStudents() {
  const ctx = useContext(StudentContext);
  if (!ctx) throw new Error('useStudents must be used inside <StudentProvider>');
  return ctx;
}
