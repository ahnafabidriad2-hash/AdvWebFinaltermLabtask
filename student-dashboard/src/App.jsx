import DashboardHeader from './components/DashboardHeader.jsx';
import StudentCard from './components/StudentCard.jsx';
import StatBadge from './components/StatBadge.jsx';
import { initialStudents } from './data/students.js';

export default function App() {
  const students = initialStudents;
  const avgGpa = (students.reduce((sum, s) => sum + s.gpa, 0) / students.length).toFixed(2);

  return (
    <div className="app">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Track students, courses and performance in one place"
      />

      <main className="container">
        <section id="overview" className="summary">
          <StatBadge label="Total Students" value={students.length} />
          <StatBadge label="Average GPA" value={avgGpa} />
        </section>

        <section id="students">
          <div className="grid">
            {students.map((s) => (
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
        </section>
      </main>
    </div>
  );
}
