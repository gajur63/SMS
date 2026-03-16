import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  MessageInstructorModal,
  AskQuestionModal,
  SubmitAssignmentModal,
} from "../components/ModalDialog";
import { generateCourseMaterialPDF, generateSchedulePDF } from "../utils/pdfGenerator";
import "./CourseDetails.css";

export default function CourseDetails() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [messageModal, setMessageModal] = useState(false);
  const [questionModal, setQuestionModal] = useState(false);
  const [assignmentModal, setAssignmentModal] = useState(false);

  const courses = {
    1: {
      id: 1,
      name: "Mathematics",
      grade: "A",
      progress: 85,
      description: "Calculus and Linear Algebra",
      instructor: "Prof. Smith",
      schedule: "Monday, Wednesday, Friday - 10:00 AM",
      credits: 3,
      students: 32,
      materials: ["Chapter 1-5 Notes", "Practice Problems", "Sample Exams"],
      nextClass: "March 17, 2026 - 10:00 AM",
    },
    2: {
      id: 2,
      name: "Physics",
      grade: "B+",
      progress: 78,
      description: "Classical Mechanics and Thermodynamics",
      instructor: "Prof. Johnson",
      schedule: "Tuesday, Thursday - 2:00 PM",
      credits: 4,
      students: 28,
      materials: ["Lab Manuals", "Lecture Videos", "Problem Sets"],
      nextClass: "March 18, 2026 - 2:00 PM",
    },
    3: {
      id: 3,
      name: "Chemistry",
      grade: "A-",
      progress: 82,
      description: "Organic and Inorganic Chemistry",
      instructor: "Prof. Williams",
      schedule: "Monday, Wednesday - 1:00 PM",
      credits: 3,
      students: 35,
      materials: ["Reaction Mechanisms", "Lab Reports", "Case Studies"],
      nextClass: "March 17, 2026 - 1:00 PM",
    },
    4: {
      id: 4,
      name: "Biology",
      grade: "B",
      progress: 75,
      description: "Cell Biology and Genetics",
      instructor: "Prof. Davis",
      schedule: "Tuesday, Thursday - 3:00 PM",
      credits: 3,
      students: 30,
      materials: ["Cell Diagrams", "Genetics Charts", "Research Papers"],
      nextClass: "March 19, 2026 - 3:00 PM",
    },
  };

  const course = courses[courseId];

  if (!course) {
    return (
      <div className="course-details-container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <div className="error-box">
          <p>Course not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="course-details-container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back to Dashboard
      </button>

      <div className="course-header">
        <div className="course-title-section">
          <h1>{course.name}</h1>
          <p className="course-description">{course.description}</p>
        </div>
        <div className="course-stats">
          <div className="stat">
            <p className="stat-label">Grade</p>
            <p className="stat-value grade">{course.grade}</p>
          </div>
          <div className="stat">
            <p className="stat-label">Progress</p>
            <p className="stat-value">{course.progress}%</p>
          </div>
          <div className="stat">
            <p className="stat-label">Credits</p>
            <p className="stat-value">{course.credits}</p>
          </div>
        </div>
      </div>

      <div className="course-content">
        {/* Course Info */}
        <div className="section">
          <h2>📋 Course Information</h2>
          <div className="info-grid">
            <div className="info-item">
              <p className="info-label">Instructor</p>
              <p className="info-value">{course.instructor}</p>
            </div>
            <div className="info-item">
              <p className="info-label">Schedule</p>
              <p className="info-value">{course.schedule}</p>
            </div>
            <div className="info-item">
              <p className="info-label">Students Enrolled</p>
              <p className="info-value">{course.students}</p>
            </div>
            <div className="info-item">
              <p className="info-label">Next Class</p>
              <p className="info-value">{course.nextClass}</p>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="section">
          <h2>📊 Course Progress</h2>
          <div className="progress-bar-large">
            <div className="progress-fill" style={{ width: `${course.progress}%` }}></div>
          </div>
          <p className="progress-text">{course.progress}% Complete</p>
        </div>

        {/* Course Materials */}
        <div className="section">
          <h2>📚 Course Materials</h2>
          <div className="materials-list">
            {course.materials.map((material, idx) => (
              <div key={idx} className="material-item">
                <span className="material-icon">📄</span>
                <div className="material-info">
                  <p className="material-name">{material}</p>
                  <p className="material-date">Available for download</p>
                </div>
                <button 
                  className="material-btn"
                  onClick={() => generateCourseMaterialPDF(course.name, material, course.instructor)}
                >
                  ⬇️ Download
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="section">
          <h2>⚙️ Actions</h2>
          <div className="actions-grid">
            <button 
              className="action-btn primary"
              onClick={() => setMessageModal(true)}
            >
              📧 Message Instructor
            </button>
            <button 
              className="action-btn"
              onClick={() => setQuestionModal(true)}
            >
              ❓ Ask Question
            </button>
            <button 
              className="action-btn"
              onClick={() => setAssignmentModal(true)}
            >
              📝 Submit Assignment
            </button>
            <button 
              className="action-btn"
              onClick={() => generateSchedulePDF(course.name, course.schedule)}
            >
              📅 Download Schedule
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <MessageInstructorModal
        isOpen={messageModal}
        onClose={() => setMessageModal(false)}
        instructorName={course.instructor}
        courseName={course.name}
      />
      <AskQuestionModal
        isOpen={questionModal}
        onClose={() => setQuestionModal(false)}
        courseName={course.name}
      />
      <SubmitAssignmentModal
        isOpen={assignmentModal}
        onClose={() => setAssignmentModal(false)}
        courseName={course.name}
        assignmentName="Course Assignment"
      />
    </div>
  );
}
