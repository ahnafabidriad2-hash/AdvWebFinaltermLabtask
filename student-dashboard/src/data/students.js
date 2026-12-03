// Mock data returned by the simulated API (Lab 02, Task 1).

const COURSE_COLORS = ['#2563eb', '#db2777', '#059669', '#d97706', '#7c3aed', '#0891b2', '#dc2626'];

// Picks a stable color for a course name so the same course always gets the same pill color.
export function colorForCourse(name) {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return COURSE_COLORS[hash % COURSE_COLORS.length];
}

export function avatarFor(name) {
  return `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`;
}

const toCourses = (names) => names.map((name) => ({ name, color: colorForCourse(name) }));

export const initialStudents = [
  {
    id: '1001',
    name: 'Ayesha Rahman',
    avatar: avatarFor('Ayesha Rahman'),
    gpa: 3.85,
    major: 'Computer Science',
    credits: 96,
    courses: toCourses(['React', 'Algorithms', 'Databases']),
  },
  {
    id: '1002',
    name: 'Tanvir Hasan',
    avatar: avatarFor('Tanvir Hasan'),
    gpa: 3.42,
    major: 'Electrical Engineering',
    credits: 78,
    courses: toCourses(['Circuits', 'Signals', 'Embedded C']),
  },
  {
    id: '1003',
    name: 'Nusrat Jahan',
    avatar: avatarFor('Nusrat Jahan'),
    gpa: 3.97,
    major: 'Mathematics',
    credits: 110,
    courses: toCourses(['Linear Algebra', 'Statistics']),
  },
  {
    id: '1004',
    name: 'Imran Chowdhury',
    avatar: avatarFor('Imran Chowdhury'),
    gpa: 2.98,
    major: 'Business Administration',
    credits: 64,
    courses: toCourses(['Marketing', 'Finance', 'Statistics']),
  },
  {
    id: '1005',
    name: 'Farhana Akter',
    avatar: avatarFor('Farhana Akter'),
    gpa: 3.61,
    major: 'Computer Science',
    credits: 88,
    courses: toCourses(['Operating Systems', 'React', 'Networks']),
  },
  {
    id: '1006',
    name: 'Rakib Islam',
    avatar: avatarFor('Rakib Islam'),
    gpa: 3.2,
    major: 'Physics',
    credits: 70,
    courses: toCourses(['Quantum Mechanics', 'Linear Algebra']),
  },
];

// Simulates a network request that resolves after `delay` ms.
export function fetchStudents(delay = 1500) {
  let timer;
  const promise = new Promise((resolve) => {
    timer = setTimeout(() => resolve(initialStudents), delay);
  });
  return { promise, cancel: () => clearTimeout(timer) };
}
