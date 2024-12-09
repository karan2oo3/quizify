import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./WelcomePage.css";

function WelcomePage() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true); // Toggle between Login and Register

  return (
    <div className="welcome-page-container">
      <h1>Welcome to Quizify!</h1>
      <div className="auth-form">
        {isLogin ? (
          <div>
            <h2>Login</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                navigate("/home");
              }}
            >
              <label htmlFor="email">Email:</label>
              <input type="email" id="email" placeholder="Enter your email" required />

              <label htmlFor="password">Password:</label>
              <input type="password" id="password" placeholder="Enter your password" required />

              <button type="submit">Login</button>
            </form>
          </div>
        ) : (
          <div>
            <h2>Register</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Registration Successful! Please log in.");
                setIsLogin(true); // Switch to Login after registration
              }}
            >
              <label htmlFor="username">Username:</label>
              <input
                type="text"
                id="username"
                placeholder="Enter your username"
                required
              />

              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                required
              />

              <label htmlFor="password">Password:</label>
              <input
                type="password"
                id="password"
                placeholder="Enter your password"
                required
              />

              <button type="submit">Register</button>
            </form>
          </div>
        )}

        <div className="toggle-auth">
          <button onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Register" : "Login"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default WelcomePage;
