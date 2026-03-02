import React from "react";
import { useEffect, useState } from 'react';
import { adminApi } from '../../services/adminApi';

export default function Enquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading]     = useState(true);
  const [filter, setFilter]       = useState('new');

  const load = () => {
    setLoading(true);
    adminApi.get(`/enquiries/index.php?status=${filter}`)
      .then(r => setEnquiries(r.data.enquiries))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [filter]);

  const updateStatus = async (id, status) => {
    await adminApi.put(`/enquiries/index.php?id=${id}`, { status });
    load();
  };

  const deleteEnquiry = async (id) => {
    if (!confirm('Delete this enquiry?')) return;
    await adminApi.delete(`/enquiries/index.php?id=${id}`);
    load();
  };

  return (
    <div>
      <div className="page-header">
        <h1>Enquiries</h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {['new', 'resolved', 'spam'].map(s => (
            <button key={s} className={`btn ${filter === s ? 'btn-primary' : 'btn-ghost'} btn-sm`}
              onClick={() => setFilter(s)} style={{ textTransform: 'capitalize' }}>
              {s}
            </button>
          ))}
          <button className={`btn ${filter === '' ? 'btn-primary' : 'btn-ghost'} btn-sm`}
            onClick={() => setFilter('')}>All</button>
        </div>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        {loading ? <p style={{ padding: '1rem' }}>Loading...</p> : (
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr><th>Name</th><th>Email</th><th>Subject</th><th>Message</th><th>Status</th><th>Date</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {enquiries.map(e => (
                  <tr key={e.id}>
                    <td>{e.name}</td>
                    <td>{e.email}</td>
                    <td>{e.subject || '—'}</td>
                    <td style={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {e.message}
                    </td>
                    <td>
                      <span className={`badge ${e.status === 'new' ? 'badge-info' : e.status === 'resolved' ? 'badge-success' : 'badge-danger'}`}>
                        {e.status}
                      </span>
                    </td>
                    <td>{new Date(e.created_at).toLocaleDateString('en-IN')}</td>
                    <td style={{ display: 'flex', gap: '0.4rem' }}>
                      {e.status !== 'resolved' && (
                        <button className="btn btn-ghost btn-sm" onClick={() => updateStatus(e.id, 'resolved')}>
                          Resolve
                        </button>
                      )}
                      <button className="btn btn-ghost btn-sm" onClick={() => updateStatus(e.id, 'spam')}>
                        Spam
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => deleteEnquiry(e.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {enquiries.length === 0 && (
                  <tr><td colSpan={7} style={{ textAlign:'center', padding:'2rem', color:'var(--text-light)' }}>No enquiries found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
