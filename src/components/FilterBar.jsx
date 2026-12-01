function FilterBar({
  authors,
  genres,
  selectedAuthor,
  selectedGenre,
  onAuthorChange,
  onGenreChange,
}) {
  return (
    <section className="filter-bar" aria-label="Filter your reading list">
      <div className="filter-group">
        <label htmlFor="author-filter">Author</label>
        <select
          id="author-filter"
          value={selectedAuthor}
          onChange={(event) => onAuthorChange(event.target.value)}
        >
          <option value="">All authors</option>
          {authors.map((author) => (
            <option key={author} value={author}>
              {author}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="genre-filter">Genre</label>
        <select
          id="genre-filter"
          value={selectedGenre}
          onChange={(event) => onGenreChange(event.target.value)}
        >
          <option value="">All genres</option>
          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>
    </section>
  );
}

export default FilterBar;
