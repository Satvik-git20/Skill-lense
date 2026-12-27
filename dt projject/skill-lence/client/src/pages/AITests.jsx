import { useState } from 'react';
import { ai as aiApi } from '../services/api';

export function AITestsPage() {
  const [language, setLanguage] = useState('python');
  const [test, setTest] = useState(null);
  const [code, setCode] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const starterTemplates = {
    python: `# Read input and implement solution
import sys
data = sys.stdin.read().strip().split()
# write your code here
print(sum(map(int, data)))`,
    javascript: `// Node.js starter
const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);
// implement and print result
console.log(input.join(' '));`,
    cpp: `#include <bits/stdc++.h>
using namespace std;
int main(){
  ios::sync_with_stdio(false);
  cin.tie(NULL);
  // read input and implement
  return 0;
}`,
    java: `import java.util.*;
public class Main{
  public static void main(String[] args){
    Scanner s = new Scanner(System.in);
    // implement
  }
}`,
    go: `package main
import "fmt"
func main() {
    // implement
}`,
  };

  async function generateTest() {
    setError('');
    setLoading(true);
    try {
      const data = await aiApi.generate({ language, difficulty: 'easy' });
      setTest(data);
      setCode(starterTemplates[data.language] || '');
      setResult(null);
    } catch (err) {
      setError(err.error || 'Failed to generate test');
    } finally {
      setLoading(false);
    }
  }

  async function submitCode() {
    if (!test) return;
    setError('');
    setLoading(true);
    try {
      const res = await aiApi.submit({ testId: test.id, code, language: test.language });
      setResult(res);
    } catch (err) {
      setError(err.error || 'Submission failed');
    } finally {
      setLoading(false);
    }
  }

  const languages = [
    { value: 'python', label: 'Python' },
    { value: 'javascript', label: 'JavaScript' },
    { value: 'cpp', label: 'C++' },
    { value: 'java', label: 'Java' },
    { value: 'go', label: 'Go' },
  ];

  return (
    <div className="container">
      <div className="page-header">
        <h1>AI Coding Tests</h1>
        <p>Generate and run coding tests in multiple programming languages</p>
      </div>

      <div className="card">
        <div className="form-row" style={{ marginBottom: '1rem' }}>
          <div className="form-group" style={{ flex: 1, minWidth: 150 }}>
            <label>Language</label>
            <select value={language} onChange={(e) => setLanguage(e.target.value)}>
              {languages.map((l) => (
                <option key={l.value} value={l.value}>{l.label}</option>
              ))}
            </select>
          </div>
          <div className="form-group" style={{ flex: 1, minWidth: 150 }}>
            <label>Difficulty</label>
            <select value="easy">
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
        </div>
        <button
          onClick={generateTest}
          className="btn-primary"
          disabled={loading}
          style={{ marginBottom: '1.5rem' }}
        >
          {loading ? 'Generating...' : 'Generate Test'}
        </button>
        {error && <div className="error">{error}</div>}

        {test && (
          <>
            <div style={{ marginBottom: '1rem' }}>
              <h3 style={{ marginBottom: '0.5rem' }}>{test.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                {test.language} / {test.difficulty}
              </p>
              <p>{test.description}</p>
              <h4 style={{ marginTop: '1rem', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Samples</h4>
              {test.samples.map((s, i) => (
                <div key={i} style={{ background: 'var(--bg)', padding: '0.75rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', fontFamily: 'monospace', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                  <div><strong>Input:</strong> {s.input}</div>
                  <div><strong>Expected Output:</strong> {s.output}</div>
                </div>
              ))}
            </div>

            <div className="form-group">
              <label>Your Code</label>
              <textarea
                rows={12}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Write your solution here..."
              />
            </div>

            <button
              onClick={submitCode}
              className="btn-primary"
              disabled={loading || !code.trim()}
              style={{ width: 'auto', padding: '0.75rem 1.5rem' }}
            >
              {loading ? 'Submitting...' : 'Submit Code'}
            </button>

            {result && (
              <div className="card" style={{ marginTop: '1rem' }}>
                <h3 style={{ marginBottom: '0.75rem' }}>Result</h3>
                <p>
                  <strong>Score:</strong> <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{result.score}%</span>
                </p>
                <details>
                  <summary>View Details</summary>
                  <pre style={{ background: 'var(--bg)', padding: '0.75rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', fontSize: '0.75rem', overflowX: 'auto' }}>
                    {JSON.stringify(result.details || result, null, 2)}
                  </pre>
                </details>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default AITestsPage;
