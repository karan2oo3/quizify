import React, { useState } from "react";
import { auth, database } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { ref, get } from "firebase/database";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [input, setInput] = useState(""); // Can be email or username
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(""); // Reset error message

    try {
      let email = input;

      // If the input is not an email, fetch the email using username
      if (!input.includes("@")) {
        const userRef = ref(database, "users");
        const snapshot = await get(userRef);

        if (snapshot.exists()) {
          const users = snapshot.val();
          const user = Object.values(users).find(
            (u) => u.username === input
          );
          if (user) {
            email = user.email;
          } else {
            setError("Invalid username or email");
            return;
          }
        }
      }

      // Attempt login with Firebase Authentication
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login successful!");
      navigate("/home"); // Redirect to home page after successful login
    } catch (error) {
      setError("Invalid username/email or password");
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <label>Username or Email:</label>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter your username or email"
        />
        <label>Password:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
        />
        {error && <p className="error">{error}</p>}
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
