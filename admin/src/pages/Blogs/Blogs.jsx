import React, { useEffect, useRef, useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { adminApi } from '../../services/adminApi';
import styles from './Blogs.module.css';

const API = 'https://sangamvivah.in/backend/api';

const EMPTY_FORM = {
  title: '', excerpt: '', content: '', category_id: '',
  featured_image: '', status: 'draft', slug: '',
  meta_title: '', meta_desc: '', meta_keywords: ''
};

export default function Blogs() {
  const [blogs,      setBlogs]      = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [showForm,   setShowForm]   = useState(false);
  const [showPreview,setShowPreview]= useState(false);
  const [form,       setForm]       = useState(EMPTY_FORM);
  const [editId,     setEditId]     = useState(null);
  const [saving,     setSaving]     = useState(false);
  const [error,      setError]      = useState('');
  const [search,     setSearch]     = useState('');
  const [filterCat,  setFilterCat]  = useState('');
  const [filterStatus,setFilterStatus]=useState('');
  const [uploading,  setUploading]  = useState(false);
  const editorRef = useRef(null);

  const load = () => {
    setLoading(true);
    Promise.all([
      adminApi.get('/blogs/index.php?limit=200'),
      adminApi.get('/categories/index.php'),
    ]).then(([b, c]) => {
      setBlogs(b.data.blogs || []);
      setCategories(c.data || []);
    }).catch(e => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const onChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const openCreate = () => {
    setEditId(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
    setShowPreview(false);
  };

  const openEdit = (b) => {
    setEditId(b.id);
    setForm({
      title:         b.title,
      excerpt:       b.excerpt        || '',
      content:       b.content        || '',
      category_id:   b.category_id   || '',
      featured_image:b.featured_image || '',
      status:        b.status,
      slug:          b.slug           || '',
      meta_title:    b.meta_title     || '',
      meta_desc:     b.meta_desc      || '',
      meta_keywords: b.meta_keywords  || '',
    });
    setShowForm(true);
    setShowPreview(false);
  };

  // Auto generate slug from title
  const handleTitleChange = (e) => {
    const title = e.target.value;
    const slug  = title.toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
    setForm(p => ({ ...p, title, slug }));
  };

  // Image upload handler for featured image
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('image', file);
      const token = localStorage.getItem('admin_token');
      const res   = await fetch(`${API}/upload/image.php?folder=blogs`, {
        method:  'POST',
        headers: { Authorization: `Bearer ${token}` },
        body:    fd,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      setForm(p => ({ ...p, featured_image: data.data.url }));
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

 const onSave = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!form.title || !form.content) {
      setError('Title and content are required');
      return;
    }
    setError(''); setSaving(true);
    try {
      const payload = { ...form };
      if (editId) await adminApi.put(`/blogs/single.php?id=${editId}`, payload);
      else        await adminApi.post('/blogs/index.php', payload);
      setShowForm(false);
      setShowPreview(false);
      load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const deleteBlog = async (id) => {
    if (!confirm('Delete this blog permanently?')) return;
    await adminApi.delete(`/blogs/single.php?id=${id}`).catch(() => {});
    load();
  };

  const toggleStatus = async (b) => {
    const status = b.status === 'published' ? 'draft' : 'published';
    await adminApi.put(`/blogs/single.php?id=${b.id}`, { status }).catch(() => {});
    load();
  };

  // Filtered blogs
  const filtered = blogs.filter(b => {
    const matchSearch = b.title.toLowerCase().includes(search.toLowerCase());
    const matchCat    = filterCat    ? String(b.category_id) === filterCat : true;
    const matchStatus = filterStatus ? b.status === filterStatus            : true;
    return matchSearch && matchCat && matchStatus;
  });

  // Word count and reading time
  const wordCount   = form.content.replace(/<[^>]+>/g, '').split(/\s+/).filter(Boolean).length;
  const readingTime = Math.max(1, Math.round(wordCount / 200));

  // ── PREVIEW ──
  if (showPreview) return (
    <div>
      <div className="page-header">
        <h1>Preview: {form.title}</h1>
        <div style={{ display:'flex', gap:'0.5rem' }}>
          <button className="btn btn-ghost" onClick={() => setShowPreview(false)}>← Back to Editor</button>
          <button className="btn btn-primary" onClick={onSave} disabled={saving}>
            {saving ? 'Saving...' : editId ? 'Update Blog' : 'Publish Blog'}
          </button>
        </div>
      </div>
      <div className="card" style={{ padding:'2rem', maxWidth:800, margin:'0 auto' }}>
        {form.featured_image && (
          <img src={form.featured_image} alt={form.title}
            style={{ width:'100%', height:300, objectFit:'cover', borderRadius:8, marginBottom:'1.5rem' }}
          />
        )}
        <h1 style={{ fontSize:'2rem', marginBottom:'0.5rem' }}>{form.title}</h1>
        {form.excerpt && <p style={{ color:'#888', fontSize:'1.05rem', marginBottom:'1.5rem', fontStyle:'italic' }}>{form.excerpt}</p>}
        <div style={{ color:'#888', fontSize:'0.85rem', marginBottom:'1.5rem' }}>
          📖 {readingTime} min read · {wordCount} words
        </div>
        <div
          style={{ lineHeight:1.8, fontSize:'1rem' }}
          dangerouslySetInnerHTML={{ __html: form.content }}
        />
      </div>
    </div>
  );

  // ── FORM ──
  if (showForm) return (
    <div>
      <div className="page-header">
        <h1>{editId ? 'Edit Blog' : 'Create Blog'}</h1>
        <div style={{ display:'flex', gap:'0.5rem', alignItems:'center' }}>
          <span style={{ fontSize:'0.8rem', color:'#888' }}>
            {wordCount} words · {readingTime} min read
          </span>
          <button
            className="btn btn-ghost"
            onClick={() => {
              if (editorRef.current) {
                setForm(p => ({ ...p, content: editorRef.current.getContent() }));
              }
              setShowPreview(true);
            }}
          >
            👁 Preview
          </button>
          <button className="btn btn-ghost" onClick={() => setShowForm(false)}>✕ Cancel</button>
          <button className="btn btn-primary" onClick={onSave} disabled={saving}>
            {saving ? 'Saving...' : editId ? 'Update' : 'Publish'}
          </button>
        </div>
      </div>

      {error && <div className="alert alert-error" style={{ marginBottom:'1rem' }}>{error}</div>}

      <div className={styles.editorLayout}>

        {/* Main Editor */}
        <div className={styles.editorMain}>

          {/* Title */}
          <div className="card" style={{ padding:'1.25rem', marginBottom:'1rem' }}>
            <input
              name="title"
              className={styles.titleInput}
              value={form.title}
              onChange={handleTitleChange}
              placeholder="Blog title..."
              required
            />
            <div style={{ fontSize:'0.8rem', color:'#aaa', marginTop:'0.4rem' }}>
              Slug: <code>{form.slug || 'auto-generated'}</code>
            </div>
          </div>

          {/* Rich Text Editor */}
          <div className="card" style={{ padding:'1.25rem', marginBottom:'1rem' }}>
            <label style={{ fontSize:'0.85rem', fontWeight:600, color:'#444', marginBottom:'0.5rem', display:'block' }}>
              Content *
            </label>
           <ReactQuill
  theme="snow"
  value={form.content}
  onChange={(content) => setForm(p => ({ ...p, content }))}
  style={{ height: 400, marginBottom: '3rem' }}
  modules={{
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ color: [] }, { background: [] }],
      [{ list: 'ordered' }, { list: 'bullet' }],
      [{ align: [] }],
      ['link', 'image'],
      ['blockquote', 'code-block'],
      ['clean'],
    ],
  }}
/>
          </div>

          {/* Excerpt */}
          <div className="card" style={{ padding:'1.25rem', marginBottom:'1rem' }}>
            <label style={{ fontSize:'0.85rem', fontWeight:600, color:'#444', marginBottom:'0.5rem', display:'block' }}>
              Excerpt (short summary shown in blog list)
            </label>
            <textarea
              name="excerpt"
              className="form-control"
              value={form.excerpt}
              onChange={onChange}
              rows={3}
              placeholder="Write a short summary..."
            />
          </div>

          {/* SEO */}
          <div className="card" style={{ padding:'1.25rem' }}>
            <h3 style={{ fontSize:'0.95rem', marginBottom:'1rem', color:'#444' }}>🔍 SEO Settings</h3>
            <div className="form-group">
              <label>Meta Title</label>
              <input name="meta_title" className="form-control" value={form.meta_title} onChange={onChange} placeholder={form.title} />
            </div>
            <div className="form-group">
              <label>Meta Description</label>
              <textarea name="meta_desc" className="form-control" value={form.meta_desc} onChange={onChange} rows={2} placeholder={form.excerpt} />
              <small style={{ color: form.meta_desc.length > 160 ? 'red' : '#888' }}>
                {form.meta_desc.length}/160 characters
              </small>
            </div>
            <div className="form-group">
              <label>Meta Keywords</label>
              <input name="meta_keywords" className="form-control" value={form.meta_keywords} onChange={onChange} placeholder="keyword1, keyword2, keyword3" />
            </div>
          </div>

        </div>

        {/* Sidebar */}
        <div className={styles.editorSidebar}>

          {/* Publish */}
          <div className="card" style={{ padding:'1.25rem', marginBottom:'1rem' }}>
            <h3 style={{ fontSize:'0.9rem', marginBottom:'1rem' }}>📋 Publish Settings</h3>
            <div className="form-group">
              <label>Status</label>
              <select name="status" className="form-control" value={form.status} onChange={onChange}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
            <div className="form-group">
              <label>Category</label>
              <select name="category_id" className="form-control" value={form.category_id} onChange={onChange}>
                <option value="">No category</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Custom Slug</label>
              <input
                name="slug"
                className="form-control"
                value={form.slug}
                onChange={onChange}
                placeholder="auto-from-title"
              />
            </div>
          </div>

          {/* Featured Image */}
          <div className="card" style={{ padding:'1.25rem', marginBottom:'1rem' }}>
            <h3 style={{ fontSize:'0.9rem', marginBottom:'1rem' }}>🖼 Featured Image</h3>

            {form.featured_image && (
              <div style={{ marginBottom:'0.75rem', position:'relative' }}>
                <img
                  src={form.featured_image}
                  alt="featured"
                  style={{ width:'100%', height:160, objectFit:'cover', borderRadius:6 }}
                />
                <button
                  onClick={() => setForm(p => ({ ...p, featured_image: '' }))}
                  style={{ position:'absolute', top:6, right:6, background:'rgba(0,0,0,0.5)', color:'#fff', border:'none', borderRadius:'50%', width:24, height:24, cursor:'pointer', fontSize:12 }}
                >✕</button>
              </div>
            )}

            <label className={styles.uploadLabel}>
              {uploading ? '⏳ Uploading...' : '📤 Upload Image'}
              <input
                type="file"
                accept="image/*"
                style={{ display:'none' }}
                onChange={handleImageUpload}
                disabled={uploading}
              />
            </label>

            <div style={{ margin:'0.5rem 0', textAlign:'center', fontSize:'0.8rem', color:'#aaa' }}>or</div>

            <input
              name="featured_image"
              className="form-control"
              value={form.featured_image}
              onChange={onChange}
              placeholder="Paste image URL..."
            />
          </div>

        </div>
      </div>
    </div>
  );

  // ── BLOG LIST ──
  return (
    <div>
      <div className="page-header">
        <h1>Blogs ({filtered.length})</h1>
        <button className="btn btn-primary" onClick={openCreate}>+ New Blog</button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {/* Search & Filter */}
      <div className={styles.toolbar}>
        <input
          className={styles.searchInput}
          placeholder="🔍 Search blogs..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select
          className={styles.filterSelect}
          value={filterCat}
          onChange={e => setFilterCat(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map(c => <option key={c.id} value={String(c.id)}>{c.name}</option>)}
        </select>
        <select
          className={styles.filterSelect}
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </select>
      </div>

      <div className="card" style={{ overflow:'hidden' }}>
        {loading ? (
          <p style={{ padding:'2rem', textAlign:'center', color:'#888' }}>Loading...</p>
        ) : filtered.length === 0 ? (
          <p style={{ padding:'2rem', textAlign:'center', color:'#888' }}>No blogs found</p>
        ) : (
          <div style={{ overflowX:'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Views</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(b => (
                  <tr key={b.id}>
                    <td>
                      <div style={{ display:'flex', alignItems:'center', gap:'0.75rem' }}>
                        {b.featured_image && (
                          <img src={b.featured_image} alt={b.title}
                            style={{ width:40, height:40, objectFit:'cover', borderRadius:4, flexShrink:0 }}
                          />
                        )}
                        <div>
                          <div style={{ fontWeight:600, fontSize:'0.875rem' }}>{b.title}</div>
                          {b.excerpt && <div style={{ fontSize:'0.78rem', color:'#888', marginTop:2 }}>{b.excerpt.slice(0,60)}...</div>}
                        </div>
                      </div>
                    </td>
                    <td>{b.category_name || '—'}</td>
                    <td>
                      <span className={`badge ${b.status === 'published' ? 'badge-success' : 'badge-warning'}`}>
                        {b.status}
                      </span>
                    </td>
                    <td>{b.views || 0}</td>
                    <td>{b.published_at ? new Date(b.published_at).toLocaleDateString('en-IN') : '—'}</td>
                    <td>
                      <div style={{ display:'flex', gap:'0.4rem' }}>
                        <button className="btn btn-ghost btn-sm" onClick={() => openEdit(b)}>Edit</button>
                        <button className="btn btn-ghost btn-sm" onClick={() => toggleStatus(b)}>
                          {b.status === 'published' ? 'Unpublish' : 'Publish'}
                        </button>
                        <button className="btn btn-danger btn-sm" onClick={() => deleteBlog(b.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}