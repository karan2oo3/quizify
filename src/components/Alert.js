import React, { useEffect } from "react";
import "./Alert.css";

function Alert({ message, onClose, duration = 3000 }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div className="alert-container">
      <p>{message}</p>
    </div>
  );
}

export default Alert;
