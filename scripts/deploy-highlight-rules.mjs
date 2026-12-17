#!/usr/bin/env node
import { spawn } from 'node:child_process';
import { createAdminServices, verifyMigration, writeJson } from './highlight-migration.mjs';

const reportPath = process.argv[2] ?? 'reports/highlight-verification.json';
const report = await verifyMigration(createAdminServices());
await writeJson(reportPath, report);
if (!report.verified) {
  console.error(`Refusing to deploy rules: fresh migration verification failed. Review ${reportPath}.`);
  process.exit(1);
}

console.log(`Fresh migration verification passed and was written to ${reportPath}.`);
const child = spawn('firebase', [
  'deploy',
  '--project',
  report.projectId,
  '--only',
  'firestore:rules,storage',
], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
  env: {
    ...process.env,
    GCLOUD_PROJECT: report.projectId,
    FIREBASE_STORAGE_BUCKET: report.storageBucket,
  },
});
child.on('exit', (code) => process.exit(code ?? 1));