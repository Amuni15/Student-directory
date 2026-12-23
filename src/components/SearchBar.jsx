function SearchBar({ search, onSearchChange, onClearSearch }) {
  return (
    <div className="search-bar">
      <label htmlFor="student-search" className="sr-only">
        Search students by full name or course
      </label>

      <div className="search-input-wrapper">
        <span className="search-icon" aria-hidden="true">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>

        <input
          id="student-search"
          type="text"
          className="search-input"
          placeholder="Search by student name or course"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />

        {search.length > 0 && (
          <button
            type="button"
            className="clear-search-btn"
            onClick={onClearSearch}
            aria-label="Clear search"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchBar;
