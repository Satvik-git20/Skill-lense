import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { animations as fetchAnimations } from '../services/api';
import { Lottie } from 'lottie-react';

export function DashboardPage() {
  const [animations, setAnimations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnimations().then(setAnimations).finally(() => setLoading(false));
  }, []);

  const stats = [
    { label: 'Total Users', value: '1,234', icon: '👥' },
    { label: 'Quizzes Taken', value: '5,678', icon: '📝' },
    { label: 'Avg. Score', value: '78%', icon: '📊' },
    { label: 'Active Developers', value: '890', icon: '💻' },
  ];

  const quickLinks = [
    { to: '/quiz', label: 'Take a Quiz', icon: '📝', desc: 'Test your skills with our coding quizzes' },
    { to: '/ai-tests', label: 'AI Coding Tests', icon: '🤖', desc: 'Practice with AI-generated coding challenges' },
    { to: '/student-progress', label: 'My Progress', icon: '📈', desc: 'Track your learning journey' },
    { to: '/developer-analytics', label: 'Developer Analytics', icon: '📊', desc: 'View your skill analytics' },
  ];

  return (
    <div className="container">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Overview of your skill tracking and platform activity</p>
      </div>

      <div className="stat-grid">
        {stats.map((s) => (
          <div key={s.label} className="stat-card">
            <span className="stat-label">{s.label}</span>
            <span className="stat-value">{s.value}</span>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem', alignItems: 'start' }}>
        <div>
          <h2 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Quick Actions</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
            {quickLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                style={{
                  display: 'block',
                  background: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  padding: '1rem',
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--primary)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; }}
              >
                <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{link.icon}</div>
                <div style={{ fontWeight: 600, color: 'var(--text)' }}>{link.label}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{link.desc}</div>
              </Link>
            ))}
          </div>
        </div>

        <div className="card" style={{ height: 'fit-content' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Platform Animation</h3>
          {!loading && animations.length > 0 ? (
            <Lottie
              animationData={{}}
              src={animations[0].url}
              loop
              style={{ height: 200, width: 200, margin: '0 auto' }}
            />
          ) : (
            <div className="loading" style={{ height: 'auto', padding: '2rem' }}>
              <p>Loading animation...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
