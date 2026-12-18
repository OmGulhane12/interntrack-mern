# Testing and verification

## Automated tests

```bash
npm test
npm run build
```

On 18 December 2026, the initial scaffold passed 11 tests. Following the Code0-assisted backend validation and HTTP testing work, the candidate independently ran the expanded suite and repeated it after merging into main.

| Suite | Count | Result |
| --- | ---: | --- |
| Validation unit tests | 14 | Passed |
| Express HTTP tests using the in-memory repository | 8 | Passed |
| Total | 22 | 22 passed, 0 failed, 0 skipped |

The unit tests cover normalized text, required and optional inputs, field types, enum and length limits, MongoDB IDs, leap-year/century dates, malformed and impossible dates, and follow-up ordering. The HTTP tests cover CRUD, invalid JSON and input, missing records, invalid IDs, health/readiness, and selected edge cases. The in-memory repository exercises the actual Express routes but does not verify real MongoDB writes.

Code0 reported a successful production build after the frontend improvements. Browser inspection confirmed that the application loaded with updated search/filter controls.

## Manual local verification

| Scenario | Outcome |
| --- | --- |
| Backend health endpoint with MongoDB connected | Verified: status ok |
| Create a fictional application | Verified in the running UI |
| Display saved records and update dashboard counts | Verified |
| Search for a company | Verified in browser screenshot |
| Clear filters control when search is active | Control observed in browser |
| Save a test record; restart backend; refresh browser | Candidate confirmed persistence |
| Update a record's status | Candidate confirmed |
| Delete test record and refresh | Candidate confirmed |
| Exhaustive keyboard, screen-reader, and mobile testing | Not fully documented |
| Backend disconnect/retry from a browser | Not independently documented |

## Dedicated database integration test

```bash
npm run test:db
```

The separate `server/test/database.test.js` test uses a genuine Mongoose connection. With a dedicated test MongoDB server configured via `TEST_MONGODB_URI`, it creates a unique temporary database, exercises repository CRUD, and drops only that test database. It is skipped when no test URI is configured. A passing automated run against a real database is not yet documented; manual persistence was verified separately.

## Limitations

No automated full browser or end-to-end test suite is included. The application is a local, unauthenticated demonstration rather than a production multi-user service. See the main README for more limitations.
