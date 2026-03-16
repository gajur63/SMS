import React, { useState } from "react";
import "./ModalDialog.css";

export default function ModalDialog({ isOpen, title, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{title}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          {children}
        </div>
      </div>
    </div>
  );
}

export function MessageInstructorModal({ isOpen, onClose, instructorName, courseName }) {
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    if (message.trim()) {
      // Save message to localStorage
      const messages = JSON.parse(localStorage.getItem("messages") || "[]");
      messages.push({
        id: Date.now(),
        to: instructorName,
        course: courseName,
        message: message,
        date: new Date().toLocaleDateString(),
        from: "Student",
      });
      localStorage.setItem("messages", JSON.stringify(messages));
      setSent(true);
      setTimeout(() => {
        setSent(false);
        setMessage("");
        onClose();
      }, 2000);
    }
  };

  return (
    <ModalDialog isOpen={isOpen} title={`Message to ${instructorName}`} onClose={onClose}>
      {sent ? (
        <div className="success-message">
          <p>✓ Message sent successfully!</p>
        </div>
      ) : (
        <div className="form-group">
          <p className="info-text">Course: <strong>{courseName}</strong></p>
          <label>Your Message:</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message here..."
            rows="6"
            className="modal-textarea"
          />
          <div className="modal-actions">
            <button onClick={onClose} className="btn-cancel">Cancel</button>
            <button onClick={handleSend} className="btn-primary" disabled={!message.trim()}>
              Send Message
            </button>
          </div>
        </div>
      )}
    </ModalDialog>
  );
}

export function AskQuestionModal({ isOpen, onClose, courseName }) {
  const [question, setQuestion] = useState("");
  const [asked, setAsked] = useState(false);

  const handleAsk = () => {
    if (question.trim()) {
      const questions = JSON.parse(localStorage.getItem("questions") || "[]");
      questions.push({
        id: Date.now(),
        course: courseName,
        question: question,
        date: new Date().toLocaleDateString(),
        answers: 0,
      });
      localStorage.setItem("questions", JSON.stringify(questions));
      setAsked(true);
      setTimeout(() => {
        setAsked(false);
        setQuestion("");
        onClose();
      }, 2000);
    }
  };

  return (
    <ModalDialog isOpen={isOpen} title="Ask a Question" onClose={onClose}>
      {asked ? (
        <div className="success-message">
          <p>✓ Question posted successfully!</p>
        </div>
      ) : (
        <div className="form-group">
          <p className="info-text">Course: <strong>{courseName}</strong></p>
          <label>Your Question:</label>
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask your question clearly..."
            rows="6"
            className="modal-textarea"
          />
          <div className="modal-actions">
            <button onClick={onClose} className="btn-cancel">Cancel</button>
            <button onClick={handleAsk} className="btn-primary" disabled={!question.trim()}>
              Post Question
            </button>
          </div>
        </div>
      )}
    </ModalDialog>
  );
}

export function SubmitAssignmentModal({ isOpen, onClose, courseName, assignmentName }) {
  const [file, setFile] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = () => {
    if (file) {
      const submissions = JSON.parse(localStorage.getItem("submissions") || "[]");
      submissions.push({
        id: Date.now(),
        course: courseName,
        assignment: assignmentName,
        fileName: file.name,
        date: new Date().toLocaleDateString(),
        status: "submitted",
      });
      localStorage.setItem("submissions", JSON.stringify(submissions));
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFile(null);
        onClose();
      }, 2000);
    }
  };

  return (
    <ModalDialog isOpen={isOpen} title={`Submit: ${assignmentName}`} onClose={onClose}>
      {submitted ? (
        <div className="success-message">
          <p>✓ Assignment submitted successfully!</p>
        </div>
      ) : (
        <div className="form-group">
          <p className="info-text">Course: <strong>{courseName}</strong></p>
          <label>Upload your assignment file:</label>
          <input
            type="file"
            onChange={handleFileChange}
            className="modal-file-input"
          />
          {file && <p className="file-selected">✓ Selected: {file.name}</p>}
          <div className="modal-actions">
            <button onClick={onClose} className="btn-cancel">Cancel</button>
            <button onClick={handleSubmit} className="btn-primary" disabled={!file}>
              Submit Assignment
            </button>
          </div>
        </div>
      )}
    </ModalDialog>
  );
}

