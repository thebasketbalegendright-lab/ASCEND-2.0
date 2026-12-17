---
name: Local Supabase SQL testing
description: Why anti-cheat migrations cannot run unmodified against an empty local PostgreSQL database
---

Use an isolated database with minimal Supabase auth-role and publication stubs when testing migration SQL locally; never run destructive tests against the connected project just to satisfy a local check.

**Why:** Bare PostgreSQL lacks the Supabase-provided auth schema, authenticated/anon roles, and realtime publication. The earlier check-in migration also assumes a legacy table shape when upgrading an existing database, so it is not a fresh-database bootstrap. A naive local run failed for environmental reasons before reaching the anti-cheat assertions.

**How to apply:** Bootstrap a disposable database with the required Supabase primitives and a compatible check-in table, run the hardening migration followed by rollback-based tests, then drop the database. Treat this as a local compatibility harness, not proof that the migration has been applied to production.