# Project Docs, Metadata & Code Documentation

Reference for `vibe-coding-documentation`. Read when creating or updating repository metadata, architecture docs, flow docs, function docstrings, or code comments.

## 1. Required Project Metadata (`docs/PROJECT_OVERVIEW.md`)

| Field | Required information |
|---|---|
| Program / project name | Official name used by the repository |
| Description | What it does and who uses it |
| Repository | Git remote URL, if available and safe |
| Project status | `prototype`, `development`, `testing`, `staging`, `production`, or `archived` |
| Version | Current version or `Not versioned` |
| Date created | Original creation date, if verifiable |
| Last modified | Date of latest meaningful project change |
| Last commit | Date and hash of latest local commit |
| Last push date | Only if verifiable from remote/hosting evidence |
| Developer / owner | Verified person or role; otherwise `TBD` |
| Team | Verified team name and members/roles; otherwise `TBD` |
| Technical lead | Verified technical decision owner; otherwise `TBD` |
| Technology stack | Languages, frameworks, databases, infrastructure, tools |
| Runtime / deployment | How and where the application runs |
| Entry points | Main app, API, worker, CLI, or scheduled-job entry points |
| Documentation owner | Person or role maintaining the docs |

### Date & Git Metadata Rules

- Use ISO 8601 dates (`YYYY-MM-DD`). Include timezone for timestamps.
- Distinguish **file modified date**, **last commit date**, and **last push date** — they are not interchangeable.
- Determine push information only from remote-tracking refs, hosting-provider metadata, CI/CD records, or an explicit push/release log.
- If push date cannot be verified, write `Not available from local Git metadata`; never substitute the last commit date.
- Do not treat filesystem timestamps as the original creation date unless project records establish that meaning.
- Update `Last modified` only on meaningful project changes, not on reads.

Suggested YAML metadata block (populate from evidence; do not copy sample placeholders literally):

```yaml
program_name: "<official project name>"
description: "<one-line purpose>"
project_status: "development"
version: "<version or Not versioned>"
date_created: "YYYY-MM-DD or TBD"
last_modified: "YYYY-MM-DD"
last_commit_date: "YYYY-MM-DD or TBD"
last_commit_hash: "<short hash or TBD>"
last_push_date: "YYYY-MM-DD or Not verifiable"
developer_owner: "<verified name or TBD>"
team: "<verified team or TBD>"
technical_lead: "<verified name or TBD>"
documentation_owner: "<verified name or TBD>"
repository: "<remote URL or TBD>"
```

## 2. Recommended Documentation Structure

Follow existing repository conventions first. Otherwise:

```text
project/
├── README.md
├── CHANGELOG.md
├── CONTRIBUTING.md
├── docs/
│   ├── PROJECT_OVERVIEW.md
│   ├── ARCHITECTURE.md
│   ├── SYSTEM_FLOWS.md
│   ├── DATA_MODEL.md
│   ├── API_REFERENCE.md
│   ├── SETUP_AND_RUN.md
│   ├── TEST_STRATEGY.md
│   ├── DECISIONS/
│   │   └── ADR-0001-example.md
│   └── modules/
│       └── <module-name>.md
├── src/
└── tests/
```

Create only documents that are relevant; for small projects, combine documents rather than generating empty boilerplate.

### `README.md`
Include purpose, features, intended users, stack, prerequisites, installation, setup, safe environment-variable placeholders, dev/test/lint/build commands, architecture links, known limitations, status, and contribution process if known. Never include real secrets.

### `ARCHITECTURE.md`
Document system context, external dependencies, components and responsibilities, interactions and boundaries, data stores, authentication/authorization boundaries, error handling, logging, retries, background processing, deployment topology, and important trade-offs.

### `SYSTEM_FLOWS.md`
For every important user, API, background-job, or integration flow, record:
1. Flow name and purpose.
2. Trigger or entry point.
3. Preconditions and permissions.
4. Ordered steps and functions/modules involved.
5. Data read, created, changed, or deleted.
6. External services called.
7. Success result.
8. Failure paths, retries, and recovery behavior.
9. Security and validation checks.
10. Related tests.

Use Mermaid diagrams only when they clarify real implementation — never document steps the code does not implement:

```mermaid
flowchart TD
    A[Request received] --> B[Validate input]
    B --> C{Authorized?}
    C -- No --> D[Return access error]
    C -- Yes --> E[Execute service]
    E --> F{Operation successful?}
    F -- Yes --> G[Return result]
    F -- No --> H[Log safe error and return failure]
```

## 3. Function & Module Documentation

Document every public/exported function, API handler, service method, complex helper, and non-obvious internal function using the language's standard format (JSDoc/TSDoc, Python docstrings, etc.):

- **Purpose:** Why it exists.
- **Inputs:** Parameters, types, valid ranges/formats, defaults.
- **Output:** Return type and meaning.
- **Side effects:** Database writes, network calls, file changes, state mutations, emitted events.
- **Errors:** Exceptions, error results, and triggering conditions.
- **Dependencies:** Important modules, services, or external systems.
- **Security:** Authentication, authorization, validation, sensitive-data handling.
- **Usage:** Short example for important public APIs.

### TypeScript Example

```ts
/**
 * Retrieves an account using its unique identifier.
 *
 * @param accountId - Non-empty account identifier.
 * @returns The account when found, otherwise null.
 * @throws AccountServiceError when the data store is unavailable.
 *
 * Side effects: Performs a read-only database query.
 * Security: The caller must authorize access before exposing the result.
 */
async function getAccountById(accountId: string): Promise<Account | null> {
  // Implementation
}
```

### Python Example

```python
def calculate_invoice_total(items: list[InvoiceItem]) -> Decimal:
    """Calculate the total amount for the supplied invoice items.

    Args:
        items: Invoice line items with quantity and unit price.

    Returns:
        Total invoice amount as a Decimal.

    Raises:
        ValueError: If an item has an invalid quantity or price.

    Side effects:
        None. This function performs no I/O.
    """
```

Do not add inaccurate tags or claim a function is pure when it performs I/O.

## 4. Code Comment Standard

Comment only what is not obvious from the code:
- Why a non-obvious approach was chosen.
- Business rules and domain constraints.
- Important validation or authorization decisions.
- Workarounds for framework, browser, database, or third-party limitations.
- Concurrency, ordering, caching, retry, or performance constraints.
- Risky operations and irreversible side effects.

Avoid syntax narration (e.g., `// Increment i` above `i++`). Prefer intent:

```js
// Retry only transient gateway errors; validation failures will not succeed on retry.
```

Keep comments near the code they explain and remove stale comments. Use `TODO(owner): description` only for real follow-up work (add ticket/date when known) and `FIXME(owner): description` for confirmed defects. Do not leave placeholder comments in completed code.
