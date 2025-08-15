import React from "react";

function Favorites({ favorites, onRemove }) {
  return (
    <div className="movie-container">
      {favorites.map((movie) => (
        <div className="movie-card" key={movie.id}>
          <img src={movie.poster} alt={movie.title} />
          <h4>{movie.title}</h4>
          <button onClick={() => onRemove(movie.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
}

export default Favorites;
