import { useState, useEffect } from 'react';
import { developer as devApi, profile as profileApi } from '../services/api';

export function DeveloperAnalyticsPage() {
  const [data, setData] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([devApi.analytics(), profileApi.get('current')])
      .then(([analytics, prof]) => {
        setData(analytics);
        setProfile(prof);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading"><div className="spinner"></div><p>Loading analytics...</p></div>;

  return (
    <div className="container">
      <div className="page-header">
        <h1>Your Skill Analytics</h1>
        <p>Comprehensive view of your technical skills and progress</p>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '1rem' }}>Profile</h3>
        <p><strong>Name:</strong> {data?.name || '—'}</p>
        {profile?.linkedin && (
          <p>
            <strong>LinkedIn:</strong> <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">{profile.linkedin}</a>
          </p>
        )}
        {profile?.leetcode && (
          <p>
            <strong>LeetCode:</strong> <a href={profile.leetcode} target="_blank" rel="noopener noreferrer">{profile.leetcode}</a>
          </p>
        )}
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '1rem' }}>Overall Skill Score</h3>
        <div className="score-bar">
          <div className="score-fill" style={{ width: `${data?.skillScore || 0}%` }} />
        </div>
        <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>
          {data?.skillScore || 0}%
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div className="card">
          <h3 style={{ marginBottom: '0.75rem' }}>Strengths</h3>
          <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-muted)' }}>
            {(data?.strengths || []).map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </div>
        <div className="card">
          <h3 style={{ marginBottom: '0.75rem' }}>Areas for Improvement</h3>
          <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-muted)' }}>
            {(data?.areasForImprovement || []).map((a, i) => <li key={i}>{a}</li>)}
          </ul>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '1rem' }}>Recent Tests</h3>
        {data?.recentTests?.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No recent test attempts.</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr><th>Score</th><th>Total</th><th>Percentage</th></tr>
              </thead>
              <tbody>
                {data.recentTests.map((t, i) => (
                  <tr key={i}>
                    <td>{t.score}</td>
                    <td>{t.total}</td>
                    <td>{t.percent}%</td>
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

export default DeveloperAnalyticsPage;
