# Code0-assisted development log

**Project:** InternTrack — MERN internship and job application tracker  
**Date:** 18 December 2026  
**Tool:** Code0 VS Code extension (Frigga Cloud)

The initial scaffold was prepared with ChatGPT assistance. Subsequent development activities used Code0 in VS Code. The candidate reviewed the proposed plans, approved scoped changes on feature branches, independently verified outcomes, and used GitHub pull requests to integrate changes.

## Activity 1 — Backend validation review and unit test coverage

**Provider:** OpenRouter (free model routing)  
**Files:** `server/src/utils/validation.js`, `server/test/validation.test.js`

**Prompt summary:** Review the existing validation and tests, identify gaps around leap years, impossible or malformed dates, same-day/earlier follow-ups, missing fields, and invalid input types. Present a plan before editing.

**Code0 contribution:** The initial recommendation included additional validation logic. The candidate narrowed the scope to tests and asked Code0 to preserve the existing ISO round-trip date validation unless an actual defect was demonstrated. Code0 added eight unit tests, covering valid and invalid leap years, century dates, impossible dates, malformed formats, same-day follow-ups, incorrectly typed inputs, and missing required fields.

**Independent verification:** The candidate ran `npm test`, inspected the changes and commit history, and re-ran the suite after merging the reviewed feature branch.

**Outcome:** No defect was found in the existing date validator. Production validation remained unchanged. The new tests improved edge-case coverage without new dependencies or breaking API changes.

## Activity 2 — HTTP API integration testing

**Provider:** OpenRouter  
**File:** `server/test/api.test.js`

**Prompt summary:** Add a small number of HTTP validation tests while retaining the existing API contract.

**Code0 contribution:** Added three POST integration tests:
- Invalid non-leap-year date returns HTTP 400.
- Same-day follow-up returns HTTP 201.
- Array supplied for a string field returns HTTP 400.

**Independent verification:** The candidate ran the full automated suite and verified 22 passing tests, zero failures, zero skipped tests. The feature branch was cleaned of local tool metadata before creating the reviewed pull request and merging into main.

**Outcome:** Validation and HTTP test coverage increased from 11 baseline tests to 22. These HTTP tests use an injected in-memory repository rather than a live MongoDB connection.

## Activity 3 — React search and filtering usability

**Provider:** Codex  
**Files:** `client/src/App.jsx`, `client/src/styles.css`

**Prompt summary:** Improve search/filter usability and accessibility: show clear filters when active, improve label and keyboard behavior, improve mobile control layout, and clarify no-match feedback. Preserve the existing design and CRUD/API functionality.

**Code0 contribution:** Added filter labels, clear filters, focus restoration, live result counts, improved no-match guidance, and responsive control styling. The two implementation tasks were completed after plan approval.

**Independent verification:** Code0 reported successful `npm run build` executions. The candidate inspected the updated search and active-filter controls in the running browser and pushed the reviewed frontend changes.

**Outcome:** The dashboard retains the original workflow and has more usable filter controls. Comprehensive keyboard, screen-reader, and mobile-browser testing was not recorded as completed by Code0.

## Activity 4 — Mongoose repository review and persistence verification

**Provider:** Codex  
**Files reviewed:** `server/src/models/application.js`, `server/test/database.test.js`

**Prompt summary:** Explain MongoDB/Mongoose create, read, update, delete, timestamps and persistence; review the existing integration test and recommend a safe procedure for verifying persistence after a backend restart. Do not connect to the database, modify files, or access credentials.

**Code0 contribution:** Reviewed the repository and the isolated database test, explained the application data lifecycle, identified the need to send a complete PUT payload, and distinguished static code review from actual database execution.

**Independent verification:** The candidate tested the live application using fictional sample applications, restarted the backend, refreshed the dashboard, updated a status, deleted the test record, and confirmed the results.

**Outcome:** Manual MongoDB-backed CRUD and persistence were confirmed. The review itself did not connect to the database or change production files. An automated passing run of the dedicated real-MongoDB test has not been documented.

## Development tool troubleshooting

During setup, Copilot CLI installation and authorization errors prevented the original provider from processing requests. OpenRouter was used successfully for backend activities; after reaching its free-model request limit, Codex CLI was installed and authenticated. A Windows sandbox setup issue was resolved by selecting the supported elevated sandbox configuration. The extension remained Code0 for all four documented development tasks. No API keys or database credentials were included in the public source.

## Evidence

The README and testing document summarize verified results. Relevant pull requests and commits are available in the repository history. Screenshots of Code0 plans and outcomes may also be included in the screenshots directory after checking that they contain no secrets or private account information.
