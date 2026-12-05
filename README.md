# BookFinder

BookFinder is a small React web application that helps people find books to read and keep track of the ones they like. Users can search by title, author, or subject, save books to a reading list, filter that list, and compare two saved books side by side.

## Problem Statement

Finding something interesting to read isn't always as easy as it sounds. Sometimes you know what kind of book you're interested in but don't know where to start. Other times, you come across an interesting book but forget its name or lose track of it later.

BookFinder is a small web application designed mainly for students and anyone who enjoys reading but isn't always sure what to pick up next. It gives users a place where they can search for books by title, author, or subject, see some basic information about them, and save the ones they find interesting to a reading list.

The goal is to make finding and keeping track of books a little easier without overwhelming users with too many features.

### User Persona

**Alex**, 20, college student. Alex enjoys reading from time to time but doesn't really have a fixed reading list. They usually discover books through friends, social media, or random searches online. Sometimes they come across a book that sounds interesting but forget its name or where they found it. Alex would find it useful to have one place where they can look for books and save the ones they might want to read later.

## Features

- **Discover:** search for books by title, author, or subject and see results as cards with a cover, title, author, and first publication year.
- **My Reading List:** save books, remove them, and filter the list by author and genre.
- **Compare:** pick two saved books and view their details side by side.
- **About:** the problem statement and user persona.
- Loading, error, and empty-result states for searches.
- Missing covers, authors, and years are handled with clear fallback text.

## Data Source

All book data comes from the [Open Library Search API](https://openlibrary.org/developers/api), provided by Open Library, a project of the Internet Archive.

- Endpoint: `https://openlibrary.org/search.json`
- Fields used: `key`, `title`, `author_name`, `first_publish_year`, `cover_i`, `subject`
- Book covers: `https://covers.openlibrary.org/b/id/COVER_ID-M.jpg` (Open Library Covers API)
- No API key or authentication is required.

Example request:

```
https://openlibrary.org/search.json?q=harry+potter&fields=key,title,author_name,first_publish_year,cover_i,subject&limit=20
```

No book data is written by hand. Everything displayed comes from the API response.

## User Testing Notes

Two friends tried the site. They were asked to search for a book, save a few, and explore the rest of the site. Questions asked:

1. When you first opened the site, was it clear what to do?
2. Was there enough information on each result to decide whether to save it?
3. When a book had no cover or no author, did the card still make sense?
4. Did the Author and Genre dropdowns help you find books in your list?
5. Was anything confusing, missing, or hard to find?

### Tester 1

- **Who:** Friend 1
- **What they said:** "When I opened the site I wasn't sure what to type." This is why the first screen shows the hint "Search by title, author, or subject to get started."
- **What I changed or would change:** The hint is already on the first screen. If testers still aren't sure what to search for, I would add example searches.

### Tester 2

- **Who:** Friend 2
- **What they said:** "Some books had no cover or author and looked broken." This is why cards show "No cover available", "Unknown author", and "Year not available" instead of blank spaces.
- **What I changed or would change:** Those fallbacks are already in place. If testers want more detail to decide whether to save a book, I would add a short description to each card.

## Tech Stack

- React (functional components and hooks: `useState`, `useEffect`)
- JavaScript, JSX, and CSS
- Vite

## Project Structure

```
src/
  components/
    Header.jsx
    Navigation.jsx
    SearchBar.jsx
    BookList.jsx
    BookCard.jsx
    ReadingList.jsx
    FilterBar.jsx
    Compare.jsx
    About.jsx
    StatusMessage.jsx
  App.jsx
  App.css
  index.css
  main.jsx
```

The main state (`activeSection`, `books`, `savedBooks`, `loading`, `error`, `hasSearched`) lives in `App.jsx` and is passed to child components as props.

## Running Locally

```
npm install
npm run dev
```

Then open the local address that Vite prints in the terminal.

To create a production build:

```
npm run build
```

## Deployment

The project is a standard Vite app and can be deployed on Vercel with the Vite preset (build command `npm run build`, output directory `dist`).
