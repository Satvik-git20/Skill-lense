const { Pool } = require('pg');

// PostgreSQL connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || process.env.POSTGRES_URL,
});

// Helper: query single row (like db.prepare().get())
async function get(sql, params = []) {
  const result = await pool.query(sql, params);
  return result.rows[0] || null;
}

// Helper: query multiple rows (like db.prepare().all())
async function all(sql, params = []) {
  const result = await pool.query(sql, params);
  return result.rows;
}

// Helper: run insert/update/delete (like db.prepare().run())
// Returns { rowCount, lastInsertRowid } when applicable
async function run(sql, params = []) {
  const result = await pool.query(sql, params);
  return {
    rowCount: result.rowCount,
    lastInsertRowid: result.rows[0] && result.rows[0].id ? result.rows[0].id : null
  };
}

// Initialize database tables
async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name TEXT,
      email TEXT UNIQUE,
      passwordHash TEXT,
      role TEXT DEFAULT 'student',
      linkedin_url TEXT
    );

    CREATE TABLE IF NOT EXISTS profiles (
      id SERIAL PRIMARY KEY,
      userId INTEGER UNIQUE REFERENCES users(id),
      linkedin TEXT,
      leetcode TEXT
    );

    CREATE TABLE IF NOT EXISTS quizzes (
      id SERIAL PRIMARY KEY,
      title TEXT
    );

    CREATE TABLE IF NOT EXISTS questions (
      id SERIAL PRIMARY KEY,
      quizId INTEGER REFERENCES quizzes(id),
      text TEXT,
      correctIndex INTEGER
    );

    CREATE TABLE IF NOT EXISTS choices (
      id SERIAL PRIMARY KEY,
      questionId INTEGER REFERENCES questions(id),
      text TEXT,
      choiceIndex INTEGER
    );

    CREATE TABLE IF NOT EXISTS results (
      id SERIAL PRIMARY KEY,
      userName TEXT,
      quizId INTEGER,
      score INTEGER,
      total INTEGER,
      percent INTEGER,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS ai_tests (
      id SERIAL PRIMARY KEY,
      title TEXT,
      language TEXT,
      difficulty TEXT,
      description TEXT,
      samples TEXT,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS ai_submissions (
      id SERIAL PRIMARY KEY,
      testId INTEGER REFERENCES ai_tests(id),
      userId INTEGER REFERENCES users(id),
      language TEXT,
      code TEXT,
      result TEXT,
      score INTEGER,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS session (
      sid VARCHAR PRIMARY KEY,
      sess JSONB NOT NULL,
      expire TIMESTAMP NOT NULL
    );
  `);
}

// Test the connection
async function testConnection() {
  try {
    await pool.query('SELECT NOW()');
    console.log('[db] PostgreSQL connection established');
  } catch (err) {
    console.error('[db] PostgreSQL connection failed:', err.message);
    throw err;
  }
}

module.exports = { pool, get, all, run, initDb, testConnection };
