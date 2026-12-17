import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { applicationDefault, getApps, initializeApp } from 'firebase-admin/app';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';

const SLOT_IDS = ['slot-1', 'slot-2', 'slot-3'];
const TYPES = new Set(['video/mp4', 'video/webm', 'video/quicktime']);
const MAX_BYTES = 100 * 1024 * 1024;

export function isCanonicalStoragePath(path) {
  const parts = path.split('/');
  return parts.length === 4
    && parts[0] === 'highlightClips'
    && Boolean(parts[1])
    && SLOT_IDS.includes(parts[2])
    && parts[3] === 'clip';
}

export function classifyHighlights(records) {
  const byOwner = new Map();
  for (const record of records) {
    const list = byOwner.get(record.ownerId) ?? [];
    list.push(record);
    byOwner.set(record.ownerId, list);
  }

  const migrations = [];
  const manualReview = [];
  for (const [ownerId, ownerRecords] of byOwner) {
    const occupied = new Set(ownerRecords.filter((r) => SLOT_IDS.includes(r.id)).map((r) => r.id));
    const freeSlots = SLOT_IDS.filter((id) => !occupied.has(id));
    const legacy = ownerRecords
      .filter((r) => !SLOT_IDS.includes(r.id))
      .sort((a, b) => (a.createdAtMillis ?? 0) - (b.createdAtMillis ?? 0));

    for (const record of legacy) {
      const problems = validateLegacy(record);
      if (problems.length) {
        manualReview.push({ ownerId, documentPath: record.documentPath, reasons: problems });
      } else if (!freeSlots.length) {
        manualReview.push({
          ownerId,
          documentPath: record.documentPath,
          reasons: ['more than three clips would remain for this player'],
        });
      } else {
        const slotId = freeSlots.shift();
        migrations.push({
          ...record,
          slotId,
          destinationPath: `highlightClips/${ownerId}/${slotId}/clip`,
        });
      }
    }
  }
  return { migrations, manualReview };
}

function validateLegacy(record) {
  const problems = [];
  if (!record.ownerId) problems.push('owner cannot be determined from document path');
  if (!record.storagePath || typeof record.storagePath !== 'string') problems.push('missing storagePath');
  if (!record.name || typeof record.name !== 'string') problems.push('missing name');
  if (!Number.isFinite(record.size) || record.size <= 0 || record.size > MAX_BYTES) problems.push('invalid size');
  if (!TYPES.has(record.contentType)) problems.push('unsupported contentType');
  return problems;
}

export async function inventory({ db, bucket }) {
  const snapshot = await db.collectionGroup('highlightClips').get();
  const records = await Promise.all(snapshot.docs.map(async (item) => {
    const data = item.data();
    const ownerId = item.ref.parent.parent?.id ?? '';
    const storagePath = data.storagePath;
    let objectExists = false;
    let objectGeneration = null;
    if (typeof storagePath === 'string') {
      [objectExists] = await bucket.file(storagePath).exists();
      if (objectExists) {
        const [metadata] = await bucket.file(storagePath).getMetadata();
        objectGeneration = metadata.generation ?? null;
      }
    }
    return {
      id: item.id,
      ownerId,
      documentPath: item.ref.path,
      name: data.name,
      storagePath,
      size: data.size,
      contentType: data.contentType,
      createdAtMillis: data.createdAt?.toMillis?.() ?? null,
      documentUpdateTime: item.updateTime
        ? { seconds: item.updateTime.seconds, nanoseconds: item.updateTime.nanoseconds }
        : null,
      objectExists,
      objectGeneration,
    };
  }));

  const classified = classifyHighlights(records);
  for (const migration of classified.migrations.filter((item) => !item.objectExists)) {
    classified.manualReview.push({
      ownerId: migration.ownerId,
      documentPath: migration.documentPath,
      reasons: ['referenced Storage object does not exist'],
    });
  }
  classified.migrations = classified.migrations.filter((item) => item.objectExists);
  return {
    generatedAt: new Date().toISOString(),
    totals: {
      records: records.length,
      canonical: records.filter((r) => SLOT_IDS.includes(r.id)).length,
      plannedMigrations: classified.migrations.length,
      manualReview: classified.manualReview.length,
    },
    ...classified,
  };
}

