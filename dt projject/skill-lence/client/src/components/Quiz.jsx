import { useState, useEffect } from 'react';
import { quiz as quizApi } from '../services/api';

export function QuizPage() {
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    loadQuiz();
  }, []);

  async function loadQuiz() {
    try {
      const data = await quizApi.get();
      setQuiz(data);
    } catch (err) {
      console.error('Failed to load quiz', err);
    } finally {
      setLoading(false);
    }
  }

  function handleChange(questionId, value) {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await quizApi.submit({ answers, quizId: quiz.id });
      setResult(res);
      setSubmitted(true);
    } catch (err) {
      console.error('Submit failed', err);
    }
  }

  if (loading) return <div className="loading"><div className="spinner"></div><p>Loading quiz...</p></div>;
  if (!quiz) return <div className="card"><p>Quiz not found.</p></div>;

  return (
    <div className="card">
      <div className="card-header">
        <h2>{quiz.title}</h2>
      </div>
      {!submitted ? (
        <form onSubmit={handleSubmit}>
          {quiz.questions.map((q) => (
            <div key={q.id} style={{ marginBottom: '1.5rem' }}>
              <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>{q.text}</p>
              {q.choices.map((choice, idx) => (
                <label key={idx} style={{ display: 'block', marginBottom: '0.5rem', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name={`q-${q.id}`}
                    value={idx}
                    checked={answers[q.id] === idx}
                    onChange={(e) => handleChange(q.id, parseInt(e.target.value, 10))}
                    style={{ marginRight: '0.5rem' }}
                  />
                  {choice}
                </label>
              ))}
            </div>
          ))}
          <button type="submit" className="btn-primary">Submit Answers</button>
        </form>
      ) : (
        <div>
          <h3>Results</h3>
          <p>
            <strong>{result.name}</strong> scored <strong>{result.score}/{result.total}</strong> ({result.percent}%)
          </p>
          <div className="score-bar">
            <div className="score-fill" style={{ width: `${result.percent}%` }} />
          </div>
          <button onClick={() => { setSubmitted(false); setResult(null); setAnswers({}); }} className="btn-secondary">
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}

export default QuizPage;
