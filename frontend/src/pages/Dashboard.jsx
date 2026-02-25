import { useState, useEffect } from "react";
import AddMovie from "../components/AddMovie";
import MovieList from "../components/MovieList";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const [movies, setMovies] = useState(() => {
    const saved = localStorage.getItem("movies");
    return saved ? JSON.parse(saved) : [];
  });

  const { logout } = useAuth();

  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movies));
  }, [movies]);

  function addMovie(title) {
    setMovies(prev => [
      ...prev,
      { id: Date.now(), title, watched: false }
    ]);
  }

  function toggleWatched(id) {
    setMovies(prev =>
      prev.map(movie =>
        movie.id === id
          ? { ...movie, watched: !movie.watched }
          : movie
      )
    );
  }

  function deleteMovie(id) {
    setMovies(prev => prev.filter(movie => movie.id !== id));
  }

  const watchlist = movies.filter(m => !m.watched);
  const watched = movies.filter(m => m.watched);

  return (
    <div className="container-div">
      <h1>Movie Watchlist</h1>

      <button onClick={logout}>Logout</button>

      <AddMovie onAdd={addMovie} />

      <MovieList
        title="Watchlist"
        movies={watchlist}
        onToggle={toggleWatched}
        onDelete={deleteMovie}
      />

      <MovieList
        title="Watched"
        movies={watched}
        onToggle={toggleWatched}
        onDelete={deleteMovie}
      />
    </div>
  );
}