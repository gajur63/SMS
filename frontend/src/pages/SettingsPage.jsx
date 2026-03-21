import { useState } from 'react';
import { api } from '../lib/api';
import PageHeader from '../components/shared/PageHeader';

export default function SettingsPage({ token, user, logout }) {
  const [profile, setProfile] = useState(user);
  const [error, setError] = useState('');

  async function refreshProfile() {
    setError('');
    try {
      const response = await api.me(token);
      setProfile(response.user);
    } catch (requestError) {
      setError(requestError.message || 'Failed to refresh profile.');
    }
  }

  return (
    <div className="function-page">
      <PageHeader title="Settings" subtitle="Profile settings and session controls." />

      <section className="content-panel">
        <h3>Current Profile</h3>
        <p>Name: {profile?.name}</p>
        <p>Email: {profile?.email}</p>
        <p>Role: {profile?.role}</p>
        <div className="button-row">
          <button type="button" className="secondary-button" onClick={refreshProfile}>
            Refresh Profile
          </button>
          <button type="button" className="danger-button" onClick={logout}>
            Logout
          </button>
        </div>
        {error ? <p className="status error">{error}</p> : null}
      </section>
    </div>
  );
}
