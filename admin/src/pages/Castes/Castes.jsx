import React from "react";
import { useEffect, useState } from 'react';
import { adminApi } from '../../services/adminApi';

const EMPTY = { name:'', religion:'', description:'', banner_image:'', meta_title:'', meta_desc:'', meta_keywords:'' };

export default function Castes() {
  const [castes, setCastes] = useState([]);
  const [form, setForm]     = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving]   = useState(false);
  const [error, setError]     = useState('');

  const load = () => {
    adminApi.get('/castes/index.php').then(r => setCastes(r.data)).catch(() => {});
  };
  useEffect(() => { load(); }, []);

  const onChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const openEdit = (c) => {
    setEditId(c.id);
    setForm({ name:c.name, religion:c.religion||'', description:c.description||'',
              banner_image:c.banner_image||'', meta_title:c.meta_title||'',
              meta_desc:c.meta_desc||'', meta_keywords:c.meta_keywords||'' });
    setShowForm(true);
  };

  const onSave = async e => {
    e.preventDefault();
    if (!form.name) { setError('Name is required'); return; }
    setError(''); setSaving(true);
    try {
      if (editId) await adminApi.put(`/castes/index.php?id=${editId}`, form);
      else        await adminApi.post('/castes/index.php', form);
      setShowForm(false); setEditId(null); setForm(EMPTY); load();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  };

  const deleteCaste = async (id) => {
    if (!confirm('Delete this caste?')) return;
    await adminApi.delete(`/castes/index.php?id=${id}`).catch(() => {});
    load();
  };

  return (
    <div>
      <div className="page-header">
        <h1>Castes ({castes.length})</h1>
        <button className="btn btn-primary" onClick={() => { setEditId(null); setForm(EMPTY); setShowForm(true); }}>+ Add Caste</button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {showForm && (
        <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>{editId ? 'Edit' : 'Add'} Caste</h2>
          <form onSubmit={onSave}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0 1.5rem' }}>
              <div className="form-group"><label>Name *</label><input name="name" className="form-control" value={form.name} onChange={onChange} required /></div>
              <div className="form-group"><label>Religion</label><input name="religion" className="form-control" value={form.religion} onChange={onChange} placeholder="Hindu / Muslim / Christian..." /></div>
              <div style={{ gridColumn:'1/-1' }}><div className="form-group"><label>Description</label><textarea name="description" className="form-control" value={form.description} onChange={onChange} rows={2} /></div></div>
              <div style={{ gridColumn:'1/-1' }}><div className="form-group"><label>Banner Image URL</label><input name="banner_image" className="form-control" value={form.banner_image} onChange={onChange} /></div></div>
              <div className="form-group"><label>Meta Title</label><input name="meta_title" className="form-control" value={form.meta_title} onChange={onChange} /></div>
              <div className="form-group"><label>Meta Keywords</label><input name="meta_keywords" className="form-control" value={form.meta_keywords} onChange={onChange} /></div>
              <div style={{ gridColumn:'1/-1' }}><div className="form-group"><label>Meta Description</label><textarea name="meta_desc" className="form-control" value={form.meta_desc} onChange={onChange} rows={2} /></div></div>
            </div>
            <div style={{ display:'flex', gap:'0.75rem', paddingTop:'1rem', borderTop:'1px solid var(--border)' }}>
              <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : editId ? 'Update' : 'Create'}</button>
              <button type="button" className="btn btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="card" style={{ overflow:'hidden' }}>
        <div style={{ overflowX:'auto' }}>
          <table>
            <thead><tr><th>Name</th><th>Religion</th><th>Slug</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {castes.map(c => (
                <tr key={c.id}>
                  <td><strong>{c.name}</strong></td>
                  <td>{c.religion || '—'}</td>
                  <td><code style={{ fontSize:'0.8rem' }}>{c.slug}</code></td>
                  <td><span className={`badge ${c.is_active ? 'badge-success' : 'badge-danger'}`}>{c.is_active ? 'Active' : 'Inactive'}</span></td>
                  <td style={{ display:'flex', gap:'0.4rem' }}>
                    <button className="btn btn-ghost btn-sm" onClick={() => openEdit(c)}>Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={() => deleteCaste(c.id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {castes.length === 0 && <tr><td colSpan={5} style={{ textAlign:'center', padding:'2rem', color:'var(--text-light)' }}>No castes added yet</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
