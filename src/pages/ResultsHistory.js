import React, { useState, useEffect } from "react";
import { database, auth } from "../firebase";
import { ref, get } from "firebase/database";
import "./ResultsHistory.css";

const ResultsHistory = () => {
  const [pastResults, setPastResults] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const resultsPerPage = 16;
  const userId = auth.currentUser?.uid;

  // Fetch results from Firebase
  useEffect(() => {
    const fetchResults = async () => {
      if (!userId) {
        setPastResults([]);
        return;
      }

      const resultsRef = ref(database, `users/${userId}/results`);
      const snapshot = await get(resultsRef);

      if (snapshot.exists()) {
        const results = Object.values(snapshot.val());
        setPastResults(results.reverse()); // Reverse to show the latest results first
      } else {
        setPastResults([]);
      }
    };

    fetchResults();
  }, [userId]);

  // Pagination logic
  const indexOfLastResult = currentPage * resultsPerPage;
  const indexOfFirstResult = indexOfLastResult - resultsPerPage;
  const currentResults = pastResults.slice(indexOfFirstResult, indexOfLastResult);

  const totalPages = Math.ceil(pastResults.length / resultsPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  return (
    <div className="results-history-container">
      <h2>Past Results</h2>
      {currentResults.length > 0 ? (
        <>
          <div className="results-grid">
            {currentResults.map((result, index) => (
              <div className="result-card" key={index}>
                <p><strong>Score:</strong> {result.score}</p>
                <p><strong>Points Earned:</strong> {result.pointsEarned}</p>
                <p><strong>Level Achieved:</strong> {result.level}</p>
                <p><strong>Date:</strong> {result.date}</p>
              </div>
            ))}
          </div>
          <div className="pagination">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className="pagination-btn"
            >
              Previous
            </button>
            <span>
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="pagination-btn"
            >
              Next
            </button>
          </div>
        </>
      ) : (
        <p>No past results available.</p>
      )}
    </div>
  );
};

export default ResultsHistory;
