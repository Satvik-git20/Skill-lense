const request = require('supertest');
const { app } = require('./setup');
const { get, run } = require('../dt projject/skill-lence/db');

const TEST_EMAIL = `test${Date.now()}@skilllence.local`;
const TEST_PASSWORD = 'TestPass123!';

describe('Auth Routes', () => {
  beforeEach(async () => {
    // Clean up test user if exists
    await run("DELETE FROM users WHERE email = $1", [TEST_EMAIL]);
  });

  describe('POST /api/register', () => {
    it('should register a new user successfully', async () => {
      const res = await request(app)
        .post('/api/register')
        .send({
          name: 'Test User',
          email: TEST_EMAIL,
          password: TEST_PASSWORD,
          role: 'student',
        });

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('token');
      expect(res.body).toHaveProperty('id');
      expect(res.body.role).toBe('student');
    });

    it('should reject duplicate email', async () => {
      // Register first user
      await request(app)
        .post('/api/register')
        .send({
          name: 'Test User',
          email: TEST_EMAIL,
          password: TEST_PASSWORD,
          role: 'student',
        });

      // Try to register again with same email
      const res = await request(app)
        .post('/api/register')
        .send({
          name: 'Test User 2',
          email: TEST_EMAIL,
          password: TEST_PASSWORD,
          role: 'developer',
        });

      expect(res.status).toBe(400);
      expect(res.body.error).toBe('User already exists');
    });

    it('should reject missing email', async () => {
      const res = await request(app)
        .post('/api/register')
        .send({
          name: 'Test User',
          password: TEST_PASSWORD,
          role: 'student',
        });

      expect(res.status).toBe(400);
    });

    it('should reject missing password', async () => {
      const res = await request(app)
        .post('/api/register')
        .send({
          name: 'Test User',
          email: TEST_EMAIL,
          role: 'student',
        });

      expect(res.status).toBe(400);
    });

    it('should reject invalid role', async () => {
      const res = await request(app)
        .post('/api/register')
        .send({
          name: 'Test User',
          email: TEST_EMAIL,
          password: TEST_PASSWORD,
          role: 'invalid_role',
        });

      expect(res.status).toBe(400);
    });
  });

  describe('POST /api/login', () => {
    beforeEach(async () => {
      // Ensure user exists for login tests
      await request(app)
        .post('/api/register')
        .send({
          name: 'Test User',
          email: TEST_EMAIL,
          password: TEST_PASSWORD,
          role: 'student',
        });
    });

    it('should login successfully with correct credentials', async () => {
      const res = await request(app)
        .post('/api/login')
        .send({
          email: TEST_EMAIL,
          password: TEST_PASSWORD,
        });

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('token');
      expect(res.body).toHaveProperty('id');
      expect(res.body.role).toBe('student');
    });

    it('should reject wrong password', async () => {
      const res = await request(app)
        .post('/api/login')
        .send({
          email: TEST_EMAIL,
          password: 'WrongPassword123!',
        });

      expect(res.status).toBe(400);
      expect(res.body.error).toBe('Invalid credentials');
    });

    it('should reject non-existent email', async () => {
      const res = await request(app)
        .post('/api/login')
        .send({
          email: 'nonexistent@skilllence.local',
          password: TEST_PASSWORD,
        });

      expect(res.status).toBe(400);
    });

    it('should reject missing fields', async () => {
      const res = await request(app)
        .post('/api/login')
        .send({
          email: TEST_EMAIL,
        });

      expect(res.status).toBe(400);
    });
  });

  describe('GET /api/quiz (public)', () => {
    it('should return quiz questions without auth', async () => {
      const res = await request(app).get('/api/quiz?id=1');
      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('id');
      expect(res.body).toHaveProperty('title');
      expect(res.body).toHaveProperty('questions');
      expect(Array.isArray(res.body.questions)).toBe(true);
    });
  });

  describe('Protected routes', () => {
    it('should reject request without token', async () => {
      const res = await request(app).get('/api/student/progress');
      expect(res.status).toBe(401);
    });

    it('should reject request with invalid token', async () => {
      const res = await request(app)
        .get('/api/student/progress')
        .set('Authorization', 'Bearer invalid-token');
      expect(res.status).toBe(401);
    });
  });
});
