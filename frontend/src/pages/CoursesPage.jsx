import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import PageHeader from '../components/shared/PageHeader';
import DataTable from '../components/shared/DataTable';

export default function CoursesPage({ token, user }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [createForm, setCreateForm] = useState({ title: '', description: '' });

  const loadCourses = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.listCourses(token);
      setCourses(data.courses || []);
    } catch (requestError) {
      setError(requestError.message || 'Failed to load courses.');
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  async function createCourse(event) {
    event.preventDefault();
    try {
      await api.createCourse(createForm, token);
      setCreateForm({ title: '', description: '' });
      await loadCourses();
    } catch (requestError) {
      setError(requestError.message || 'Could not create course.');
    }
  }

  return (
    <div className="function-page">
      <PageHeader title="Courses" subtitle="Manage curriculum and visibility of course content." />
      {user.role === 'teacher' ? (
        <form className="form-panel" onSubmit={createCourse}>
          <h3>Create Course</h3>
          <div className="form-row">
            <input
              placeholder="Course title"
              value={createForm.title}
              onChange={(event) => setCreateForm((prev) => ({ ...prev, title: event.target.value }))}
              required
            />
            <input
              placeholder="Description"
              value={createForm.description}
              onChange={(event) => setCreateForm((prev) => ({ ...prev, description: event.target.value }))}
            />
            <button type="submit" className="primary-button">
              Add
            </button>
          </div>
        </form>
      ) : null}

      {error ? <p className="status error">{error}</p> : null}

      <DataTable
        columns={['Title', 'Description', 'Teacher ID']}
        loading={loading}
        rows={courses.map((course) => [
          <Link key={course.id} to={`/courses/${course.id}`} style={{ color: 'inherit', textDecoration: 'none', fontWeight: 500 }}>
            {course.title}
          </Link>,
          course.description || '-',
          course.teacherId
        ])}
      />
    </div>
  );
}
