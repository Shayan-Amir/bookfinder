import { useState, useEffect } from "react";
import Header from "./components/Header.jsx";
import Navigation from "./components/Navigation.jsx";
import SearchBar from "./components/SearchBar.jsx";
import StatusMessage from "./components/StatusMessage.jsx";
import BookList from "./components/BookList.jsx";
import ReadingList from "./components/ReadingList.jsx";
import Compare from "./components/Compare.jsx";
import About from "./components/About.jsx";
import "./App.css";

function App() {
  const [activeSection, setActiveSection] = useState("discover");
  const [books, setBooks] = useState([]);
  const [savedBooks, setSavedBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    if (searchText === "") {
      return;
    }

    async function searchBooks() {
      setLoading(true);
      setError("");

      try {
        const url =
          "https://openlibrary.org/search.json?q=" +
          encodeURIComponent(searchText) + //encodeURIComponent converts characters that aren't safe in a URL. for example "harry potter" = "harry%20potter"
          "&fields=key,title,author_name,first_publish_year,cover_i,subject&limit=20";
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Request failed"); // throw stops the function immediately and raises the error
        }

        const data = await response.json(); // response.json() reads the response body and converts the JSON text into a JavaScript object
        setBooks(data.docs); // The books are in the docs array
      } catch {
        setBooks([]);
        setError("Something went wrong while searching. Please try again.");
      }

      setLoading(false);
    }

    searchBooks();
  }, [searchText]);

  function handleSearch(text) {
    setHasSearched(true);
    setSearchText(text);
  }

  function saveBook(book) {
    const alreadySaved = savedBooks.some((savedBook) => savedBook.key === book.key);
    if (!alreadySaved) {
      setSavedBooks([...savedBooks, book]); //...savedBooks is the spread operator. It copies every item from the current savedBooks array into the new one
    }
  }

  function removeBook(bookKey) {
    setSavedBooks(savedBooks.filter((book) => book.key !== bookKey));
  }

  return (
    <>
      <Header />
      <Navigation
        activeSection={activeSection}
        onChangeSection={setActiveSection}
        savedCount={savedBooks.length}
      />
      <main>
        {activeSection === "discover" && (
          <section className="section">
            <h2>Discover</h2>
            <SearchBar onSearch={handleSearch} />
            {loading && <StatusMessage message="Looking for books..." />}
            {error && <StatusMessage message={error} type="error" />}
            {hasSearched && !loading && !error && books.length === 0 && (
              <StatusMessage message="No books found. Try searching for something else." />
            )}
            {!hasSearched && (
              <StatusMessage message="Search by title, author, or subject to get started." />
            )}
            {!loading && !error && (
              <BookList books={books} savedBooks={savedBooks} onSave={saveBook} />
            )}
          </section>
        )}

        {activeSection === "reading-list" && (
          <ReadingList savedBooks={savedBooks} onRemove={removeBook} />
        )}

        {activeSection === "compare" && <Compare savedBooks={savedBooks} />}

        {activeSection === "about" && <About />}
      </main>
      <footer className="footer">
        <p>BookFinder · Book data from Open Library</p>
      </footer>
    </>
  );
}

export default App;