export async function applyMigration({ db, bucket, plan }) {
  const applied = [];
  const failures = [];
  for (const item of plan.migrations) {
    const uploadId = `migration-${randomUUID()}`;
    const token = randomUUID();
    const source = bucket.file(item.storagePath, { generation: item.objectGeneration });
    const destination = bucket.file(item.destinationPath);
    let destinationGeneration;
    let committed = false;
    try {
      const targetRef = db.doc(`users/${item.ownerId}/highlightClips/${item.slotId}`);
      const sourceRef = db.doc(item.documentPath);
      const target = await targetRef.get();
      if (target.exists) throw new Error(`destination ${targetRef.path} is already occupied`);

      await source.copy(destination, {
        preconditionOpts: { ifGenerationMatch: 0 },
      });
      const [copiedMetadata] = await destination.getMetadata();
      destinationGeneration = copiedMetadata.generation;
      await destination.setMetadata({
        contentType: item.contentType,
        metadata: { uploadId, firebaseStorageDownloadTokens: token },
      }, {
        preconditionOpts: { ifGenerationMatch: destinationGeneration },
      });
      const url = `https://firebasestorage.googleapis.com/v0/b/${bucket.name}/o/${encodeURIComponent(item.destinationPath)}?alt=media&token=${token}`;

      await db.runTransaction(async (transaction) => {
        const currentTarget = await transaction.get(targetRef);
        const currentSource = await transaction.get(sourceRef);
        if (currentTarget.exists) throw new Error(`destination ${targetRef.path} became occupied`);
        if (!currentSource.exists) throw new Error(`legacy document ${sourceRef.path} no longer exists`);
        const currentUpdateTime = currentSource.updateTime;
        if (
          !currentUpdateTime
          || currentUpdateTime.seconds !== item.documentUpdateTime?.seconds
          || currentUpdateTime.nanoseconds !== item.documentUpdateTime?.nanoseconds
        ) {
          throw new Error(`legacy document ${sourceRef.path} changed after inventory`);
        }
        transaction.set(targetRef, {
          id: item.slotId,
          ownerId: item.ownerId,
          name: item.name,
          url,
          storagePath: item.destinationPath,
          size: item.size,
          contentType: item.contentType,
          uploadId,
          status: 'ready',
          createdAt: currentSource.data().createdAt ?? FieldValue.serverTimestamp(),
        });
        transaction.delete(sourceRef);
      });
      committed = true;
      applied.push({ ownerId: item.ownerId, from: item.documentPath, to: targetRef.path });
    } catch (error) {
      if (!committed && destinationGeneration) {
        await destination.delete({
          ignoreNotFound: true,
          preconditionOpts: { ifGenerationMatch: destinationGeneration },
        }).catch(() => undefined);
      }
      failures.push({ ownerId: item.ownerId, documentPath: item.documentPath, error: String(error) });
      continue;
    }

    if (item.storagePath !== item.destinationPath) {
      await source.delete({ ignoreNotFound: true }).catch((error) => {
        failures.push({
          ownerId: item.ownerId,
          documentPath: item.documentPath,
          error: `canonical migration committed, but legacy Storage cleanup needs manual review: ${String(error)}`,
        });
      });
    }
  }
  return { applied, failures };
}

export async function verifyMigration({ db, bucket }) {
  const report = await inventory({ db, bucket });
  const canonicalProblems = [];
  const canonical = await db.collectionGroup('highlightClips').get();
  for (const item of canonical.docs.filter((doc) => SLOT_IDS.includes(doc.id))) {
    const data = item.data();
    const ownerId = item.ref.parent.parent?.id;
    const expectedPath = `highlightClips/${ownerId}/${item.id}/clip`;
    const reasons = [];
    if (data.ownerId !== ownerId) reasons.push('ownerId mismatch');
    if (data.id !== item.id) reasons.push('id mismatch');
    if (data.status !== 'ready') reasons.push('status is not ready');
    if (!data.uploadId) reasons.push('missing upload lease');
    if (data.storagePath !== expectedPath) reasons.push('non-canonical storagePath');
    const object = bucket.file(expectedPath);
    const [exists] = await object.exists();
    if (!exists) {
      reasons.push('canonical Storage object is missing');
    } else {
      const [metadata] = await object.getMetadata();
      if (metadata.metadata?.uploadId !== data.uploadId) reasons.push('Storage upload lease mismatch');
      if (metadata.contentType !== data.contentType) reasons.push('Storage contentType mismatch');
      if (Number(metadata.size) !== data.size) reasons.push('Storage size mismatch');
    }
    if (reasons.length) canonicalProblems.push({ documentPath: item.ref.path, reasons });
  }
  const [storedObjects] = await bucket.getFiles({ prefix: 'highlightClips/' });
  const legacyStorageObjects = await Promise.all(
    storedObjects
      .filter((object) => !object.name.endsWith('/') && !isCanonicalStoragePath(object.name))
      .map(async (object) => {
        const [metadata] = await object.getMetadata();
        return {
          storagePath: object.name,
          generation: metadata.generation ?? null,
          size: Number(metadata.size),
          contentType: metadata.contentType ?? null,
          reason: 'non-canonical Storage object requires manual reconciliation',
        };
      }),
  );
  return {
    verifiedAt: new Date().toISOString(),
    projectId: db.projectId,
    storageBucket: bucket.name,
    verified: report.migrations.length === 0
      && report.manualReview.length === 0
      && legacyStorageObjects.length === 0
      && canonicalProblems.length === 0,
    remainingMigratableLegacyRecords: report.migrations,
    manualReview: report.manualReview,
    legacyStorageObjects,
    canonicalProblems,
  };
}

export async function writeJson(path, value) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, `${JSON.stringify(value, null, 2)}\n`);
}

export async function readJson(path) {
  return JSON.parse(await readFile(path, 'utf8'));
}

export function createAdminServices() {
  const projectId = process.env.GCLOUD_PROJECT || process.env.FIREBASE_PROJECT_ID;
  const storageBucket = process.env.FIREBASE_STORAGE_BUCKET;
  if (!projectId || !storageBucket) {
    throw new Error('Set GCLOUD_PROJECT (or FIREBASE_PROJECT_ID) and FIREBASE_STORAGE_BUCKET before running migration commands.');
  }
  const app = getApps()[0] ?? initializeApp({ credential: applicationDefault(), projectId, storageBucket });
  return { db: getFirestore(app), bucket: getStorage(app).bucket(storageBucket) };
}