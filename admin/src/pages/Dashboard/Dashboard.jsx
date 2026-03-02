import React from "react";
import { useEffect, useState } from 'react';
import { adminApi } from '../../services/adminApi';
import styles from './Dashboard.module.css';

function StatCard({ icon, label, value, color }) {
  return (
    <div className={`card ${styles.statCard}`} style={{ borderTop: `4px solid ${color}` }}>
      <span className={styles.statIcon} style={{ color }}>{icon}</span>
      <div className={styles.statValue}>{value ?? '—'}</div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  );
}

export default function Dashboard() {
  const [stats, setStats]   = useState(null);
  const [error, setError]   = useState('');

  useEffect(() => {
    adminApi.get('/admin/stats.php')
      .then(r => setStats(r.data))
      .catch(e => setError(e.message));
  }, []);

  return (
    <div>
      <div className="page-header">
        <h1>Dashboard</h1>
        <span style={{ color: 'var(--text-light)', fontSize: '0.88rem' }}>
          {new Date().toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long', year:'numeric' })}
        </span>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className={styles.statsGrid}>
        <StatCard icon="👥" label="Total Users"       value={stats?.users}          color="#6c5ce7" />
        <StatCard icon="✅" label="Active Users"      value={stats?.active_users}   color="#27ae60" />
        <StatCard icon="📝" label="Published Blogs"   value={stats?.blogs}          color="#2980b9" />
        <StatCard icon="📋" label="Draft Blogs"       value={stats?.draft_blogs}    color="#f39c12" />
        <StatCard icon="🕉️" label="Castes"            value={stats?.castes}         color="#e85d9a" />
        <StatCard icon="🌍" label="Countries"         value={stats?.countries}      color="#16a085" />
        <StatCard icon="📄" label="CMS Pages"         value={stats?.pages}          color="#8e44ad" />
        <StatCard icon="📩" label="New Enquiries"     value={stats?.new_enquiries}  color="#e74c3c" />
      </div>

      {stats?.recent_users?.length > 0 && (
        <div className={`card ${styles.recentCard}`}>
          <h2 className={styles.recentTitle}>Recent Registrations</h2>
          <table>
            <thead>
              <tr><th>Name</th><th>Email</th><th>Joined</th></tr>
            </thead>
            <tbody>
              {stats.recent_users.map(u => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{new Date(u.created_at).toLocaleDateString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
