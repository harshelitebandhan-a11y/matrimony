import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import SEOMeta from '../../components/SEOMeta/SEOMeta';
import { useAuth } from '../../context/AuthContext';
import styles from './Login.module.css';

export default function Login() {
  const { login }   = useAuth();
  const navigate    = useNavigate();
  const location    = useLocation();
  const from        = location.state?.from?.pathname || '/';

  const [email, setEmail]     = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async e => {
    e.preventDefault();
    if (!email || !password) { setError('Please fill in all fields'); return; }
    setError(''); setLoading(true);
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEOMeta title="Login" description="Login to your MatrimonyApp account." />
      <div className={styles.page}>
        <div className={`card ${styles.card}`}>
          <h1 className={styles.title}>Welcome Back 👋</h1>
          <p className={styles.sub}>Login to your account</p>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={onSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input id="email" type="email" className="form-control"
                value={email} onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input id="password" type="password" className="form-control"
                value={password} onChange={e => setPassword(e.target.value)}
                placeholder="Enter password" required />
            </div>
            <button type="submit" className={`btn btn-primary ${styles.submitBtn}`} disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

         <p className={styles.registerLink}>
  <Link to="/forgot-password" style={{ color: '#888', fontSize: '0.85rem' }}>
    Forgot Password?
  </Link>
</p>
<p className={styles.registerLink}>
  New user? <Link to="/register">Register for free</Link>
</p>
        </div>
      </div>
    </>
  );
}
