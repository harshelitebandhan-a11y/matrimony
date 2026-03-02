import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import SEOMeta from '../../components/SEOMeta/SEOMeta';
import { api } from '../../services/api';
import styles from './Profile.module.css';

export default function Profile() {
  const { user, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoggedIn) { navigate('/login'); return; }
    api.get(`/users/single.php?id=${user.id}`)
      .then(r => setProfile(r.data))
      .catch(() => setProfile(user))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className={styles.loading}>Loading...</div>;

  const data = profile || user;
  const initials = data?.name
    ? data.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  const age = data?.dob
    ? Math.floor((new Date() - new Date(data.dob)) / (365.25 * 24 * 60 * 60 * 1000))
    : null;

  return (
    <>
      <SEOMeta title="My Profile" description="View your matrimony profile" />
      <div className={styles.page}>
        <div className={styles.container}>

          {/* Profile Card */}
          <div className={styles.profileCard}>
            <div className={styles.avatarSection}>
              {data?.profile_pic
                ? <img src={data.profile_pic} alt={data.name} className={styles.avatar} />
                : <div className={styles.avatarFallback}>{initials}</div>
              }
              <div className={styles.userInfo}>
                <h1>{data?.name}</h1>
                {age && <p className={styles.age}>{age} years old</p>}
                {data?.city && <p className={styles.location}>📍 {data.city}</p>}
              </div>
            </div>
            <Link to="/profile/edit" className={styles.editBtn}>✏️ Edit Profile</Link>
          </div>

          {/* Details Grid */}
          <div className={styles.detailsGrid}>

            <div className={styles.section}>
              <h2>Personal Information</h2>
              <div className={styles.fields}>
                <div className={styles.field}>
                  <span className={styles.label}>Full Name</span>
                  <span className={styles.value}>{data?.name || '—'}</span>
                </div>
                <div className={styles.field}>
                  <span className={styles.label}>Email</span>
                  <span className={styles.value}>{data?.email || '—'}</span>
                </div>
                <div className={styles.field}>
                  <span className={styles.label}>Phone</span>
                  <span className={styles.value}>{data?.phone || '—'}</span>
                </div>
                <div className={styles.field}>
                  <span className={styles.label}>Date of Birth</span>
                  <span className={styles.value}>{data?.dob || '—'}</span>
                </div>
                <div className={styles.field}>
                  <span className={styles.label}>Gender</span>
                  <span className={styles.value}>{data?.gender || '—'}</span>
                </div>
                <div className={styles.field}>
                  <span className={styles.label}>City</span>
                  <span className={styles.value}>{data?.city || '—'}</span>
                </div>
              </div>
            </div>

            <div className={styles.section}>
              <h2>Community Details</h2>
              <div className={styles.fields}>
                <div className={styles.field}>
                  <span className={styles.label}>Religion</span>
                  <span className={styles.value}>{data?.religion || '—'}</span>
                </div>
                <div className={styles.field}>
                  <span className={styles.label}>Caste</span>
                  <span className={styles.value}>{data?.caste || '—'}</span>
                </div>
                <div className={styles.field}>
                  <span className={styles.label}>Country</span>
                  <span className={styles.value}>{data?.country || '—'}</span>
                </div>
              </div>
            </div>

            {data?.bio && (
              <div className={`${styles.section} ${styles.fullWidth}`}>
                <h2>About Me</h2>
                <p className={styles.bio}>{data.bio}</p>
              </div>
            )}

          </div>

          {/* Empty state prompt */}
          {(!data?.phone || !data?.dob || !data?.gender) && (
            <div className={styles.incomplete}>
              <span>⚠️</span>
              <p>Your profile is incomplete. <Link to="/profile/edit">Complete it now</Link> to get better matches.</p>
            </div>
          )}

        </div>
      </div>
    </>
  );
}