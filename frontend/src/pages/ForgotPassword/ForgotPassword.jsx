import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEOMeta from '../../components/SEOMeta/SEOMeta';
import styles from './ForgotPassword.module.css';

const API = 'http://localhost/matrimony-fullstack (3)/backend/api';

export default function ForgotPassword() {
  const [email,   setEmail]   = useState('');
  const [success, setSuccess] = useState('');
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess(''); setLoading(true);
    try {
      const res  = await fetch(`${API}/auth/forgot-password.php`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong');
      setSuccess(data.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEOMeta title="Forgot Password" description="Reset your Sangam Vivah password" />
      <div className={styles.wrapper}>
        <div className={styles.card}>
          <div className={styles.icon}>🔐</div>
          <h1 className={styles.title}>Forgot Password?</h1>
          <p className={styles.sub}>Enter your registered email and we'll send you a reset link</p>

          {success && (
            <div className={styles.success}>
              ✅ {success}
              <br />
              <small>Check your inbox and spam folder.</small>
            </div>
          )}
          {error && <div className={styles.error}>{error}</div>}

          {!success && (
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.field}>
                <label>Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                />
              </div>
              <button type="submit" className={styles.btn} disabled={loading}>
                {loading ? 'Sending...' : 'Send Reset Link'}
              </button>
            </form>
          )}

          <div className={styles.links}>
            <Link to="/login">← Back to Login</Link>
            <Link to="/register">Create Account</Link>
          </div>
        </div>
      </div>
    </>
  );
}