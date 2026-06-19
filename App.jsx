import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Dashboard from "./pages/Dashboard";
import Habits from "./pages/Habits";
import Goals from "./pages/Goals";
import Planner from "./pages/Planner";
import Analytics from "./pages/Analytics";
import Achievements from "./pages/Achievements";
import FocusTimer from "./pages/FocusTimer";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : ""}>
      <BrowserRouter>

        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            position: "fixed",
            top: "15px",
            right: "15px",
            padding: "10px 15px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            zIndex: 1000,
          }}
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/habits" element={<Habits />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/focus" element={<FocusTimer />} />
        </Routes>

      </BrowserRouter>
    </div>
  );
}

export default App;