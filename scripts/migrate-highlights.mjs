#!/usr/bin/env node
import {
  applyMigration,
  createAdminServices,
  inventory,
  readJson,
  verifyMigration,
  writeJson,
} from './highlight-migration.mjs';

const [command, path = `reports/highlight-${command ?? 'unknown'}.json`] = process.argv.slice(2);
const services = createAdminServices();

if (command === 'inventory') {
  const report = await inventory(services);
  await writeJson(path, report);
  console.log(`Inventory written to ${path}: ${report.totals.plannedMigrations} planned, ${report.totals.manualReview} need manual review.`);
} else if (command === 'apply') {
  const plan = await readJson(path);
  const result = await applyMigration({ ...services, plan });
  const resultPath = path.replace(/\.json$/, '.result.json');
  await writeJson(resultPath, result);
  console.log(`Migration result written to ${resultPath}: ${result.applied.length} applied, ${result.failures.length} failed.`);
  if (result.failures.length) process.exitCode = 1;
} else if (command === 'verify') {
  const report = await verifyMigration(services);
  await writeJson(path, report);
  console.log(`Verification written to ${path}: ${report.verified ? 'PASSED' : 'FAILED'}; ${report.manualReview.length} records need manual review.`);
  if (!report.verified) process.exitCode = 1;
} else {
  console.error('Usage: node scripts/migrate-highlights.mjs inventory|apply|verify [report.json]');
  process.exitCode = 2;
}