import { signupUser, loginUser, logoutUser } from '../controllers/authController.js'
import express from 'express'

export const authRouter = express.Router();

authRouter.post("/signup", signupUser);
authRouter.post("/login", loginUser);
authRouter.post("/logout", logoutUser);