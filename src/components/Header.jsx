function Header() {
  return (
    <header className="site-header" id="home">
      <div className="container header-inner">
        <a href="#home" className="brand" aria-label="ASTU Bootcamp Home">
          <div className="brand-logo" aria-hidden="true">
            <svg
              width="28"
              height="28"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="32" height="32" rx="8" fill="#2E6F40" />
              <path
                d="M16 7L6 12L16 17L26 12L16 7Z"
                fill="#ffffff"
              />
              <path
                d="M9 15.5V21.5C9 23.5 12.1 25 16 25C19.9 25 23 23.5 23 21.5V15.5L16 19L9 15.5Z"
                fill="#cde6d4"
              />
            </svg>
          </div>
          <div className="brand-text">
            <span className="brand-title">ASTU Bootcamp</span>
            <span className="brand-subtitle">Student Directory</span>
          </div>
        </a>

        <nav className="header-nav" aria-label="Main navigation">
          <a href="#home" className="nav-link">
            Home
          </a>
          <a href="#directory" className="nav-link nav-link-active">
            Directory
          </a>
          <a href="#about" className="nav-link">
            About Program
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
