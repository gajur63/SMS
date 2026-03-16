import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { userDatabase, addCustomUser } from "../utils/userDatabase";
import "./SignUp.css";

export default function SignUp() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const detectRoleFromEmail = (emailAddress) => {
    if (emailAddress.includes("@student.com")) return "student";
    if (emailAddress.includes("@teacher.com")) return "teacher";
    if (emailAddress.includes("@school.com")) return "admin";
    return null;
  };

  const validateEmail = (emailAddress) => {
    const emailRegex = /^[^\s@]+@(student\.com|teacher\.com|school\.com)$/i;
    return emailRegex.test(emailAddress);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Validation
    if (!fullName.trim()) {
      setError("Full name is required");
      return;
    }

    if (!email.trim()) {
      setError("Email is required");
      return;
    }

    if (!validateEmail(email)) {
      setError("Email must be: name@student.com, name@teacher.com, or name@school.com");
      return;
    }

    if (!password || password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    // Check if email already exists
    const existingUser = userDatabase.find(
      (user) => user.email.toLowerCase() === email.toLowerCase()
    );
    if (existingUser) {
      setError("This email is already registered");
      return;
    }

    setLoading(true);

    // Simulate creating new user
    setTimeout(() => {
      const role = detectRoleFromEmail(email);
      const newUser = {
        id: Date.now(),
        email: email.toLowerCase(),
        password: password,
        role: role,
        name: fullName.toLowerCase().replace(/\s+/g, ""),
        fullName: fullName,
      };

      // Add to both places
      addCustomUser(newUser);
      
      // Also save to local storage
      const allUsers = JSON.parse(localStorage.getItem("customUsers") || "[]");
      allUsers.push(newUser);
      localStorage.setItem("customUsers", JSON.stringify(allUsers));

      setSuccess(`✓ Account created successfully as ${role}! Redirecting to login...`);
      setLoading(false);

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    }, 500);
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <div className="signup-header">
          <div className="logo">📚</div>
          <h1>Create Account</h1>
          <p>Join Student Management System</p>
        </div>

        {/* Email Format Guide - Moved to Top */}
        <div className="email-guide-top">
          <p className="guide-title">📧 Choose Your Email Domain:</p>
          <div className="guide-box-top">
            <div className="guide-item-top">
              <span className="guide-icon">👨‍🎓</span>
              <div>
                <p className="guide-role">Student Account</p>
                <p className="guide-example">yourname@<strong style={{color: '#667eea'}}>student.com</strong></p>
              </div>
            </div>
            <div className="guide-item-top">
              <span className="guide-icon">👨‍🏫</span>
              <div>
                <p className="guide-role">Teacher Account</p>
                <p className="guide-example">yourname@<strong style={{color: '#28a745'}}>teacher.com</strong></p>
              </div>
            </div>
            <div className="guide-item-top">
              <span className="guide-icon">👨‍💼</span>
              <div>
                <p className="guide-role">Admin Account</p>
                <p className="guide-example">yourname@<strong style={{color: '#dc3545'}}>school.com</strong></p>
              </div>
            </div>
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleSubmit} className="signup-form">
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              placeholder="John Doe"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="name@student.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            {email && detectRoleFromEmail(email) && (
              <p className="role-hint">
                ✓ Role: <strong>{detectRoleFromEmail(email).toUpperCase()}</strong>
              </p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="signup-btn" disabled={loading}>
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <div className="signup-footer">
          <p>
            Already have an account? <Link to="/login">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
