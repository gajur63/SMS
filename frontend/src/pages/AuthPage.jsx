export default function AuthPage({
  authMode,
  setAuthMode,
  authForm,
  setAuthForm,
  authLoading,
  authError,
  onSubmit
}) {
  return (
    <div className="auth-shell">
      <form className="auth-card" onSubmit={onSubmit}>
        <h2>{authMode === 'login' ? 'Sign In' : 'Create Student Account'}</h2>
        <p>Use your school account credentials to access the portal.</p>

        {authMode === 'register' ? (
          <label className="form-field">
            <span>Name</span>
            <input
              type="text"
              required
              value={authForm.name}
              onChange={(event) => setAuthForm((prev) => ({ ...prev, name: event.target.value }))}
            />
          </label>
        ) : null}

        <label className="form-field">
          <span>Email</span>
          <input
            type="email"
            required
            value={authForm.email}
            onChange={(event) => setAuthForm((prev) => ({ ...prev, email: event.target.value }))}
          />
        </label>

        <label className="form-field">
          <span>Password</span>
          <input
            type="password"
            required
            value={authForm.password}
            onChange={(event) => setAuthForm((prev) => ({ ...prev, password: event.target.value }))}
          />
        </label>

        {authError ? <p className="status error">{authError}</p> : null}

        <button type="submit" className="primary-button" disabled={authLoading}>
          {authLoading ? 'Please wait...' : authMode === 'login' ? 'Sign In' : 'Register'}
        </button>

        <button
          type="button"
          className="ghost-button"
          onClick={() => setAuthMode((mode) => (mode === 'login' ? 'register' : 'login'))}
        >
          {authMode === 'login' ? 'Need an account? Register' : 'Have an account? Sign in'}
        </button>
      </form>
    </div>
  );
}
