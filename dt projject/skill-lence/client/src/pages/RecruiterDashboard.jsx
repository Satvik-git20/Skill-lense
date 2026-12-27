import { useState, useEffect } from 'react';
import { recruiter as recApi } from '../services/api';

export function RecruiterDashboardPage() {
  const [dashboard, setDashboard] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([recApi.dashboard(), recApi.candidates(search)]).then(([dash, cands]) => {
      setDashboard(dash);
      setCandidates(cands);
    }).finally(() => setLoading(false));
  }, [search]);

  if (loading) return <div className="loading"><div className="spinner"></div><p>Loading dashboard...</p></div>;

  return (
    <div className="container">
      <div className="page-header">
        <h1>Candidate Search</h1>
        <p>Find and evaluate developer talent across the platform</p>
      </div>

      <div className="stat-grid">
        <div className="stat-card">
          <span className="stat-label">Total Developers</span>
          <span className="stat-value">{dashboard?.totalDevelopers || 0}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total Students</span>
          <span className="stat-value">{dashboard?.totalStudents || 0}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Platform Avg. Score</span>
          <span className="stat-value">{dashboard?.avgSkillScore || 0}%</span>
        </div>
      </div>

      <div className="card">
        <div className="form-row" style={{ marginBottom: '1rem' }}>
          <div className="form-group">
            <label>Search developers</label>
            <input
              type="text"
              placeholder="Search by name, email, LinkedIn, or LeetCode..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>LinkedIn</th>
                <th>LeetCode</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {candidates.length === 0 ? (
                <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No candidates found.</td></tr>
              ) : (
                candidates.map((c) => (
                  <tr key={c.id}>
                    <td>{c.name || c.email}</td>
                    <td>{c.email}</td>
                    <td>{c.linkedin ? <a href={c.linkedin} target="_blank" rel="noopener noreferrer">View</a> : '—'}</td>
                    <td>{c.leetcode ? <a href={c.leetcode} target="_blank" rel="noopener noreferrer">View</a> : '—'}</td>
                    <td>
                      <button
                        className="btn-outline"
                        onClick={() => { /* view candidate detail */ }}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default RecruiterDashboardPage;
