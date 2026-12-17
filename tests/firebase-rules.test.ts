import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import { collection, deleteDoc, doc, getDoc, getDocs, query, serverTimestamp, setDoc, where, writeBatch } from 'firebase/firestore';
import { getBytes, ref, uploadBytes } from 'firebase/storage';
import { afterAll, beforeAll, beforeEach, describe, it } from 'vitest';
import { readFile } from 'node:fs/promises';

const PROJECT_ID = 'demo-highlight-rules-test';
let environment: RulesTestEnvironment;

beforeAll(async () => {
  environment = await initializeTestEnvironment({
    projectId: PROJECT_ID,
    firestore: { rules: await readFile('firestore.rules', 'utf8') },
    storage: { rules: await readFile('storage.rules', 'utf8') },
  });
});

beforeEach(async () => {
  await environment.clearFirestore();
  await environment.clearStorage();
});

afterAll(async () => {
  await environment.cleanup();
});

function clip(ownerId: string, id: string) {
  return {
    id,
    ownerId,
    name: 'play.mp4',
    url: 'https://example.com/play.mp4',
    storagePath: `highlightClips/${ownerId}/${id}/clip`,
    size: 1024,
    contentType: 'video/mp4',
    uploadId: 'upload-1',
    status: 'ready',
    createdAt: new Date(),
  };
}

describe('highlight Firestore rules', () => {
  it('only lets a player access their own metadata', async () => {
    const owner = environment.authenticatedContext('player-1').firestore();
    const stranger = environment.authenticatedContext('player-2').firestore();
    const path = 'users/player-1/highlightClips/slot-1';

    await assertSucceeds(setDoc(doc(owner, path), clip('player-1', 'slot-1')));
    await assertSucceeds(getDoc(doc(owner, path)));
    await assertFails(getDoc(doc(stranger, path)));
    await assertFails(deleteDoc(doc(stranger, path)));
  });

  it('makes a fourth clip impossible even when writes are concurrent', async () => {
    const player = environment.authenticatedContext('player-1').firestore();
    const writes = ['slot-1', 'slot-2', 'slot-3'].map((id) =>
      setDoc(doc(player, `users/player-1/highlightClips/${id}`), clip('player-1', id)),
    );
    await assertSucceeds(Promise.all(writes));
    await assertFails(
      setDoc(
        doc(player, 'users/player-1/highlightClips/slot-4'),
        clip('player-1', 'slot-4'),
      ),
    );
  });

  it('only permits server-aged pending reservations to be cleared', async () => {
    const player = environment.authenticatedContext('player-1').firestore();
    const path = 'users/player-1/highlightClips/slot-1';
    await environment.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), path), {
        id: 'slot-1',
        ownerId: 'player-1',
        status: 'uploading',
        uploadId: 'pending-upload',
        name: 'play.mp4',
        storagePath: 'highlightClips/player-1/slot-1/clip',
        size: 1024,
        contentType: 'video/mp4',
        createdAt: new Date(),
      });
    });
    await assertFails(deleteDoc(doc(player, path)));

    await environment.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), path), {
        id: 'slot-1',
        ownerId: 'player-1',
        status: 'uploading',
        uploadId: 'expired-upload',
        name: 'play.mp4',
        storagePath: 'highlightClips/player-1/slot-1/clip',
        size: 1024,
        contentType: 'video/mp4',
        createdAt: new Date(Date.now() - 61 * 60 * 1000),
      });
    });
    await assertSucceeds(deleteDoc(doc(player, path)));
  });
});

