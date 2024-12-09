import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { database, auth } from "../firebase";
import { ref, get, update, push } from "firebase/database";
import "./Quiz.css";

function Quiz() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    numQuestions: initialNumQuestions = 10,
    category: initialCategory = "any",
    difficulty: initialDifficulty = "any",
    personalized = false,
  } = location.state || {};

  const [numQuestions, setNumQuestions] = useState(initialNumQuestions);
  const [category, setCategory] = useState(initialCategory);
  const [difficulty, setDifficulty] = useState(initialDifficulty);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [quizStarted, setQuizStarted] = useState(!personalized);
  const [quizEnded, setQuizEnded] = useState(false);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);

  const [userData, setUserData] = useState({ points: 0, level: 0, categoriesCompleted: [] });

  const userId = auth.currentUser?.uid;

  useEffect(() => {
    if (userId) {
      const userRef = ref(database, `users/${userId}`);
      get(userRef).then((snapshot) => {
        if (snapshot.exists()) {
          setUserData(snapshot.val());
        }
      });
    }
  }, [userId]);

  useEffect(() => {
    if (quizStarted) {
      setLoading(true);
      const fetchQuestions = async () => {
        try {
          const categoryParam = category !== "any" ? `&category=${category}` : "";
          const difficultyParam = difficulty !== "any" ? `&difficulty=${difficulty}` : "";
          const response = await fetch(
            `https://opentdb.com/api.php?amount=${numQuestions}${categoryParam}${difficultyParam}&type=multiple`
          );
          const data = await response.json();

          if (data.response_code === 0) {
            setQuestions(data.results || []);
          } else {
            setQuestions([]);
          }
        } catch (error) {
          console.error("Error fetching quiz questions:", error);
          setQuestions([]);
        } finally {
          setLoading(false);
        }
      };

      fetchQuestions();
    }
  }, [quizStarted, numQuestions, category, difficulty]);

  const saveResult = async (finalScore) => {
    if (!userId || !userData) return;

    const pointsEarned = finalScore * 10;
    const newTotalPoints = userData.points + pointsEarned;
    const newLevel = Math.floor(newTotalPoints / 100);

    const categoriesCompleted = userData.categoriesCompleted || [];
    if (category !== "any" && !categoriesCompleted.includes(category)) {
      categoriesCompleted.push(category);
    }

    const userRef = ref(database, `users/${userId}`);
    const resultsRef = ref(database, `users/${userId}/results`);

    try {
      await update(userRef, {
        points: newTotalPoints,
        level: newLevel,
        categoriesCompleted,
      });

      await push(resultsRef, {
        score: `${finalScore}/${numQuestions}`,
        pointsEarned,
        category: category === "any" ? "General" : category,
        difficulty: difficulty === "any" ? "Mixed" : difficulty,
        date: new Date().toLocaleString(),
      });

      setUserData({
        ...userData,
        points: newTotalPoints,
        level: newLevel,
        categoriesCompleted,
      });
    } catch (error) {
      console.error("Error saving results:", error);
    }
  };

  const handleGoBackToMainMenu = () => {
    saveResult(score);
    navigate("/");
  };

  const startPersonalizedQuiz = () => {
    if (numQuestions < 1 || numQuestions > 50) {
      alert("Number of questions must be between 1 and 50.");
      return;
    }
    setQuizStarted(true);
  };

  const handleAnswerClick = (isCorrect) => {
    if (isCorrect) setScore((prev) => prev + 1);

    if (currentQuestionIndex + 1 < questions.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setQuizEnded(true);
    }
  };

  return (
    <div className="quiz-container">
      {!quizStarted ? (
        <div className="quiz-setup">
          <h2>Customize Your Quiz</h2>
          <div>
            <label>
              Number of Questions:
              <input
                type="number"
                min="1"
                max="50"
                value={numQuestions}
                onChange={(e) => setNumQuestions(Number(e.target.value))}
              />
            </label>
          </div>
          <div>
            <label>
              Category:
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="any">Any Category</option>
                <option value="9">General Knowledge</option>
                <option value="18">Science: Computers</option>
                <option value="23">History</option>
                <option value="21">Sports</option>
              </select>
            </label>
          </div>
          <div>
            <label>
              Difficulty:
              <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                <option value="any">Any Difficulty</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </label>
          </div>
          <button onClick={startPersonalizedQuiz}>Start Quiz</button>
        </div>
      ) : quizEnded ? (
        <div className="quiz-container">
          <h2>Quiz Completed!</h2>
          <p>Your Score: {score} / {numQuestions}</p>
          <p>Points Earned: {score * 10}</p>
          <p>Total Points: {userData.points + score * 10}</p>
          <p>Current Level: {Math.floor((userData.points + score * 10) / 100)}</p>
          <div className="result-buttons">
            <button onClick={handleGoBackToMainMenu}>Go Back to Main Menu</button>
            <button onClick={() => window.location.reload()}>Restart Quiz</button>
          </div>
        </div>
      ) : (
        <div>
          <h2>
            Question {currentQuestionIndex + 1} of {questions.length}
          </h2>
          <p dangerouslySetInnerHTML={{ __html: questions[currentQuestionIndex]?.question }}></p>
          <div className="quiz-options">
            {questions[currentQuestionIndex]?.incorrect_answers
              .concat(questions[currentQuestionIndex]?.correct_answer)
              .sort(() => Math.random() - 0.5)
              .map((option, idx) => (
                <button
                  key={idx}
                  dangerouslySetInnerHTML={{ __html: option }}
                  onClick={() =>
                    handleAnswerClick(
                      option === questions[currentQuestionIndex]?.correct_answer
                    )
                  }
                ></button>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Quiz;
