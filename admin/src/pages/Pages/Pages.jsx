import React from "react";
import { useEffect, useState } from 'react';
import { adminApi } from '../../services/adminApi';

const EMPTY = { title:'', content:'', status:'published', meta_title:'', meta_desc:'', meta_keywords:'' };

export default function Pages() {
  const [pages, setPages]   = useState([]);
  const [form, setForm]     = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving]   = useState(false);
  const [error, setError]     = useState('');

  const load = () => adminApi.get('/pages/index.php').then(r => setPages(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const onChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const openEdit = (p) => {
    setEditId(p.id);
    setForm({ title:p.title, content:p.content||'', status:p.status,
              meta_title:p.meta_title||'', meta_desc:p.meta_desc||'', meta_keywords:p.meta_keywords||'' });
    setShowForm(true);
  };

  const onSave = async e => {
    e.preventDefault();
    if (!form.title) { setError('Title is required'); return; }
    setError(''); setSaving(true);
    try {
      if (editId) await adminApi.put(`/pages/index.php?id=${editId}`, form);
      else        await adminApi.post('/pages/index.php', form);
      setShowForm(false); setEditId(null); setForm(EMPTY); load();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  };

  const deletePage = async (id) => {
    if (!confirm('Delete this page?')) return;
    await adminApi.delete(`/pages/index.php?id=${id}`).catch(() => {});
    load();
  };

  return (
    <div>
      <div className="page-header">
        <h1>CMS Pages</h1>
        <button className="btn btn-primary" onClick={() => { setEditId(null); setForm(EMPTY); setShowForm(true); }}>+ New Page</button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {showForm && (
        <div className="card" style={{ padding:'1.5rem', marginBottom:'1.5rem' }}>
          <h2 style={{ marginBottom:'1.25rem' }}>{editId ? 'Edit' : 'Create'} Page</h2>
          <form onSubmit={onSave}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0 1.5rem' }}>
              <div style={{ gridColumn:'1/-1' }}><div className="form-group"><label>Title *</label><input name="title" className="form-control" value={form.title} onChange={onChange} required /></div></div>
              <div className="form-group"><label>Status</label><select name="status" className="form-control" value={form.status} onChange={onChange}><option value="published">Published</option><option value="draft">Draft</option></select></div>
              <div className="form-group"><label>Meta Title</label><input name="meta_title" className="form-control" value={form.meta_title} onChange={onChange} /></div>
              <div style={{ gridColumn:'1/-1' }}><div className="form-group"><label>Content (HTML)</label><textarea name="content" className="form-control" value={form.content} onChange={onChange} rows={10} /></div></div>
              <div style={{ gridColumn:'1/-1' }}><div className="form-group"><label>Meta Description</label><textarea name="meta_desc" className="form-control" value={form.meta_desc} onChange={onChange} rows={2} /></div></div>
              <div style={{ gridColumn:'1/-1' }}><div className="form-group"><label>Meta Keywords</label><input name="meta_keywords" className="form-control" value={form.meta_keywords} onChange={onChange} /></div></div>
            </div>
            <div style={{ display:'flex', gap:'0.75rem', paddingTop:'1rem', borderTop:'1px solid var(--border)' }}>
              <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : editId ? 'Update' : 'Create'}</button>
              <button type="button" className="btn btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="card" style={{ overflow:'hidden' }}>
        <table>
          <thead><tr><th>Title</th><th>Slug</th><th>Status</th><th>Updated</th><th>Actions</th></tr></thead>
          <tbody>
            {pages.map(p => (
              <tr key={p.id}>
                <td><strong>{p.title}</strong></td>
                <td><code style={{ fontSize:'0.8rem' }}>{p.slug}</code></td>
                <td><span className={`badge ${p.status === 'published' ? 'badge-success' : 'badge-warning'}`}>{p.status}</span></td>
                <td>{new Date(p.updated_at || p.created_at).toLocaleDateString('en-IN')}</td>
                <td style={{ display:'flex', gap:'0.4rem' }}>
                  <button className="btn btn-ghost btn-sm" onClick={() => openEdit(p)}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => deletePage(p.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