describe('authentication profile Firestore rules', () => {
  it('requires the server-issued trusted-device claim to create profiles', async () => {
    const untrusted = environment.authenticatedContext('player-1').firestore();
    const trusted = environment.authenticatedContext('player-2', {
      deviceId: 'trusted-device-2',
    }).firestore();
    const profile = {
      uid: 'player-1',
      email: 'player@example.com',
      fullName: 'Player One',
      username: 'player_one',
      role: 'ascender',
      userType: 'player',
      createdAt: new Date().toISOString(),
    };

    await assertFails(setDoc(doc(untrusted, 'users/player-1'), profile));
    await assertSucceeds(setDoc(doc(trusted, 'users/player-2'), {
      ...profile,
      uid: 'player-2',
      email: 'trusted@example.com',
    }));
  });

  it('allows a trusted account to create a complete profile and rejects missing required fields', async () => {
    const trusted = environment.authenticatedContext('player-3', {
      deviceId: 'trusted-device-3',
    }).firestore();
    const trustedMissingField = environment.authenticatedContext('player-4', {
      deviceId: 'trusted-device-4',
    }).firestore();
    const profilePath = 'users/player-3';
    const profile = {
      uid: 'player-3',
      email: 'player@example.com',
      fullName: 'Player One',
      username: 'player_one',
      role: 'ascender',
      userType: 'player',
      createdAt: new Date().toISOString(),
    };

    await assertSucceeds(setDoc(doc(trusted, profilePath), {
      ...profile,
      division: 'open',
    }));
    await assertFails(setDoc(doc(trustedMissingField, 'users/player-4'), {
      uid: 'player-4',
      email: 'player@example.com',
      fullName: 'Player One',
      username: 'player_one',
      role: 'ascender',
      createdAt: new Date().toISOString(),
    }));
  });

  it('blocks untrusted profile updates and permits trusted owner-safe updates', async () => {
    await environment.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), 'users/player-1'), {
        uid: 'player-1',
        email: 'player@example.com',
        fullName: 'Player One',
        username: 'player_one',
        role: 'ascender',
      });
    });
    const owner = environment.authenticatedContext('player-1').firestore();
    const trustedOwner = environment.authenticatedContext('player-1', {
      deviceId: 'trusted-device-1',
    }).firestore();
    const stranger = environment.authenticatedContext('player-2').firestore();
    const signedOut = environment.unauthenticatedContext().firestore();
    const profilePath = 'users/player-1';

    await assertFails(setDoc(doc(owner, profilePath), { fullName: 'Unverified' }, { merge: true }));
    await assertSucceeds(getDoc(doc(trustedOwner, profilePath)));
    await assertSucceeds(setDoc(doc(trustedOwner, profilePath), { fullName: 'Updated Player' }, { merge: true }));
    await assertFails(getDoc(doc(stranger, profilePath)));
    await assertFails(getDoc(doc(signedOut, profilePath)));
    await assertFails(setDoc(doc(stranger, profilePath), { fullName: 'Hijacked' }, { merge: true }));
    await assertFails(getDocs(collection(owner, 'users')));
    await assertFails(setDoc(doc(trustedOwner, profilePath), { role: 'ascendite' }, { merge: true }));
  });

  it('accepts verified protocol clearance only for valid age and division values', async () => {
    await environment.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), 'users/player-clearance'), {
        uid: 'player-clearance',
        email: 'player@example.com',
        fullName: 'Player One',
        username: 'player_one',
        role: 'ascender',
      });
    });
    const trustedOwner = environment.authenticatedContext('player-clearance', {
      deviceId: 'trusted-device-clearance',
    }).firestore();
    const profilePath = 'users/player-clearance';

    await assertSucceeds(setDoc(doc(trustedOwner, profilePath), {
      age: 25,
      division: 'open',
      handle: 'player_one',
      username: 'player_one',
      eligibilityVerified: true,
    }, { merge: true }));
    await assertFails(setDoc(doc(trustedOwner, profilePath), { age: 26 }, { merge: true }));
    await assertFails(setDoc(doc(trustedOwner, profilePath), { division: 'invalid' }, { merge: true }));
  });

  it('keeps login lookup records private', async () => {
    const owner = environment.authenticatedContext('player-1').firestore();
    const signedOut = environment.unauthenticatedContext().firestore();
    const usernamePath = 'usernames/player_one';
    const ascenderIdPath = 'ascenderIds/ASC-100';
    const lookup = { email: 'player@example.com', uid: 'player-1' };

    await environment.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), usernamePath), lookup);
      await setDoc(doc(context.firestore(), ascenderIdPath), lookup);
    });
    await assertFails(getDoc(doc(signedOut, usernamePath)));
    await assertFails(getDoc(doc(signedOut, ascenderIdPath)));
    await assertFails(getDoc(doc(owner, usernamePath)));
    await assertFails(getDocs(collection(signedOut, 'usernames')));
    await assertFails(getDocs(collection(signedOut, 'ascenderIds')));
    await assertFails(setDoc(doc(owner, 'usernames/forged'), lookup));
    await assertFails(deleteDoc(doc(owner, usernamePath)));
  });

  it('prevents a player from escalating their authorization role', async () => {
    const player = environment.authenticatedContext('player-1', {
      deviceId: 'trusted-device-1',
    }).firestore();
    const profilePath = 'users/player-1';

    await assertSucceeds(setDoc(doc(player, profilePath), {
      uid: 'player-1',
      email: 'player@example.com',
      fullName: 'Player One',
      username: 'player_one',
      role: 'ascender',
    }));
    await assertFails(setDoc(doc(player, profilePath), { role: 'ascendite' }, { merge: true }));
    await assertFails(setDoc(doc(player, profilePath), { uid: 'fan-1' }, { merge: true }));
  });
});

