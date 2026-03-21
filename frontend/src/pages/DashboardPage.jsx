import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import PageHeader from '../components/shared/PageHeader';

export default function DashboardPage({ token, user }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cards, setCards] = useState([]);

  useEffect(() => {
    let cancelled = false;

    async function loadDashboard() {
      setLoading(true);
      setError('');

      try {
        if (user.role === 'student') {
          const data = await api.studentDashboard(token);
          if (!cancelled) {
            setCards([
              { title: 'Attendance Records', value: String(data.attendanceCount), detail: 'Total marked days' },
              { title: 'Assignments', value: String(data.assignments.length), detail: 'Available tasks' },
              {
                title: 'Submitted',
                value: String(data.assignments.filter((item) => item.submitted).length),
                detail: 'Completed tasks'
              }
            ]);
          }
          return;
        }

        const [coursesRes, assignmentsRes, materialsRes, noticesRes, usersRes] = await Promise.all([
          api.listCourses(token),
          api.listAssignments(token),
          api.listMaterials(token),
          api.listNotices(token),
          user.role === 'admin' ? api.listUsers(token) : Promise.resolve({ users: [] })
        ]);

        if (!cancelled) {
          setCards([
            { title: 'Courses', value: String(coursesRes.courses.length), detail: 'Active catalog' },
            { title: 'Assignments', value: String(assignmentsRes.assignments.length), detail: 'Published tasks' },
            { title: 'Materials', value: String(materialsRes.materials.length), detail: 'Shared resources' },
            { title: 'Notices', value: String(noticesRes.notices.length), detail: 'Announcements published' },
            { title: 'Users', value: String(usersRes.users.length), detail: 'Admin only insight' }
          ]);
        }
      } catch (requestError) {
        if (!cancelled) {
          setError(requestError.message || 'Failed to load dashboard.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      cancelled = true;
    };
  }, [token, user.role]);

  return (
    <div className="function-page">
      <PageHeader title="Dashboard" subtitle="Live overview based on your role and access." />
      {error ? <p className="status error">{error}</p> : null}
      <section className="card-grid">
        {(loading ? [{}, {}, {}] : cards).map((card, index) => (
          <article key={card.title || index} className="metric-card">
            <p className="metric-title">{card.title || 'Loading'}</p>
            <p className="metric-value">{card.value || '--'}</p>
            <p className="metric-detail">{card.detail || 'Fetching latest data...'}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
