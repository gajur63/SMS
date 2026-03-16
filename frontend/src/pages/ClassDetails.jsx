import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ReviewSubmissionModal } from "../components/ModalDialog";
import "./ClassDetails.css";

export default function ClassDetails() {
  const { classId } = useParams();
  const navigate = useNavigate();
  const [reviewModal, setReviewModal] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState(null);

  const classes = {
    1: {
      id: 1,
      name: "Mathematics 101",
      students: 32,
      avgGrade: "B+",
      time: "10:00 AM",
      schedule: "Monday, Wednesday, Friday",
      room: "Room 101",
    },
    2: {
      id: 2,
      name: "Advanced Calculus",
      students: 25,
      avgGrade: "A-",
      time: "2:00 PM",
      schedule: "Tuesday, Thursday",
      room: "Room 205",
    },
    3: {
      id: 3,
      name: "Linear Algebra",
      students: 28,
      avgGrade: "B",
      time: "4:00 PM",
      schedule: "Monday, Wednesday, Friday",
      room: "Room 301",
    },
  };

  const classData = classes[classId];

  const students = [
    { id: 1, name: "John Doe", email: "john@student.com", attendance: "92%" },
    { id: 2, name: "Jane Smith", email: "jane@student.com", attendance: "95%" },
    { id: 3, name: "Bob Johnson", email: "bob@student.com", attendance: "85%" },
    { id: 4, name: "Alice Brown", email: "alice@student.com", attendance: "98%" },
  ];

  const submissions = [
    { id: 1, student: "John Doe", assignment: "Homework 1", date: "2026-03-15", status: "submitted" },
    { id: 2, student: "Jane Smith", assignment: "Homework 1", date: "2026-03-14", status: "submitted" },
    { id: 3, student: "Bob Johnson", assignment: "Homework 1", date: "2026-03-13", status: "submitted" },
    { id: 4, student: "Alice Brown", assignment: "Homework 1", date: "2026-03-12", status: "submitted" },
  ];

  if (!classData) {
    return (
      <div className="class-details-container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <div className="error-box">
          <p>Class not found</p>
        </div>
      </div>
    );
  }

  const handleReview = (submission) => {
    setSelectedSubmission(submission);
    setReviewModal(true);
  };

  return (
    <div className="class-details-container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back to Dashboard
      </button>

      <div className="class-header">
        <div className="class-title-section">
          <h1>{classData.name}</h1>
          <p className="class-info">{classData.schedule} • {classData.time}</p>
        </div>
        <div className="class-stats">
          <div className="stat">
            <p className="stat-label">Students</p>
            <p className="stat-value">{classData.students}</p>
          </div>
          <div className="stat">
            <p className="stat-label">Class Average</p>
            <p className="stat-value">{classData.avgGrade}</p>
          </div>
          <div className="stat">
            <p className="stat-label">Room</p>
            <p className="stat-value">{classData.room}</p>
          </div>
        </div>
      </div>

      <div className="class-content">
        {/* Class Information */}
        <div className="section">
          <h2>📋 Class Information</h2>
          <div className="info-grid">
            <div className="info-item">
              <p className="info-label">Schedule</p>
              <p className="info-value">{classData.schedule}</p>
            </div>
            <div className="info-item">
              <p className="info-label">Class Time</p>
              <p className="info-value">{classData.time}</p>
            </div>
            <div className="info-item">
              <p className="info-label">Room</p>
              <p className="info-value">{classData.room}</p>
            </div>
            <div className="info-item">
              <p className="info-label">Total Students</p>
              <p className="info-value">{classData.students}</p>
            </div>
          </div>
        </div>

        {/* Students List */}
        <div className="section">
          <h2>👥 Enrolled Students</h2>
          <div className="students-table">
            <table>
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Email</th>
                  <th>Attendance</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>
                      <span className="attendance-badge">
                        {student.attendance}
                      </span>
                    </td>
                    <td>
                      <button className="student-action-btn">View Grade</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Submissions */}
        <div className="section">
          <h2>📝 Recent Submissions</h2>
          <div className="submissions-table">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Assignment</th>
                  <th>Submitted Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((sub) => (
                  <tr key={sub.id}>
                    <td>{sub.student}</td>
                    <td>{sub.assignment}</td>
                    <td>{sub.date}</td>
                    <td>
                      <span className="status-badge submitted">
                        ✓ {sub.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="review-btn"
                        onClick={() => handleReview(sub)}
                      >
                        Review & Grade
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="section">
          <h2>⚙️ Quick Actions</h2>
          <div className="actions-grid">
            <button className="action-btn primary">
              📢 Send Announcement
            </button>
            <button className="action-btn">
              📧 Email All Students
            </button>
            <button className="action-btn">
              📊 View Class Analytics
            </button>
            <button className="action-btn">
              📅 Manage Class Schedule
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <ReviewSubmissionModal
        isOpen={reviewModal}
        onClose={() => setReviewModal(false)}
        studentName={selectedSubmission?.student || ""}
        assignmentName={selectedSubmission?.assignment || ""}
      />
    </div>
  );
}
