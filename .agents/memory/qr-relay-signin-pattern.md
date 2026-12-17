---
name: QR relay sign-in pattern
description: A client-only "scan to sign in" flow built on a shared Firestore doc, and why it must be disclosed as a security trade-off rather than presented as real cross-device auth.
---

## The pattern

"Scan to sign in" implemented with only a Firestore/Realtime-DB doc and no backend:
the desktop creates a short-lived session doc (e.g. `qr_sessions/{id}`), renders it
as a QR code, an already-authenticated mobile device scans it and writes an
"approved" status plus the signed-in uid into that doc, and the desktop picks up the
uid via a snapshot listener and loads that user's profile.

**Why this is not real cross-device Firebase Auth:** there is no backend to mint a
custom token, so the desktop never actually receives a Firebase Auth session for
that user — it just loads their profile document by uid. Anyone who can read/guess
the session doc during its TTL window can trigger the same profile load. It's a
convenience relay, not a secured handoff.

**How to apply:** If asked to build this kind of flow again, keep the session TTL
short (seconds, not minutes), and explicitly tell the user it is a relay pattern with
this limitation — do not let it be mistaken for equivalent security to a real
password/OAuth login. If real security is required, the correct fix is a backend
endpoint that mints a Firebase custom token after verifying the approval, not a
client-only relay.
