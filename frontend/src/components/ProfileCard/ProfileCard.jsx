import styles from './ProfileCard.module.css';

function calcAge(dob) {
  if (!dob) return null;
  const diff = Date.now() - new Date(dob).getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
}

export default function ProfileCard({ profile }) {
  const age = calcAge(profile.dob);
  return (
    <div className={`card ${styles.card}`}>
      <div className={styles.avatar}>
        {profile.profile_pic
          ? <img src={profile.profile_pic} alt={profile.name} />
          : <span className={styles.initials}>{profile.name?.[0]?.toUpperCase()}</span>
        }
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>{profile.name}</h3>
        <div className={styles.meta}>
          {age && <span>{age} yrs</span>}
          {profile.gender && <span>{profile.gender}</span>}
          {profile.city   && <span>📍 {profile.city}</span>}
        </div>
        {profile.bio && <p className={styles.bio}>{profile.bio}</p>}
        <button className="btn btn-primary" style={{ width: '100%', marginTop: '0.75rem' }}>
          View Profile
        </button>
      </div>
    </div>
  );
}
