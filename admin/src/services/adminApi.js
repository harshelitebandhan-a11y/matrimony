const BASE = 'https://sangamvivah.in/backend/api'
'http://localhost/matrimony-fullstack (3)/backend/api';

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('admin_token');

  console.log('Token:', token); // debug - remove later
  console.log('Calling:', BASE + endpoint);

  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const res  = await fetch(`${BASE}${endpoint}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

export const adminApi = {
  get:    (url)       => request(url),
  post:   (url, body) => request(url, { method: 'POST',   body: JSON.stringify(body) }),
  put:    (url, body) => request(url, { method: 'PUT',    body: JSON.stringify(body) }),
  delete: (url)       => request(url, { method: 'DELETE' }),

  upload: (url, formData) => {
    const token = localStorage.getItem('admin_token');
    return fetch(`${BASE}${url}`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData,
    }).then(r => r.json());
  },
};