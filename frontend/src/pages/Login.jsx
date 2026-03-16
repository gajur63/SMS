import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import SuccessToast from "../components/SuccessToast";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, loading, error, user, success, successEmail, clearSuccess } = useAuth();
  const navigate = useNavigate();

  // Watch for user login and navigate to appropriate dashboard
  useEffect(() => {
    if (user) {
      // Wait 3.5 seconds to let toast display and fade out, then navigate
      const timer = setTimeout(() => {
        if (user.role === "admin") {
          navigate("/admin-dashboard");
        } else if (user.role === "teacher") {
          navigate("/teacher-dashboard");
        } else if (user.role === "student") {
          navigate("/student-dashboard");
        }
      }, 3500);
      
      return () => clearTimeout(timer);
    }
  }, [user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      return;
    }

    // Just call login, the useEffect above will handle navigation
    login(email, password);
  };

  return (
    <div className="login-container">
      <SuccessToast 
        message="Logged in successfully! ✨"
        email={successEmail}
        isVisible={success}
        onClose={clearSuccess}
      />
      <div className="login-card">
        <div className="login-header">
          <div className="logo">📚</div>
          <h1>Student Management System</h1>
          <p>Sign in to your account</p>
        </div>

        {error && (
          <div className="error-message">
            <strong>⚠️ Login Failed:</strong> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="login-footer">
          <p className="signup-link">
            Don't have an account? <Link to="/signup">Sign Up Here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}