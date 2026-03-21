import { useCallback, useEffect, useState } from 'react';
import { Award, FileText } from 'lucide-react';
import { api } from '../lib/api';
import PageHeader from '../components/shared/PageHeader';

export default function StudentSubmissionsPage({ token, user }) {
  const [submissions, setSubmissions] = useState([]);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadSubmissions = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getStudentSubmissions(token);
      setSubmissions(data.submissions || []);
    } catch (requestError) {
      setError(requestError.message || 'Failed to load submissions');
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadSubmissions();
  }, [loadSubmissions]);

  const gradedSubmissions = submissions.filter((s) => s.grade !== null && s.grade !== undefined);
  const pendingSubmissions = submissions.filter((s) => s.grade === null || s.grade === undefined);

  return (
    <div className="function-page">
      <PageHeader
        title="My Submissions"
        subtitle={`${gradedSubmissions.length} graded, ${pendingSubmissions.length} pending`}
      />

      {error && <p className="status error">{error}</p>}

      <div className="submissions-container">
        {loading ? (
          <p className="status">Loading submissions...</p>
        ) : submissions.length === 0 ? (
          <p className="status">No submissions yet</p>
        ) : (
          <>
            {/* Graded Submissions */}
            {gradedSubmissions.length > 0 && (
              <div className="submissions-section">
                <h3 className="section-title">
                  <Award size={20} /> Graded Submissions ({gradedSubmissions.length})
                </h3>
                <div className="submissions-grid">
                  {gradedSubmissions.map((submission) => (
                    <div
                      key={submission.id}
                      className={`submission-card graded ${selectedSubmission?.id === submission.id ? 'active' : ''}`}
                      onClick={() => setSelectedSubmission(submission)}
                    >
                      <div className="card-header">
                        <h4>{submission.assignmentTitle}</h4>
                        <span className="grade-display">{submission.grade}%</span>
                      </div>
                      <p className="course-name">{submission.courseName}</p>
                      <p className="submission-date">
                        Submitted: {new Date(submission.submittedAt).toLocaleDateString()}
                      </p>
                      <p className="graded-date">
                        Graded: {new Date(submission.gradedAt).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Pending Submissions */}
            {pendingSubmissions.length > 0 && (
              <div className="submissions-section">
                <h3 className="section-title">
                  <FileText size={20} /> Pending Review ({pendingSubmissions.length})
                </h3>
                <div className="submissions-grid">
                  {pendingSubmissions.map((submission) => (
                    <div
                      key={submission.id}
                      className={`submission-card pending ${selectedSubmission?.id === submission.id ? 'active' : ''}`}
                      onClick={() => setSelectedSubmission(submission)}
                    >
                      <div className="card-header">
                        <h4>{submission.assignmentTitle}</h4>
                        <span className="status-badge">Pending</span>
                      </div>
                      <p className="course-name">{submission.courseName}</p>
                      <p className="submission-date">
                        Submitted: {new Date(submission.submittedAt).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* Detail Panel */}
        {selectedSubmission && (
          <div className="submission-detail-panel">
            <button className="close-button" onClick={() => setSelectedSubmission(null)}>
              ✕
            </button>

            <div className="detail-content">
              <h3>{selectedSubmission.assignmentTitle}</h3>
              <p className="course-info">{selectedSubmission.courseName}</p>

              <div className="submission-info">
                <div className="info-row">
                  <label>Submitted</label>
                  <p>{new Date(selectedSubmission.submittedAt).toLocaleString()}</p>
                </div>

                {selectedSubmission.grade !== null && selectedSubmission.grade !== undefined && (
                  <>
                    <div className="info-row">
                      <label>Grade</label>
                      <p className="grade-value">{selectedSubmission.grade}%</p>
                    </div>
                    <div className="info-row">
                      <label>Graded</label>
                      <p>{new Date(selectedSubmission.gradedAt).toLocaleString()}</p>
                    </div>
                  </>
                )}

                {selectedSubmission.content && (
                  <div className="info-row">
                    <label>Your Submission</label>
                    <div className="submission-text">
                      <p>{selectedSubmission.content}</p>
                    </div>
                  </div>
                )}

                {selectedSubmission.fileUrl && (
                  <div className="info-row">
                    <label>Attached File</label>
                    <a
                      href={api.getPublicFileUrl(selectedSubmission.fileUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="file-link"
                    >
                      📎 {selectedSubmission.fileName || 'Download your submission'}
                    </a>
                  </div>
                )}

                {selectedSubmission.feedback && (
                  <div className="info-row">
                    <label>Teacher Feedback</label>
                    <div className="feedback-box">
                      <p>{selectedSubmission.feedback}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
