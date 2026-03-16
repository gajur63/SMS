import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function SubmitAssignment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const assignment = {
    id: parseInt(id),
    title: "Calculus Assignment",
    course: "Mathematics 101",
    dueDate: "2026-03-20",
    description: "Solve problems 1-15 from Chapter 5",
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!file) {
      alert("Please select a file to submit");
      return;
    }

    setIsSubmitting(true);

    // Simulate file upload
    setTimeout(() => {
      setSuccessMessage("✅ Assignment submitted successfully!");
      setIsSubmitting(false);
      
      setTimeout(() => {
        navigate("/assignments");
      }, 2000);
    }, 1500);
  };

  return (
    <div className="submit-assignment-container">
      <button className="back-btn" onClick={() => navigate("/assignments")}>
        ← Back to Assignments
      </button>

      <div className="submit-card">
        <div className="submit-header">
          <h1>✍️ Submit Assignment</h1>
          <p>{assignment.course}</p>
        </div>

        <div className="assignment-details">
          <h2>{assignment.title}</h2>
          <p className="description">{assignment.description}</p>
          
          <div className="due-info">
            <span className="label">Due Date:</span>
            <span className="value">{new Date(assignment.dueDate).toLocaleDateString()}</span>
          </div>
        </div>

        {successMessage && (
          <div className="success-alert">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="submit-form">
          <div className="form-group">
            <label htmlFor="file">Upload Your Work *</label>
            <div className={`file-input-wrapper ${file ? "has-file" : ""}`}>
              <input
                type="file"
                id="file"
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx,.txt,.zip,.jpg,.png,.jpeg"
                required
              />
              <div className="file-input-label">
                {file ? (
                  <>
                    <span className="file-icon">📎</span>
                    <p className="file-name">{file.name}</p>
                    <p className="file-size">({(file.size / 1024).toFixed(2)} KB)</p>
                  </>
                ) : (
                  <>
                    <span className="upload-icon">📤</span>
                    <p>Click to upload or drag and drop</p>
                    <p className="file-types">PDF, DOC, DOCX, TXT, ZIP, JPG, PNG (Max 10MB)</p>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="notes">Notes (Optional)</label>
            <textarea
              id="notes"
              placeholder="Add any notes or comments about your submission..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={5}
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={() => navigate("/assignments")}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="submit-btn"
              disabled={isSubmitting || !file}
            >
              {isSubmitting ? "Submitting..." : "Submit Assignment"}
            </button>
          </div>
        </form>
      </div>

      <style>{`
        .submit-assignment-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          padding: 30px 20px;
        }

        .back-btn {
          background: white;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          color: #667eea;
          margin-bottom: 20px;
          transition: all 0.3s;
        }

        .back-btn:hover {
          background: #f3f4f6;
          transform: translateX(-5px);
        }

        .submit-card {
          max-width: 600px;
          margin: 0 auto;
          background: white;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }

        .submit-header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 30px;
          text-align: center;
        }

        .submit-header h1 {
          margin: 0 0 8px 0;
          font-size: 28px;
        }

        .submit-header p {
          margin: 0;
          opacity: 0.9;
        }

        .assignment-details {
          padding: 20px 30px;
          border-bottom: 2px solid #e5e7eb;
          background: #f9fafb;
        }

        .assignment-details h2 {
          margin: 0 0 10px 0;
          color: #1f2937;
          font-size: 20px;
        }

        .description {
          margin: 0 0 15px 0;
          color: #6b7280;
          line-height: 1.6;
        }

        .due-info {
          display: flex;
          gap: 8px;
          font-size: 14px;
        }

        .due-info .label {
          font-weight: 600;
          color: #374151;
        }

        .due-info .value {
          color: #f59e0b;
          font-weight: 600;
        }

        .success-alert {
          margin: 20px 30px 0 30px;
          padding: 15px;
          background: #dcfce7;
          border-left: 4px solid #16a34a;
          color: #15803d;
          border-radius: 6px;
          font-weight: 600;
        }

        .submit-form {
          padding: 30px;
        }

        .form-group {
          margin-bottom: 25px;
        }

        .form-group label {
          display: block;
          margin-bottom: 10px;
          font-weight: 600;
          color: #1f2937;
          font-size: 14px;
        }

        .file-input-wrapper {
          position: relative;
          overflow: hidden;
        }

        .file-input-wrapper input[type="file"] {
          position: absolute;
          left: -9999px;
        }

        .file-input-label {
          border: 2px dashed #d1d5db;
          border-radius: 8px;
          padding: 30px;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s;
          background: #f9fafb;
        }

        .file-input-wrapper:hover .file-input-label {
          border-color: #667eea;
          background: #f3f4f6;
        }

        .file-input-wrapper.has-file .file-input-label {
          border-color: #10b981;
          background: #f0fdf4;
        }

        .upload-icon {
          font-size: 40px;
          display: block;
          margin-bottom: 10px;
        }

        .file-icon {
          font-size: 40px;
          display: block;
          margin-bottom: 10px;
        }

        .file-input-label p {
          margin: 8px 0;
          color: #6b7280;
        }

        .file-name {
          color: #10b981;
          font-weight: 600 !important;
        }

        .file-size {
          font-size: 12px !important;
          color: #9ca3af !important;
        }

        .file-types {
          font-size: 12px;
          color: #9ca3af;
        }

        textarea {
          width: 100%;
          padding: 12px;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          font-family: inherit;
          font-size: 14px;
          resize: vertical;
          transition: border-color 0.3s;
        }

        textarea:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .form-actions {
          display: flex;
          gap: 12px;
          margin-top: 30px;
        }

        .cancel-btn, .submit-btn {
          flex: 1;
          padding: 12px 20px;
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .cancel-btn {
          background: #e5e7eb;
          color: #374151;
        }

        .cancel-btn:hover:not(:disabled) {
          background: #d1d5db;
        }

        .submit-btn {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
        }

        .submit-btn:disabled, .cancel-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        @media (max-width: 600px) {
          .submit-assignment-container {
            padding: 15px;
          }

          .submit-card {
            border-radius: 8px;
          }

          .submit-header {
            padding: 20px;
          }

          .submit-header h1 {
            font-size: 24px;
          }

          .submit-form {
            padding: 20px;
          }

          .file-input-label {
            padding: 20px;
          }

          .form-actions {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
}