export function ReviewSubmissionModal({ isOpen, onClose, studentName, assignmentName }) {
  const [score, setScore] = useState("");
  const [feedback, setFeedback] = useState("");
  const [reviewed, setReviewed] = useState(false);

  const handleReview = () => {
    if (score && feedback.trim()) {
      const reviews = JSON.parse(localStorage.getItem("reviews") || "[]");
      reviews.push({
        id: Date.now(),
        student: studentName,
        assignment: assignmentName,
        score: score,
        feedback: feedback,
        date: new Date().toLocaleDateString(),
      });
      localStorage.setItem("reviews", JSON.stringify(reviews));
      setReviewed(true);
      setTimeout(() => {
        setReviewed(false);
        setScore("");
        setFeedback("");
        onClose();
      }, 2000);
    }
  };

  return (
    <ModalDialog isOpen={isOpen} title={`Review: ${studentName}`} onClose={onClose}>
      {reviewed ? (
        <div className="success-message">
          <p>✓ Review submitted successfully!</p>
        </div>
      ) : (
        <div className="form-group">
          <p className="info-text">Assignment: <strong>{assignmentName}</strong></p>
          <label>Score:</label>
          <input
            type="number"
            min="0"
            max="100"
            value={score}
            onChange={(e) => setScore(e.target.value)}
            placeholder="Enter score (0-100)"
            className="modal-input"
          />
          <label>Feedback:</label>
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Provide detailed feedback..."
            rows="5"
            className="modal-textarea"
          />
          <div className="modal-actions">
            <button onClick={onClose} className="btn-cancel">Cancel</button>
            <button onClick={handleReview} className="btn-primary" disabled={!score || !feedback.trim()}>
              Submit Review
            </button>
          </div>
        </div>
      )}
    </ModalDialog>
  );
}

export function ManageUserModal({ isOpen, onClose, user, onSave }) {
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [role, setRole] = useState(user?.role || "student");
  const [status, setStatus] = useState(user?.status || "active");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (name && email) {
      const updatedUser = { ...user, name, email, role, status };
      onSave(updatedUser);
      setSaved(true);
      setTimeout(() => {
        setSaved(false);
        onClose();
      }, 2000);
    }
  };

  return (
    <ModalDialog isOpen={isOpen} title={user?.id ? "Edit User" : "Add New User"} onClose={onClose}>
      {saved ? (
        <div className="success-message">
          <p>✓ User saved successfully!</p>
        </div>
      ) : (
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="modal-input"
            placeholder="Full name"
          />
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="modal-input"
            placeholder="Email"
          />
          <label>Role:</label>
          <select value={role} onChange={(e) => setRole(e.target.value)} className="modal-select">
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
            <option value="admin">Admin</option>
          </select>
          <label>Status:</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="modal-select">
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          <div className="modal-actions">
            <button onClick={onClose} className="btn-cancel">Cancel</button>
            <button onClick={handleSave} className="btn-primary" disabled={!name || !email}>
              Save User
            </button>
          </div>
        </div>
      )}
    </ModalDialog>
  );
}

export function AnnouncementModal({ isOpen, onClose, className }) {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [priority, setPriority] = useState("medium");
  const [announced, setAnnounced] = useState(false);

  const handleAnnounce = () => {
    if (title.trim() && message.trim()) {
      const announcements = JSON.parse(localStorage.getItem("announcements") || "[]");
      announcements.push({
        id: Date.now(),
        title: title,
        message: message,
        class: className,
        priority: priority,
        date: new Date().toLocaleDateString(),
        teacher: "Current Teacher",
      });
      localStorage.setItem("announcements", JSON.stringify(announcements));
      setAnnounced(true);
      setTimeout(() => {
        setAnnounced(false);
        setTitle("");
        setMessage("");
        onClose();
      }, 2000);
    }
  };

  return (
    <ModalDialog isOpen={isOpen} title="Send Announcement" onClose={onClose}>
      {announced ? (
        <div className="success-message">
          <p>✓ Announcement sent successfully!</p>
        </div>
      ) : (
        <div className="form-group">
          <p className="info-text">To: <strong>{className}</strong></p>
          <label>Announcement Title:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Midterm Exam Update"
            className="modal-input"
          />
          <label>Message:</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your announcement..."
            rows="6"
            className="modal-textarea"
          />
          <label>Priority:</label>
          <select value={priority} onChange={(e) => setPriority(e.target.value)} className="modal-select">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <div className="modal-actions">
            <button onClick={onClose} className="btn-cancel">Cancel</button>
            <button onClick={handleAnnounce} className="btn-primary" disabled={!title.trim() || !message.trim()}>
              Send Announcement
            </button>
          </div>
        </div>
      )}
    </ModalDialog>
  );
}

