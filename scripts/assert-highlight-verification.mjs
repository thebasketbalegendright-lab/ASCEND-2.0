#!/usr/bin/env node
import { readJson } from './highlight-migration.mjs';

const reportPath = process.argv[2] ?? 'reports/highlight-verification.json';
const expectedBucket = process.argv[3] || process.env.FIREBASE_STORAGE_BUCKET;
const report = await readJson(reportPath).catch(() => null);
const verifiedAt = Date.parse(report?.verifiedAt ?? '');
const age = Date.now() - verifiedAt;
const fresh = Number.isFinite(age) && age >= 0 && age <= 10 * 60 * 1000;
const expectedProject = process.env.GCLOUD_PROJECT || process.env.FIREBASE_PROJECT_ID;
const projectMatches = Boolean(expectedProject) && report?.projectId === expectedProject;
const bucketMatches = !expectedBucket || report?.storageBucket === expectedBucket;

if (!report?.verified || !fresh || !projectMatches || !bucketMatches) {
  console.error(
    `Refusing to deploy highlight rules: ${reportPath} must contain a successful verification from the last 10 minutes.`,
  );
  process.exit(1);
}

console.log(
  `Highlight migration verification is fresh for ${report.projectId}/${report.storageBucket}.`,
);