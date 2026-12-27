const { get, all, run, initDb } = require('../db');
const bcrypt = require('bcryptjs');

async function seed() {
  console.log('Seeding database with sample data...');

  // Ensure tables exist
  await initDb();

  // Clear existing users (except admin) for a fresh demo
  await run('DELETE FROM results');
  await run('DELETE FROM choices');
  await run('DELETE FROM questions');
  await run('DELETE FROM quizzes');
  await run('DELETE FROM profiles');
  await run("DELETE FROM users WHERE role != 'admin'");

  // Create sample users
  const pwd = bcrypt.hashSync('test123', 12);
  const student1 = await run(
    'INSERT INTO users (name, email, passwordHash, role) VALUES ($1,$2,$3,$4) RETURNING id',
    ['Alice Chen', 'alice@skilllence.local', pwd, 'student']
  );
  const student2 = await run(
    'INSERT INTO users (name, email, passwordHash, role) VALUES ($1,$2,$3,$4) RETURNING id',
    ['Bob Kumar', 'bob@skilllence.local', pwd, 'student']
  );
  const dev1 = await run(
    'INSERT INTO users (name, email, passwordHash, role) VALUES ($1,$2,$3,$4) RETURNING id',
    ['Carol Developer', 'carol@skilllence.local', pwd, 'developer']
  );
  const dev2 = await run(
    'INSERT INTO users (name, email, passwordHash, role) VALUES ($1,$2,$3,$4) RETURNING id',
    ['David Tech', 'david@skilllence.local', pwd, 'developer']
  );
  const recruiter1 = await run(
    'INSERT INTO users (name, email, passwordHash, role) VALUES ($1,$2,$3,$4) RETURNING id',
    ['Eve Recruiter', 'eve@skilllence.local', pwd, 'recruiter']
  );

  // Add profiles for developers
  await run(
    'INSERT INTO profiles (userId, linkedin, leetcode) VALUES ($1,$2,$3)',
    [dev1.lastInsertRowid, 'https://linkedin.com/in/carol-dev', 'https://leetcode.com/carol']
  );
  await run(
    'INSERT INTO profiles (userId, linkedin, leetcode) VALUES ($1,$2,$3)',
    [dev2.lastInsertRowid, 'https://linkedin.com/in/david-tech', 'https://leetcode.com/david']
  );

  // Create sample quizzes
  const quiz1 = await run('INSERT INTO quizzes (title) VALUES ($1) RETURNING id', ['JavaScript Fundamentals']);
  const quiz2 = await run('INSERT INTO quizzes (title) VALUES ($1) RETURNING id', ['Data Structures']);

  // Add questions and choices for Quiz 1
  const q1_1 = await run(
    'INSERT INTO questions (quizId, text, correctIndex) VALUES ($1,$2,$3) RETURNING id',
    [quiz1.lastInsertRowid, 'What is the output of typeof NaN?', 1]
  );
  await run('INSERT INTO choices (questionId, text, choiceIndex) VALUES ($1,$2,$3)', [q1_1.lastInsertRowid, 'number', 0]);
  await run('INSERT INTO choices (questionId, text, choiceIndex) VALUES ($1,$2,$3)', [q1_1.lastInsertRowid, 'object', 1]);
  await run('INSERT INTO choices (questionId, text, choiceIndex) VALUES ($1,$2,$3)', [q1_1.lastInsertRowid, 'NaN', 2]);
  await run('INSERT INTO choices (questionId, text, choiceIndex) VALUES ($1,$2,$3)', [q1_1.lastInsertRowid, 'undefined', 3]);

  const q1_2 = await run(
    'INSERT INTO questions (quizId, text, correctIndex) VALUES ($1,$2,$3) RETURNING id',
    [quiz1.lastInsertRowid, 'Which is NOT a primitive type?', 3]
  );
  await run('INSERT INTO choices (questionId, text, choiceIndex) VALUES ($1,$2,$3)', [q1_2.lastInsertRowid, 'string', 0]);
  await run('INSERT INTO choices (questionId, text, choiceIndex) VALUES ($1,$2,$3)', [q1_2.lastInsertRowid, 'number', 1]);
  await run('INSERT INTO choices (questionId, text, choiceIndex) VALUES ($1,$2,$3)', [q1_2.lastInsertRowid, 'boolean', 2]);
  await run('INSERT INTO choices (questionId, text, choiceIndex) VALUES ($1,$2,$3)', [q1_2.lastInsertRowid, 'object', 3]);

  // Add questions and choices for Quiz 2
  const q2_1 = await run(
    'INSERT INTO questions (quizId, text, correctIndex) VALUES ($1,$2,$3) RETURNING id',
    [quiz2.lastInsertRowid, 'Which search is O(log n)?', 1]
  );
  await run('INSERT INTO choices (questionId, text, choiceIndex) VALUES ($1,$2,$3)', [q2_1.lastInsertRowid, 'Linear Search', 0]);
  await run('INSERT INTO choices (questionId, text, choiceIndex) VALUES ($1,$2,$3)', [q2_1.lastInsertRowid, 'Binary Search', 1]);
  await run('INSERT INTO choices (questionId, text, choiceIndex) VALUES ($1,$2,$3)', [q2_1.lastInsertRowid, 'Bubble Sort', 2]);
  await run('INSERT INTO choices (questionId, text, choiceIndex) VALUES ($1,$2,$3)', [q2_1.lastInsertRowid, 'Insertion Sort', 3]);

  const q2_2 = await run(
    'INSERT INTO questions (quizId, text, correctIndex) VALUES ($1,$2,$3) RETURNING id',
    [quiz2.lastInsertRowid, 'Stack uses which principle?', 1]
  );
  await run('INSERT INTO choices (questionId, text, choiceIndex) VALUES ($1,$2,$3)', [q2_2.lastInsertRowid, 'FIFO', 0]);
  await run('INSERT INTO choices (questionId, text, choiceIndex) VALUES ($1,$2,$3)', [q2_2.lastInsertRowid, 'LIFO', 1]);
  await run('INSERT INTO choices (questionId, text, choiceIndex) VALUES ($1,$2,$3)', [q2_2.lastInsertRowid, 'FILO', 2]);
  await run('INSERT INTO choices (questionId, text, choiceIndex) VALUES ($1,$2,$3)', [q2_2.lastInsertRowid, 'Random', 3]);

  // Add sample results for developers
  const devResults = [
    { user: 'carol@skilllence.local', quiz: quiz1.lastInsertRowid, score: 2, total: 2 },
    { user: 'carol@skilllence.local', quiz: quiz2.lastInsertRowid, score: 1, total: 2 },
    { user: 'david@skilllence.local', quiz: quiz1.lastInsertRowid, score: 2, total: 2 },
    { user: 'david@skilllence.local', quiz: quiz2.lastInsertRowid, score: 2, total: 2 }
  ];

  for (const r of devResults) {
    const percent = Math.round((r.score / r.total) * 100);
    await run(
      'INSERT INTO results (userName, quizId, score, total, percent) VALUES ($1,$2,$3,$4,$5)',
      [r.user, r.quiz, r.score, r.total, percent]
    );
  }

  console.log('✓ Sample users created:');
  console.log('  Student: alice@skilllence.local / test123');
  console.log('  Student: bob@skilllence.local / test123');
  console.log('  Developer: carol@skilllence.local / test123');
  console.log('  Developer: david@skilllence.local / test123');
  console.log('  Recruiter: eve@skilllence.local / test123');
  console.log('✓ Sample quizzes and results added');

  // Add sample AI tests
  const sampleTests = [
    {
      title: 'Sum of Two Numbers',
      language: 'python',
      difficulty: 'easy',
      description: 'Read two integers from input and print their sum.',
      samples: JSON.stringify([{ input: '2 3', output: '5' }])
    },
    {
      title: 'Reverse String',
      language: 'javascript',
      difficulty: 'easy',
      description: 'Read a single line and print the reversed string.',
      samples: JSON.stringify([{ input: 'hello', output: 'olleh' }])
    },
    {
      title: 'Fibonacci (nth)',
      language: 'cpp',
      difficulty: 'medium',
      description: 'Given n, print the n-th Fibonacci number (0-indexed).',
      samples: JSON.stringify([{ input: '5', output: '5' }])
    }
  ];

  const insertAi = 'INSERT INTO ai_tests (title, language, difficulty, description, samples) VALUES ($1,$2,$3,$4,$5)';
  for (const t of sampleTests) {
    await run(insertAi, [t.title, t.language, t.difficulty, t.description, t.samples]);
  }

  console.log('✓ Sample AI tests added');
  console.log('✓ Seed complete');
}

seed().catch(err => {
  console.error('Seed failed:', err);
  process.exit(1);
});
