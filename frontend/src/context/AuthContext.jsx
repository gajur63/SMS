import React, { createContext, useContext, useState, useEffect } from "react";
import { loginUser as apiLogin } from "../api/authService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [successEmail, setSuccessEmail] = useState("");

  // Load user from localStorage when app starts
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    setSuccess(false);
    
    try {
      // Call Laravel API
      const response = await apiLogin(email, password);
      
      if (response.success) {
        const userData = {
          email: email,
          role: response.user?.role || "student",
          name: response.user?.name || email,
          id: response.user?.id,
        };
        setUser(userData);
        setSuccessEmail(email);
        setSuccess(true);
        localStorage.setItem("user", JSON.stringify(userData));
      } else {
        setError(response.message || "Login failed");
      }
    } catch (err) {
      // Fallback to local validation if API fails
      console.log("API Error, using local validation:", err);
      const { validateCredentials } = await import("../utils/userDatabase");
      const result = validateCredentials(email, password);
      
      if (result.valid) {
        const userData = {
          email: result.user.email,
          role: result.user.role,
          name: result.user.fullName,
        };
        setUser(userData);
        setSuccessEmail(email);
        setSuccess(true);
        localStorage.setItem("user", JSON.stringify(userData));
      } else {
        setError(result.error || "Invalid credentials");
      }
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setError(null);
    setSuccess(false);
    localStorage.removeItem("user");
  };

  const clearSuccess = () => {
    setSuccess(false);
    setSuccessEmail("");
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated, loading, error, success, successEmail, clearSuccess }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
