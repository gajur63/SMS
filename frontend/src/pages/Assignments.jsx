import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Assignments.jsx";

export default function Assignments() {
  const navigate = useNavigate();
  const [assignments, setAssignments] = useState([
    { 
      id: 1, 
      title: "Calculus Assignment", 
      course: "Mathematics 101",
      description: "Solve problems 1-15 from Chapter 5",
      dueDate: "2026-03-20", 
      status: "pending",
      submittedDate: null,
      marks: null,
      feedback: null
    },
    { 
      id: 2, 
      title: "Physics Lab Report", 
      course: "Physics 202",
      description: "Write a lab report on the pendulum experiment",
      dueDate: "2026-03-18", 
      status: "submitted",
      submittedDate: "2026-03-17",
      marks: 85,
      feedback: "Great work! Very detailed analysis."
    },
    { 
      id: 3, 
      title: "Chemistry Homework", 
      course: "Chemistry 301",
      description: "Complete the stoichiometry worksheet",
      dueDate: "2026-03-22", 
      status: "pending",
      submittedDate: null,
      marks: null,
      feedback: null
    },
    { 
      id: 4, 
      title: "Biology Research Paper", 
      course: "Biology 150",
      description: "Write a 5-page research paper on genetic engineering",
      dueDate: "2026-03-25", 
      status: "pending",
      submittedDate: null,
      marks: null,
      feedback: null
    },
  ]);

  const handleSubmitAssignment = (assignmentId) => {
    navigate(`/submit-assignment/${assignmentId}`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "submitted":
        return "#10b981";
      case "pending":
        return "#f59e0b";
      case "graded":
        return "#8b5cf6";
      default:
        return "#6b7280";
    }
  };

  return (
    <div className="assignments-container">
      <div className="assignments-header">
        <h1>📝 Assignments</h1>
        <p>View and submit your assignments here</p>
      </div>

      <div className="assignments-list">
        {assignments.map((assignment) => (
          <div key={assignment.id} className="assignment-card">
            <div className="assignment-card-header">
              <div className="assignment-title-section">
                <h3>{assignment.title}</h3>
                <p className="course-name">{assignment.course}</p>
              </div>
              <span 
                className="status-badge" 
                style={{ backgroundColor: getStatusColor(assignment.status) }}
              >
                {assignment.status === "submitted" ? "✓ Submitted" : assignment.status === "graded" ? "✓ Graded" : "⏳ Pending"}
              </span>
            </div>

            <div className="assignment-card-body">
              <p className="description">{assignment.description}</p>
              
              <div className="assignment-meta">
                <div className="meta-item">
                  <span className="label">Due Date:</span>
                  <span className="value">{new Date(assignment.dueDate).toLocaleDateString()}</span>
                </div>
                
                {assignment.submittedDate && (
                  <div className="meta-item">
                    <span className="label">Submitted:</span>
                    <span className="value">{new Date(assignment.submittedDate).toLocaleDateString()}</span>
                  </div>
                )}

                {assignment.marks !== null && (
                  <div className="meta-item">
                    <span className="label">Marks:</span>
                    <span className="value marks">{assignment.marks}/100</span>
                  </div>
                )}
              </div>

              {assignment.feedback && (
                <div className="feedback-section">
                  <h4>📝 Teacher Feedback:</h4>
                  <p>{assignment.feedback}</p>
                </div>
              )}
            </div>

            <div className="assignment-card-footer">
              {assignment.status === "pending" && (
                <button 
                  className="submit-btn"
                  onClick={() => handleSubmitAssignment(assignment.id)}
                >
                  Submit Assignment →
                </button>
              )}
              {assignment.status === "submitted" && (
                <button 
                  className="resubmit-btn"
                  onClick={() => handleSubmitAssignment(assignment.id)}
                >
                  Resubmit →
                </button>
              )}
              {assignment.status === "graded" && (
                <button 
                  className="view-btn"
                  onClick={() => handleSubmitAssignment(assignment.id)}
                >
                  View Submission →
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .assignments-container {
          padding: 30px;
          max-width: 1000px;
          margin: 0 auto;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          min-height: 100vh;
        }

        .assignments-header {
          margin-bottom: 40px;
          text-align: center;
        }

        .assignments-header h1 {
          font-size: 32px;
          color: #1f2937;
          margin: 0;
          margin-bottom: 8px;
        }

        .assignments-header p {
          color: #6b7280;
          font-size: 16px;
          margin: 0;
        }

        .assignments-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .assignment-card {
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
          overflow: hidden;
          transition: transform 0.3s, box-shadow 0.3s;
        }

        .assignment-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        }

        .assignment-card-header {
          padding: 20px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          display: flex;
          justify-content: space-between;
          align-items: start;
        }

        .assignment-title-section h3 {
          margin: 0;
          font-size: 20px;
          margin-bottom: 6px;
        }

        .course-name {
          margin: 0;
          font-size: 14px;
          opacity: 0.9;
        }

        .status-badge {
          padding: 8px 16px;
          border-radius: 20px;
          color: white;
          font-weight: 600;
          font-size: 12px;
          white-space: nowrap;
        }

        .assignment-card-body {
          padding: 20px;
        }

        .description {
          margin: 0 0 15px 0;
          color: #4b5563;
          line-height: 1.6;
        }

        .assignment-meta {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          margin-bottom: 15px;
          padding-bottom: 15px;
          border-bottom: 1px solid #e5e7eb;
        }

        .meta-item {
          display: flex;
          flex-direction: column;
        }

        .meta-item .label {
          font-size: 12px;
          color: #9ca3af;
          text-transform: uppercase;
          font-weight: 600;
          margin-bottom: 4px;
        }

        .meta-item .value {
          font-size: 14px;
          color: #1f2937;
          font-weight: 500;
        }

        .meta-item .value.marks {
          color: #10b981;
          font-size: 16px;
        }

        .feedback-section {
          background: #f0fdf4;
          border-left: 4px solid #10b981;
          padding: 15px;
          border-radius: 6px;
          margin-top: 15px;
        }

        .feedback-section h4 {
          margin: 0 0 8px 0;
          color: #15803d;
          font-size: 14px;
        }

        .feedback-section p {
          margin: 0;
          color: #166534;
          font-size: 14px;
        }

        .assignment-card-footer {
          padding: 15px 20px;
          background: #f9fafb;
          border-top: 1px solid #e5e7eb;
        }

        .submit-btn, .resubmit-btn, .view-btn {
          padding: 12px 24px;
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          width: 100%;
        }

        .submit-btn {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .submit-btn:hover {
          transform: translateX(5px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        }

        .resubmit-btn {
          background: #fbbf24;
          color: white;
        }

        .resubmit-btn:hover {
          background: #f59e0b;
        }

        .view-btn {
          background: #10b981;
          color: white;
        }

        .view-btn:hover {
          background: #059669;
        }

        @media (max-width: 768px) {
          .assignments-container {
            padding: 15px;
          }

          .assignment-card-header {
            flex-direction: column;
            gap: 12px;
          }

          .assignment-meta {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
