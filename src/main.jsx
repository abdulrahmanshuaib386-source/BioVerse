import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App.jsx";

import { AuthProvider } from "./context/AuthContext.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { LearningProvider } from "./context/LearningContext.jsx";
import { NotificationProvider } from "./context/NotificationContext.jsx";

import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <ThemeProvider>
        <LearningProvider>
          <NotificationProvider>
            <App />
          </NotificationProvider>
        </LearningProvider>
      </ThemeProvider>
    </AuthProvider>
  </React.StrictMode>
);