import React, { useState } from "react";
import MovieCard from "./MovieCard";
import Filter from "./Filter";
import moviesData from "./movies";

function MovieList() {
  const [movies, setMovies] = useState(moviesData);
  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newPosterURL, setNewPosterURL] = useState("");
  const [newRating, setNewRating] = useState(3);

  function handleAddMovie() {
    if (newTitle === "") {
      alert("Please enter a title!");
      return;
    }
    const newMovie = {
      title: newTitle,
      description: newDescription,
      posterURL: newPosterURL || "https://placehold.co/140x200?text=No+Poster",
      rating: Number(newRating),
    };
    setMovies([...movies, newMovie]);
    setNewTitle("");
    setNewDescription("");
    setNewPosterURL("");
    setNewRating(3);
  }

  const filteredMovies = movies.filter((movie) => {
    const matchesTitle = movie.title.toLowerCase().includes(titleFilter.toLowerCase());
    const matchesRating = ratingFilter === "" || movie.rating === Number(ratingFilter);
    return matchesTitle && matchesRating;
  });

  return (
    <div style={styles.page}>

      {/* IMDB-style header */}
      <div style={styles.header}>
        <span style={styles.logo}>CURRENT MOVIES </span>
        <span style={styles.logoSub}>top 3</span>
      </div>

      <div style={styles.content}>

        {/* Filter */}
        <Filter
          titleFilter={titleFilter}
          ratingFilter={ratingFilter}
          onTitleChange={setTitleFilter}
          onRatingChange={setRatingFilter}
        />

        {/* Movie list — vertical, one below the other */}
        <div style={styles.list}>
          {filteredMovies.length === 0 ? (
            <p style={{ color: "#aaa", fontStyle: "italic" }}>No movies found.</p>
          ) : (
            filteredMovies.map((movie, index) => (
              <MovieCard
                key={index}
                title={movie.title}
                description={movie.description}
                posterURL={movie.posterURL}
                rating={movie.rating}
              />
            ))
          )}
        </div>

        {/* Add movie form */}
        <div style={styles.form}>
          <h2 style={styles.formTitle}>Add a Movie</h2>
          <input
            type="text"
            placeholder="Title *"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            style={styles.input}
          />
          <input
            type="text"
            placeholder="Description"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            style={styles.input}
          />
          <input
            type="text"
            placeholder="Poster URL (optional)"
            value={newPosterURL}
            onChange={(e) => setNewPosterURL(e.target.value)}
            style={styles.input}
          />
          <select
            value={newRating}
            onChange={(e) => setNewRating(e.target.value)}
            style={styles.input}
          >
            <option value={1}>★ (1)</option>
            <option value={2}>★★ (2)</option>
            <option value={3}>★★★ (3)</option>
            <option value={4}>★★★★ (4)</option>
            <option value={5}>★★★★★ (5)</option>
          </select>
          <button onClick={handleAddMovie} style={styles.button}>
            Add Movie
          </button>
        </div>

      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#121212",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    backgroundColor: "#f5c518",
    padding: "14px 32px",
    display: "flex",
    alignItems: "baseline",
    gap: "10px",
  },
  logo: {
    fontSize: "28px",
    fontWeight: "900",
    color: "#000",
    fontFamily: "Georgia, serif",
    fontStyle: "italic",
  },
  logoSub: {
    fontSize: "15px",
    fontWeight: "700",
    color: "#000",
    letterSpacing: "1px",
  },
  content: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "32px 20px",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    marginBottom: "40px",
  },
  form: {
    backgroundColor: "#1f1f1f",
    border: "1px solid #333",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  formTitle: {
    color: "#f5c518",
    fontSize: "18px",
    fontStyle: "italic",
    fontFamily: "Georgia, serif",
    margin: "0 0 8px 0",
  },
  input: {
    padding: "10px 14px",
    border: "1px solid #555",
    borderRadius: "0",
    backgroundColor: "#2a2a2a",
    color: "white",
    fontSize: "14px",
    fontFamily: "Arial, sans-serif",
  },
  button: {
    padding: "12px",
    backgroundColor: "#f5c518",
    color: "#000",
    border: "none",
    borderRadius: "0",
    fontSize: "15px",
    fontWeight: "bold",
    cursor: "pointer",
  },
};

export default MovieList;
