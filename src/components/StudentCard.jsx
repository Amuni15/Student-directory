function StudentCard({ student }) {
  const { studentId, fullName, email, course, avatar } = student;

  return (
    <article className="student-card">
      <div className="student-card-header">
        <img
          src={avatar}
          alt={`${fullName} profile avatar`}
          className="student-avatar"
          width="72"
          height="72"
        />
        <span className="student-id">{studentId}</span>
      </div>

      <div className="student-card-body">
        <h3 className="student-name">{fullName}</h3>
        <span className="student-course">{course}</span>
      </div>

      <div className="student-card-footer">
        <a
          href={`mailto:${email}`}
          className="student-email"
          title={`Email ${fullName}`}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="M22 6L12 13L2 6" />
          </svg>
          <span>{email}</span>
        </a>
      </div>
    </article>
  );
}

export default StudentCard;
