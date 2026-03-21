import { useCallback, useEffect, useState } from 'react';
import { api } from '../lib/api';
import PageHeader from '../components/shared/PageHeader';
import DataTable from '../components/shared/DataTable';

export default function AssignmentsPage({ token, user }) {
  const [assignments, setAssignments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [studentSubmissionMap, setStudentSubmissionMap] = useState({});
  const [submissionDrafts, setSubmissionDrafts] = useState({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [createForm, setCreateForm] = useState({ title: '', description: '', dueDate: '', courseId: '' });
  const [submissionFiles, setSubmissionFiles] = useState({});

  const loadAssignments = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const isTeacher = user.role === 'teacher';
      const isStudent = user.role === 'student';

      const [assignmentRes, courseRes, submissionRes, studentSubmissionsRes] = await Promise.all([
        api.listAssignments(token),
        isTeacher ? api.listCourses(token) : Promise.resolve({ courses: [] }),
        isTeacher ? api.teacherSubmissions(token) : Promise.resolve({ submissions: [] }),
        isStudent ? api.getStudentSubmissions(token) : Promise.resolve({ submissions: [] })
      ]);

      const latestByAssignment = (studentSubmissionsRes.submissions || []).reduce((acc, submission) => {
        acc[submission.assignmentId] = submission;
        return acc;
      }, {});

      setAssignments(assignmentRes.assignments || []);
      setCourses(courseRes.courses || []);
      setSubmissions(submissionRes.submissions || []);
      setStudentSubmissionMap(latestByAssignment);
    } catch (requestError) {
      setError(requestError.message || 'Failed to load assignments.');
    } finally {
      setLoading(false);
    }
  }, [token, user.role]);

  useEffect(() => {
    loadAssignments();
  }, [loadAssignments]);

  async function createAssignment(event) {
    event.preventDefault();
    try {
      await api.createAssignment(createForm, token);
      setCreateForm({ title: '', description: '', dueDate: '', courseId: '' });
      await loadAssignments();
    } catch (requestError) {
      setError(requestError.message || 'Could not create assignment.');
    }
  }

  async function submitAssignment(assignmentId) {
    const content = (submissionDrafts[assignmentId] || '').trim();
    const file = submissionFiles[assignmentId];

    // Require at least text or file
    if (!content.trim() && !file) {
      setError('Please write content or upload a file before submitting.');
      return;
    }

    try {
      if (file) {
        // Submit with file
        const formData = new FormData();
        if (content.trim()) {
          formData.append('content', content);
        }
        formData.append('file', file);

        await api.submitAssignmentWithFile(assignmentId, formData, token);
      } else {
        // Submit text-only
        await api.submitAssignment(assignmentId, { content }, token);
      }

      // Clear form
      setSubmissionDrafts((prev) => ({ ...prev, [assignmentId]: '' }));
      setSubmissionFiles((prev) => ({ ...prev, [assignmentId]: null }));
      setError('');
      await loadAssignments(); // Reload to show submission
    } catch (requestError) {
      setError(requestError.message || 'Submission failed.');
    }
  }

  return (
    <div className="function-page">
      <PageHeader title="Assignments" subtitle="Publish, track, and submit assignments by role." />

      {user.role === 'teacher' ? (
        <form className="form-panel" onSubmit={createAssignment}>
          <h3>Create Assignment</h3>
          <div className="form-row">
            <input
              placeholder="Title"
              value={createForm.title}
              onChange={(event) => setCreateForm((prev) => ({ ...prev, title: event.target.value }))}
              required
            />
            <input
              placeholder="Description"
              value={createForm.description}
              onChange={(event) => setCreateForm((prev) => ({ ...prev, description: event.target.value }))}
            />
            <input
              type="date"
              value={createForm.dueDate}
              onChange={(event) => setCreateForm((prev) => ({ ...prev, dueDate: event.target.value }))}
            />
            <select
              value={createForm.courseId}
              onChange={(event) => setCreateForm((prev) => ({ ...prev, courseId: event.target.value }))}
              required
            >
              <option value="">Select course</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>
            <button type="submit" className="primary-button">
              Publish
            </button>
          </div>
        </form>
      ) : null}

      {error ? <p className="status error">{error}</p> : null}

      <DataTable
        columns={['Title', 'Course ID', 'Due Date', 'Teacher ID']}
        loading={loading}
        rows={assignments.map((item) => [item.title, item.courseId, item.dueDate || '-', item.teacherId])}
      />

      {user.role === 'student' ? (
        <section className="content-panel">
          <h3>Submit Assignment</h3>
          {assignments.map((assignment) => (
            <div
              key={assignment.id}
              className={`submit-row ${studentSubmissionMap[assignment.id] ? 'submitted' : ''}`}
            >
              <div className="submit-row-header">
                <p>{assignment.title}</p>
                {studentSubmissionMap[assignment.id] ? (
                  <span className="status-chip success">Submitted</span>
                ) : (
                  <span className="status-chip">Not Submitted</span>
                )}
              </div>

              {assignment.dueDate ? (
                <p className="submit-row-meta">
                  Due: {new Date(assignment.dueDate).toLocaleString()}
                </p>
              ) : null}

              {studentSubmissionMap[assignment.id] ? (
                <div className="existing-submission-note">
                  <p>
                    Last submitted: {new Date(studentSubmissionMap[assignment.id].submittedAt).toLocaleString()}
                  </p>
                  {studentSubmissionMap[assignment.id].fileUrl ? (
                    <a
                      href={api.getPublicFileUrl(studentSubmissionMap[assignment.id].fileUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="file-link"
                    >
                      📎 {studentSubmissionMap[assignment.id].fileName || 'Open attached file'}
                    </a>
                  ) : null}
                </div>
              ) : null}

              <textarea
                placeholder="Write your submission content (optional if uploading file)"
                value={submissionDrafts[assignment.id] || ''}
                onChange={(event) =>
                  setSubmissionDrafts((prev) => ({ ...prev, [assignment.id]: event.target.value }))
                }
              />
              <div className="file-upload-group">
                <label htmlFor={`file-${assignment.id}`} className="file-upload-label">
                  {submissionFiles[assignment.id] ? (
                    <span>📎 {submissionFiles[assignment.id].name}</span>
                  ) : (
                    <span>📎 Upload file (PDF, Word, Excel, Image)</span>
                  )}
                </label>
                <input
                  id={`file-${assignment.id}`}
                  type="file"
                  className="file-input"
                  onChange={(event) =>
                    setSubmissionFiles((prev) => ({
                      ...prev,
                      [assignment.id]: event.target.files?.[0] || null
                    }))
                  }
                  accept=".pdf,.doc,.docx,.txt,.xls,.xlsx,.jpg,.jpeg,.png,.gif"
                />
              </div>

              {submissionFiles[assignment.id] ? (
                <button
                  type="button"
                  className="ghost-button"
                  onClick={() =>
                    setSubmissionFiles((prev) => ({
                      ...prev,
                      [assignment.id]: null
                    }))
                  }
                >
                  Remove Selected File
                </button>
              ) : null}

              <button type="button" className="primary-button" onClick={() => submitAssignment(assignment.id)}>
                {studentSubmissionMap[assignment.id] ? 'Update Submission' : 'Submit Assignment'}
              </button>
            </div>
          ))}
        </section>
      ) : null}

      {user.role === 'teacher' ? (
        <DataTable
          title="Student Submissions"
          columns={['Assignment', 'Student', 'Email', 'Submitted At']}
          loading={loading}
          rows={submissions.map((item) => [
            item.assignmentTitle,
            item.studentName,
            item.studentEmail,
            item.submittedAt
          ])}
        />
      ) : null}
    </div>
  );
}
