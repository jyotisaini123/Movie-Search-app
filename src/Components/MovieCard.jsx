import React from "react";

function MovieCard({ movie, onFavorite }) {
  return (
    <div className="movie-card">
      <img src={movie.poster} alt={movie.title} />
      <h4>{movie.title}</h4>
      <button onClick={() => onFavorite(movie)}>Add to Favorites</button>
    </div>
  );
}

export default MovieCard;
