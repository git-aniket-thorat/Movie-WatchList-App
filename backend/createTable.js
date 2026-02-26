import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "node:path";

async function createUserTable() {
  const db = await open({
    filename: path.join("database.db"),
    driver: sqlite3.Database,
  });

  await db.exec(`
        CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
  )
        `);
  await db.close();
  console.log("table created");
}

createUserTable()

async function createMoviesTable() {
  const db = await open({
    filename: path.join("database.db"),
    driver: sqlite3.Database,
  });

  await db.exec(`
        CREATE TABLE IF NOT EXISTS movies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    watched INTEGER DEFAULT 0,
    user_id INTEGER,
    FOREIGN KEY(user_id) REFERENCES users(id)
  )
            `);
  await db.close();
  console.log("table created");
}

createMoviesTable()

async function dropTable() {
  const db = await open({
    filename: path.join("database.db"),
    driver: sqlite3.Database,
  });

  await db.exec(`
            DROP TABLE IF EXISTS movies;
            `);

  await db.close();
  console.log("table dropped");
}

// dropTable();
