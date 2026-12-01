function About() {
  return (
    <section className="section">
      <h2>About BookFinder</h2>

      <article className="about-card">
        <h3>Problem Statement</h3>
        <p>
          Finding something interesting to read isn't always as easy as it sounds. Sometimes you
          know what kind of book you're interested in but don't know where to start. Other times,
          you come across an interesting book but forget its name or lose track of it later.
        </p>
        <p>
          BookFinder is a small web application designed mainly for students and anyone who enjoys
          reading but isn't always sure what to pick up next. It gives users a place where they can
          search for books by title, author, or subject, see some basic information about them, and
          save the ones they find interesting to a reading list.
        </p>
        <p>
          The goal is to make finding and keeping track of books a little easier without
          overwhelming users with too many features.
        </p>
      </article>
    </section>
  );
}

export default About;
