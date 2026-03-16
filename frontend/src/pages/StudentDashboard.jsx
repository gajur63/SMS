import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./StudentDashboard.css";

export default function StudentDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showAssignments, setShowAssignments] = useState(false);

  const courses = [
    { id: 1, name: "Mathematics", grade: "A", progress: 85 },
    { id: 2, name: "Physics", grade: "B+", progress: 78 },
    { id: 3, name: "Chemistry", grade: "A-", progress: 82 },
    { id: 4, name: "Biology", grade: "B", progress: 75 },
  ];

  const attendance = [
    { subject: "Mathematics", present: 28, absent: 2, percentage: 93 },
    { subject: "Physics", present: 27, absent: 3, percentage: 90 },
    { subject: "Chemistry", present: 29, absent: 1, percentage: 97 },
  ];

  const assignments = [
    { id: 1, title: "Calculus Assignment", dueDate: "2026-03-20", status: "pending" },
    { id: 2, title: "Physics Lab Report", dueDate: "2026-03-18", status: "submitted" },
    { id: 3, title: "Chemistry Homework", dueDate: "2026-03-22", status: "pending" },
  ];

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome, {user?.name}!</h1>
        <p className="subtitle">Here's your academic overview</p>
      </div>

      <div className="dashboard-grid">
        {/* Stats Section */}
        <div className="stats-section">
          <div className="stat-card">
            <div className="stat-icon">Books</div>
            <div className="stat-content">
              <h3>4</h3>
              <p>Active Courses</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">Check</div>
            <div className="stat-content">
              <h3>2</h3>
              <p>Submitted Assignments</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">Chart</div>
            <div className="stat-content">
              <h3>82%</h3>
              <p>Avg Grade</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">Location</div>
            <div className="stat-content">
              <h3>93%</h3>
              <p>Attendance</p>
            </div>
          </div>
        </div>

        {/* Courses Section */}
        <div className="section">
          <h2>My Courses</h2>
          <div className="courses-grid">
            {courses.map((course) => (
              <div 
                key={course.id} 
                className="course-card"
                onClick={() => navigate(`/course/${course.id}`)}
                role="button"
                tabIndex={0}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') navigate(`/course/${course.id}`);
                }}
              >
                <div className="course-header">
                  <h3>{course.name}</h3>
                  <span className="grade-badge">{course.grade}</span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
                <p className="progress-text">{course.progress}% Progress</p>
                <p className="click-hint">Click to view details →</p>
              </div>
            ))}
          </div>
        </div>

        {/* Attendance Section */}
        <div className="section">
          <h2>Attendance</h2>
          <div className="attendance-table">
            <table>
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Present</th>
                  <th>Absent</th>
                  <th>Percentage</th>
                </tr>
              </thead>
              <tbody>
                {attendance.map((att, idx) => (
                  <tr key={idx}>
                    <td>{att.subject}</td>
                    <td>{att.present}</td>
                    <td>{att.absent}</td>
                    <td>
                      <span className={`attendance-percent ${att.percentage >= 75 ? 'good' : 'warning'}`}>
                        {att.percentage}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Assignments Section */}
        <div className="section">
          <h2>Pending Assignments</h2>
          <div className="assignments-list">
            {assignments.map((assignment) => (
              <div key={assignment.id} className={`assignment-item ${assignment.status}`}>
                <div className="assignment-info">
                  <h4>{assignment.title}</h4>
                  <p className="due-date">Due: {assignment.dueDate}</p>
                </div>
                <span className={`status-badge ${assignment.status}`}>
                  {assignment.status === "submitted" ? "✓ Submitted" : "⏳ Pending"}
                </span>
              </div>
            ))}
          </div>
          <button 
            className="view-all-btn"
            onClick={() => navigate("/assignments")}
            style={{ marginTop: "15px", width: "100%", padding: "12px", backgroundColor: "#667eea", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "600" }}
          >
            View All Assignments →
          </button>
        </div>

        {/* Quick Actions */}
        <div className="section">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            <button 
              className="action-btn primary"
              onClick={() => {
                const pdf = `<h1>Academic Transcript</h1><p>Student: ${user?.name}</p><p>GPA: 3.8/4.0</p><h2>Courses</h2><ul><li>Mathematics - A</li><li>Physics - B+</li><li>Chemistry - A-</li><li>Biology - B</li></ul><p>Generated: ${new Date().toLocaleDateString()}</p>`;
                const blob = new Blob([pdf], { type: 'text/html' });
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = 'transcript.pdf';
                link.click();
              }}
            >
              Download Transcript
            </button>
            <button 
              className="action-btn"
              onClick={() => setShowAssignments(!showAssignments)}
            >
              View All Assignments
            </button>
            <button 
              className="action-btn"
              onClick={() => {
                alert('Schedule:\nMonday: Math 10 AM, Chemistry 1 PM\nWednesday: Math 10 AM, Chemistry 1 PM\nFriday: Math 10 AM\nTuesday: Physics 2 PM\nThursday: Physics 2 PM, Biology 3 PM');
              }}
            >
              My Schedule
            </button>
            <button 
              className="action-btn"
              onClick={() => {
                alert('Submitted assignments stored in your profile.\nPending assignments require submission before due date.');
              }}
            >
              My Submissions
            </button>
          </div>
        </div>
      </div>

      {/* Expanded Assignments Modal */}
      {showAssignments && (
        <div className="simple-modal-overlay">
          <div className="simple-modal">
            <div className="simple-modal-header">
              <h2>All Assignments</h2>
              <button className="simple-modal-close" onClick={() => setShowAssignments(false)}>X</button>
            </div>
            <div className="simple-modal-body">
              {assignments.map((assignment) => (
                <div key={assignment.id} className="modal-assignment-item">
                  <div className="modal-assignment-info">
                    <h4>{assignment.title}</h4>
                    <p>Due: {assignment.dueDate}</p>
                    <p className="course-name">Course: Mathematics</p>
                  </div>
                  <span className={`status-badge ${assignment.status}`}>
                    {assignment.status === "submitted" ? "✓ Submitted" : "⏳ Pending"}
                  </span>
                  <button className="modal-assignment-btn">
                    {assignment.status === "submitted" ? "View" : "Submit"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
