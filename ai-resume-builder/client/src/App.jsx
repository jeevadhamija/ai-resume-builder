import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import GenerateResume from "./pages/GenerateResume";
import ResumeHistoryPage from "./pages/ResumeHistoryPage";
import useAuthStore from "./store/authStore";
import Navbar from "./components/Navbar";

function App() {
  const { token } = useAuthStore();

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route
          path="/generate-resume"
          element={token ? <GenerateResume /> : <Navigate to="/login" />}
        />
        <Route
          path="/resume-history"
          element={token ? <ResumeHistoryPage /> : <Navigate to="/login" />}
        />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
