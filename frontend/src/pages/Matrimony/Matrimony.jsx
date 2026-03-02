import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SEOMeta from '../../components/SEOMeta/SEOMeta';
import ProfileCard from '../../components/ProfileCard/ProfileCard';
import Spinner from '../../components/Spinner/Spinner';
import { api } from '../../services/api';
import styles from './Matrimony.module.css';

export default function Matrimony() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [profiles, setProfiles] = useState([]);
  const [castes,   setCastes]   = useState([]);
  const [loading, setLoading]   = useState(true);

  const gender  = searchParams.get('gender')  || '';
  const casteId = searchParams.get('caste_id') || '';

  useEffect(() => {
    api.get('/castes/index.php').then(r => setCastes(r.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    let url = `/users/index.php?limit=20`;
    if (gender)  url += `&gender=${gender}`;
    if (casteId) url += `&caste_id=${casteId}`;
    api.get(url)
      .then(r => setProfiles(r.data.users))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [gender, casteId]);

  const setFilter = (key, val) => {
    const params = Object.fromEntries(searchParams.entries());
    if (val) params[key] = val;
    else delete params[key];
    setSearchParams(params);
  };

  return (
    <>
      <SEOMeta title="Browse Profiles" description="Find Hindu, Muslim, Christian matrimony profiles by community and location." />

      <div className="page-hero">
        <h1>Browse Profiles</h1>
        <p>Find your perfect life partner</p>
      </div>

      <div className={`container ${styles.layout}`}>
        {/* Filters */}
        <aside className={styles.filters}>
          <h3>Filter</h3>
          <div className="form-group">
            <label>Looking for</label>
            <select className="form-control" value={gender} onChange={e => setFilter('gender', e.target.value)}>
              <option value="">All</option>
              <option value="female">Bride</option>
              <option value="male">Groom</option>
            </select>
          </div>
          <div className="form-group">
            <label>Community</label>
            <select className="form-control" value={casteId} onChange={e => setFilter('caste_id', e.target.value)}>
              <option value="">All Communities</option>
              {castes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <button className="btn btn-outline" style={{ width: '100%' }} onClick={() => setSearchParams({})}>
            Clear Filters
          </button>
        </aside>

        {/* Results */}
        <div>
          {loading ? <Spinner /> : (
            profiles.length === 0
              ? <p className={styles.empty}>No profiles match your filters.</p>
              : <div className={styles.grid}>
                  {profiles.map(p => <ProfileCard key={p.id} profile={p} />)}
                </div>
          )}
        </div>
      </div>
    </>
  );
}
