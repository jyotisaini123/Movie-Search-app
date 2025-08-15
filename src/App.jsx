import React, { useState, useEffect } from "react";
import MovieCard from "./components/MovieCard";
import Favorites from "./components/Favorites";
import "./App.css";

// 👇 Local list of movies
const moviesData = [
  { id: 1, title: "Avengers: Endgame", poster: "https://m.media-amazon.com/images/M/MV5BMjExNjYzODk5OV5BMl5BanBnXkFtZTgwODk5NTQzNzM@._V1_SX300.jpg" },
  { id: 2, title: "Titanic", poster: "https://m.media-amazon.com/images/M/MV5BMDdmZWM4NzItMzJlNS00ZjAxLWI5NzItOTVkNmMwYjI4NTY0XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg" },
  { id: 3, title: "Iron Man", poster: "https://m.media-amazon.com/images/M/MV5BMTQ5MTAxNjAzOF5BMl5BanBnXkFtZTcwNjYwNzMzMw@@._V1_SX300.jpg" },
  { id: 4, title: "The Dark Knight", poster: "https://m.media-amazon.com/images/M/MV5BN2EyZjM3NzUtYzFjMi00Y2E3LTk1NzEtZjY1ZjBkYjVjZTBhXkEyXkFqcGdeQXVyNDYyMDk5MTU@._V1_SX300.jpg" },
  { id: 5, title: "Frozen", poster: "https://m.media-amazon.com/images/M/MV5BMTQxNzMxNjc3NF5BMl5BanBnXkFtZTcwNTgyNzMzOQ@@._V1_SX300.jpg" }
];

function App() {
  const [query, setQuery] = useState("");
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const searchMovies = () => {
    const results = moviesData.filter((movie) =>
      movie.title.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredMovies(results);
  };

  const addToFavorites = (movie) => {
    if (!favorites.some((fav) => fav.id === movie.id)) {
      setFavorites([...favorites, movie]);
    }
  };

  const removeFavorite = (id) => {
    setFavorites(favorites.filter((movie) => movie.id !== id));
  };

  return (
    <div className="App">
      <h1>🎬 Movie Search App</h1>

      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={searchMovies}>Search</button>

      <h2>Results</h2>
      <div className="movie-container">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onFavorite={addToFavorites} />
        ))}
      </div>

      <h2>Favorites ❤️</h2>
      <Favorites favorites={favorites} onRemove={removeFavorite} />
    </div>
  );
}

export default App;