describe('Centura queue Firestore rules', () => {
  it('lets signed-in players read the shared queue and manage only their membership', async () => {
    const player = environment.authenticatedContext('player-1').firestore();
    const stranger = environment.authenticatedContext('player-2').firestore();
    const path = 'centuraQueues/request-1v1/members/player-1';
    const membership = { playerId: 'player-1', joinedAt: serverTimestamp() };

    await assertSucceeds(setDoc(doc(player, path), membership));
    await assertSucceeds(getDoc(doc(stranger, path)));
    await assertFails(setDoc(doc(stranger, path), membership));
    await assertFails(deleteDoc(doc(stranger, path)));
    await assertSucceeds(deleteDoc(doc(player, path)));
  });

  it('rejects forged membership data and unknown runs', async () => {
    const player = environment.authenticatedContext('player-1').firestore();

    await assertFails(setDoc(
      doc(player, 'centuraQueues/request-2v2/members/player-1'),
      { playerId: 'player-2', joinedAt: serverTimestamp() },
    ));
    await assertFails(setDoc(
      doc(player, 'centuraQueues/request-horse/members/player-1'),
      { playerId: 'player-1', joinedAt: serverTimestamp() },
    ));
  });
});

describe('Community Firestore rules', () => {
  const postPath = 'communityPosts/post-1';
  const commentPath = 'communityComments/comment-1';

  it('denies direct client community creates', async () => {
    const player = environment.authenticatedContext('player-1').firestore();
    const post = {
      authorId: 'player-1',
      authorName: 'PLAYER_ONE',
      title: 'Open run',
      body: 'Who is available tonight?',
      createdAt: serverTimestamp(),
    };
    await assertFails(setDoc(doc(player, postPath), post));
    await assertFails(setDoc(doc(player, commentPath), {
      postId: 'post-1',
      authorId: 'player-2',
      authorName: 'PLAYER_TWO',
      body: 'I can play.',
      createdAt: serverTimestamp(),
    }));
  });

  it('allows authenticated reads and owner-safe edits of server-seeded content', async () => {
    await environment.withSecurityRulesDisabled(async (context) => {
      const db = context.firestore();
      await setDoc(doc(db, postPath), {
        authorId: 'player-1',
        authorName: 'PLAYER_ONE',
        title: 'Open run',
        body: 'Who is available tonight?',
        createdAt: new Date(),
      });
      await setDoc(doc(db, commentPath), {
        postId: 'post-1',
        authorId: 'player-1',
        authorName: 'PLAYER_ONE',
        body: 'I can play.',
        createdAt: new Date(),
      });
    });
    const owner = environment.authenticatedContext('player-1').firestore();
    const stranger = environment.authenticatedContext('player-2').firestore();
    await assertSucceeds(getDoc(doc(stranger, postPath)));
    await assertSucceeds(getDocs(collection(stranger, 'communityComments')));
    await assertSucceeds(setDoc(doc(owner, postPath), { title: 'Updated run' }, { merge: true }));
    await assertSucceeds(setDoc(doc(owner, commentPath), { body: 'Count me in.' }, { merge: true }));
    await assertFails(setDoc(doc(owner, postPath), { authorId: 'player-2' }, { merge: true }));
    await assertFails(setDoc(doc(stranger, postPath), { title: 'Hijacked' }, { merge: true }));
    await assertFails(deleteDoc(doc(stranger, postPath)));
  });

  it('rejects signed-out writes and forged authorship', async () => {
    const signedOut = environment.unauthenticatedContext().firestore();
    const player = environment.authenticatedContext('player-1').firestore();
    await assertFails(setDoc(doc(signedOut, postPath), {
      authorId: 'player-1',
      title: 'Open run',
      body: 'Who is available tonight?',
      createdAt: serverTimestamp(),
    }));
    await assertFails(setDoc(doc(player, postPath), {
      authorId: 'player-2',
      title: 'Forged',
      body: 'Nope',
      createdAt: serverTimestamp(),
    }));
    await assertFails(setDoc(doc(signedOut, commentPath), {
      postId: 'post-1',
      authorId: 'player-1',
      authorName: 'PLAYER_ONE',
      body: 'Unsigned reply',
      createdAt: serverTimestamp(),
    }));
  });

  it('keeps server-only rate-limit documents inaccessible to clients', async () => {
    const client = environment.authenticatedContext('player-1').firestore();
    const bucket = doc(client, '_rateLimits/player-1_community');
    await assertFails(getDoc(bucket));
    await assertFails(setDoc(bucket, { lastAt: new Date() }));
    await assertFails(setDoc(bucket, { lastAt: new Date() }, { merge: true }));
    await assertFails(deleteDoc(bucket));
  });
});

