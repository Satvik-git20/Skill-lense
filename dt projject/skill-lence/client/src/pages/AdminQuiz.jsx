import { useState } from 'react';
import { quiz as quizApi } from '../services/api';

export function AdminQuizPage() {
  const [title, setTitle] = useState('');
  const [questions, setQuestions] = useState([{ text: '', choices: ['', '', '', ''], correctIndex: 0 }]);
  [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = {
        title,
        questions: questions.map((q) => ({
          text: q.text,
          choices: q.choices,
          correctIndex: parseInt(q.correctIndex, 10),
        })),
      };
      const res = await quizApi.create(payload);
      setResult({ ok: true, quizId: res.quizId });
    } catch (err) {
      setError(err.error || 'Failed to create quiz');
    } finally {
      setLoading(false);
    }
  }

  function addQuestion() {
    setQuestions([...questions, { text: '', choices: ['', '', '', ''], correctIndex: 0 }]);
  }

  function removeQuestion(idx) {
    setQuestions(questions.filter((_, i) => i !== idx));
  }

  function updateQuestion(idx, field, value) {
    setQuestions(questions.map((q, i) => i === idx ? { ...q, [field]: value } : q));
  }

  function updateChoice(qIdx, cIdx, value) {
    setQuestions(questions.map((q, i) => {
      if (i !== qIdx) return q;
      const choices = [...q.choices];
      choices[cIdx] = value;
      return { ...q, choices };
    }));
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Create Quiz</h1>
        <p>Build custom skill assessments for your platform</p>
      </div>

      <form className="card" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Quiz Title</label>
          <input
            type="text"
            placeholder="e.g. JavaScript Fundamentals"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <h3 style={{ marginBottom: '1rem', fontSize: '1rem', color: 'var(--text-muted)' }}>Questions</h3>
        {questions.map((q, qIdx) => (
          <div key={qIdx} style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1rem', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <label style={{ marginBottom: 0 }}>Question {qIdx + 1}</label>
              <button type="button" onClick={() => removeQuestion(qIdx)} className="btn-danger" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>
                Remove
              </button>
            </div>
            <div className="form-group">
              <label>Question Text</label>
              <input
                value={q.text}
                onChange={(e) => updateQuestion(qIdx, 'text', e.target.value)}
                placeholder="Enter question text"
                required
              />
            </div>
            <div style={{ marginBottom: '0.75rem' }}>
              <label style={{ display: 'block', marginBottom: '0.25rem' }}>Choices</label>
              {q.choices.map((c, cIdx) => (
                <div key={cIdx} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.25rem' }}>
                  <input
                    type="radio"
                    name={`correct-${qIdx}`}
                    value={cIdx}
                    checked={parseInt(q.correctIndex, 10) === cIdx}
                    onChange={(e) => updateQuestion(qIdx, 'correctIndex', e.target.value)}
                  />
                  <input
                    value={c}
                    onChange={(e) => updateChoice(qIdx, cIdx, e.target.value)}
                    placeholder={`Choice ${cIdx + 1}`}
                    required
                    style={{ flex: 1 }}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
        <button type="button" onClick={addQuestion} className="btn-secondary" style={{ marginBottom: '1rem' }}>
          + Add Question
        </button>
        {error && <div className="error">{error}</div>}
        {result && <div className="success">Quiz created successfully! Quiz ID: {result.quizId}</div>}
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Creating...' : 'Create Quiz'}
        </button>
      </form>
    </div>
  );
}

export default AdminQuizPage;
