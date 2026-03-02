import { Link } from 'react-router-dom';
import SEOMeta from '../../components/SEOMeta/SEOMeta';

export default function NotFound() {
  return (
    <>
      <SEOMeta title="404 - Page Not Found" noIndex />
      <div style={{ textAlign: 'center', padding: '5rem 1rem', minHeight: '60vh' }}>
        <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>💔</div>
        <h1 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>404</h1>
        <p style={{ color: 'var(--text-light)', marginBottom: '2rem', fontSize: '1.1rem' }}>
          Oops! This page doesn't exist.
        </p>
        <Link to="/" className="btn btn-primary">Go Back Home</Link>
      </div>
    </>
  );
}
