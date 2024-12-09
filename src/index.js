import React from "react";
import ReactDOM from "react-dom";
import "./index.css";
import "./styles/global.css";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext"; // Import ThemeProvider

ReactDOM.render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>,
  document.getElementById("root")
);
