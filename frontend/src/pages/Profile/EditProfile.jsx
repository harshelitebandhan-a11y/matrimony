import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import SEOMeta from '../../components/SEOMeta/SEOMeta';
import { api } from '../../services/api';
import styles from './Profile.module.css';

export default function EditProfile() {
  const { user, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '', email: '', phone: '', dob: '',
    gender: '', city: '', religion: '', bio: '',
  });
  const [loading,  setLoading]  = useState(true);
  const [saving,   setSaving]   = useState(false);
  const [success,  setSuccess]  = useState('');
  const [error,    setError]    = useState('');

  useEffect(() => {
    if (!isLoggedIn) { navigate('/login'); return; }
    api.get(`/users/single.php?id=${user.id}`)
      .then(r => {
        const d = r.data;
        setForm({
          name:     d.name     || '',
          email:    d.email    || '',
          phone:    d.phone    || '',
          dob:      d.dob      || '',
          gender:   d.gender   || '',
          city:     d.city     || '',
          religion: d.religion || '',
          bio:      d.bio      || '',
        });
      })
      .catch(() => {
        setForm(f => ({ ...f, name: user.name || '', email: user.email || '' }));
      })
      .finally(() => setLoading(false));
  }, []);

  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError(''); setSuccess(''); setSaving(true);
    try {
      await api.put(`/users/single.php?id=${user.id}`, form);
      setSuccess('Profile updated successfully!');
      setTimeout(() => navigate('/profile'), 1500);
    } catch (err) {
      setError(err.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className={styles.loading}>Loading...</div>;

  return (
    <>
      <SEOMeta title="Edit Profile" description="Edit your matrimony profile" />
      <div className={styles.page}>
        <div className={styles.container}>

          <div className={styles.editHeader}>
            <h1>Edit Profile</h1>
            <p>Keep your profile updated to get better matches</p>
          </div>

          {success && <div className={styles.success}>{success}</div>}
          {error   && <div className={styles.errorMsg}>{error}</div>}

          <form onSubmit={handleSubmit} className={styles.editForm}>

            <div className={styles.formGrid}>

              <div className={styles.formGroup}>
                <label>Full Name</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="Your full name" required />
              </div>

              <div className={styles.formGroup}>
                <label>Email</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required />
              </div>

              <div className={styles.formGroup}>
                <label>Phone Number</label>
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 9876543210" />
              </div>

              <div className={styles.formGroup}>
                <label>Date of Birth</label>
                <input name="dob" type="date" value={form.dob} onChange={handleChange} />
              </div>

              <div className={styles.formGroup}>
                <label>Gender</label>
                <select name="gender" value={form.gender} onChange={handleChange}>
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label>City</label>
                <input name="city" value={form.city} onChange={handleChange} placeholder="Your city" />
              </div>

              <div className={styles.formGroup}>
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

            </div>

            <div className={styles.formGroup}>
              <label>About Me</label>
              <textarea
                name="bio"
                value={form.bio}
                onChange={handleChange}
                placeholder="Write a short bio about yourself..."
                rows={4}
              />
            </div>

            <div className={styles.formActions}>
              <button type="button" className={styles.cancelBtn} onClick={() => navigate('/profile')}>
                Cancel
              </button>
              <button type="submit" className={styles.saveBtn} disabled={saving}>
                {saving ? 'Saving...' : '💾 Save Changes'}
              </button>
            </div>

          </form>
        </div>
      </div>
    </>
  );
}