export function EmailStudentsModal({ isOpen, onClose, className }) {
  const [subject, setSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    if (subject.trim() && emailBody.trim()) {
      const emails = JSON.parse(localStorage.getItem("emails_sent") || "[]");
      emails.push({
        id: Date.now(),
        subject: subject,
        body: emailBody,
        class: className,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString(),
        recipientCount: 28,
      });
      localStorage.setItem("emails_sent", JSON.stringify(emails));
      setSent(true);
      setTimeout(() => {
        setSent(false);
        setSubject("");
        setEmailBody("");
        onClose();
      }, 2000);
    }
  };

  return (
    <ModalDialog isOpen={isOpen} title="Email All Students" onClose={onClose}>
      {sent ? (
        <div className="success-message">
          <p>✓ Email sent to all students!</p>
        </div>
      ) : (
        <div className="form-group">
          <p className="info-text">Class: <strong>{className}</strong></p>
          <label>Email Subject:</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Enter email subject"
            className="modal-input"
          />
          <label>Email Body:</label>
          <textarea
            value={emailBody}
            onChange={(e) => setEmailBody(e.target.value)}
            placeholder="Write your email message..."
            rows="6"
            className="modal-textarea"
          />
          <div className="modal-actions">
            <button onClick={onClose} className="btn-cancel">Cancel</button>
            <button onClick={handleSend} className="btn-primary" disabled={!subject.trim() || !emailBody.trim()}>
              Send Email
            </button>
          </div>
        </div>
      )}
    </ModalDialog>
  );
}

export function ScheduleModal({ isOpen, onClose, className }) {
  const [schedule, setSchedule] = useState("");
  const [room, setRoom] = useState("");
  const [time, setTime] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (schedule.trim() && room.trim() && time.trim()) {
      const schedules = JSON.parse(localStorage.getItem("class_schedules") || "[]");
      schedules.push({
        id: Date.now(),
        class: className,
        schedule: schedule,
        room: room,
        time: time,
        lastUpdated: new Date().toLocaleDateString(),
      });
      localStorage.setItem("class_schedules", JSON.stringify(schedules));
      setSaved(true);
      setTimeout(() => {
        setSaved(false);
        setSchedule("");
        setRoom("");
        setTime("");
        onClose();
      }, 2000);
    }
  };

  return (
    <ModalDialog isOpen={isOpen} title="Manage Class Schedule" onClose={onClose}>
      {saved ? (
        <div className="success-message">
          <p>✓ Schedule updated successfully!</p>
        </div>
      ) : (
        <div className="form-group">
          <p className="info-text">Class: <strong>{className}</strong></p>
          <label>Schedule (Days):</label>
          <input
            type="text"
            value={schedule}
            onChange={(e) => setSchedule(e.target.value)}
            placeholder="e.g., Monday, Wednesday, Friday"
            className="modal-input"
          />
          <label>Class Time:</label>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="modal-input"
          />
          <label>Room Number:</label>
          <input
            type="text"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            placeholder="e.g., Room 101"
            className="modal-input"
          />
          <div className="modal-actions">
            <button onClick={onClose} className="btn-cancel">Cancel</button>
            <button onClick={handleSave} className="btn-primary" disabled={!schedule.trim() || !room.trim() || !time.trim()}>
              Update Schedule
            </button>
          </div>
        </div>
      )}
    </ModalDialog>
  );
}

export function SettingsModal({ isOpen, onClose }) {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("system_settings");
    return saved ? JSON.parse(saved) : {
      maintenanceMode: false,
      emailNotifications: true,
      autoBackup: true,
      twoFactorAuth: true,
    };
  });
  const [saved, setSaved] = useState(false);

  const handleToggle = (key) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  const handleSave = () => {
    localStorage.setItem("system_settings", JSON.stringify(settings));
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 2000);
  };

  return (
    <ModalDialog isOpen={isOpen} title="System Settings" onClose={onClose}>
      {saved ? (
        <div className="success-message">
          <p>✓ Settings saved successfully!</p>
        </div>
      ) : (
        <div className="form-group">
          <div className="setting-item-modal">
            <label>Maintenance Mode</label>
            <input
              type="checkbox"
              checked={settings.maintenanceMode}
              onChange={() => handleToggle("maintenanceMode")}
              className="modal-checkbox"
            />
            <p className="setting-desc">Prevent user access temporarily</p>
          </div>
          <div className="setting-item-modal">
            <label>Email Notifications</label>
            <input
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={() => handleToggle("emailNotifications")}
              className="modal-checkbox"
            />
            <p className="setting-desc">Send notifications to users</p>
          </div>
          <div className="setting-item-modal">
            <label>Auto Backup</label>
            <input
              type="checkbox"
              checked={settings.autoBackup}
              onChange={() => handleToggle("autoBackup")}
              className="modal-checkbox"
            />
            <p className="setting-desc">Automatic daily backups</p>
          </div>
          <div className="setting-item-modal">
            <label>Two-Factor Auth</label>
            <input
              type="checkbox"
              checked={settings.twoFactorAuth}
              onChange={() => handleToggle("twoFactorAuth")}
              className="modal-checkbox"
            />
            <p className="setting-desc">Require 2FA for all users</p>
          </div>
          <div className="modal-actions">
            <button onClick={onClose} className="btn-cancel">Cancel</button>
            <button onClick={handleSave} className="btn-primary">
              Save Settings
            </button>
          </div>
        </div>
      )}
    </ModalDialog>
  );
}
