import React, { useEffect, useState } from "react";
import "./Results.css";

const Results = () => {
  const [pastResults, setPastResults] = useState([]);
  const [totalPoints, setTotalPoints] = useState(0);
  const [currentLevel, setCurrentLevel] = useState(0);

  // Fetch past results and points from localStorage on component mount
  useEffect(() => {
    const storedResults = JSON.parse(localStorage.getItem("pastResults")) || [];
    const storedPoints = JSON.parse(localStorage.getItem("totalPoints")) || 0;

    setPastResults(storedResults); // Update state with fetched results
    setTotalPoints(storedPoints); // Update state with fetched total points
    setCurrentLevel(Math.floor(storedPoints / 100)); // Calculate level based on points
  }, []);

  return (
    <div className="results-container">
      <h2>Past Results</h2>
      <div className="progress-summary">
        <p>
          <strong>Total Points:</strong> {totalPoints}
        </p>
        <p>
          <strong>Current Level:</strong> {currentLevel}
        </p>
      </div>
      {pastResults.length > 0 ? (
        <div className="results-grid">
          {pastResults.map((result, index) => (
            <div className="result-card" key={index}>
              <p>
                <strong>Score:</strong> {result.score}
              </p>
              <p>
                <strong>Points Earned:</strong> {result.pointsEarned}
              </p>
              <p>
                <strong>Level Achieved:</strong> {result.level}
              </p>
              <p>
                <strong>Date:</strong> {result.date}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p>No past results available.</p>
      )}
    </div>
  );
};

export default Results;
