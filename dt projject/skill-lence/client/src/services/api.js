const API_BASE = '/api';

async function request(path, options = {}) {
  const token = localStorage.getItem('skilllence_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });

  if (res.status === 401) {
    localStorage.removeItem('skilllence_token');
    localStorage.removeItem('skilllence_user');
    window.location.href = '/';
  }

  return res.json();
}

export const auth = {
  register: (data) => request('/register', { method: 'POST', body: JSON.stringify(data) }),
  login: (data) => request('/login', { method: 'POST', body: JSON.stringify(data) }),
};

export const quiz = {
  get: (id) => request(`/quiz?id=${id || 1}`),
  submit: (data) => request('/submit', { method: 'POST', body: JSON.stringify(data) }),
  create: (data) => request('/admin/quiz', { method: 'POST', body: JSON.stringify(data) }),
};

export const profile = {
  save: (data) => request('/profile', { method: 'POST', body: JSON.stringify(data) }),
  get: (userId) => request(`/profile/${userId}`),
};

export const student = {
  progress: () => request('/student/progress'),
};

export const developer = {
  analytics: () => request('/developer/analytics'),
};

export const recruiter = {
  dashboard: () => request('/recruiter/dashboard'),
  candidates: (search = '') => request(`/recruiter/candidates?search=${encodeURIComponent(search)}`),
  candidate: (userId) => request(`/recruiter/candidate/${userId}`),
};

export const ai = {
  generate: (data) => request('/ai-test/generate', { method: 'POST', body: JSON.stringify(data) }),
  submit: (data) => request('/ai-test/submit', { method: 'POST', body: JSON.stringify(data) }),
};

export const animations = () => request('/animations');
