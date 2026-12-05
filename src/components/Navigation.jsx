function Navigation({ activeSection, onChangeSection, savedCount }) {
  return (
    <nav className="nav">
      <button
        type="button"
        className={activeSection === "discover" ? "nav-button active" : "nav-button"}
        onClick={() => onChangeSection("discover")}
      >
        Discover
      </button>
      <button
        type="button"
        className={activeSection === "reading-list" ? "nav-button active" : "nav-button"}
        onClick={() => onChangeSection("reading-list")}
      >
        My Reading List ({savedCount})
      </button>
      <button
        type="button"
        className={activeSection === "compare" ? "nav-button active" : "nav-button"}
        onClick={() => onChangeSection("compare")}
      >
        Compare
      </button>
      <button
        type="button"
        className={activeSection === "about" ? "nav-button active" : "nav-button"}
        onClick={() => onChangeSection("about")}
      >
        About
      </button>
    </nav>
  );
}

export default Navigation;
