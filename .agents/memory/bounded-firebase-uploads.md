---
name: Bounded Firebase uploads
description: Security invariant for enforcing a fixed upload count across Firestore and Storage under concurrency.
---

Use a fixed set of canonical Firestore slots and exactly one canonical Storage object per slot. Bind reservation, object metadata, finalization, replacement, and deletion to the same lease identifier.

**Why:** Owner-only Storage directories and per-file size/type rules still allow unlimited filenames. Client-count checks and unversioned reservations also fail under concurrent tabs.

**How to apply:** For bounded uploads, make excess objects structurally unaddressable, use Firestore transactions for slot lifecycle, require matching lease metadata in Storage rules, and use server-time-enforced expiry for abandoned reservations. When migrating existing objects, pin the exact Storage generation and Firestore update timestamp so concurrent replacements fail safely instead of being deleted.