import React, { createContext, useState } from "react";

export const ProgressContext = createContext();

export const ProgressProvider = ({ children }) => {
  const [totalPoints, setTotalPoints] = useState(
    JSON.parse(localStorage.getItem("totalPoints")) || 0
  );
  const [currentLevel, setCurrentLevel] = useState(
    Math.floor((JSON.parse(localStorage.getItem("totalPoints")) || 0) / 100)
  );

  const updatePoints = (points) => {
    const newTotalPoints = totalPoints + points;
    setTotalPoints(newTotalPoints);
    setCurrentLevel(Math.floor(newTotalPoints / 100));
    localStorage.setItem("totalPoints", JSON.stringify(newTotalPoints));
  };

  return (
    <ProgressContext.Provider
      value={{ totalPoints, currentLevel, updatePoints }}
    >
      {children}
    </ProgressContext.Provider>
  );
};
