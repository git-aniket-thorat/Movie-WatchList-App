import { useState } from "react";
import { useAuth } from "./context/AuthContext.jsx";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const { isLoggedIn } = useAuth();
  const [showSignup, setShowSignup] = useState(false);

  if (!isLoggedIn) {
    return showSignup ? (
      <Signup goToLogin={() => setShowSignup(false)} />
    ) : (
      <Login goToSignup={() => setShowSignup(true)} />
    );
  }

  return <Dashboard />;
}