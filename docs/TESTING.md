# Developer verification checklist

This checklist is for the final local project, after Code0-assisted changes. Run it again after modifying the source and enter the actual outcome and date.

## Automated checks

```bash
npm test
npm run build
npm run test:db
```

The first command tests validation and Express HTTP routes; it uses an in-memory repository. The second verifies the frontend can build. The third verifies actual MongoDB CRUD using a unique temporary database if TEST_MONGODB_URI is configured.

## Manual workflow

| ID | Procedure | Expected result | Your actual result / date |
| --- | --- | --- | --- |
| M1 | Open dashboard with empty database | No records, zero metrics, an add button | |
| M2 | Create a fictional application with required fields | Record appears; metrics update | |
| M3 | Add an earlier follow-up date than applied date | Form prevents save / server returns 400 | |
| M4 | Reload the browser, then stop/restart API and reload | Saved records remain because they are in MongoDB | |
| M5 | Edit status from Applied to Interview | Status and metrics update | |
| M6 | Search by company/role, filter by status, and clear filters | Matching records only; clear restores all | |
| M7 | Give an active record a follow-up date | Follow-up visible in order, overdue dates indicated | |
| M8 | Attempt delete, cancel, then confirm delete | Cancel retains record; confirm removes it | |
| M9 | Resize browser to 375px width, use keyboard and open/close form | Readable layout with usable controls | |
| M10 | Stop API and try reloading, restart then retry | Friendly error; retry restores the dashboard | |

## Thunder Client tests

Use these requests against http://127.0.0.1:5000 with Content-Type: application/json. Substitute the _id returned by POST for ID in later requests.

| Method | Path | Body/condition | Expect |
| --- | --- | --- | --- |
| GET | /api/health | DB connected | 200 |
| GET | /api/applications | | 200 |
| POST | /api/applications | Valid body from README | 201 |
| POST | /api/applications | Missing company field | 400 |
| POST | /api/applications | status = "INVALID" | 400 |
| POST | /api/applications | date = impossible date (e.g. 2026-02-30 in appliedDate) | 400 |
| GET | /api/applications/ID | Existing ID | 200 |
| PUT | /api/applications/ID | Valid complete body changed to Interview | 200 |
| GET | /api/applications/not-an-id | Invalid ID | 400 |
| DELETE | /api/applications/ID | Existing ID | 204 |
| GET | /api/applications/ID | Now absent | 404 |

Check your MongoDB collection (applications), using Compass or Atlas Browse Collections, after create, edit, and delete.

## Known limitations and test failures

Record any failed or skipped tests, how they were investigated, corrections, and retest results. Leave unresolved limitations explicitly in the README. Do not claim a database test passed if it was skipped.
