import { useState } from "react";

function SearchBar({ onSearch }) {
  const [searchText, setSearchText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedText = searchText.trim();
    if (trimmedText === "") {
      return;
    }
    onSearch(trimmedText);
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="search-input"
        placeholder="Search by title, author, or subject"
        aria-label="Search books"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
      />
      <button type="submit" className="primary-button">
        Search
      </button>
    </form>
  );
}

export default SearchBar;
