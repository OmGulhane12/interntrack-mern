# Frigga Cloud submission checklist

The assessment email requests a small functional MERN application, professional architecture, validation, testing, documentation, genuine Code0 usage, a public repository, and independent understanding. The email was received on 17 Dec 2026 at 4:50 PM IST; the 72-hour deadline is 20 Dec 2026 at 4:50 PM IST (confirm the email timezone if needed).

## Milestones

- [ ] Extract the ZIP, open the folder in VS Code and read the architecture.
- [ ] Install Node.js and MongoDB or create a dedicated Atlas database.
- [ ] Copy the environment example and configure your actual database connection.
- [ ] Install dependencies and run both services; review how each file works.
- [ ] Install Code0 and perform 3–5 genuine development activities, not just a README rewrite.
- [ ] Complete tests, including database persistence, and test on desktop and mobile.
- [ ] Capture authentic screenshots or a short working demo using sample data.
- [ ] Document the real Code0 activities, testing results, and known limitations.
- [ ] Verify no secrets, credentials, personal data or node_modules are committed.
- [ ] Publish the repository as public and verify the link works when signed out.
- [ ] Submit before the deadline.

## Version control

In a terminal at the project root (after reviewing the files):

```bash
git init
git add .
git status
git diff --cached --stat
git commit -m "Initialize InternTrack MERN application"
```

Make meaningful commits for Code0-reviewed improvements, tests, bug fixes and documentation as you do them. Do not fabricate past commits or timestamps.

Create a new public repository named interntrack-mern on your own GitHub account. Do not initialize it with a conflicting README if pushing these existing files. Then run:

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/interntrack-mern.git
git push -u origin main
```

Check README, screenshots, and setup instructions on GitHub. Verify .env and node_modules are absent. If a credential was committed, rotate it immediately; merely removing it from the current branch does not remove it from history.

## Interview preparation: explain these points in your own words

1. Problem and why the feature scope is appropriate for 72 hours.
2. React state, component props, controlled form inputs, and when useEffect loads data.
3. Why useMemo filters an array; why metrics are calculated from all records.
4. HTTP methods and status codes (200, 201, 204, 400, 404, 503).
5. Express routing, validation middleware, and centralized error handling.
6. Mongoose schema, repository methods, and how persistence is verified after an API restart.
7. Why injection of a repository makes HTTP tests independent of the database.
8. Why credentials belong in server/.env, and why the app is local-only without authentication.
9. Code0 suggestions you accepted, modified or rejected; exact verification steps.
10. Remaining limitations and what you would improve next (authentication, pagination, reminder service).

## Submission email

To: career@frigga.cloud

Subject: Technical Assessment Submission – Software Developer Intern | Om Pramod Gulhane

Dear Arushi Ma'am,

Thank you for the opportunity to complete the technical assessment for the Software Developer Intern position.

Please find my MERN application, InternTrack, at the following public GitHub repository:

GitHub: [Replace with actual repository URL]
Demonstration: [Replace with actual demo URL if available, otherwise omit this line]

The repository contains the source code, README with setup instructions, screenshots, testing details, known limitations, and documentation of the development activities completed using Code0.

I look forward to your feedback and the opportunity to discuss the implementation.

Best regards,
Om Pramod Gulhane

Send this only once the stated evidence and repository are actually complete.
