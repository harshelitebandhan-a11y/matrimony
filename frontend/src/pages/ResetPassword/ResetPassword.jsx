import { useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import SEOMeta from '../../components/SEOMeta/SEOMeta';
import styles from './ResetPassword.module.css';

const API = 'http://localhost/matrimony-fullstack (3)/backend/api';

export default function ResetPassword() {
  const [searchParams]              = useSearchParams();
  const token                       = searchParams.get('token');
  const navigate                    = useNavigate();
  const [password,  setPassword]    = useState('');
  const [confirm,   setConfirm]     = useState('');
  const [success,   setSuccess]     = useState('');
  const [error,     setError]       = useState('');
  const [loading,   setLoading]     = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) { setError('Passwords do not match'); return; }
    if (password.length < 6)  { setError('Password must be at least 6 characters'); return; }
    setError(''); setLoading(true);
    try {
      const res  = await fetch(`${API}/auth/reset-password.php`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ token, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong');
      setSuccess(data.message);
      setTimeout(() => navigate('/login'), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!token) return (
    <div style={{ textAlign: 'center', padding: '5rem 2rem' }}>
      <h2>Invalid reset link</h2>
      <Link to="/forgot-password">Request a new one</Link>
    </div>
  );

  return (
    <>
      <SEOMeta title="Reset Password" description="Reset your Sangam Vivah password" />
      <div className={styles.wrapper}>
        <div className={styles.card}>
          <div className={styles.icon}>🔑</div>
          <h1 className={styles.title}>Set New Password</h1>
          <p className={styles.sub}>Enter your new password below</p>

          {success && (
            <div className={styles.success}>
              ✅ {success}
              <br /><small>Redirecting to login...</small>
            </div>
          )}
          {error && <div className={styles.error}>{error}</div>}

          {!success && (
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.field}>
                <label>New Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  required
                />
              </div>
              <div className={styles.field}>
                <label>Confirm Password</label>
                <input
                  type="password"
                  value={confirm}
                  onChange={e => setConfirm(e.target.value)}
                  placeholder="Repeat your password"
                  required
                />
              </div>
              <button type="submit" className={styles.btn} disabled={loading}>
                {loading ? 'Resetting...' : 'Reset Password'}
              </button>
            </form>
          )}

          <div className={styles.links}>
            <Link to="/login">← Back to Login</Link>
          </div>
        </div>
      </div>
    </>
  );
}