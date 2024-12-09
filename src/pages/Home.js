import React from "react";
import { useNavigate } from "react-router-dom";

import "./Home.css";

function Home() {
  const navigate = useNavigate();

  const handlePersonalizedQuiz = () => {
    navigate("/quiz", {
      state: {
        personalized: true, // Marks this as a personalized quiz
      },
    });
  };

  const handleRandomQuiz = () => {
    navigate("/quiz", {
      state: {
        numQuestions: 10,
        category: "any",
        difficulty: "any",
        personalized: false, // Not a personalized quiz
      },
    });
  };

  return (
    <div className="home-container">
      <h1>Welcome to Quizify!</h1>
      <p>Test your knowledge with our exciting quizzes.</p>
      <div className="home-buttons">
        <button onClick={handlePersonalizedQuiz}>Personalized Quiz</button>
        <button onClick={handleRandomQuiz}>Random Quiz</button>
      </div>
    </div>
  );
}

export default Home;
