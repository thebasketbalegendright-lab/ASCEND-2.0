---
name: Ascendite check-in rewards
description: The durable duplicate-prevention rule for Ascendite fan-point awards.
---

Ascendite arena check-ins award fan points once per arena per UTC calendar day. Awards must use a stable action key and update the balance transactionally; repeated scans or network retries return the existing balance without adding points.

**Why:** Physical QR codes and authentication redirects can trigger the same check-in more than once. Idempotent keys prevent accidental duplicate rewards while still allowing a fan to earn points at different arenas.

**How to apply:** Any new fan-points activity must define a stable, user-action-specific award key and route through the shared transactional award mechanism rather than incrementing the profile balance directly.