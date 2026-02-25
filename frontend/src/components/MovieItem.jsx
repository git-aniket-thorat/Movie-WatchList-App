export default function MovieItem({ movie, onToggle, onDelete }) {
  return (
    <div className="movie-item">
      <span>{movie.title}</span>

      <div>
        <button onClick={() => onToggle(movie.id)}>
          {movie.watched ? "Unwatch" : "Watched"}
        </button>
        <button onClick={() => onDelete(movie.id)}>❌</button>
      </div>
    </div>
  );
}