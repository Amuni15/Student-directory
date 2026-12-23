import StudentCard from "./StudentCard";

function StudentList({ students, searchQuery, onClearSearch }) {
  if (students.length === 0) {
    return (
      <div className="empty-state" role="status">
        <div className="empty-state-icon" aria-hidden="true">
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
            <line x1="8" y1="11" x2="14" y2="11" />
          </svg>
        </div>
        <h3 className="empty-state-title">No matching students found</h3>
        <p className="empty-state-text">
          We could not find any bootcamp student matching{" "}
          <strong>&ldquo;{searchQuery}&rdquo;</strong>. Try searching with a
          different name or specialization track.
        </p>
        <button
          type="button"
          className="empty-state-btn"
          onClick={onClearSearch}
        >
          Show All Students
        </button>
      </div>
    );
  }

  return (
    <div className="student-grid">
      {students.map((student) => (
        <StudentCard key={student.id} student={student} />
      ))}
    </div>
  );
}

export default StudentList;
