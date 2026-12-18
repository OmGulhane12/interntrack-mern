# InternTrack

A small MERN application for students and early-career applicants who need one place to manage internship and job applications. It records opportunities, tracks recruitment stages, highlights upcoming or overdue follow-ups, and makes application history searchable.

## Features

- Create, read, edit and delete application records.
- Search by company or role and filter by recruitment status.
- View overall metrics for total applications, active applications, interviews and offers.
- Set an optional follow-up date; active records with the earliest dates appear in the follow-up panel.
- Receive field-level validation errors and user-friendly API errors.
- Use a responsive dashboard and keyboard-accessible form.

## Technologies

| Layer | Technology |
| --- | --- |
| Frontend | React, JavaScript, Vite, CSS |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Testing | Node.js built-in test runner, assertions, Fetch API |

## Architecture

```text
React UI -> Fetch API -> Express routes -> Request validation
                                      -> Mongoose repository -> MongoDB
         <- JSON response / HTTP errors <-
```

The API is a separate service (port 5000), while Vite runs the frontend (port 5173). Vite proxies relative `/api` requests to the local API, avoiding cross-origin configuration during development. The same proxy is available with Vite preview after building.

```text
interntrack/
├── client/               React interface
│   ├── src/
│   │   ├── App.jsx        Dashboard and application form
│   │   ├── api.js         HTTP request helper
│   │   ├── main.jsx       React entry point
│   │   └── styles.css
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── app.js         Express app and error handling
│   │   ├── server.js      Database connection and server startup
│   │   ├── models/        Mongoose schema and repository
│   │   ├── routes/        REST endpoints
│   │   └── utils/         Input validation
│   ├── test/             Unit, HTTP and database tests
│   └── .env.example
├── docs/                 Testing and Code0 work logs
└── package.json          Workspace scripts
```

## Installation and running locally

### Prerequisites

- Node.js 22.12 or newer (Node.js 24 is recommended) and npm.
- MongoDB Community Server running locally, or a MongoDB Atlas database and its connection URI.
- Git and VS Code.

### 1. Install dependencies

From the project root:

```bash
npm ci
```

### 2. Configure MongoDB

Windows PowerShell:

```powershell
Copy-Item server/.env.example server/.env
```

macOS/Linux:

```bash
cp server/.env.example server/.env
```

Edit `server/.env`. For local MongoDB:

```dotenv
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/interntrack
```

If using Atlas, replace the URI with your connection string (including your database name) and allow access from your current IP. Keep the password private. Never commit `.env` or put database credentials in frontend code. If you change the API port, update both proxy targets in `client/vite.config.js`.

### 3. Start the application

```bash
npm run dev
```

Open http://localhost:5173 (or the URL Vite prints). The backend starts at http://127.0.0.1:5000. Check http://127.0.0.1:5000/api/health for the connection status.

Alternatively use separate terminals:

```bash
npm run dev -w server
npm run dev -w client
```

### Build and preview

```bash
npm run build
npm run start -w server
```

With the API running, in another terminal:

```bash
npm run preview -w client
```

## REST API

All routes return JSON except a successful DELETE (`204 No Content`).

| Method | Endpoint | Purpose | Success |
| --- | --- | --- | --- |
| GET | /api/health | Check DB readiness | 200 |
| GET | /api/applications | List applications | 200 |
| GET | /api/applications/:id | Retrieve an application | 200 |
| POST | /api/applications | Create an application | 201 |
| PUT | /api/applications/:id | Replace editable fields | 200 |
| DELETE | /api/applications/:id | Delete an application | 204 |

Example POST or PUT request body:

```json
{
  "company": "Example Labs",
  "role": "Software Developer Intern",
  "type": "Internship",
  "status": "Applied",
  "appliedDate": "2026-12-18",
  "followUpDate": "2026-12-21",
  "notes": "Contacted recruiter"
}
```

All fields except follow-up date and notes are required. The server handles invalid IDs, missing fields, invalid dates, invalid status/type, large requests, nonexistent records, malformed JSON and other server errors. Unknown input fields are ignored.

## Testing

```bash
npm test
npm run build
```

See [initial scaffold verification](docs/INITIAL_CHECKS.md) for the checks already performed and pending verification.

The HTTP tests exercise Express using an in-memory test repository, not MongoDB. For a real MongoDB repository integration test, add `TEST_MONGODB_URI` to `server/.env` with a dedicated test connection. It needs permission to create and drop a temporary, uniquely named test database.

```bash
npm run test:db
```

The test is skipped without that setting. Follow [the manual and API test checklist](docs/TESTING.md) with the application connected to MongoDB and record actual results.

## Screenshots and demonstration

**Before submission:** replace this note with your own screenshots or a demonstration link after running and verifying the actual project locally. Use fictional company and recruiter information.

Recommended captures: dashboard with sample records, add or edit form, search/filter results, and API/database verification. Store images in `docs/screenshots/` and reference their relative paths from this section.

## AI development experience (to complete before submission)

ChatGPT assisted with the initial scaffold, sample code, tests and documentation. Code0 VS Code extension use still needs to be completed in the developer's environment. The [Code0 activity log](docs/CODE0_LOG.md) includes suggested activities and a blank evidence table. Replace this note with a truthful summary of **3–5 actual Code0-assisted development tasks**, detailing the prompts, review, independent verification and results.

## Known limitations

- Single-user, local demonstration; no authentication or authorization. Do not expose this server publicly or store real private applicant records.
- Follow-ups are displayed in the dashboard; this app does not send reminders, emails or push notifications.
- Search and filtering operate on the loaded dataset in the browser; pagination and indexing are possible future improvements.
- No automatic sync with job boards or email accounts.
- The refresh action can recover from failures; there is no offline mode.

## Submission preparation

Follow [the final checklist](docs/SUBMISSION.md). Publish the repository only after installing, reviewing, testing, completing the mandatory Code0 activities, and replacing the remaining documentation placeholders with actual evidence.
