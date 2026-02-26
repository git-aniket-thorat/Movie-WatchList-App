import { useState } from "react";
import { signupUser } from "../api/api";

export default function Signup({ goToLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    
    try {
      await signupUser({ email, password });
      alert("Signup successful! Please login.");
      goToLogin();
    } catch (err) {
      alert("Signup failed");
      console.error(err.message);
    }
  }

  return (
    <div className="container-div">
      <h1>Signup</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <br /><br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <br /><br />
        <button>Signup</button>
      </form>

      <p style={{ color: "white" }}>
        Already have an account?{" "}
        <span
          style={{ color: "goldenrod", cursor: "pointer" }}
          onClick={goToLogin}
        >
          Login
        </span>
      </p>
    </div>
  );
}