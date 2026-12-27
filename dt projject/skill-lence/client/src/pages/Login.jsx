import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { auth as authApi } from '../services/api';
import { Mail, Lock, User, Link as LinkIcon } from 'lucide-react';

export function LoginPage() {
  const [tab, setTab] = useState('login');
  const [form, setForm] = useState({
    email: '',
    password: '',
    name: '',
    role: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (tab === 'login') {
        const data = await authApi.login({ email: form.email, password: form.password });
        login(data.token, { id: data.id, email: form.email, name: data.name, role: data.role });
        navigate('/dashboard');
      } else {
        const data = await authApi.register({
          name: form.name,
          email: form.email,
          password: form.password,
          role: form.role,
        });
        login(data.token, { id: data.id, email: form.email, name: form.name, role: form.role });
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.error || 'An error occurred');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Welcome to Skill lence</h1>
        <p>Unified skill aggregation for students, developers, and recruiters</p>
      </div>

      <div style={{ maxWidth: 450, margin: '0 auto' }}>
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <button
            className={`btn-outline ${tab === 'login' ? 'btn-primary' : ''}`}
            onClick={() => setTab('login')}
            style={{ flex: 1 }}
          >
            Login
          </button>
          <button
            className={`btn-outline ${tab === 'signup' ? 'btn-primary' : ''}`}
            onClick={() => setTab('signup')}
            style={{ flex: 1 }}
          >
            Sign Up
          </button>
        </div>

        <form className="card" onSubmit={handleSubmit}>
          {tab === 'login' && (
            <>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                />
              </div>
            </>
          )}
          {tab === 'signup' && (
            <>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>I am a</label>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  required
                >
                  <option value="">-- Select --</option>
                  <option value="student">Student</option>
                  <option value="developer">Developer</option>
                  <option value="recruiter">Recruiter</option>
                </select>
              </div>
            </>
          )}
          {error && <div className="error">{error}</div>}
          <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Processing...' : tab === 'login' ? 'Login' : 'Sign Up'}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', textAlign: 'center', padding: '1rem', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
          <p style={{ marginBottom: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            Or continue with LinkedIn:
          </p>
          <a href="/auth/linkedin" className="btn-primary" style={{ width: '100%', display: 'block', textAlign: 'center', textDecoration: 'none' }}>
            <LinkIcon size={18} style={{ marginRight: '0.5rem' }} /> Login with LinkedIn
          </a>
        </div>

        <div style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)', textAlign: 'center' }}>
          Demo: alice@skilllence.local / test123 (student)<br />
          Demo: carol@skilllence.local / test123 (developer)<br />
          Demo: eve@skilllence.local / test123 (recruiter)
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
