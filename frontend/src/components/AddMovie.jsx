import { useState } from "react";

export default function AddMovie({ onAdd }) {
  const [title, setTitle] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title);
    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit} className="add-movie">
      <input
        type="text"
        placeholder="Add a movie..."
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button>Add</button>
    </form>
  );
}