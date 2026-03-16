import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import CourseDetails from "./pages/CourseDetails";
import ClassDetails from "./pages/ClassDetails";
import Assignments from "./pages/Assignments";
import SubmitAssignment from "./pages/SubmitAssignment";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <Navigate to="/student-dashboard" />
              </>
            </ProtectedRoute>
          }
        />

        <Route
          path="/student-dashboard"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <StudentDashboard />
              </>
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher-dashboard"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <TeacherDashboard />
              </>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <AdminDashboard />
              </>
            </ProtectedRoute>
          }
        />

        <Route
          path="/course/:courseId"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <CourseDetails />
              </>
            </ProtectedRoute>
          }
        />

        <Route
          path="/class/:classId"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <ClassDetails />
              </>
            </ProtectedRoute>
          }
        />

        <Route
          path="/assignments"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <Assignments />
              </>
            </ProtectedRoute>
          }
        />

        <Route
          path="/submit-assignment/:id"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <SubmitAssignment />
              </>
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  </BrowserRouter>
);