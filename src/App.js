import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Quiz from "./pages/Quiz";
import ResultsHistory from "./pages/ResultsHistory";
import UserProfile from "./pages/UserProfile";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";
import Leaderboard from "./pages/Leaderboard";
import "./App.css";

function App() {
  const [totalPoints, setTotalPoints] = useState(
    JSON.parse(localStorage.getItem("totalPoints")) || 0
  );
  const [currentLevel, setCurrentLevel] = useState(
    Math.floor((JSON.parse(localStorage.getItem("totalPoints")) || 0) / 100)
  );

  const updatePointsAndLevel = (points) => {
    const newTotalPoints = points;
    const newLevel = Math.floor(newTotalPoints / 100);
    setTotalPoints(newTotalPoints);
    setCurrentLevel(newLevel);
    localStorage.setItem("totalPoints", JSON.stringify(newTotalPoints));
  };

  return (
    <Router>
      <div className="App">
        <p className="archive-notice">
          This is Quizify v1 (2024), now archived. Its database is offline, so
          sign-up and quizzes no longer work.{" "}
          <a href="https://quizify-v2.vercel.app">Play Quizify v2</a> or{" "}
          <a href="https://github.com/karan2oo3/quizify-v2">see its code</a>.
        </p>
        <Header totalPoints={totalPoints} currentLevel={currentLevel} />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route
              path="/quiz"
              element={
                <ProtectedRoute>
                  <Quiz
                    totalPoints={totalPoints}
                    currentLevel={currentLevel}
                    updatePointsAndLevel={updatePointsAndLevel}
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/results-history"
              element={
                <ProtectedRoute>
                  <ResultsHistory />
                </ProtectedRoute>
              }
            />
            <Route
              path="/user-profile"
              element={
                <ProtectedRoute>
                  <UserProfile
                    totalPoints={totalPoints}
                    currentLevel={currentLevel}
                  />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
