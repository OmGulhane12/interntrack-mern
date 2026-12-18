# InternTrack — Internship & Job Application Tracker

InternTrack is a full-stack MERN application that helps students and early-career professionals organize job and internship applications, track recruitment stages, and manage follow-up dates in a single workspace.

Developed for the Frigga Cloud Software Developer Intern technical assessment.

## Problem statement

Managing applications across job boards, email threads, and spreadsheets can lead to missed follow-ups and unclear recruitment status. InternTrack provides a simple dashboard for recording opportunities, tracking their progress, and finding the next action.

## Features

- Create, view, update, and delete application records.
- Track recruitment stages: Applied, Assessment, Interview, Offer, Rejected, and Withdrawn.
- View dashboard metrics for total applications, active applications, interviews, and offers.
- Search by company or role and filter by recruitment status.
- Clear active filters, receive live result counts, and see useful no-match feedback.
- Highlight upcoming and overdue follow-ups for active applications.
- Validate required fields, data types, date formats, and follow-up dates.
- Persist application records in MongoDB.
- Use a responsive desktop/mobile interface with keyboard-friendly filter controls.

## Screenshots

![InternTrack dashboard](docs/screenshots/dashboard.png)

![New application form](docs/screenshots/application-form.png)

![Application search and filtering](docs/screenshots/filters.png)

## Technology stack

| Layer | Technology |
| --- | --- |
| Frontend | React, JavaScript, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Testing | Node.js test runner, assertions, Fetch API |
| Version control | Git, GitHub |
| AI-assisted development | Code0 VS Code extension (OpenRouter and Codex providers) |

## Application architecture

```mermaid
flowchart LR
    U[User] --> R[React dashboard]
    R -->|HTTP request| V[Vite API proxy]
    V --> E[Express REST API]
    E --> VAL[Input validation]
    VAL --> REP[Mongoose repository]
    REP --> DB[(MongoDB)]
    DB --> REP
    REP --> E
    E -->|JSON response| V
    V --> R
```

The frontend and API run as separate local services. Vite forwards relative `/api` requests to Express, avoiding cross-origin setup during local development. Express validates input before calling the repository; the Mongoose layer handles persistent storage. HTTP tests inject an in-memory repository so API behavior can be tested without connecting to MongoDB.

## Project structure

```text
interntrack/
├── client/
│   ├── src/
│   │   ├── App.jsx               # Dashboard, form, filtering, follow-ups
│   │   ├── api.js                # Fetch helper
│   │   ├── main.jsx              # React entry point
│   │   └── styles.css
│   ├── index.html
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── app.js                # Express app and centralized error handling
│   │   ├── server.js             # Database connection and server startup
│   │   ├── models/application.js # Schema and repository
│   │   ├── routes/applications.js
│   │   └── utils/validation.js
│   ├── test/
│   │   ├── validation.test.js
│   │   ├── api.test.js
│   │   └── database.test.js
│   └── .env.example
├── docs/
│   ├── CODE0_LOG.md
│   ├── TESTING.md
│   └── screenshots/
├── .gitignore
├── package.json
└── package-lock.json
```

## Getting started

### Prerequisites

- Node.js 22.12+ (Node.js 24 recommended) and npm
- MongoDB Community Server or a MongoDB Atlas database
- Git

### 1. Clone and install

```bash
git clone https://github.com/OmGulhane12/interntrack-mern.git
cd interntrack-mern
npm ci
```

### 2. Configure the database

Git Bash, macOS, or Linux:

```bash
cp server/.env.example server/.env
```

Windows PowerShell:

```powershell
Copy-Item server/.env.example server/.env
```

Edit `server/.env` with your own connection string.

```dotenv
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/interntrack
```

For Atlas, use your Atlas connection URI with the database name, and authorize your current IP address. Never commit or share real credentials. If the backend port changes, update the Vite proxy targets in `client/vite.config.js`.

### 3. Run the application

```bash
npm run dev
```

| Service | Address |
| --- | --- |
| React frontend | http://localhost:5173 |
| Express API | http://127.0.0.1:5000 |
| Health check | http://127.0.0.1:5000/api/health |

A successful health check returns `{"status":"ok"}`.

