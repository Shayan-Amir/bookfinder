import { useState } from "react";
import StatusMessage from "./StatusMessage.jsx";

function getAuthors(book) {
  if (book.author_name && book.author_name.length > 0) {
    return book.author_name.join(", ");
  }
  return "Unknown author";
}

function Compare({ savedBooks }) {
  const [firstKey, setFirstKey] = useState("");
  const [secondKey, setSecondKey] = useState("");

  const firstBook = savedBooks.find((book) => book.key === firstKey);
  const secondBook = savedBooks.find((book) => book.key === secondKey);
  const currentYear = new Date().getFullYear();

  let summary = "";
  if (firstBook && secondBook && firstBook.first_publish_year && secondBook.first_publish_year) {
    const difference = firstBook.first_publish_year - secondBook.first_publish_year;
    const years = Math.abs(difference);
    const yearWord = years === 1 ? " year." : " years.";

    if (difference === 0) {
      summary = "Both books were first published in the same year.";
    } else if (difference > 0) {
      summary = secondBook.title + " is older by " + years + yearWord;
    } else {
      summary = firstBook.title + " is older by " + years + yearWord;
    }
  }

  return (
    <section className="section">
      <h2>Compare Books</h2>
      {savedBooks.length < 2 ? (
        <StatusMessage message="Save at least two books to compare them. Your saved books will show up here." />
      ) : (
        <>
          <section className="filter-bar" aria-label="Choose two books to compare">
            <div className="filter-group">
              <label htmlFor="first-book">First book</label>
              <select
                id="first-book"
                value={firstKey}
                onChange={(event) => setFirstKey(event.target.value)}
              >
                <option value="">Choose a book</option>
                {savedBooks
                  .filter((book) => book.key !== secondKey)
                  .map((book) => (
                    <option key={book.key} value={book.key}>
                      {book.title} ({getAuthors(book)})
                    </option>
                  ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="second-book">Second book</label>
              <select
                id="second-book"
                value={secondKey}
                onChange={(event) => setSecondKey(event.target.value)}
              >
                <option value="">Choose a book</option>
                {savedBooks
                  .filter((book) => book.key !== firstKey)
                  .map((book) => (
                    <option key={book.key} value={book.key}>
                      {book.title} ({getAuthors(book)})
                    </option>
                  ))}
              </select>
            </div>
          </section>

          {firstBook && secondBook ? (
            <>
              <div className="compare-grid">
                {[firstBook, secondBook].map((book) => {
                  let coverImage = <div className="cover-placeholder">No cover available</div>;
                  if (book.cover_i) {
                    coverImage = (
                      <img
                        className="cover-image"
                        src={"https://covers.openlibrary.org/b/id/" + book.cover_i + "-M.jpg"}
                        alt={"Cover of " + book.title}
                      />
                    );
                  }

                  let published = "Not available";
                  let age = "Not available";
                  if (book.first_publish_year) {
                    published = book.first_publish_year;
                    age = currentYear - book.first_publish_year + " years";
                  }

                  return (
                    <article key={book.key} className="book-card">
                      {coverImage}
                      <div className="book-info">
                        <h3 className="book-title">{book.title}</h3>
                        <dl className="compare-details">
                          <dt>Author</dt>
                          <dd>{getAuthors(book)}</dd>
                          <dt>First published</dt>
                          <dd>{published}</dd>
                          <dt>Book age</dt>
                          <dd>{age}</dd>
                        </dl>
                      </div>
                    </article>
                  );
                })}
              </div>
              {summary !== "" && <p className="compare-summary">{summary}</p>}
            </>
          ) : (
            <StatusMessage message="Choose two books to see them side by side." />
          )}
        </>
      )}
    </section>
  );
}

export default Compare;
