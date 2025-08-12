import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import LoginForm from "./components/LoginForm.jsx";
import RegisterForm from "./components/RegisterForm.jsx";
import "./App.css"; // ✅ same folder




function App() {
  return (
    <Router>
      <div className="app-container">
        <h1>Welcome</h1>
        <Routes>
          <Route path="/" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
        </Routes>
        <div className="nav-links">
          <Link to="/">Login</Link> | <Link to="/register">Register</Link>
        </div>
      </div>
    </Router>
  );
}

export default App;
