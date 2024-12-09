import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { auth, database } from "../firebase"; // Import Firebase auth and database
import { signOut } from "firebase/auth"; // Import Firebase signOut function
import { ref, onValue } from "firebase/database";
import { ThemeContext } from "../context/ThemeContext"; // Import ThemeContext
import "./Header.css";

function Header() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false); // State for mobile menu toggle
  const [isLoggedIn, setIsLoggedIn] = useState(false); // State to track user login status
  const [userData, setUserData] = useState({ points: 0, level: 0 }); // State for points and level

  const { theme, toggleTheme } = useContext(ThemeContext); // Access theme and toggleTheme

  useEffect(() => {
    // Check user login status on mount
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setIsLoggedIn(!!user); // Set isLoggedIn to true if user exists
      if (user) {
        const userRef = ref(database, `users/${user.uid}`);
        onValue(userRef, (snapshot) => {
          if (snapshot.exists()) {
            setUserData(snapshot.val());
          }
        });
      } else {
        setUserData({ points: 0, level: 0 }); // Reset if user logs out
      }
    });

    return () => unsubscribe();
  }, []);

  // Handle user logout
  const handleLogout = () => {
    signOut(auth)
      .then(() => {
        alert("Logged out successfully!");
        navigate("/login"); // Redirect to login page
      })
      .catch((error) => {
        console.error("Logout error:", error);
      });
  };

  return (
    <header className="header">
      <div className="header-content">
        {/* Logo */}
        <h1 onClick={() => navigate("/")}>Quizify</h1>

        {/* Menu Icon for Mobile */}
        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>

        {/* Navigation Menu */}
        <nav className={menuOpen ? "nav-menu open" : "nav-menu"}>
          <span onClick={() => navigate("/")}>Home</span>
          <span onClick={() => navigate("/quiz")}>Quiz</span>
          <span onClick={() => navigate("/results-history")}>Results</span>
          <span onClick={() => navigate("/user-profile")}>Profile</span>
          <span onClick={() => navigate("/leaderboard")}>Leaderboard</span>

          {!isLoggedIn ? (
            <>
              <span onClick={() => navigate("/login")}>Login</span>
              <span onClick={() => navigate("/register")}>Register</span>
            </>
          ) : (
            <span onClick={handleLogout}>Logout</span>
          )}

          {isLoggedIn && (
            <div className="progression-info">
              <p>
                <strong>Level:</strong> {userData.level}
              </p>
              <p>
                <strong>Points:</strong> {userData.points}
              </p>
            </div>
          )}

          {/* Theme Toggle Button */}
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
