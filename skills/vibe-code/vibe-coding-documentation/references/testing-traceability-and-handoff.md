# Testing, Traceability & Handoff

Reference for `vibe-coding-documentation`. Read when specifying test cases, maintaining `CHANGELOG.md`, recording release traceability, or producing the completion handoff report.

## 1. Test Case Requirements

Identify relevant tests for every new or changed behavior across:
- **Unit:** Individual functions and business rules.
- **Integration:** Database, API, queue, filesystem, and service interactions.
- **End-to-end:** Critical user journeys.
- **Regression:** Previously broken behavior.
- **Security:** Authentication, authorization, input validation, access boundaries, and sensitive-data exposure.

Cover success paths, missing/malformed/boundary inputs, unauthorized access, dependency failures/timeouts, duplicate requests, data consistency, rollback behavior, and regression cases.

### Test Case Schema

| Field | Description |
|---|---|
| Test ID | Stable identifier, e.g. `AUTH-001` |
| Feature/module | Area under test |
| Scenario | What is verified |
| Preconditions | Required state, role, or setup |
| Input | Safe representative input |
| Steps | Actions performed |
| Expected result | Observable expected behavior |
| Actual result | Latest observed result |
| Status | `Pass`, `Fail`, `Blocked`, or `Not run` |
| Test type | `Unit`, `Integration`, `E2E`, `Regression`, or `Security` |
| Automation reference | Test file or test name |

### Example Test Matrix

| Test ID | Scenario | Input / Preconditions | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| USER-001 | Retrieve existing user | Valid user ID | User details returned | Not run | Not run |
| USER-002 | Retrieve unknown user | Unknown user ID | Not-found result | Not run | Not run |
| USER-003 | Reject invalid ID | Empty ID | Validation error | Not run | Not run |
| USER-004 | Reject unauthorized access | User without permission | Access denied | Not run | Not run |

Never mark a test `Pass` unless it was actually executed and passed. Label manual tests explicitly as manual.

## 2. Change & Release Traceability (`CHANGELOG.md`)

```markdown
# Changelog

## [Unreleased]
### Added
### Changed
### Fixed
### Security
### Tests
### Documentation

## [1.0.0] - YYYY-MM-DD
### Added
- ...
```

For significant work, record:
- Change/ticket ID, date, verified developer/author, and team
- Affected files/modules, summary, and reason
- Tests added/updated, commands executed, and exact results
- Risks, migrations, and rollback notes
- Commit hash and push/release evidence

Note: Git author metadata evidences a commit author, not necessarily the current maintainer or project owner.

## 3. Required Completion Report

Provide this report at the end of every substantial coding task. Use `Not provided`, `Not run`, or `Not verifiable` where appropriate. Identify AI contributions separately from the accountable human owner/reviewer.

```markdown
## Development Handoff

- Program:
- Feature / task:
- Date:
- Developer / AI contributor:
- Team:
- Files changed:
- Functions / flows changed:
- Behavior implemented:
- Documentation updated:
- Tests added or updated:
- Tests executed:
- Test results:
- Lint / type check / build:
- Known issues:
- Risks / migration notes:
- Git commit:
- Last push date:
- Push evidence:
- Next actions:
```
