import { useState } from "react";
import BookCard from "./BookCard.jsx";
import FilterBar from "./FilterBar.jsx";
import StatusMessage from "./StatusMessage.jsx";

const genreList = [
  "Fiction",
  "Fantasy",
  "Science fiction",
  "Mystery",
  "Romance",
  "Horror",
  "History",
  "Biography",
  "Poetry",
];

function getFirstAuthor(book) {
  if (book.author_name && book.author_name.length > 0) {
    return book.author_name[0];
  }
  return "";
}

function bookHasGenre(book, genre) {
  if (!book.subject) {
    return false;
  }
  return book.subject.some((subject) => subject.toLowerCase() === genre.toLowerCase());
}

function ReadingList({ savedBooks, onRemove }) {
  const [selectedAuthor, setSelectedAuthor] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");

  const authors = [];
  savedBooks.forEach((book) => {
    const author = getFirstAuthor(book);
    if (author !== "" && !authors.includes(author)) {
      authors.push(author);
    }
  });
  authors.sort();

  const genres = genreList.filter((genre) =>
    savedBooks.some((book) => bookHasGenre(book, genre))
  );

  const filteredBooks = savedBooks.filter((book) => {
    const matchesAuthor = selectedAuthor === "" || getFirstAuthor(book) === selectedAuthor;
    const matchesGenre = selectedGenre === "" || bookHasGenre(book, selectedGenre);
    return matchesAuthor && matchesGenre;
  });

  return (
    <section className="section">
      <h2>My Reading List</h2>
      {savedBooks.length === 0 ? (
        <StatusMessage message="You haven't saved any books yet. Explore some books and add the ones you like!" />
      ) : (
        <>
          <FilterBar
            authors={authors}
            genres={genres}
            selectedAuthor={selectedAuthor}
            selectedGenre={selectedGenre}
            onAuthorChange={setSelectedAuthor}
            onGenreChange={setSelectedGenre}
          />
          {filteredBooks.length === 0 ? (
            <StatusMessage message="No saved books match your filters." />
          ) : (
            <div className="book-grid">
              {filteredBooks.map((book) => (
                <BookCard key={book.key} book={book} onRemove={onRemove} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default ReadingList;
