import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { loginUser } from "../api/api";

export default function Login({ goToSignup }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const data = await loginUser({ email, password });
      login(data.token); 
    } catch (err) {
      alert("Login failed");
      console.error(err.message);
    }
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