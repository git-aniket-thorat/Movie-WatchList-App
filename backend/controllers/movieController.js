import { getDatabaseConnection } from "../db/db.js";

export async function getMovies(req, res) {
  const db = await getDatabaseConnection();

  try {
    const movies = await db.all("SELECT * FROM movies WHERE user_id = ?", [
      req.user.id,
    ]);

    res.json(movies);
  } catch (err) {
    console.error("Movie error:", err.message);
    res.status(500).json({ message: "Movie not found" });
  }
}

export async function addMovies(req, res) {
  const db = await getDatabaseConnection();
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title required" });
  }

  try {
    await db.run(
      "INSERT INTO movies (title, watched, user_id) VALUES (?, ?, ?)",
      [title, 0, req.user.id],
    );

    const movies = await db.all("SELECT * FROM movies WHERE user_id = ?", [
      req.user.id,
    ]);

    res.json(movies);
  } catch (err) {
    console.error("Movie error:", err.message);
    res.status(500).json({ message: "Movie not add or found" });
  }
}

export async function toggleWatch(req, res) {
  const db = await getDatabaseConnection();
  const { id } = req.params;

  try {
    await db.run(
      `
    UPDATE movies
    SET watched = CASE watched WHEN 0 THEN 1 ELSE 0 END
    WHERE id = ? AND user_id = ?
    `,
      [id, req.user.id],
    );

    const movies = await db.all("SELECT * FROM movies WHERE user_id = ?", [
      req.user.id,
    ]);

    res.json(movies);
  } catch (err) {
    console.error("Movie error:", err.message);
    res.status(500).json({ message: "can not toggle watch" });
  }
}


export async function deleteMovie(req, res) {
  const db = await getDatabaseConnection();
  const { id } = req.params;

  try {
    await db.run("DELETE FROM movies WHERE id = ? AND user_id = ?", [
      id,
      req.user.id,
    ]);

    const movies = await db.all("SELECT * FROM movies WHERE user_id = ?", [
      req.user.id,
    ]);

    res.json(movies);
  } catch (err) {
    console.error("Movie error:", err.message);
    res.status(500).json({ message: "Movie can not be deleted" });
  }
}
