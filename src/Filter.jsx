import React from "react";

function Filter({ titleFilter, ratingFilter, onTitleChange, onRatingChange }) {
  return (
    <div style={styles.container}>
      <input
        type="text"
        placeholder="Search by title..."
        value={titleFilter}
        onChange={(e) => onTitleChange(e.target.value)}
        style={styles.input}
      />
      <select
        value={ratingFilter}
        onChange={(e) => onRatingChange(e.target.value)}
        style={styles.select}
      >
        <option value="">All ratings</option>
        <option value="5">★★★★★ (5)</option>
        <option value="4">★★★★ (4)</option>
        <option value="3">★★★ (3)</option>
        <option value="2">★★ (2)</option>
        <option value="1">★ (1)</option>
      </select>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    gap: "12px",
    marginBottom: "28px",
    flexWrap: "wrap",
  },
  input: {
    padding: "10px 14px",
    borderRadius: "0",
    border: "1px solid #555",
    backgroundColor: "#2a2a2a",
    color: "white",
    fontSize: "14px",
    width: "240px",
    fontFamily: "Arial, sans-serif",
  },
  select: {
    padding: "10px 14px",
    borderRadius: "0",
    border: "1px solid #555",
    backgroundColor: "#2a2a2a",
    color: "white",
    fontSize: "14px",
    fontFamily: "Arial, sans-serif",
  },
};

export default Filter;
