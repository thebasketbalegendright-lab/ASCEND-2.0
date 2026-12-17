---
name: Atomic Firestore event coupling
description: Prevent replay when a counter update is authorized by a linked immutable event.
---

When an atomic Firestore write couples an immutable event to a counter increment, require the event not to exist before the write as well as validating it with `getAfter`.

**Why:** A `getAfter` check alone also succeeds for an event created by an earlier write, allowing that old event to authorize repeated standalone increments.

**How to apply:** In the counter update rule, combine pre-write nonexistence with post-write event field validation. Test direct reuse of an existing event without attempting to recreate it.