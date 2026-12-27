// Test setup for Skill-lense auth tests
// Set test database URL before requiring the app
process.env.DATABASE_URL = process.env.TEST_DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/skilllence_test';
process.env.JWT_SECRET = 'test-jwt-secret-do-not-use-in-production';
process.env.SESSION_SECRET = 'test-session-secret';
process.env.NODE_ENV = 'test';

const app = require('../dt projject/skill-lence/server');
const { initDb, pool } = require('../dt projject/skill-lence/db');

let server;

beforeAll(async () => {
  await initDb();
  server = app.listen(0); // random port
});

afterAll(async () => {
  if (server) server.close();
  await pool.end();
});

module.exports = { app };
