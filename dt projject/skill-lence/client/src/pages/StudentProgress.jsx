import { useState, useEffect } from 'react';
import { student as studentApi } from '../services/api';

export function StudentProgressPage() {
  const [data, setData] = useState({ stats: null, results: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentApi.progress().then(setData).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading"><div className="spinner"></div><p>Loading progress...</p></div>;

  return (
    <div className="container">
      <div className="page-header">
        <h1>Your Learning Progress</h1>
        <p>Track your quiz history and skill development</p>
      </div>

      <div className="stat-grid">
        <div className="stat-card">
          <span className="stat-label">Tests Taken</span>
          <span className="stat-value">{data.stats?.totalAttempts || 0}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Average Score</span>
          <span className="stat-value">{data.stats?.avgScore || 0}%</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Best Score</span>
          <span className="stat-value">{data.stats?.highestScore || 0}%</span>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Quiz Results</h3>
        </div>
        {data.results.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No quiz results yet. Take a quiz to get started!</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Quiz</th>
                  <th>Score</th>
                  <th>Percentage</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {data.results.map((r) => (
                  <tr key={r.id}>
                    <td>Quiz #{r.quizId}</td>
                    <td>{r.score} / {r.total}</td>
                    <td>{r.percent}%</td>
                    <td>{new Date(r.createdAt).toLocaleDateString()}</td>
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

export default StudentProgressPage;
