import { Link } from 'react-router-dom';
import styles from './BlogCard.module.css';

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function BlogCard({ blog }) {
  return (
    <article className={`card ${styles.card}`}>
      {blog.featured_image && (
        <Link to={`/blog/${blog.slug}`}>
          <img src={blog.featured_image} alt={blog.title} className={styles.img} />
        </Link>
      )}
      <div className={styles.body}>
        {blog.category_name && (
          <span className={styles.category}>{blog.category_name}</span>
        )}
        <h3 className={styles.title}>
          <Link to={`/blog/${blog.slug}`}>{blog.title}</Link>
        </h3>
        {blog.excerpt && <p className={styles.excerpt}>{blog.excerpt}</p>}
        <div className={styles.meta}>
          <span>{formatDate(blog.published_at)}</span>
          {blog.views != null && <span>👁 {blog.views}</span>}
        </div>
      </div>
    </article>
  );
}
