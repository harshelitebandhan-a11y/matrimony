import React from "react";
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import styles from './AdminLayout.module.css';

const NAV = [
  { to: '/',            icon: '📊', label: 'Dashboard',  end: true },
  { to: '/users',       icon: '👥', label: 'Users'       },
  { to: '/blogs',       icon: '📝', label: 'Blogs'       },
  { to: '/categories',  icon: '🏷️', label: 'Categories'  },
  { to: '/pages',       icon: '📄', label: 'CMS Pages'   },
  { to: '/castes',      icon: '🕉️', label: 'Castes'      },
  { to: '/countries',   icon: '🌍', label: 'Countries'   },
  { to: '/enquiries',   icon: '📩', label: 'Enquiries'   },
];

export default function AdminLayout() {
  const { admin, logout } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>💍 Admin Panel</div>
        <nav className={styles.nav}>
          {NAV.map(({ to, icon, label, end }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>
              <span>{icon}</span> {label}
            </NavLink>
          ))}
        </nav>
        <div className={styles.adminInfo}>
          <div className={styles.adminName}>{admin?.name}</div>
          <div className={styles.adminRole}>{admin?.role}</div>
          <button className={`btn btn-ghost btn-sm ${styles.logoutBtn}`} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>

      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
