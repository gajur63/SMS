import { useCallback, useEffect, useState } from 'react';
import { api } from '../lib/api';
import PageHeader from '../components/shared/PageHeader';
import DataTable from '../components/shared/DataTable';
import { Trash2 } from 'lucide-react';

export default function NoticesPage({ token, user }) {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState({ title: '', body: '' });
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const loadNotices = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.listNotices(token);
      setNotices(response.notices || []);
    } catch (requestError) {
      setError(requestError.message || 'Failed to load notices.');
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadNotices();
  }, [loadNotices]);

  async function createNotice(event) {
    event.preventDefault();
    try {
      await api.createNotice(form, token);
      setForm({ title: '', body: '' });
      setSuccess('Notice published successfully!');
      setTimeout(() => setSuccess(''), 3000);
      await loadNotices();
    } catch (requestError) {
      setError(requestError.message || 'Could not publish notice.');
    }
  }

  async function deleteNotice(noticeId) {
    setDeleteLoading(true);
    try {
      await api.deleteNotice(noticeId, token);
      setSuccess('Notice deleted successfully!');
      setTimeout(() => setSuccess(''), 3000);
      setConfirmDelete(null);
      await loadNotices();
    } catch (requestError) {
      setError(requestError.message || 'Could not delete notice.');
    } finally {
      setDeleteLoading(false);
    }
  }

  const canDeleteNotice = (notice) => {
    return user.role === 'admin' || (user.role === 'teacher' && notice.createdBy === user.id);
  };

  const tableRows = notices.map((notice) => {
    const cells = [
      notice.title,
      notice.body,
      new Date(notice.createdAt).toLocaleDateString()
    ];

    if (user.role === 'teacher' || user.role === 'admin') {
      cells.push(
        <div key={`delete-${notice.id}`} className="notice-actions">
          {canDeleteNotice(notice) && (
            <button
              className="delete-btn"
              onClick={() => setConfirmDelete(notice.id)}
              title="Delete notice"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      );
    }

    return cells;
  });

  const columns = ['Title', 'Body', 'Created At'];
  if (user.role === 'teacher' || user.role === 'admin') {
    columns.push('Actions');
  }

  return (
    <div className="function-page">
      <PageHeader title="Notices" subtitle="Publish and browse announcements." />

      {(user.role === 'teacher' || user.role === 'admin') && (
        <form className="form-panel" onSubmit={createNotice}>
          <h3>Create Notice</h3>
          <div className="form-row">
            <input
              placeholder="Notice title"
              value={form.title}
              onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
              required
            />
            <input
              placeholder="Notice body"
              value={form.body}
              onChange={(event) => setForm((prev) => ({ ...prev, body: event.target.value }))}
              required
            />
            <button className="primary-button" type="submit">
              Publish
            </button>
          </div>
        </form>
      )}

      {error ? <p className="status error">{error}</p> : null}
      {success ? <p className="status success">{success}</p> : null}

      {confirmDelete && (
        <div className="modal-overlay">
          <div className="modal-dialog">
            <h3>Delete Notice?</h3>
            <p>This action cannot be undone.</p>
            <div className="modal-actions">
              <button
                className="secondary-button"
                onClick={() => setConfirmDelete(null)}
                disabled={deleteLoading}
              >
                Cancel
              </button>
              <button
                className="danger-button"
                onClick={() => deleteNotice(confirmDelete)}
                disabled={deleteLoading}
              >
                {deleteLoading ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      <DataTable
        columns={columns}
        loading={loading}
        rows={tableRows}
      />
    </div>
  );
}
