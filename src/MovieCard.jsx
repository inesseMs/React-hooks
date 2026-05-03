import React, { useState } from "react";

function MovieCard({ title, description, posterURL, rating }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={hovered ? { ...styles.card, ...styles.cardHover } : styles.card}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img src={posterURL} alt={title} style={styles.image} />

      <div style={styles.info}>
        <h3 style={hovered ? { ...styles.title, ...styles.titleHover } : styles.title}>
          {title}
        </h3>
        <p style={styles.description}>{description}</p>
        <p style={styles.rating}>
          {"★".repeat(rating)}{"☆".repeat(5 - rating)} &nbsp;
          <span style={styles.ratingNumber}>{rating}/5</span>
        </p>
      </div>
    </div>
  );
}

MovieCard.defaultProps = {
  title: "Unknown Title",
  description: "No description available.",
  rating: 0,
};

const styles = {
  card: {
    display: "flex",
    flexDirection: "row",
    alignItems: "stretch",
    backgroundColor: "#1f1f1f",
    border: "1px solid #333",
    borderRadius: "0",
    marginBottom: "16px",
    overflow: "hidden",
    transition: "background-color 0.2s ease, border-color 0.2s ease",
    cursor: "pointer",
  },
  cardHover: {
    backgroundColor: "#2a2a2a",
    borderColor: "#f5c518",
  },
  image: {
    width: "140px",
    minWidth: "140px",
    height: "200px",
    objectFit: "cover",
    objectPosition: "top",
    display: "block",
  },
  info: {
    padding: "20px 24px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    gap: "10px",
  },
  title: {
    color: "#f5c518",
    fontSize: "20px",
    margin: 0,
    fontStyle: "italic",
    fontFamily: "Georgia, serif",
    transition: "color 0.2s ease",
  },
  titleHover: {
    color: "#ffffff",
  },
  description: {
    color: "#aaaaaa",
    fontSize: "14px",
    fontStyle: "italic",
    fontFamily: "Georgia, serif",
    margin: 0,
    lineHeight: "1.6",
  },
  rating: {
    color: "#f5c518",
    fontSize: "16px",
    margin: 0,
  },
  ratingNumber: {
    color: "#888",
    fontSize: "13px",
  },
};

export default MovieCard;
