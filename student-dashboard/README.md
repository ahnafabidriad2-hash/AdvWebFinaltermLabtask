# Student Dashboard — Practical React Lab Series (Lab 1 → Lab 3)

A Student Dashboard built progressively across three labs with React 18 + Vite.

## Run it

```bash
npm install
npm run dev      # open the URL Vite prints (usually http://localhost:5173)
npm run build    # production build into dist/
```

## Project structure

```
src/
├── main.jsx                  # wraps <App> in ThemeProvider + StudentProvider
├── App.jsx                   # composes the dashboard, document.title effect, toast
├── index.css                 # design tokens (CSS variables) + light/dark themes
├── data/students.js          # mock data + simulated fetch (setTimeout 1.5 s)
├── context/
│   ├── ThemeContext.jsx      # light / dark theme
│   └── StudentContext.jsx    # students, search query, sort, favorites, localStorage
└── components/
    ├── DashboardHeader.jsx   # title, tagline, nav bar, favorites count, theme toggle
    ├── StudentCard.jsx       # avatar, name, id, major, GPA, courses, favorite, remove
    ├── CourseTag.jsx         # colored course pill
    ├── StatBadge.jsx         # label/value badge (header, summary row, cards)
    ├── SearchBar.jsx         # live search by name or major
    ├── SortControls.jsx      # Default / Name A–Z / GPA high→low
    ├── Spinner.jsx           # loading indicator
    ├── AddStudentForm.jsx    # validated registration form
    └── Notification.jsx      # success toast, auto-dismisses after 3 s
```

## Where each task is implemented

### Lab 01 — Components, Props & Styling
| Task | Implementation |
|---|---|
| 1. StudentCard (name, id, avatar, gpa, major; ≥ 4 cards) | `components/StudentCard.jsx`, 6 students in `data/students.js` |
| 2. CourseTag (courseName, color) used inside StudentCard | `components/CourseTag.jsx` |
| 3. StatBadge reused in ≥ 2 places | header (favorites), summary row (totals / avg GPA), each card (GPA / Credits) |
| 4. DashboardHeader + custom CSS with ≥ 5 CSS variables | `components/DashboardHeader.jsx`, `:root` tokens in `index.css` |
| 5. App composition + PropTypes on all components | `App.jsx`, `propTypes` in every component and provider |

### Lab 02 — State, Effects & Interactivity
| Task | Implementation |
|---|---|
| 1. Simulated API fetch (1.5 s) + loading spinner | `fetchStudents()` + `useEffect` with cleanup in `StudentContext.jsx`, `Spinner.jsx` |
| 2. Live search by name or major | `SearchBar.jsx`, derived `visibleStudents` in `StudentContext.jsx` |
| 3. Favorite toggle (local state) lifted up for a header count | `useState` in `StudentCard.jsx` + `toggleFavorite` / `favoriteCount` |
| 4. Dynamic `document.title` (e.g. "Dashboard — 4 Students") | `useEffect` in `App.jsx` |
| 5. SortControls (Name A–Z, GPA high→low, Default) | `SortControls.jsx`, sorting in `StudentContext.jsx` |

### Lab 03 — Context & Form Validation
| Task | Implementation |
|---|---|
| 1. ThemeContext + ThemeProvider, toggle in header | `context/ThemeContext.jsx`, `useContext(ThemeContext)` in `DashboardHeader.jsx`, `[data-theme='dark']` tokens |
| 2. StudentContext (students, query, sort, favorites); no prop drilling | `context/StudentContext.jsx`; SearchBar, SortControls, StudentCard use `useStudents()` |
| 3. AddStudentForm with inline validation | `AddStudentForm.jsx` — name required, ID numeric & unique, major required, GPA 0–4.0 |
| 4. Add to context, reset form, 3 s auto-dismissing notification | `addStudent()`, form reset, `Notification.jsx` (`useEffect` + `setTimeout`) |
| 5. Remove Student + localStorage persistence / rehydration | `removeStudent()`, persist + rehydrate effects in `StudentContext.jsx` |

> Tip: to see the simulated 1.5 s fetch again after data has been saved, clear the
> `student-dashboard:students` key in DevTools → Application → Local Storage.
