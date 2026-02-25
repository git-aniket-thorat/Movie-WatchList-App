import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login({ goToSignup }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    login(); // fake login
  }

  return (
    <div className="container-div">
      <h1>Login</h1>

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
        <button>Login</button>
      </form>

      <p style={{ color: "white" }}>
        New user?{" "}
        <span
          style={{ color: "goldenrod", cursor: "pointer" }}
          onClick={goToSignup}
        >
          Signup
        </span>
      </p>
    </div>
  );
}