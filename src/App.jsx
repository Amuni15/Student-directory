import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";
import initialStudents from "./data/students";
import "./App.css";

function App() {
  const [students] = useState(initialStudents);
  const [search, setSearch] = useState("");

  const normalizedSearch = search.trim().toLowerCase();

  const filteredStudents = students.filter((student) => {
    if (!normalizedSearch) {
      return true;
    }

    const matchesName = student.fullName
      .toLowerCase()
      .includes(normalizedSearch);
    const matchesCourse = student.course
      .toLowerCase()
      .includes(normalizedSearch);

    return matchesName || matchesCourse;
  });

  const handleClearSearch = () => {
    setSearch("");
  };

  const studentCountText = `${filteredStudents.length} ${
    filteredStudents.length === 1 ? "Student" : "Students"
  }`;

  const totalCourses = new Set(students.map((student) => student.course)).size;

  return (
    <div className="app-shell">
      <Header />

      <main className="main-content">
        <section className="hero-section" aria-labelledby="hero-heading">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="hero-badge">
                Adama Science &amp; Technology University • Bootcamp Portal
              </span>
              <h1 id="hero-heading" className="hero-title">
                ASTU Bootcamp Student Directory
              </h1>
              <p className="hero-description">
                Connect with fellow developers, designers, and cybersecurity
                specialists across our software engineering cohort. Search by
                student name or specialization track to explore profiles.
              </p>
            </div>

            <div className="hero-stats" aria-label="Bootcamp summary statistics">
              <div className="stat-card">
                <span className="stat-value">{students.length}</span>
                <span className="stat-label">Enrolled Students</span>
              </div>
              <div className="stat-card">
                <span className="stat-value">{totalCourses}</span>
                <span className="stat-label">Specialization Tracks</span>
              </div>
              <div className="stat-card">
                <span className="stat-value">2026</span>
                <span className="stat-label">Active Cohort</span>
              </div>
            </div>
          </div>
        </section>

        <section
          className="directory-section"
          id="directory"
          aria-labelledby="directory-heading"
        >
          <div className="container">
            <div className="directory-toolbar">
              <div className="directory-heading-group">
                <h2 id="directory-heading" className="directory-title">
                  Student Directory
                </h2>
              </div>

              <div className="student-counter" aria-live="polite">
                <span className="counter-dot" aria-hidden="true" />
                <span>{studentCountText}</span>
              </div>
            </div>

            <SearchBar
              search={search}
              onSearchChange={setSearch}
              onClearSearch={handleClearSearch}
            />

            <StudentList
              students={filteredStudents}
              searchQuery={search.trim()}
              onClearSearch={handleClearSearch}
            />
          </div>
        </section>
      </main>

      <footer className="site-footer" id="about">
        <div className="container footer-inner">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} ASTU Software Engineering Bootcamp.
            All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
