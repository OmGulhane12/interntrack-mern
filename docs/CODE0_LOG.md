# Code0 development experience

**Required by Frigga Cloud:** use Code0 in VS Code during development and document 3–5 specific activities: how it helped, what you independently verified, and final outcome.

This is a planning worksheet, **not evidence of completed Code0 use**. No Code0 activity is claimed yet.

## Install Code0

Open VS Code > Extensions (Ctrl+Shift+X), search for Code0 by Frigga, or use the exact official extension listed in the assessment:

https://marketplace.visualstudio.com/items?itemName=frigga.code0

Open the project folder in VS Code. Complete extension setup/authentication if prompted. Never paste database passwords, tokens, recruiter emails, or other private data into AI prompts. Use .env.example instead of .env.

## Suggested activities (select 3–5 and actually perform them)

### Activity 1 — Understand and review the backend

Prompt to Code0:

> Explain how createApp, the application router, validation, and the Mongoose repository connect in this project. Review edge cases in server/src/utils/validation.js, especially leap dates and follow-up dates. Suggest a small improvement or missing test, with an explanation.

Read all suggestions, make any appropriate change yourself or accept a reviewed edit, then run npm test. Add at least one valid leap-day and invalid non-leap-day test if they are not already present. Explain why server-side validation is still required.

### Activity 2 — Improve user experience

Prompt to Code0:

> Review client/src/App.jsx and styles.css. Suggest a small accessibility or usability improvement for the application form, status search, or filter on a mobile screen. Show the relevant code changes and explain why they are needed.

Review the change, implement only what you understand, run npm run build, and check keyboard/navigation behavior and mobile layout in browser DevTools. Describe the before/after result.

### Activity 3 — Debug and verify APIs

Prompt to Code0:

> Review the POST and PUT /api/applications routes and existing server/test/api.test.js. Identify one missing HTTP test for malformed or invalid requests, and propose a test using the existing architecture. Explain the expected status code and response.

Add/test the proposed case, run npm test, and send the same request through Thunder Client or your terminal. Record the actual status and response. Do not claim a bug fix unless you observed the problem and verified the fix.

### Activity 4 — Database integration

Prompt to Code0:

> Explain server/src/models/application.js, including how Mongoose stores and updates records and how the isolated database test works. Review the database test and suggest a way to verify persistence after restarting the API without risking existing records.

Use a local or dedicated test MongoDB database. Run npm run test:db with TEST_MONGODB_URI configured. Add a record, restart the API, refresh the UI, and verify it persists. Explain why the test uses an isolated database.

### Optional activity 5 — Review/refactoring

Prompt to Code0:

> Review the client API helper for network failures and unexpected responses. Propose a small maintainable improvement with an explanation and a reproducible way to verify it.

Test by stopping the backend, attempting a request, restarting the backend, and retrying. Record only what actually happened.

## Actual evidence log (complete this yourself)

| Date | Task and Code0 prompt | What Code0 suggested / how it helped | What I independently verified | Final outcome / files changed / screenshot or commit |
| --- | --- | --- | --- | --- |
| Pending | | | | |
| Pending | | | | |
| Pending | | | | |
| Pending | | | | |
| Optional | | | | |

Remove unused rows. Do not copy hypothetical outcomes as real evidence. Include screenshots of your own Code0 interactions if useful; review screenshots for private information before adding them to your public repository. The email requires a written record, not fabricated screenshots. Add the final summary to README.md or link to the completed log from its AI section and include the 3–5 tasks clearly there.
