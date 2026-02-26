// import { useState, useEffect } from "react";
// import AddMovie from "../components/AddMovie";
// import MovieList from "../components/MovieList";
// import { useAuth } from "../context/AuthContext";
// import {getMovies,addMovieApi,toggleMovieApi,deleteMovieApi} from "../api/api";

// export async  function Dashboard() {
//   const [movies, setMovies] = useState(() => getMovies());

//   const { logout } = useAuth();

//   useEffect(() => {
//     localStorage.setItem("movies", JSON.stringify(movies));
//   }, [movies]);

//   function addMovie(title) {
//   const updated = addMovieApi(title);
//   setMovies(updated);
// }

//   function toggleWatched(id) {
//   const updated = toggleMovieApi(id);
//   setMovies(updated);
// }

//   function deleteMovie(id) {
//   const updated = deleteMovieApi(id);
//   setMovies(updated);
// }

//   const watchlist = movies.filter(m => !m.watched);
//   const watched = movies.filter(m => m.watched);

//   return (
//     <div className="container-div">
//       <h1>Movie Watchlist</h1>

//       <button onClick={logout}>Logout</button>

//       <AddMovie onAdd={addMovie} />

//       <MovieList
//         title="Watchlist"
//         movies={watchlist}
//         onToggle={toggleWatched}
//         onDelete={deleteMovie}
//       />

//       <MovieList
//         title="Watched"
//         movies={watched}
//         onToggle={toggleWatched}
//         onDelete={deleteMovie}
//       />
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import AddMovie from "../components/AddMovie";
import MovieList from "../components/MovieList";
import { useAuth } from "../context/AuthContext";
import {
  getMovies,
  addMovieApi,
  toggleMovieApi,
  deleteMovieApi,
} from "../api/api";

export default function Dashboard() {
  const [movies, setMovies] = useState([]);
  const { logout, token } = useAuth();

  // Fetch movies when dashboard loads
  useEffect(() => {
    async function fetchMovies() {
      try {
        const data = await getMovies(token);
        setMovies(data);
      } catch (err) {
        console.error(err.message);
      }
    }

    fetchMovies();
  }, [token]);

  async function addMovie(title) {
    try {
      const data = await addMovieApi(title, token);
      setMovies(data);
    } catch (err) {
      console.error(err.message);
    }
  }

  async function toggleWatched(id) {
    try {
      const data = await toggleMovieApi(id, token);
      setMovies(data);
    } catch (err) {
      console.error(err.message);
    }
  }

  async function deleteMovie(id) {
    try {
      const data = await deleteMovieApi(id, token);
      setMovies(data);
    } catch (err) {
      console.error(err.message);
    }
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