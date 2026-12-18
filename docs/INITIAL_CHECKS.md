# Historical baseline checks

These results are for the initial scaffold on 18 December 2026, before the candidate's Code0 development activities.

| Check | Baseline result |
| --- | --- |
| Dependency installation | Passed |
| Automated validation and Express HTTP tests | 11 passed |
| React production build | Passed |
| Dedicated MongoDB integration test | Skipped (no configured test URI) |
| Browser and Code0 verification | Not yet performed at the baseline stage |

Environment for baseline checks: Node.js 24.24.0 and npm 11.21.3.

Subsequent work expanded automated coverage to 22 tests, improved the frontend, and verified manual MongoDB CRUD/persistence locally. See [TESTING.md](TESTING.md) and [CODE0_LOG.md](CODE0_LOG.md) for the later results.
