import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { auth } from "../firebase";
import Alert from "./Alert"; // Alert Component

function ProtectedRoute({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [alertMessage, setAlertMessage] = useState("");

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setIsAuthenticated(!!user);
      if (!user) {
        setAlertMessage("You must be logged in to access this page.");
      }
    });

    return () => unsubscribe();
  }, []);

  if (isAuthenticated === null) {
    return null; // Show nothing while authentication is checked
  }

  if (!isAuthenticated) {
    return (
      <>
        {alertMessage && (
          <Alert message={alertMessage} onClose={() => setAlertMessage("")} />
        )}
        <Navigate to="/login" />
      </>
    );
  }

  return children;
}

export default ProtectedRoute;
