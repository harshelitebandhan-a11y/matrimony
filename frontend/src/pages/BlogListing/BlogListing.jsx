import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SEOMeta from '../../components/SEOMeta/SEOMeta';
import BlogCard from '../../components/BlogCard/BlogCard';
import Spinner from '../../components/Spinner/Spinner';
import { api } from '../../services/api';
import styles from './BlogListing.module.css';
import SEOMeta from '../../components/SEOMeta/SEOMeta';

export default function BlogListing() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page     = parseInt(searchParams.get('page')     || '1');
  const category = searchParams.get('category') || '';

  const [blogs, setBlogs]         = useState([]);
  const [categories, setCategories] = useState([]);
  const [total, setTotal]         = useState(0);
  const [pages, setPages]         = useState(1);
  const [loading, setLoading]     = useState(true);

  useEffect(() => {
    api.get('/categories/index.php').then(r => setCategories(r.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    let url = `/blogs/index.php?page=${page}&limit=9`;
    if (category) url += `&category=${category}`;
    api.get(url)
      .then(r => { setBlogs(r.data.blogs); setTotal(r.data.total); setPages(r.data.pages); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [page, category]);

  const setCategory = (slug) => setSearchParams(slug ? { category: slug } : {});

  return (
    <>
      <SEOMeta
             title="Marriage Story Blog | SangamVivah Matrimony India & Worldwide"
             description="Read inspiring marriage story experiences, love story journeys, and expert tips for a great marriage. Discover SangamVivah matrimony connecting Indians in India and worldwide."
             keywords=" marriage story,vivaah matrimony, marriage story, love story, marriage blog, tips for a great marriage, USA marriage site, matrimonial sites in the USA, top matrimonial sites in the USA for Indians, Indian bride in Canada, Hindu brides usa"
           />

      <div className="page-hero">
        <h1>Our Blog</h1>
        <p>Real advice, heartfelt stories, and practical tips to guide you through every step of your matrimony journey — from finding the right match to building a strong, lifelong relationship rooted in trust, respect, and shared values.</p>
      </div>

      <div className="container" style={{ padding: '2rem 1rem' }}>
        {/* Category Filter */}
        {categories.length > 0 && (
          <div className={styles.categories}>
            <button
              className={`${styles.catBtn} ${!category ? styles.active : ''}`}
              onClick={() => setCategory('')}
            >All</button>
            {categories.map(c => (
              <button key={c.id}
                className={`${styles.catBtn} ${category === c.slug ? styles.active : ''}`}
                onClick={() => setCategory(c.slug)}
              >{c.name}</button>
            ))}
          </div>
        )}

        {loading ? <Spinner /> : (
          <>
            {blogs.length === 0 ? (
              <p className={styles.empty}>No articles found.</p>
            ) : (
              <div className="grid-3">
                {blogs.map(b => <BlogCard key={b.id} blog={b} />)}
              </div>
            )}

            {/* Pagination */}
            {pages > 1 && (
              <div className={styles.pagination}>
                {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
                  <button key={p}
                    className={`${styles.pageBtn} ${p === page ? styles.current : ''}`}
                    onClick={() => setSearchParams({ page: p, ...(category && { category }) })}
                  >{p}</button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
