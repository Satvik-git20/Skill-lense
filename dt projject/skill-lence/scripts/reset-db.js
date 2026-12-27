const { run } = require('../db');

async function resetDb() {
  try {
    await run('DELETE FROM results');
    await run('DELETE FROM choices');
    await run('DELETE FROM questions');
    await run('DELETE FROM quizzes');
    await run('DELETE FROM profiles');
    await run("DELETE FROM users WHERE role != 'admin'");
    console.log('✓ Database tables cleared');
  } catch (err) {
    console.error('Reset failed:', err.message);
    process.exit(1);
  }
}

resetDb();
