import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import CreateAssignmentModal from "../components/CreateAssignmentModal";
import { 
  ReviewSubmissionModal, 
  AnnouncementModal, 
  EmailStudentsModal, 
  ScheduleModal 
} from "../components/ModalDialog";
import "./TeacherDashboard.css";

export default function TeacherDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [reviewModal, setReviewModal] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [announcementModal, setAnnouncementModal] = useState(false);
  const [emailModal, setEmailModal] = useState(false);
  const [scheduleModal, setScheduleModal] = useState(false);
  const [analyticsModal, setAnalyticsModal] = useState(false);
  const [createAssignmentModal, setCreateAssignmentModal] = useState(false);
  const [selectedClass, setSelectedClass] = useState("");
  const [assignments, setAssignments] = useState([
    { id: 1, title: "Calculus HW", course: "Mathematics 101", dueDate: "2026-03-20", submissions: 28, pending: 4 },
    { id: 2, title: "Algebra Test", course: "Advanced Calculus", dueDate: "2026-03-18", submissions: 22, pending: 3 },
    { id: 3, title: "Problem Set", course: "Linear Algebra", dueDate: "2026-03-22", submissions: 25, pending: 3 },
  ]);

  const classes = [
    { id: 1, name: "Mathematics 101", students: 32, avgGrade: "B+", time: "10:00 AM" },
    { id: 2, name: "Advanced Calculus", students: 25, avgGrade: "A-", time: "2:00 PM" },
    { id: 3, name: "Linear Algebra", students: 28, avgGrade: "B", time: "4:00 PM" },
  ];

  const submissions = [
    { id: 1, student: "John Doe", assignment: "Calculus HW", status: "pending", submitted: "2026-03-15" },
    { id: 2, student: "Jane Smith", assignment: "Algebra Test", status: "graded", score: "92" },
    { id: 3, student: "Bob Johnson", assignment: "Problem Set", status: "pending", submitted: "2026-03-14" },
  ];

  const announcements = [
    { id: 1, title: "Midterm Exam Schedule", date: "2026-04-01", priority: "high" },
    { id: 2, title: "Project Deadline Extended", date: "2026-03-25", priority: "medium" },
    { id: 3, title: "Class Attendance Policy", date: "2026-03-10", priority: "low" },
  ];

  const handleReview = (submission) => {
    setSelectedSubmission(submission);
    setReviewModal(true);
  };

  const handleCreateAssignment = (formData) => {
    const newAssignment = {
      id: assignments.length + 1,
      title: formData.title,
      course: formData.course,
      dueDate: formData.dueDate,
      submissions: 0,
      pending: 0,
    };
    setAssignments([...assignments, newAssignment]);
    setCreateAssignmentModal(false);
    alert("Assignment created successfully!");
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome, Prof. {user?.name}!</h1>
        <p className="subtitle">Manage your classes and student submissions</p>
      </div>

      <div className="dashboard-grid">
        {/* Stats Section */}
        <div className="stats-section">
          <div className="stat-card">
            <div className="stat-icon">People</div>
            <div className="stat-content">
              <h3>85</h3>
              <p>Total Students</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">Books</div>
            <div className="stat-content">
              <h3>3</h3>
              <p>Classes</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">Notes</div>
            <div className="stat-content">
              <h3>12</h3>
              <p>Pending Reviews</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">Check</div>
            <div className="stat-content">
              <h3>28</h3>
              <p>Graded</p>
            </div>
          </div>
        </div>

        {/* Classes Section */}
        <div className="section">
          <h2>My Classes</h2>
          <div className="classes-grid">
            {classes.map((cls) => (
              <div 
                key={cls.id} 
                className="class-card"
                onClick={() => navigate(`/class/${cls.id}`)}
                role="button"
                tabIndex={0}
              >
                <div className="class-header">
                  <h3>{cls.name}</h3>
                  <span className="time-badge">{cls.time}</span>
                </div>
                <div className="class-stats">
                  <div className="stat-item">
                    <span className="stat-label">Students</span>
                    <span className="stat-value">{cls.students}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Avg Grade</span>
                    <span className="stat-value">{cls.avgGrade}</span>
                  </div>
                </div>
                <button className="class-btn">View Details →</button>
              </div>
            ))}
          </div>
        </div>

        {/* Submissions Section */}
        <div className="section">
          <h2>Manage Assignments</h2>
          <button 
            className="action-btn primary"
            onClick={() => setCreateAssignmentModal(true)}
            style={{ marginBottom: "20px" }}
          >
            Create New Assignment
          </button>
          <div className="assignments-table">
            <table>
              <thead>
                <tr>
                  <th>Assignment Title</th>
                  <th>Course</th>
                  <th>Due Date</th>
                  <th>Submissions</th>
                  <th>Pending</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {assignments.map((asg) => (
                  <tr key={asg.id}>
                    <td>{asg.title}</td>
                    <td>{asg.course}</td>
                    <td>{new Date(asg.dueDate).toLocaleDateString()}</td>
                    <td><strong>{asg.submissions}</strong></td>
                    <td><span className="pending-badge">{asg.pending}</span></td>
                    <td>
                      <button className="action-btn" onClick={() => handleReview(asg)}>
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Previous Submissions Section */}
        <div className="section">
          <h2>Recent Submissions</h2>
          <div className="submissions-table">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Assignment</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((sub) => (
                  <tr key={sub.id}>
                    <td>{sub.student}</td>
                    <td>{sub.assignment}</td>
                    <td>
                      <span className={`status-badge ${sub.status}`}>
                        {sub.status === "graded" ? "Graded" : "Pending"}
                      </span>
                    </td>
                    <td>
                      <button 
                        className="action-btn"
                        onClick={() => handleReview(sub)}
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Announcements Section */}
        <div className="section">
          <h2>Announcements</h2>
          <div className="announcements-list">
            {announcements.map((ann) => (
              <div key={ann.id} className={`announcement-item ${ann.priority}`}>
                <div className="announcement-content">
                  <h4>{ann.title}</h4>
                  <p className="announcement-date">{ann.date}</p>
                </div>
                <span className={`priority-badge ${ann.priority}`}>
                  {ann.priority}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="section">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            <button 
              className="action-btn primary"
              onClick={() => {
                setSelectedClass("Mathematics 101");
                setAnnouncementModal(true);
              }}
            >
              Send Announcement
            </button>
            <button 
              className="action-btn"
              onClick={() => {
                setSelectedClass("Mathematics 101");
                setEmailModal(true);
              }}
            >
              Email All Students
            </button>
            <button 
              className="action-btn"
              onClick={() => setAnalyticsModal(true)}
            >
              View Class Analytics
            </button>
            <button 
              className="action-btn"
              onClick={() => {
                setSelectedClass("Mathematics 101");
                setScheduleModal(true);
              }}
            >
              Manage Class Schedule
            </button>
          </div>
        </div>
      </div>

      {/* Review Modal */}
      <ReviewSubmissionModal
        isOpen={reviewModal}
        onClose={() => {
          setReviewModal(false);
          setSelectedSubmission(null);
        }}
        studentName={selectedSubmission?.student || ""}
        assignmentName={selectedSubmission?.assignment || ""}
      />

      {/* Create Assignment Modal */}
      <CreateAssignmentModal
        isOpen={createAssignmentModal}
        onClose={() => setCreateAssignmentModal(false)}
        onCreateAssignment={handleCreateAssignment}
      />

      {/* Announcement Modal */}
      <AnnouncementModal
        isOpen={announcementModal}
        onClose={() => setAnnouncementModal(false)}
        className={selectedClass}
      />

      {/* Email Modal */}
      <EmailStudentsModal
        isOpen={emailModal}
        onClose={() => setEmailModal(false)}
        className={selectedClass}
      />

      {/* Schedule Modal */}
      <ScheduleModal
        isOpen={scheduleModal}
        onClose={() => setScheduleModal(false)}
        className={selectedClass}
      />

      {/* Analytics Modal */}
      {analyticsModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Class Analytics</h2>
              <button className="modal-close" onClick={() => setAnalyticsModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="analytics-grid">
                <div className="analytics-card">
                  <h4>Average Grade</h4>
                  <p className="analytics-value">B+</p>
                  <p className="analytics-change">+5% from last month</p>
                </div>
                <div className="analytics-card">
                  <h4>Attendance Rate</h4>
                  <p className="analytics-value">92%</p>
                  <p className="analytics-change">Excellent</p>
                </div>
                <div className="analytics-card">
                  <h4>Assignment Completion</h4>
                  <p className="analytics-value">95%</p>
                  <p className="analytics-change">On time submissions</p>
                </div>
                <div className="analytics-card">
                  <h4>Class Participation</h4>
                  <p className="analytics-value">88%</p>
                  <p className="analytics-change">Good engagement</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
