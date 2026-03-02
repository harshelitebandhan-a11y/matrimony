import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import SEOMeta from '../../components/SEOMeta/SEOMeta';
import BlogCard from '../../components/BlogCard/BlogCard';
import Spinner from '../../components/Spinner/Spinner';
import { api } from '../../services/api';
import styles from './SingleBlog.module.css';

export default function SingleBlog() {
  const { slug }    = useParams();
  const navigate    = useNavigate();
  const [blog, setBlog]     = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get(`/blogs/by-slug.php?slug=${slug}`)
      .then(r => setBlog(r.data))
      .catch(() => navigate('/404', { replace: true }))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <Spinner fullPage />;
  if (!blog)   return null;

  return (
    <>
      <SEOMeta
        title={blog.meta_title || blog.title}
        description={blog.meta_desc || blog.excerpt}
        keywords={blog.meta_keywords}
        ogImage={blog.featured_image}
      />
      <div className={`container ${styles.layout}`}>
        <article className={styles.article}>
          {blog.featured_image && (
            <img src={blog.featured_image} alt={blog.title} className={styles.hero} />
          )}
          <div className={styles.meta}>
            {blog.category_name && (
              <Link to={`/blog?category=${blog.category_slug}`} className={styles.category}>
                {blog.category_name}
              </Link>
            )}
            <span>{new Date(blog.published_at).toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' })}</span>
            <span>👁 {blog.views} views</span>
          </div>
          <h1 className={styles.title}>{blog.title}</h1>
          <div
            className={styles.content}
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />
        </article>

        {/* Related */}
        {blog.related?.length > 0 && (
          <aside className={styles.related}>
            <h3>Related Articles</h3>
            <div className={styles.relatedGrid}>
              {blog.related.map(r => <BlogCard key={r.id} blog={r} />)}
            </div>
          </aside>
        )}
      </div>
    </>
  );
}
