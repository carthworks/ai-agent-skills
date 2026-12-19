---
name: database-migrations-safety
description: |
  Guides safe, zero-downtime relational database schema migrations using the
  expand-and-contract pattern, concurrent index creation, NOT VALID constraints,
  lock timeouts, batched backfills, and reversible rollbacks. Use when writing,
  reviewing, or planning SQL, Prisma, Drizzle, Alembic, or Flyway migrations.
  Do NOT use for read-only analytical queries or schema-less NoSQL prototyping.
license: Apache-2.0
metadata:
  version: v1
  publisher: carthworks
  tags:
    - database
    - migrations
    - postgres
    - sql
    - zero-downtime
    - data
---

# Safe Zero-Downtime Database Migrations

## Core Rule

Assume old and new application code run **simultaneously** during deployment. Never ship a migration that breaks the currently running release or takes a prolonged `ACCESS EXCLUSIVE` lock on a hot table.

## Expand-and-Contract Pattern (Renaming / Changing Columns)

Never `ALTER TABLE ... RENAME COLUMN` or drop a column in a single release:

1. **Expand**: Add the new column as nullable (no rewrite). Deploy code that **writes both** old and new columns and reads old (falling back to new).
2. **Backfill**: Populate historical rows in small throttled batches (e.g., 1,000–5,000 rows per transaction with short pauses) to avoid WAL spikes and lock contention.
3. **Switch**: Deploy code reading from the new column (still dual-writing briefly for rollback safety).
4. **Contract**: After confirming zero reads of the old column, drop constraints/writes and finally drop the old column in a separate migration.

## PostgreSQL Safety Patterns

### Always Set Lock & Statement Timeouts
```sql
SET lock_timeout = '2s';
SET statement_timeout = '30s';
```
Failing fast prevents a blocked DDL migration from queuing all reads/writes behind it and causing an outage.

### Non-Blocking Index Creation
```sql
-- ❌ Locks writes on the table until complete
CREATE INDEX idx_orders_user_id ON orders (user_id);

-- ✅ Allows concurrent reads and writes (must run outside a transaction block)
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_orders_user_id ON orders (user_id);
```

### Safe NOT NULL & Foreign Key Constraints
```sql
-- Step 1: Add constraint without scanning existing rows (brief metadata lock)
ALTER TABLE orders
  ADD CONSTRAINT fk_orders_user
  FOREIGN KEY (user_id) REFERENCES users (id) NOT VALID;

-- Step 2: Validate existing rows without blocking writes
ALTER TABLE orders VALIDATE CONSTRAINT fk_orders_user;
```
For `NOT NULL`, add a `CHECK (col IS NOT NULL) NOT VALID`, validate it, then in PostgreSQL 12+ `SET NOT NULL` reuses the validated check without a full table scan.

### Safe Defaults
- In PostgreSQL 11+, `ADD COLUMN x text NOT NULL DEFAULT 'active'` with a **constant** default is metadata-only and safe.
- Avoid **volatile** defaults (e.g., `uuid_generate_v4()` on huge tables without testing rewrite behavior) or heavy `ALTER COLUMN TYPE` (use expand-and-contract instead).

## Pre-Deploy Checklist

- [ ] Migration runs cleanly forward **and** has a documented rollback/down strategy (or forward-fix plan for destructive drops).
- [ ] `lock_timeout` and `statement_timeout` are set for DDL migrations.
- [ ] Large-table indexes use `CONCURRENTLY` (outside transactions) and verify validity (`pg_index.indisvalid`).
- [ ] New constraints use `NOT VALID` followed by `VALIDATE CONSTRAINT`.
- [ ] Column renames/removals/type changes follow expand-and-contract across separate deploys.
- [ ] Data backfills are batched, resumable, and idempotent (not inside schema DDL).
- [ ] Tested against a staging/anonymized snapshot of realistic row counts.
- [ ] Explicit human approval obtained before running destructive drops/truncates in production.
