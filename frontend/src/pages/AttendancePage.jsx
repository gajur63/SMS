import { useCallback, useEffect, useState } from 'react';
import { api } from '../lib/api';
import PageHeader from '../components/shared/PageHeader';
import DataTable from '../components/shared/DataTable';

export default function AttendancePage({ token, user }) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState('');
  const [error, setError] = useState('');

  const loadAttendance = useCallback(async () => {
    if (user.role !== 'student') {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await api.myAttendance(token);
      setRecords(response.attendance || []);
    } catch (requestError) {
      setError(requestError.message || 'Failed to load attendance.');
    } finally {
      setLoading(false);
    }
  }, [token, user.role]);

  useEffect(() => {
    loadAttendance();
  }, [loadAttendance]);

  async function markPresent() {
    setError('');
    setStatusMessage('');
    try {
      const response = await api.markPresent(token);
      setStatusMessage(response.message || 'Attendance marked successfully.');
      await loadAttendance();
    } catch (requestError) {
      setError(requestError.message || 'Could not mark attendance.');
    }
  }

  if (user.role !== 'student') {
    return (
      <div className="function-page">
        <PageHeader title="Attendance" subtitle="This section is available for students only." />
        <section className="content-panel">
          <p>Switch to a student account to mark and review attendance.</p>
        </section>
      </div>
    );
  }

  return (
    <div className="function-page">
      <PageHeader title="Attendance" subtitle="Mark attendance and review your personal record." />
      <button type="button" className="primary-button" onClick={markPresent}>
        Mark Present for Today
      </button>
      {statusMessage ? <p className="status success">{statusMessage}</p> : null}
      {error ? <p className="status error">{error}</p> : null}
      <DataTable
        columns={['Date', 'Status', 'Marked At']}
        loading={loading}
        rows={records.map((record) => [record.date, record.status, record.markedAt])}
      />
    </div>
  );
}