describe('support boost Firestore rules', () => {
  const eventId = '123e4567-e89b-12d3-a456-426614174000';

  beforeEach(async () => {
    await environment.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), 'users/fan-1'), { role: 'ascendite', username: 'Fan One' });
      await setDoc(doc(context.firestore(), 'users/fan-2'), { role: 'ascendite', username: 'Fan Two' });
      await setDoc(doc(context.firestore(), 'users/player-1'), { role: 'ascender' });
      await setDoc(doc(context.firestore(), 'players/player-1'), {
        email: 'private@example.com',
        age: 17,
        gender: 'female',
      });
      await setDoc(doc(context.firestore(), 'playerDirectory/player-1'), {
        playerId: 'player-1',
        displayName: 'Player One',
        meritScore: 20,
      });
    });
  });

  it('atomically creates one immutable event and increments Merit by 10', async () => {
    const fan = environment.authenticatedContext('fan-1').firestore();
    const batch = writeBatch(fan);
    batch.update(doc(fan, 'playerDirectory/player-1'), {
      meritScore: 30,
      lastBoostEventId: eventId,
    });
    batch.set(doc(fan, `supportEvents/${eventId}`), {
      eventId,
      fanId: 'fan-1',
      fanName: 'Fan One',
      playerId: 'player-1',
      playerName: 'Player One',
      points: 10,
      createdAt: serverTimestamp(),
    });
    await assertSucceeds(batch.commit());
    await assertFails(deleteDoc(doc(fan, `supportEvents/${eventId}`)));
  });

  it('rejects duplicate, standalone, and forged boost writes', async () => {
    const fan = environment.authenticatedContext('fan-1').firestore();
    const otherFan = environment.authenticatedContext('fan-2').firestore();
    const event = {
      eventId,
      fanId: 'fan-1',
      fanName: 'Fan One',
      playerId: 'player-1',
      playerName: 'Player One',
      points: 10,
      createdAt: serverTimestamp(),
    };

    await assertFails(setDoc(doc(fan, `supportEvents/${eventId}`), event));
    await assertFails(setDoc(doc(fan, 'playerDirectory/player-1'), { meritScore: 30 }, { merge: true }));

    const impersonationId = '223e4567-e89b-12d3-a456-426614174000';
    const impersonation = writeBatch(fan);
    impersonation.update(doc(fan, 'playerDirectory/player-1'), {
      meritScore: 30,
      lastBoostEventId: impersonationId,
    });
    impersonation.set(doc(fan, `supportEvents/${impersonationId}`), {
      ...event,
      eventId: impersonationId,
      fanName: 'Fan Two',
    });
    await assertFails(impersonation.commit());

    const forged = writeBatch(otherFan);
    forged.update(doc(otherFan, 'playerDirectory/player-1'), {
      meritScore: 30,
      lastBoostEventId: eventId,
    });
    forged.set(doc(otherFan, `supportEvents/${eventId}`), event);
    await assertFails(forged.commit());

    const valid = writeBatch(fan);
    valid.update(doc(fan, 'playerDirectory/player-1'), {
      meritScore: 30,
      lastBoostEventId: eventId,
    });
    valid.set(doc(fan, `supportEvents/${eventId}`), event);
    await assertSucceeds(valid.commit());

    await assertFails(setDoc(
      doc(fan, 'playerDirectory/player-1'),
      { meritScore: 40, lastBoostEventId: eventId },
      { merge: true },
    ));

    const duplicate = writeBatch(fan);
    duplicate.update(doc(fan, 'playerDirectory/player-1'), {
      meritScore: 40,
      lastBoostEventId: eventId,
    });
    duplicate.set(doc(fan, `supportEvents/${eventId}`), event);
    await assertFails(duplicate.commit());
  });

  it('only lets the fan and boosted player read an event', async () => {
    await environment.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), `supportEvents/${eventId}`), {
        eventId,
        fanId: 'fan-1',
        fanName: 'Fan One',
        playerId: 'player-1',
        playerName: 'Player One',
        points: 10,
        createdAt: new Date(),
      });
    });

    await assertSucceeds(getDoc(doc(environment.authenticatedContext('fan-1').firestore(), `supportEvents/${eventId}`)));
    await assertSucceeds(getDoc(doc(environment.authenticatedContext('player-1').firestore(), `supportEvents/${eventId}`)));
    await assertFails(getDoc(doc(environment.authenticatedContext('stranger').firestore(), `supportEvents/${eventId}`)));
  });

  it('allows only identity-scoped timeline queries', async () => {
    await environment.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), `supportEvents/${eventId}`), {
        eventId,
        fanId: 'fan-1',
        fanName: 'Fan One',
        playerId: 'player-1',
        playerName: 'Player One',
        points: 10,
        createdAt: new Date(),
      });
    });

    const fan = environment.authenticatedContext('fan-1').firestore();
    const player = environment.authenticatedContext('player-1').firestore();
    const stranger = environment.authenticatedContext('stranger').firestore();
    await assertSucceeds(getDocs(query(collection(fan, 'supportEvents'), where('fanId', '==', 'fan-1'))));
    await assertSucceeds(getDocs(query(collection(player, 'supportEvents'), where('playerId', '==', 'player-1'))));
    await assertFails(getDocs(query(collection(stranger, 'supportEvents'), where('fanId', '==', 'fan-1'))));
  });

  it('exposes only the public directory and keeps private player records owner-only', async () => {
    const fan = environment.authenticatedContext('fan-1').firestore();
    const player = environment.authenticatedContext('player-1').firestore();
    const signedOut = environment.unauthenticatedContext().firestore();
    await assertSucceeds(getDocs(collection(fan, 'playerDirectory')));
    await assertSucceeds(getDoc(doc(fan, 'playerDirectory/player-1')));
    await assertFails(getDocs(collection(fan, 'players')));
    await assertFails(getDoc(doc(fan, 'players/player-1')));
    await assertSucceeds(getDoc(doc(player, 'players/player-1')));
    await assertFails(getDocs(collection(signedOut, 'playerDirectory')));
  });

  it('prevents fans from publishing themselves as players', async () => {
    const fan = environment.authenticatedContext('fan-1').firestore();
    const player = environment.authenticatedContext('player-1').firestore();
    await assertFails(setDoc(doc(fan, 'playerDirectory/fan-1'), {
      playerId: 'fan-1',
      displayName: 'Fake Player',
    }));
    await assertSucceeds(setDoc(doc(player, 'playerDirectory/player-1'), {
      playerId: 'player-1',
      displayName: 'Player One',
    }, { merge: true }));
  });
});

