# Skill-lense

A modern web platform connecting **Students**, **Developers**, and **Recruiters** through skill assessments, profile linking (LinkedIn/LeetCode), and job matching.

Built with **Node.js, Express, SQLite**, and vanilla JavaScript frontend.

## Features

### For Students
- Track learning progress across multiple coding platforms
- Take skill assessments and view historical scores
- Identify strengths and areas for improvement
- Competitive job market preparation

### For Developers
- Aggregate skill metrics from GitHub, LeetCode, HackerRank, CodeChef
- Showcase comprehensive skill analytics to recruiters
- Link LinkedIn and LeetCode profiles
- Improve performance in coding interviews and real-world projects

### For Recruiters
- Unified candidate search across skill metrics
- View developer profiles and skill scores
- Make data-driven hiring decisions
- Track platform analytics and talent pool insights

### Admin
- Create and manage quizzes
- One-time admin password printed at server start (or set via `SEED_ADMIN_PASSWORD`)

## Tech Stack

- **Backend**: Node.js, Express, SQLite (`better-sqlite3`)
- **Frontend**: Vanilla JavaScript, HTML5, CSS3 + Lottie animations
- **Auth**: JWT + bcryptjs (cost 12), 7-day token expiry
- **Database**: SQLite with persistent storage

## Project Structure

```
Skill-lense/
├── README.md
├── dt projject/
│   └── skill-lence/          # Application source
│       ├── server.js         # Express server + all API routes
│       ├── db.js             # SQLite schema & initialization
│       ├── package.json      # Dependencies & scripts
│       ├── scripts/
│       │   └── seed.js       # Seed sample users, quizzes, AI tests
│       ├── public/
│       │   ├── index.html    # Landing page + auth (login/signup)
│       │   ├── dashboard.html# Role-based dashboard
│       │   ├── admin.html    # Admin quiz creator
│       │   ├── ai.html       # AI coding tests
│       │   ├── app-auth.js   # Auth logic
│       │   ├── dashboard.js  # Dashboard API calls
│       │   ├── admin.js      # Admin quiz creation
│       │   ├── ai.js         # AI test frontend
│       │   ├── app.js        # Quiz frontend logic
│       │   ├── styles.css    # Global styles
│       │   └── ...
│       └── skilllence.db     # SQLite DB (created on first run, gitignored)
└── .gitignore
```

## Installation & Run

```powershell
# 1. Enter the app directory
cd "dt projject/skill-lence"

# 2. Install dependencies
npm install

# 3. Set required environment variable
#    Generate a strong secret: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
$env:JWT_SECRET = "<your-strong-secret>"

# 4. (Optional) Set admin password, otherwise a random one-time password is printed at startup
$env:SEED_ADMIN_PASSWORD = "<your-admin-password>"

# 5. Seed demo data
npm run seed

# 6. Start the server
npm start

# 7. Open http://localhost:3000 in your browser
```

## Demo Accounts

After running `npm run seed`, use these credentials:

| Role | Email | Password |
|------|-------|----------|
| Student | alice@skilllence.local | test123 |
| Student | bob@skilllence.local | test123 |
| Developer | carol@skilllence.local | test123 |
| Developer | david@skilllence.local | test123 |
| Recruiter | eve@skilllence.local | test123 |
| Admin | admin@skilllence.local | from `SEED_ADMIN_PASSWORD` or printed once at startup |

## API Endpoints

### Auth
- `POST /api/register` — Register new user (role: student/developer/recruiter)
- `POST /api/login` — Login (returns JWT)

### Quizzes
- `GET /api/quiz?id=1` — Get quiz questions (public)
- `POST /api/submit` — Submit answers, returns score (public)
- `POST /api/admin/quiz` — Create new quiz (admin only)

### Profile
- `POST /api/profile` — Save LinkedIn/LeetCode links (auth required)
- `GET /api/profile/:userId` — Get developer profile

### Student
- `GET /api/student/progress` — Quiz history and stats (student only)

### Developer
- `GET /api/developer/analytics` — Skill analytics (developer only)

### Recruiter
- `GET /api/recruiter/dashboard` — Platform stats (recruiter only)
- `GET /api/recruiter/candidates` — Search developers (recruiter only)
- `GET /api/recruiter/candidate/:userId` — Candidate details (recruiter only)

### AI Tests
- `POST /api/ai-test/generate` — Generate a coding test (auth required)
- `POST /api/ai-test/submit` — Submit code for evaluation (auth required; uses Judge0 if configured, else mock)

### Public
- `GET /api/animations` — Lottie animation URLs

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `JWT_SECRET` | **Yes** | JWT signing secret. Generate with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `PORT` | No | Server port (default: 3000) |
| `SEED_ADMIN_PASSWORD` | No | Admin password; if omitted, a random one-time password is printed at startup |
| `JUDGE0_URL` | No | Optional Judge0 endpoint for real code execution |
| `JUDGE0_KEY` | No | Optional Judge0 auth token |
| `OPENAI_API_KEY` | No | Optional OpenAI key for AI test generation |
| `NODE_ENV` | No | development or production |

## Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Run the server on port 3000 |
| `npm run dev` | Run with nodemon (auto-reload) |
| `npm run seed` | Populate database with sample data |
| `npm run reset-db` | Delete the SQLite database |

## Security Notes

- `JWT_SECRET` is **required**; the app exits if missing or set to an insecure default.
- Passwords are hashed with bcryptjs (cost 12).
- JWTs expire after 7 days.
- Admin password is never hardcoded; it comes from `SEED_ADMIN_PASSWORD` or is generated once at startup.
- All database queries use parameterized statements (SQL injection safe).

## License

MIT
