import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import SEOMeta from '../../components/SEOMeta/SEOMeta';
import ProfileCard from '../../components/ProfileCard/ProfileCard';
import Spinner from '../../components/Spinner/Spinner';
import { api } from '../../services/api';
import styles from './CountryPage.module.css';

export default function CountryPage() {
  const { slug }  = useParams();
  const navigate  = useNavigate();
  const [data, setData]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get(`/countries/by-slug.php?slug=${slug}`)
      .then(r => setData(r.data))
      .catch(() => navigate('/404', { replace: true }))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <Spinner fullPage />;
  if (!data)   return null;

  const { country, profiles } = data;

  return (
    <>
      <SEOMeta
        title={country.meta_title || `${country.name} Matrimony`}
        description={country.meta_desc || `Find ${country.name} brides and grooms on MatrimonyApp`}
        keywords={country.meta_keywords}
        ogImage={country.banner_image}
      />
      <div className={styles.hero} style={country.banner_image ? { backgroundImage: `url(${country.banner_image})` } : {}}>
        <div className={styles.heroOverlay}>
          {country.code && <span className={styles.flag}>{country.code}</span>}
          <h1>{country.name} Matrimony</h1>
          <p>Find your perfect match from {country.name}</p>
        </div>
      </div>
      <div className="container" style={{ padding: '2.5rem 1rem' }}>
        {country.description && (
          <p style={{ color: 'var(--text-light)', marginBottom: '2rem', lineHeight: 1.6 }}>
            {country.description}
          </p>
        )}
        <h2 style={{ marginBottom: '1.5rem' }}>{profiles.length} Profile{profiles.length !== 1 ? 's' : ''} from {country.name}</h2>
        {profiles.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem' }}>
            <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>No profiles yet.</p>
            <a href="/register" className="btn btn-primary">Register Free</a>
          </div>
        ) : (
          <div className="grid-4">
            {profiles.map(p => <ProfileCard key={p.id} profile={p} />)}
          </div>
        )}
      </div>
    </>
  );
}
