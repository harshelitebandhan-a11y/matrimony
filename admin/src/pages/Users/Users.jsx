import React, { useEffect, useState } from 'react';
import { adminApi } from '../../services/adminApi';
import styles from './Users.module.css';

export default function Users() {
  const [users,    setUsers]    = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState('');
  const [page,     setPage]     = useState(1);
  const [pages,    setPages]    = useState(1);
  const [total,    setTotal]    = useState(0);
  const [selected, setSelected] = useState(null); // for detail modal
  const [error,    setError]    = useState('');

  const fetchUsers = () => {
    setLoading(true);
    adminApi.get(`/users/index.php?page=${page}&limit=15&search=${search}`)
      .then(r => {
        setUsers(r.data.users || []);
        setPages(r.data.pages || 1);
        setTotal(r.data.total || 0);
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchUsers(); }, [page, search]);

  const toggleStatus = async (id, current) => {
    try {
      await adminApi.put(`/users/single.php?id=${id}`, { is_active: current ? 0 : 1 });
      fetchUsers();
    } catch (e) { alert(e.message); }
  };

  const deleteUser = async (id) => {
    if (!confirm('Delete this user permanently?')) return;
    try {
      await adminApi.delete(`/users/single.php?id=${id}`);
      if (selected?.id === id) setSelected(null);
      fetchUsers();
    } catch (e) { alert(e.message); }
  };

  const age = (dob) => dob
    ? Math.floor((new Date() - new Date(dob)) / (365.25 * 24 * 60 * 60 * 1000))
    : null;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1>Users</h1>
          <p className={styles.sub}>{total} total registered users</p>
        </div>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {/* Search */}
      <div className={styles.toolbar}>
        <input
          className={styles.search}
          placeholder="🔍 Search by name or email..."
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
        />
      </div>

      <div className={styles.layout}>

        {/* Users Table */}
        <div className={`${styles.tableWrap} ${selected ? styles.split : ''}`}>
          {loading ? (
            <div className={styles.loading}>Loading...</div>
          ) : users.length === 0 ? (
            <div className={styles.empty}>No users found</div>
          ) : (
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Phone</th>
                  <th>Gender</th>
                  <th>Status</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr
                    key={u.id}
                    className={selected?.id === u.id ? styles.activeRow : ''}
                    onClick={() => setSelected(u)}
                    style={{ cursor: 'pointer' }}
                  >
                    <td>
                      <div className={styles.userCell}>
                        <div className={styles.avatar}>
                          {u.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className={styles.userName}>{u.name}</div>
                          <div className={styles.userEmail}>{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>{u.phone || '—'}</td>
                    <td>{u.gender || '—'}</td>
                    <td>
                      <span className={`${styles.badge} ${u.is_active ? styles.active : styles.inactive}`}>
                        {u.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>{u.created_at ? new Date(u.created_at).toLocaleDateString() : '—'}</td>
                    <td onClick={e => e.stopPropagation()}>
                      <div className={styles.actions}>
                        <button
                          className={styles.viewBtn}
                          onClick={() => setSelected(u)}
                        >👁</button>
                        <button
                          className={u.is_active ? styles.deactivateBtn : styles.activateBtn}
                          onClick={() => toggleStatus(u.id, u.is_active)}
                        >
                          {u.is_active ? '🚫' : '✅'}
                        </button>
                        <button
                          className={styles.deleteBtn}
                          onClick={() => deleteUser(u.id)}
                        >🗑</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* Pagination */}
          {pages > 1 && (
            <div className={styles.pagination}>
              <button disabled={page === 1}     onClick={() => setPage(p => p - 1)}>← Prev</button>
              <span>Page {page} of {pages}</span>
              <button disabled={page === pages}  onClick={() => setPage(p => p + 1)}>Next →</button>
            </div>
          )}
        </div>

        {/* User Detail Panel */}
        {selected && (
          <div className={styles.detailPanel}>
            <div className={styles.detailHeader}>
              <h2>User Details</h2>
              <button className={styles.closeBtn} onClick={() => setSelected(null)}>✕</button>
            </div>

            {/* Avatar */}
            <div className={styles.detailAvatar}>
              <div className={styles.detailAvatarCircle}>
                {selected.name?.charAt(0).toUpperCase()}
              </div>
              <h3>{selected.name}</h3>
              <span className={`${styles.badge} ${selected.is_active ? styles.active : styles.inactive}`}>
                {selected.is_active ? 'Active' : 'Inactive'}
              </span>
            </div>

            {/* Details */}
            <div className={styles.detailFields}>

              <div className={styles.detailSection}>
                <h4>Personal Info</h4>
                <div className={styles.detailRow}>
                  <span>Full Name</span>
                  <strong>{selected.name || '—'}</strong>
                </div>
                <div className={styles.detailRow}>
                  <span>Email</span>
                  <strong>{selected.email || '—'}</strong>
                </div>
                <div className={styles.detailRow}>
                  <span>Phone</span>
                  <strong>{selected.phone || '—'}</strong>
                </div>
                <div className={styles.detailRow}>
                  <span>Date of Birth</span>
                  <strong>{selected.dob || '—'}</strong>
                </div>
                <div className={styles.detailRow}>
                  <span>Age</span>
                  <strong>{age(selected.dob) ? `${age(selected.dob)} years` : '—'}</strong>
                </div>
                <div className={styles.detailRow}>
                  <span>Gender</span>
                  <strong style={{ textTransform: 'capitalize' }}>{selected.gender || '—'}</strong>
                </div>
                <div className={styles.detailRow}>
                  <span>City</span>
                  <strong>{selected.city || '—'}</strong>
                </div>
              </div>

              <div className={styles.detailSection}>
                <h4>Community Info</h4>
                <div className={styles.detailRow}>
                  <span>Religion</span>
                  <strong>{selected.religion || '—'}</strong>
                </div>
                <div className={styles.detailRow}>
                  <span>Caste</span>
                  <strong>{selected.caste_id || '—'}</strong>
                </div>
                <div className={styles.detailRow}>
                  <span>Country</span>
                  <strong>{selected.country_id || '—'}</strong>
                </div>
              </div>

              <div className={styles.detailSection}>
                <h4>Account Info</h4>
                <div className={styles.detailRow}>
                  <span>User ID</span>
                  <strong>#{selected.id}</strong>
                </div>
                <div className={styles.detailRow}>
                  <span>Registered</span>
                  <strong>{selected.created_at ? new Date(selected.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '—'}</strong>
                </div>
                <div className={styles.detailRow}>
                  <span>Email Verified</span>
                  <strong>{selected.email_verified ? '✅ Yes' : '❌ No'}</strong>
                </div>
                <div className={styles.detailRow}>
                  <span>Status</span>
                  <strong>{selected.is_active ? '✅ Active' : '🚫 Inactive'}</strong>
                </div>
              </div>

              {selected.bio && (
                <div className={styles.detailSection}>
                  <h4>About</h4>
                  <p className={styles.bio}>{selected.bio}</p>
                </div>
              )}

            </div>

            {/* Actions */}
            <div className={styles.detailActions}>
              <button
                className={selected.is_active ? styles.deactivateBtn2 : styles.activateBtn2}
                onClick={() => toggleStatus(selected.id, selected.is_active)}
              >
                {selected.is_active ? '🚫 Deactivate User' : '✅ Activate User'}
              </button>
              <button
                className={styles.deleteBtn2}
                onClick={() => deleteUser(selected.id)}
              >
                🗑 Delete User
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}