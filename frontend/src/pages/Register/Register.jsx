import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SEOMeta from '../../components/SEOMeta/SEOMeta';
import { useAuth } from '../../context/AuthContext';
import styles from './Register.module.css';

export default function Register() {
  const { login }    = useAuth();
  const navigate     = useNavigate();
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');
  const [form, setForm] = useState({
    name:     '',
    email:    '',
    phone:    '',
    password: '',
    confirm:  '',
    gender:   '',
    dob:      '',
    religion: '',
    city:     '',
  });

  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const onSubmit = async e => {
    e.preventDefault();
    setError('');

    if (!form.name || !form.email || !form.phone || !form.password) {
      setError('Please fill in all required fields'); return;
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match'); return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters'); return;
    }
    if (!form.gender) {
      setError('Please select your gender'); return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        'https://sangamvivah.in/backend/api/auth/register.php',
        {
          method:  'POST',
          headers: { 'Content-Type': 'application/json' },
          body:    JSON.stringify({
            name:     form.name,
            email:    form.email,
            phone:    form.phone,
            password: form.password,
            gender:   form.gender,
            dob:      form.dob,
            religion: form.religion,
            city:     form.city,
          }),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Registration failed');

      // Save token and login
      localStorage.setItem('auth_token', data.data.token);
      localStorage.setItem('auth_user',  JSON.stringify(data.data.user));
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEOMeta title="Register" description="Create your Sangam Vivah account" />
      <div className={styles.page}>
        <div className={styles.card}>
          <h1 className={styles.title}>Create Account 💍</h1>
          <p className={styles.sub}>Join Sangam Vivah to find your perfect match</p>

          {error && <div className={styles.error}>{error}</div>}

          <form onSubmit={onSubmit} className={styles.form}>

            <div className={styles.grid}>
              {/* Name */}
              <div className={styles.field}>
                <label>Full Name <span className={styles.req}>*</span></label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                />
              </div>

              {/* Email */}
              <div className={styles.field}>
                <label>Email Address <span className={styles.req}>*</span></label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>

              {/* Phone */}
              <div className={styles.field}>
                <label>Phone Number <span className={styles.req}>*</span></label>
                <input
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 9876543210"
                  required
                />
              </div>

              {/* Gender */}
              <div className={styles.field}>
                <label>Gender <span className={styles.req}>*</span></label>
                <select name="gender" value={form.gender} onChange={handleChange} required>
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>

              {/* DOB */}
              <div className={styles.field}>
                <label>Date of Birth</label>
                <input
                  name="dob"
                  type="date"
                  value={form.dob}
                  onChange={handleChange}
                />
              </div>

              {/* Religion */}
              <div className={styles.field}>
                <label>Religion</label>
                <select name="religion" value={form.religion} onChange={handleChange}>
                  <option value="">Select religion</option>
                  <option value="Hindu">Hindu</option>
                  <option value="Muslim">Muslim</option>
                  <option value="Christian">Christian</option>
                  <option value="Sikh">Sikh</option>
                  <option value="Jain">Jain</option>
                  <option value="Buddhist">Buddhist</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* City */}
              <div className={styles.field}>
                <label>City</label>
                <input
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="Your city"
                />
              </div>

              {/* Password */}
              <div className={styles.field}>
                <label>Password <span className={styles.req}>*</span></label>
                <input
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Min 6 characters"
                  required
                />
              </div>

              {/* Confirm Password */}
              <div className={styles.field}>
                <label>Confirm Password <span className={styles.req}>*</span></label>
                <input
                  name="confirm"
                  type="password"
                  value={form.confirm}
                  onChange={handleChange}
                  placeholder="Repeat password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className={styles.btn}
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>

          </form>

          <p className={styles.loginLink}>
            Already have an account? <Link to="/login">Login here</Link>
          </p>
        </div>
      </div>
    </>
  );
}