Build the frontend with `npm run build`. To preview the production build locally, run `npm run start -w server` in one terminal and `npm run preview -w client` in another.

## REST API

| Method | Endpoint | Purpose | Success |
| --- | --- | --- | --- |
| GET | /api/health | Check database readiness | 200 |
| GET | /api/applications | List all applications | 200 |
| GET | /api/applications/:id | Retrieve one application | 200 |
| POST | /api/applications | Create application | 201 |
| PUT | /api/applications/:id | Replace editable fields | 200 |
| DELETE | /api/applications/:id | Delete application | 204 |

Example POST or PUT payload:

```json
{
  "company": "Horizon Labs",
  "role": "Software Developer Intern",
  "type": "Internship",
  "status": "Applied",
  "appliedDate": "2026-12-18",
  "followUpDate": "2026-12-25",
  "notes": "Sample application"
}
```

Company, role, type, status, and appliedDate are required. Follow-up date and notes are optional. PUT expects a complete editable application payload. Validation failures return HTTP 400 with field-level errors; missing records return 404 and database unavailability returns 503.

## Testing and verification

```bash
npm test
npm run build
```

| Verification | Result |
| --- | --- |
| Automated validation and HTTP tests | 22 passed, 0 failed, 0 skipped (confirmed after backend merge) |
| React production build | Successful during Code0 frontend development |
| Live MongoDB connection and API health | Successful |
| Manual create/read/update/delete and persistence across API restart | Confirmed locally |
| Dedicated automated MongoDB integration test | Included; passing run not yet documented |

HTTP tests use an in-memory repository, not a live database. A separate Mongoose integration test is supplied for an isolated test MongoDB connection. Set `TEST_MONGODB_URI` in `server/.env` only when you have a dedicated development/test database server, then run `npm run test:db`. The test uses a unique temporary database and removes it after execution.

See [testing details](docs/TESTING.md) for scope and limitations.

## AI development experience

The initial scaffold was prepared with ChatGPT assistance. The required **Code0 extension** was then used in VS Code for focused analysis, planning, implementation, and verification. The candidate reviewed the proposed changes before approval, ran independent tests, and used feature branches and pull requests.

| # | Code0-assisted task | Actual contribution and independent verification |
| --- | --- | --- |
| 1 | Backend input validation review and unit tests | OpenRouter provider: reviewed the ISO date validation, added eight unit tests for date and input edge cases, and preserved correct production logic. Independently ran the test suite. |
| 2 | HTTP API testing | OpenRouter provider: added three POST endpoint tests covering invalid non-leap-year dates, valid same-day follow-ups, and array inputs in string fields. Independently verified expected responses via the automated suite. |
| 3 | Frontend usability improvement | Codex provider: improved search/filter controls, clear filters, accessible labels, live result counts, responsive layout, and no-match guidance. Code0's production build passed; updated search and filter controls were inspected in the browser. |
| 4 | MongoDB repository and persistence review | Codex provider: explained Mongoose CRUD, timestamps, and the existing isolated database test, and recommended manual restart verification. Candidate confirmed local CRUD and persistence across an API restart. |

The backend test count increased from 11 to 22. No production backend validation defects were identified, so no unnecessary validation rewrite was introduced. The database activity was a static review followed by independent manual verification; it did not generate production code changes.

See the [detailed Code0 development log](docs/CODE0_LOG.md) for the actual prompts, outcomes, and verification scope.

## Known limitations and future improvements

- Designed as a local single-user demonstration; no authentication or authorization. Do not expose it publicly or store sensitive personal data.
- Follow-up dates are shown in the dashboard; email and push notifications are not implemented.
- Search and filters operate on the loaded dataset, with no pagination or full-text index.
- No email or job-board synchronization.
- Full automated browser interaction, screen-reader testing, and a documented passing dedicated MongoDB integration run are future verification improvements.

Possible next steps: authentication and user-specific records, pagination, scheduled reminders, and browser-based end-to-end tests.

## Developer

**Om Pramod Gulhane**  
B.Tech Computer Engineering  
GitHub: [OmGulhane12](https://github.com/OmGulhane12)  
LinkedIn: [Om Gulhane](https://www.linkedin.com/in/om-gulhane-a56bb6288/)
