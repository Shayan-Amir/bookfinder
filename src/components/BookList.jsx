import BookCard from "./BookCard.jsx";

function BookList({ books, savedBooks, onSave }) {
  return (
    <div className="book-grid">
      {books.map((book) => {
        const isSaved = savedBooks.some((savedBook) => savedBook.key === book.key); // this goes down in the isSaved prop. if true, the saved button gets disabled.
        return <BookCard key={book.key} book={book} isSaved={isSaved} onSave={onSave} />;
      })}
    </div>
  );
}

export default BookList;
