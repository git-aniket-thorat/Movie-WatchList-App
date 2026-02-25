import MovieItem from "./MovieItem";

export default function MovieList({ title, movies, onToggle, onDelete }) {
  return (
    <section className="movie-section">
      <h2>{title}</h2>

      {movies.length === 0 && <p>No movies here.</p>}

      {movies.map(movie => (
        <MovieItem
          key={movie.id}
          movie={movie}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}