describe('highlight Storage rules', () => {
  it('keeps legacy filename objects readable only by their owner during cutover', async () => {
    const path = 'highlightClips/player-1/legacy-play.mp4';
    await environment.withSecurityRulesDisabled(async (context) => {
      await uploadBytes(ref(context.storage(), path), new Uint8Array([1, 2, 3]), {
        contentType: 'video/mp4',
      });
    });

    const owner = environment.authenticatedContext('player-1').storage();
    const stranger = environment.authenticatedContext('player-2').storage();
    await assertSucceeds(getBytes(ref(owner, path)));
    await assertFails(getBytes(ref(stranger, path)));
    await assertFails(uploadBytes(ref(owner, path), new Uint8Array([4])));
  });

  it('requires an owned reservation and blocks other players', async () => {
    await environment.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), 'users/player-1/highlightClips/slot-1'), {
        ownerId: 'player-1',
        status: 'uploading',
        uploadId: 'upload-1',
        createdAt: new Date(),
      });
    });

    const owner = environment.authenticatedContext('player-1').storage();
    const stranger = environment.authenticatedContext('player-2').storage();
    const path = 'highlightClips/player-1/slot-1/clip';
    const video = new Uint8Array([1, 2, 3]);

    const validMetadata = {
      contentType: 'video/mp4',
      customMetadata: { uploadId: 'upload-1' },
    };
    await assertSucceeds(uploadBytes(ref(owner, path), video, validMetadata));
    await assertSucceeds(getBytes(ref(owner, path)));
    await assertFails(getBytes(ref(stranger, path)));
    await assertFails(
      uploadBytes(ref(stranger, path), video, validMetadata),
    );
    await assertFails(
      uploadBytes(
        ref(owner, 'highlightClips/player-1/slot-1/another-file.mp4'),
        video,
        validMetadata,
      ),
    );
    await assertFails(
      uploadBytes(ref(owner, path), video, {
        contentType: 'video/mp4',
        customMetadata: { uploadId: 'wrong-lease' },
      }),
    );
  });

  it('rejects unsupported, empty, oversized, and unreserved uploads', async () => {
    await environment.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), 'users/player-1/highlightClips/slot-1'), {
        ownerId: 'player-1',
        status: 'uploading',
        uploadId: 'upload-1',
        createdAt: new Date(),
      });
    });
    const storage = environment.authenticatedContext('player-1').storage();

    await assertFails(
      uploadBytes(ref(storage, 'highlightClips/player-1/slot-1/clip'), new Uint8Array([1]), {
        contentType: 'text/plain',
        customMetadata: { uploadId: 'upload-1' },
      }),
    );
    await assertFails(
      uploadBytes(ref(storage, 'highlightClips/player-1/slot-1/clip'), new Uint8Array(), {
        contentType: 'video/mp4',
        customMetadata: { uploadId: 'upload-1' },
      }),
    );
    await assertFails(
      uploadBytes(
        ref(storage, 'highlightClips/player-1/slot-1/clip'),
        new Uint8Array(100 * 1024 * 1024 + 1),
        { contentType: 'video/mp4', customMetadata: { uploadId: 'upload-1' } },
      ),
    );
    await assertFails(
      uploadBytes(
        ref(storage, 'highlightClips/player-1/slot-2/clip'),
        new Uint8Array([1]),
        { contentType: 'video/mp4', customMetadata: { uploadId: 'upload-1' } },
      ),
    );
  });
});