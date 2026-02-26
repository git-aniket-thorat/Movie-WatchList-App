import express from "express";
import {
  getMovies,
  addMovies,
  toggleWatch,
  deleteMovie,
} from "../controllers/movieController.js";
import { requireAuth } from "../middleware/requrieAuth.js";

export const movieRouter = express.Router();

movieRouter.get("/movies", requireAuth, getMovies);
movieRouter.post("/movies", requireAuth, addMovies);
movieRouter.put("/movies/:id", requireAuth, toggleWatch);
movieRouter.delete("/movies/:id", requireAuth, deleteMovie);
