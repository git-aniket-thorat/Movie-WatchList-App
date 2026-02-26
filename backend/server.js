import express from "express";
import cors from "cors";
import session  from "express-session";
import dotenv from 'dotenv'
import { authRouter } from "./routes/auth.js";
import { movieRouter } from "./routes/movie.js";

dotenv.config()
const app = express();
const PORT =5001
const secret = "supersecretkey"
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

app.use(session({ 
  secret: secret,
  resave: false,  
  saveUninitialized: false,
  cookie: {
    httpOnly: true, 
    secure: false,
    sameSite: 'lax'
  }
}))
app.use(express.static('public'))


app.get('/',(req,res)=>{
    res.send("backend is running")
})

app.use("/", authRouter);
app.use("/", movieRouter);

const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});
