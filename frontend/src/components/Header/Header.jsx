import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styles from './Header.module.css';
import logo from "../../assets/sangam-logo.png";


export default function Header() {
  const [menuOpen,     setMenuOpen]     = useState(false);
  const [weServeOpen,  setWeServeOpen]  = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [castes,       setCastes]       = useState([]);
  const [countries,    setCountries]    = useState([]);
  const timeoutRef     = useRef(null);
  const userTimeoutRef = useRef(null);
  const { user, logout, isLoggedIn }   = useAuth();
  const navigate = useNavigate();

const API = 'https://sangamvivah.in/backend/api';

  // Fetch castes and countries on mount
  useEffect(() => {
    fetch(`${API}/castes/index.php`)
      .then(r => r.json())
      .then(r => setCastes(r.data || []))
      .catch(() => {});

    fetch(`${API}/countries/index.php`)
      .then(r => r.json())
      .then(r => setCountries(r.data || []))
      .catch(() => {});
  }, []);

  const navLinks = [
    { to: '/',        label: 'Home'    },
    { to: '/about',   label: 'About'   },
     { to: '/blog',    label: 'Blog'    },
    { to: '/contact', label: 'Contact' },
  ];

  const handleMouseEnter = () => {
    clearTimeout(timeoutRef.current);
    setWeServeOpen(true);
  };
  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setWeServeOpen(false), 200);
  };
  const handleUserEnter = () => {
    clearTimeout(userTimeoutRef.current);
    setUserMenuOpen(true);
  };
  const handleUserLeave = () => {
    userTimeoutRef.current = setTimeout(() => setUserMenuOpen(false), 200);
  };
  const handleLogout = () => {
    logout();
    navigate('/');
    closeAll();
  };
  const closeAll = () => {
    setMenuOpen(false);
    setWeServeOpen(false);
    setUserMenuOpen(false);
  };

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  const midIndex = Math.ceil(castes.length / 2);
const casteCol1 = castes.slice(0, midIndex);
const casteCol2 = castes.slice(midIndex);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>

     <Link to="/" className={styles.logo}>
  <img
    src={logo}
    alt="Sangam Vivah Logo"
    className={styles.logoImage}
  />
  <span className={styles.brandName}>SANGAM VIVAH</span>
</Link>

        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={`${styles.nav} ${menuOpen ? styles.open : ''}`}>

          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `${styles.link} ${isActive ? styles.active : ''}`
              }
              onClick={closeAll}
            >
              {label}
            </NavLink>
          ))}

          {/* We Serve Dropdown */}
          <div
            className={styles.dropdown}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button
              className={`${styles.dropdownBtn} ${weServeOpen ? styles.dropdownBtnActive : ''}`}
              onClick={() => setWeServeOpen(!weServeOpen)}
            >
              We Serve ▾
            </button>

            <div className={`${styles.dropdownMenu} ${weServeOpen ? styles.dropdownOpen : ''}`}>

  {/* ===== COMMUNITY SECTION (Dynamic 2 Columns) ===== */}
  {castes.length === 0 ? (
    <div className={styles.dropdownCol}>
      <span className={styles.dropdownTitle}>By Community</span>
      <span className={styles.dropdownEmpty}>No communities yet</span>
    </div>
  ) : (
    <>
      <div className={styles.dropdownCol}>
        <span className={styles.dropdownTitle}>By Community</span>
        {casteCol1.map(c => (
          <Link
            key={c.id}
            to={`/matrimony/${c.slug}`}
            className={styles.dropdownLink}
            onClick={closeAll}
          >
            {c.name} Matrimony
          </Link>
        ))}
      </div>

      <div className={styles.dropdownCol}>
        {/* Hidden title to maintain alignment */}
        <span
          className={styles.dropdownTitle}
          style={{ visibility: "hidden" }}
        >
          Hidden
        </span>

        {casteCol2.map(c => (
          <Link
            key={c.id}
            to={`/matrimony/${c.slug}`}
            className={styles.dropdownLink}
            onClick={closeAll}
          >
            {c.name} Matrimony
          </Link>
        ))}
      </div>
    </>
  )}

  {/* ===== COUNTRY SECTION ===== */}
  <div className={styles.dropdownCol}>
    <span className={styles.dropdownTitle}>By Country</span>
    {countries.length === 0 ? (
      <span className={styles.dropdownEmpty}>No countries yet</span>
    ) : (
      countries.map(c => (
        <Link
          key={c.id}
          to={`/matrimony/${c.slug}`}
          className={styles.dropdownLink}
          onClick={closeAll}
        >
          {c.name} Matrimony
        </Link>
      ))
    )}
  </div>

</div>
          </div>

          {/* Auth */}
          <div className={styles.authBtns}>
            {isLoggedIn ? (
              <div
                className={styles.userMenu}
                onMouseEnter={handleUserEnter}
                onMouseLeave={handleUserLeave}
              >
                <button
                  className={styles.avatarBtn}
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                >
                  <span className={styles.avatar}>{initials}</span>
                  <span className={styles.userName}>{user?.name?.split(' ')[0]}</span>
                  <span>▾</span>
                </button>

                <div className={`${styles.userDropdown} ${userMenuOpen ? styles.userDropdownOpen : ''}`}>
                  <div className={styles.userInfo}>
                    <span className={styles.userInfoName}>{user?.name}</span>
                    <span className={styles.userInfoEmail}>{user?.email}</span>
                  </div>
                  <div className={styles.userDivider} />
                  <Link to="/profile"      className={styles.userLink} onClick={closeAll}>👤 My Profile</Link>
                  <Link to="/profile/edit" className={styles.userLink} onClick={closeAll}>✏️ Edit Profile</Link>
                  <div className={styles.userDivider} />
                  <button className={styles.logoutBtn} onClick={handleLogout}>🚪 Logout</button>
                </div>
              </div>
            ) : (
              <>
                <Link to="/login"    className={styles.loginBtn}    onClick={closeAll}>Login</Link>
                <Link to="/register" className={styles.registerBtn} onClick={closeAll}>Register</Link>
              </>
            )}
          </div>

        </nav>
      </div>
    </header>
  );
}