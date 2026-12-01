function BookCard({ book, isSaved, onSave, onRemove }) {
  let author = "Unknown author";
  if (book.author_name && book.author_name.length > 0) {
    author = book.author_name.join(", ");
  }

  let year = "Year not available";
  if (book.first_publish_year) {
    year = "First published: " + book.first_publish_year;
  }

  let coverImage = <div className="cover-placeholder">No cover available</div>;
  if (book.cover_i) { //book.cover_i is an ID for the cover image
    coverImage = (
      <img
        className="cover-image"
        src={"https://covers.openlibrary.org/b/id/" + book.cover_i + "-M.jpg"} // -M is the size: S, M or L
        alt={"Cover of " + book.title}
      />
    );
  }

  let actionButton;
  if (onRemove) {
    actionButton = (
      <button type="button" className="remove-button" onClick={() => onRemove(book.key)}>
        Remove
      </button>
    );
  } else if (isSaved) {
    actionButton = (
      <button type="button" className="primary-button" disabled>
        Saved
      </button>
    );
  } else {
    actionButton = (
      <button type="button" className="primary-button" onClick={() => onSave(book)}>
        Save
      </button>
    );
  }

  return (
    <article className="book-card">
      {coverImage}
      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">{author}</p>
        <p className="book-year">{year}</p>
      </div>
      {actionButton}
    </article>
  );
}

export default BookCard;
