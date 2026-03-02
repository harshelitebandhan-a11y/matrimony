import React from "react";
import { useEffect, useState } from 'react';
import { adminApi } from '../../services/adminApi';

export default function Categories() {
  const [cats, setCats]     = useState([]);
  const [name, setName]     = useState('');
  const [desc, setDesc]     = useState('');
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError]   = useState('');

  const load = () => adminApi.get('/categories/index.php').then(r => setCats(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const openEdit = (c) => { setEditId(c.id); setName(c.name); setDesc(c.description || ''); };
  const cancel   = () => { setEditId(null); setName(''); setDesc(''); };

  const onSave = async e => {
    e.preventDefault();
    if (!name.trim()) { setError('Name is required'); return; }
    setError(''); setSaving(true);
    try {
      if (editId) await adminApi.put(`/categories/index.php?id=${editId}`, { name, description: desc });
      else        await adminApi.post('/categories/index.php', { name, description: desc });
      cancel(); load();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  };

  const deletecat = async (id) => {
    if (!confirm('Delete this category?')) return;
    await adminApi.delete(`/categories/index.php?id=${id}`).catch(() => {});
    load();
  };

  return (
    <div>
      <div className="page-header"><h1>Blog Categories</h1></div>
      {error && <div className="alert alert-error">{error}</div>}

      <div style={{ display:'grid', gridTemplateColumns:'350px 1fr', gap:'2rem', alignItems:'start' }}>
        <div className="card" style={{ padding:'1.5rem' }}>
          <h3 style={{ marginBottom:'1.25rem' }}>{editId ? 'Edit Category' : 'Add Category'}</h3>
          <form onSubmit={onSave}>
            <div className="form-group"><label>Name *</label>
              <input className="form-control" value={name} onChange={e => setName(e.target.value)} required />
            </div>
            <div className="form-group"><label>Description</label>
              <textarea className="form-control" value={desc} onChange={e => setDesc(e.target.value)} rows={3} />
            </div>
            <div style={{ display:'flex', gap:'0.5rem' }}>
              <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : editId ? 'Update' : 'Add'}</button>
              {editId && <button type="button" className="btn btn-ghost" onClick={cancel}>Cancel</button>}
            </div>
          </form>
        </div>

        <div className="card" style={{ overflow:'hidden' }}>
          <table>
            <thead><tr><th>Name</th><th>Blogs</th><th>Actions</th></tr></thead>
            <tbody>
              {cats.map(c => (
                <tr key={c.id}>
                  <td><strong>{c.name}</strong><br /><code style={{ fontSize:'0.75rem', color:'var(--text-light)' }}>{c.slug}</code></td>
                  <td>{c.blog_count}</td>
                  <td style={{ display:'flex', gap:'0.4rem' }}>
                    <button className="btn btn-ghost btn-sm" onClick={() => openEdit(c)}>Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={() => deletecat(c.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
