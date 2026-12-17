---
name: Firestore permission-denied diagnosis
description: How to tell a locked-down Firestore ruleset apart from a real app auth bug, and how to verify a fix without console access.
---

## The problem

A freshly authenticated Firebase user getting `permission-denied` writing/reading their
*own* `users/{uid}` doc looks like an app bug (stale token, wrong uid, race with
`onAuthStateChanged`) but can just as easily be a Firestore ruleset that denies
everything — e.g. a project's default test-mode rules expired, or rules were never
opened past `allow read, write: if false;`. Firebase Auth itself can be fully healthy
(signup/login working) while Firestore is completely locked down; the two are
independent products with independent access control.

## How to tell the difference without console access

Bypass the app and hit the REST APIs directly (Identity Toolkit for
`accounts:signUp`, Firestore REST for reads/writes) using a throwaway test account:
unauthenticated write → expect 403 by design; authenticated write to the user's own
doc → should be 200. If the authenticated-own-doc case is also 403, the ruleset is
the problem, not the app. Clean up the throwaway auth user and any test docs after.

**Why:** No service-account/admin credentials are typically available in the dev
sandbox, and there is no `firestore.rules` file in the repo to inspect — direct REST
calls are the only way to confirm behavior without asking the user to open Firebase
console themselves.

**How to apply:** When Firestore calls fail with `permission-denied` right after
wiring up new Firestore-backed features, run this REST diagnostic before spending
time debugging the app's auth/token logic. Only ask the user to edit rules in the
Firebase console once the ruleset is confirmed as the actual cause — give them exact
rules text scoped to the collections in use, then re-run the same REST diagnostic
after they publish to confirm before resuming app-level testing.
