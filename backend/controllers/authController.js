import bcrypt from "bcryptjs";
import validator from 'validator'
import { getDatabaseConnection } from "../db/db.js";


export async function signupUser(req, res) {
  let { email, password } = req.body;
  const db = await getDatabaseConnection();

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password required" });
  }
  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    await db.run(`INSERT INTO users(email,password) VALUES(?,?)`, [
      email,
      hashedPassword,
    ]);

    res.status(201).json({ message: "User created successfully" });
  } catch (err) {
    console.error("Login error:", err.message);
    res.status(500).json({ message: "Signup failed" });
  }
}

export async function loginUser(req, res) {
  let { email, password } = req.body;
  const db = await getDatabaseConnection();

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password required" });
  }
  try {
    const user = await db.get(`SELECT * FROM users WHERE email=?`, [email]);

    if (!user) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
      return res.status(400).json({ error: "Invalid credentials" });
    }
    req.session.userId = user.id;
    res.json({ message: "Logged in" });
  } catch (err) {
    console.error("Login error:", err.message);
    res.status(500).json({ error: "Login failed. Please try again." });
  }
}

export async function logoutUser(req, res) {

  req.session.destroy( () => {

    res.json({ message: 'Logged out' })

  })

}
