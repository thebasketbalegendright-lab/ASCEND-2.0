# Memory Index

- [Firestore permission-denied diagnosis](firestore-permission-denied-diagnosis.md) — blanket-deny security rules look identical to an auth bug in app logs; verify rules directly via REST before assuming code is broken.
- [QR relay sign-in pattern](qr-relay-signin-pattern.md) — client-only "scan to sign in" via a shared Firestore doc is a convenience relay, not real cross-device Firebase Auth; must be disclosed as a trade-off.
- [Ascendite check-in rewards](ascendite-checkin-rewards.md) — fan points award once per arena per UTC day; use idempotent award keys so retries never double-credit.
- [WebGL preview fallback](webgl-preview-fallback.md) — gate renderer creation because headless Replit screenshots may lack WebGL even when normal browsers support it.
- [Bounded Firebase uploads](bounded-firebase-uploads.md) — enforce clip limits with canonical slots and lease-matched lifecycle rules; owner-only folders alone do not cap object count.
- [Atomic Firestore event coupling](atomic-firestore-event-coupling.md) — getAfter validates a linked event but does not prove it is new; require pre-write nonexistence to stop replayed increments.
- [Local Supabase SQL testing](local-supabase-sql-testing.md) — bare PostgreSQL needs Supabase auth roles, auth.uid(), and realtime publication stubs before anti-cheat migrations can be tested.
