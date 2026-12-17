# Highlight security-rule rollout

Use Application Default Credentials for an account authorized to read and write
Firestore and Cloud Storage. Set `GCLOUD_PROJECT` and `FIREBASE_STORAGE_BUCKET`
to the production project and bucket. The configured production rules target is
`uba-dashboard.firebasestorage.app`; verification must use that exact bucket.
The committed `.firebaserc` maps the `production` Storage target for both live
deployment and rules-emulator testing.

1. Run `npm run highlights:inventory`. Review
   `reports/highlight-inventory.json`, especially every `manualReview` entry.
   Resolve every manual-review item before rollout; unresolved records make
   verification fail. Nothing in this process silently deletes them.
2. Preserve that inventory report, then run `npm run highlights:migrate`.
   The command copies each eligible legacy object into an available canonical
   slot, writes ready metadata with a migration lease, and only then removes the
   legacy object. Failures remain in the result report and produce a non-zero
   exit code.
3. Run `npm run highlights:verify`. It confirms that no valid legacy clip was
   left unmigrated and that every canonical record has ready-state, lease, path,
   and Storage-object invariants. It also inventories the Storage prefix itself,
   so an orphaned or concurrently replaced legacy object blocks rollout even
   when its old Firestore document is gone. Invalid or excess clips stay listed
   for manual review and are not deleted.
4. Only after verification passes, deploy with
   `npm run deploy:highlight-rules`. This command performs verification again
   against live Firestore and Storage immediately before deployment and refuses
   to deploy unless it passes. Firebase predeploy hooks also block direct rules
   deployment unless a successful verification is less than ten minutes old.
   Direct Firebase CLI deployment is intentionally blocked unless
   `GCLOUD_PROJECT` identifies the same project recorded in that report.

The migration is designed to be rerun safely. If a destination becomes occupied
or a source changes during migration, that item fails explicitly rather than
overwriting data.

The deployed Storage rules retain owner-only read access to the old
`highlightClips/{uid}/{filename}` shape but prohibit writes there. This closes
the verification-to-deployment race for stale clients while canonical slots
remain the only writable format.