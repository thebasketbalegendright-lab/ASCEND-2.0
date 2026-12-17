/**
 * UBA League — Cloud Functions
 * ---------------------------------------------------------------------------
 * Protected callables use Firebase Auth and App Check, with rate limits for
 * sensitive actions. Supabase access uses Firebase Third-Party Auth directly.
 *
 * These functions are the ONLY way client code is allowed to:
 *   - finish registration / get device-checked
 *   - recompute merit/ascend score (server authoritative, not client-supplied)
 *   - claim allowlisted Merit rewards once per player
 *   - post community content (server sanitizes + rate limits before Firestore write)
 */
import * as admin from "firebase-admin";
import { setGlobalOptions } from "firebase-functions/v2";
import { onCall, onRequest, HttpsError } from "firebase-functions/v2/https";
import { onDocumentCreated } from "firebase-functions/v2/firestore";
import { defineSecret } from "firebase-functions/params";
import * as jwt from "jsonwebtoken";

admin.initializeApp();
setGlobalOptions({ region: "us-east1", maxInstances: 20 });

const db = admin.firestore();

// ---------------------------------------------------------------------------
// Config / secrets (set via `firebase functions:secrets:set`)
// ---------------------------------------------------------------------------
const SUPABASE_SERVICE_ROLE_KEY = defineSecret("SUPABASE_SERVICE_ROLE_KEY");
const LIVEKIT_API_KEY = defineSecret("LIVEKIT_API_KEY");
const LIVEKIT_API_SECRET = defineSecret("LIVEKIT_API_SECRET");
const MAX_ACCOUNTS_PER_DEVICE = 3;
const MERIT_REWARD_POINTS: Record<string, number> = {
  merit_training_point_of_attack_mirror_slides: 5,
  merit_training_vision_blocking_hand_contest: 5,
  merit_training_off_ball_screen_navigation: 5,
  merit_training_transition_chase_down_box_out: 5,
  merit_training_off_dribble_pull_up_midrange: 5,
  merit_training_off_ball_relocation_corner_3s: 5,
  merit_training_contested_floater_package: 5,
  merit_training_step_back_hesitation_separation: 5,
  merit_training_pick_roll_pocket_pass_read: 5,
  merit_training_full_court_press_break: 5,
  merit_training_dribble_drive_drift_kickout: 5,
  merit_training_hit_ahead_transition_lead_pass: 5,
  merit_training_downhill_euro_step_contact_finish: 5,
  merit_training_high_post_short_roll_playmaking: 5,
  merit_training_weak_side_crash_putback: 5,
  merit_training_coast_to_coast_grab_go: 5,
  merit_training_pick_pop_trail_3_pointer: 5,
  merit_training_verticality_rim_contest: 5,
  merit_training_short_corner_seal_drop_step: 5,
  merit_training_defensive_anchor_switch_recover: 5,
  merit_objective_sportsmanship_endorsements: 5,
  merit_objective_community_court_check_in: 5,
  merit_objective_verified_game_completion: 10,
};

function meritRatingForScore(score: number): string {
  if (score >= 75) return "LEGEND";
  if (score >= 50) return "ELITE";
  if (score >= 25) return "ESTABLISHED";
  if (score > 0) return "RISING";
  return "UNRANKED";
}

// ---------------------------------------------------------------------------
// Generic Firestore-backed rate limiter (transactional, escalating cooldown)
// ---------------------------------------------------------------------------
async function assertRateLimit(
  bucketKey: string,
  maxCount: number,
  windowSeconds: number,
  baseCooldownSeconds = 30
): Promise<void> {
  const ref = db.collection("_rateLimits").doc(bucketKey);
  await db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const now = admin.firestore.Timestamp.now();

    if (!snap.exists) {
      tx.set(ref, { windowStart: now, count: 1, strikes: 0, cooldownUntil: null });
      return;
    }

    const data = snap.data()!;
    const cooldownUntil = data.cooldownUntil as admin.firestore.Timestamp | null;
    if (cooldownUntil && cooldownUntil.toMillis() > now.toMillis()) {
      throw new HttpsError(
        "resource-exhausted",
        `Rate limited. Try again after ${cooldownUntil.toDate().toISOString()}`
      );
    }

    const windowStart = (data.windowStart as admin.firestore.Timestamp).toMillis();
    if (now.toMillis() - windowStart > windowSeconds * 1000) {
      tx.set(ref, { windowStart: now, count: 1, strikes: data.strikes ?? 0, cooldownUntil: null });
      return;
    }

    const nextCount = (data.count ?? 0) + 1;
    if (nextCount > maxCount) {
      const strikes = (data.strikes ?? 0) + 1;
      const cooldownMs = Math.min(baseCooldownSeconds * 2 ** strikes, 86400) * 1000;
      tx.update(ref, {
        strikes,
        cooldownUntil: admin.firestore.Timestamp.fromMillis(now.toMillis() + cooldownMs),
      });
      throw new HttpsError("resource-exhausted", "Too many requests, slow down.");
    }
    tx.update(ref, { count: nextCount });
  });
}

function requireAuth(context: { auth?: { uid: string } | null }): string {
  if (!context.auth?.uid) {
    throw new HttpsError("unauthenticated", "Sign in required.");
  }
  return context.auth.uid;
}

// ---------------------------------------------------------------------------
// 1. completeRegistration — server-side gate for anti-bot / anti-fake-account
// ---------------------------------------------------------------------------
// Checks device-fingerprint fan-out and stamps the device claim required by
// Firestore rules and the Supabase bridge.
export const completeRegistration = onCall(
  { enforceAppCheck: true },
  async (request) => {
    const uid = requireAuth(request);
    const { deviceId } = request.data as { deviceId?: string };

    if (!deviceId || deviceId.length < 8) {
      throw new HttpsError("invalid-argument", "Missing/invalid device fingerprint.");
    }

    await assertRateLimit(`register:${uid}`, 3, 3600, 300);

    const deviceMapRef = db.collection("deviceRegistry").doc(deviceId);

    await db.runTransaction(async (tx) => {
      const deviceSnap = await tx.get(deviceMapRef);

      const deviceUids: string[] = deviceSnap.exists ? deviceSnap.data()!.uids ?? [] : [];
      const mergedDeviceUids = Array.from(new Set([...deviceUids, uid]));
      if (mergedDeviceUids.length > MAX_ACCOUNTS_PER_DEVICE) {
        // Flag, don't hard-fail silently — surfaced to moderation dashboards.
        tx.set(
          db.collection("botSignals").doc(),
          {
            type: "device_account_fanout",
            deviceId,
            uids: mergedDeviceUids,
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
          },
          { merge: true }
        );
        throw new HttpsError(
          "resource-exhausted",
          "Too many accounts created from this device. Contact support."
        );
      }

      tx.set(deviceMapRef, { uids: mergedDeviceUids, updatedAt: admin.firestore.FieldValue.serverTimestamp() }, { merge: true });
    });

    const userRecord = await admin.auth().getUser(uid);
    await admin.auth().setCustomUserClaims(uid, {
      ...(userRecord.customClaims ?? {}),
      deviceId,
      role: "authenticated",
    });

    return { ok: true };
  }
);

const LIVE_BROADCAST_ROOM = "centura-parc-blacktop";
const FAN_VOICE_ROOMS = new Set(["community-centura", "community-northside", "community-miami"]);

export const mintLiveKitToken = onRequest(
  { cors: true, secrets: [LIVEKIT_API_KEY, LIVEKIT_API_SECRET] },
  async (request, response) => {
    if (request.method !== "POST") {
      response.status(405).json({ error: "POST is required." });
      return;
    }

    const authorization = request.get("authorization") ?? "";
    const match = /^Bearer (.+)$/i.exec(authorization);
    if (!match) {
      response.status(401).json({ error: "A valid Firebase ID token is required." });
      return;
    }

    let uid: string;
    let deviceId: unknown;
    let role: unknown;
    try {
      const verified = await admin.auth().verifyIdToken(match[1]);
      uid = verified.uid;
      deviceId = verified.deviceId;
      role = verified.role;
    } catch {
      response.status(401).json({ error: "A valid Firebase ID token is required." });
      return;
    }

    if (
      role !== "authenticated"
      || typeof deviceId !== "string"
      || deviceId.length < 8
    ) {
      response.status(403).json({ error: "A trusted account is required to join LiveKit." });
      return;
    }

    const roomName = request.body?.roomName;
    if (
      typeof roomName !== "string"
      || roomName.length > 100
      || !/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(roomName)
    ) {
      response.status(400).json({ error: "A valid LiveKit room name is required." });
      return;
    }

    try {
      await assertRateLimit(`livekit_token:${uid}`, 20, 60, 30);
      const profile = await db.collection("users").doc(uid).get();
      const userRole = profile.data()?.role;
      if (!profile.exists || (userRole !== "ascender" && userRole !== "ascendite")) {
        response.status(403).json({ error: "A valid player or fan profile is required." });
        return;
      }

      const isPlayer = userRole === "ascender";
      const isFanVoiceRoom = roomName !== LIVE_BROADCAST_ROOM && FAN_VOICE_ROOMS.has(roomName);
      const canPublish = isPlayer || isFanVoiceRoom;
      const now = Math.floor(Date.now() / 1000);
      const token = jwt.sign(
        {
          sub: uid,
          name: `uba-${uid.slice(0, 8)}`,
          nbf: now,
          iat: now,
          exp: now + 60 * 60,
          video: {
            roomJoin: true,
            room: roomName,
            canPublish,
            canPublishData: isPlayer,
            canSubscribe: true,
            ...(isFanVoiceRoom ? { canPublishSources: ["microphone"] } : {}),
          },
        },
        LIVEKIT_API_SECRET.value(),
        {
          algorithm: "HS256",
          issuer: LIVEKIT_API_KEY.value(),
        },
      );
      response.status(200).json({ token });
    } catch (error) {
      if (error instanceof HttpsError && error.code === "resource-exhausted") {
        response.status(429).json({ error: error.message });
        return;
      }
      console.error("Could not mint a LiveKit token:", error);
      response.status(500).json({ error: "Could not mint a LiveKit token." });
    }
  },
);

export const ensureSupabaseProfile = onCall(
  { secrets: [SUPABASE_SERVICE_ROLE_KEY] },
  async (request) => {
  const uid = requireAuth(request);
  await assertRateLimit(`ensure_supabase_profile:${uid}`, 10, 3600, 60);
  const claims = (await admin.auth().getUser(uid)).customClaims ?? {};
  if (typeof claims.deviceId !== "string" || claims.deviceId.length < 8) {
    throw new HttpsError("failed-precondition", "Complete account setup before continuing.");
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceRoleKey = SUPABASE_SERVICE_ROLE_KEY.value();
  if (!supabaseUrl || !serviceRoleKey) {
    throw new HttpsError("failed-precondition", "Supabase profile provisioning is not configured.");
  }
  const supabaseBaseUrl = supabaseUrl.replace(/\/+$/, "");

  const firebaseUser = await admin.auth().getUser(uid);
  const profileRef = db.collection("users").doc(uid);
  const profileSnapshot = await profileRef.get();
  if (!profileSnapshot.exists) {
    throw new HttpsError("failed-precondition", "Complete your Firebase profile before syncing Supabase.");
  }
  const profile = profileSnapshot.data() ?? {};
  let supabaseUserId = profile.supabaseUserId as string | undefined;

  const headers = {
    apikey: serviceRoleKey,
    Authorization: `Bearer ${serviceRoleKey}`,
    "Content-Type": "application/json",
  };

  const mappingUrl = `${supabaseBaseUrl}/rest/v1/firebase_profile_mappings?firebase_uid=eq.${encodeURIComponent(uid)}&select=profile_id&limit=1`;
  const existingMappingResponse = await fetch(mappingUrl, { headers });
  if (!existingMappingResponse.ok) {
    console.error("Firebase-to-Supabase identity mapping lookup failed with status:", existingMappingResponse.status);
    throw new HttpsError("internal", "The Supabase identity mapping could not be loaded.");
  }
  const existingMappings = (await existingMappingResponse.json()) as Array<{ profile_id: string }>;
  const mappedProfileId = existingMappings[0]?.profile_id;
  if (mappedProfileId && supabaseUserId && mappedProfileId !== supabaseUserId) {
    throw new HttpsError("failed-precondition", "This Firebase account is linked to a different Supabase profile.");
  }
  if (mappedProfileId) supabaseUserId = mappedProfileId;

  if (!supabaseUserId) {
    if (!firebaseUser.email) {
      throw new HttpsError("failed-precondition", "An email is required for Supabase profile provisioning.");
    }

    const createUserResponse = await fetch(`${supabaseBaseUrl}/auth/v1/admin/users`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        email: firebaseUser.email ?? undefined,
        email_confirm: Boolean(firebaseUser.email),
        user_metadata: { firebase_uid: uid },
      }),
    });
    if (!createUserResponse.ok) {
      console.error("Supabase auth user provisioning failed with status:", createUserResponse.status);
      throw new HttpsError("internal", "The Supabase auth profile could not be provisioned.");
    }
    const createdUser = (await createUserResponse.json()) as { id: string };
    supabaseUserId = createdUser.id;
    await profileRef.set({ supabaseUserId }, { merge: true });
  }

  const role = profile.userType === "fan" || profile.role === "ascendite" ? "fan" : "player";
  const profilePayload = {
    id: supabaseUserId,
    handle: profile.username ?? profile.fullName ?? firebaseUser.displayName ?? "UBA Member",
    role,
    playstyle: profile.favoritePlaystyle ?? profile.archetype ?? null,
  };
  const existingProfileResponse = await fetch(
    `${supabaseBaseUrl}/rest/v1/profiles?id=eq.${encodeURIComponent(supabaseUserId)}&select=id`,
    { headers },
  );
  if (!existingProfileResponse.ok) {
    console.error("Supabase profile lookup failed with status:", existingProfileResponse.status);
    throw new HttpsError("internal", "The Supabase profile could not be loaded.");
  }
  const existingProfiles = (await existingProfileResponse.json()) as Array<{ id: string }>;
  const profileUpsertResponse = existingProfiles.length
    ? await fetch(`${supabaseBaseUrl}/rest/v1/profiles?id=eq.${encodeURIComponent(supabaseUserId)}`, {
        method: "PATCH",
        headers: { ...headers, Prefer: "return=minimal" },
        body: JSON.stringify(profilePayload),
      })
    : await fetch(`${supabaseBaseUrl}/rest/v1/profiles`, {
        method: "POST",
        headers: { ...headers, Prefer: "return=minimal" },
        body: JSON.stringify({
          ...profilePayload,
          merit_points: Math.max(0, Number(profile.meritScore) || 0),
          ap_balance: Math.max(0, Number(profile.fanPoints ?? profile.ascendPoints) || 0),
        }),
      });
  if (!profileUpsertResponse.ok) {
    console.error("Supabase profile synchronization failed with status:", profileUpsertResponse.status);
    throw new HttpsError("internal", "The Supabase profile could not be synchronized.");
  }

  const mappingResponse = await fetch(
    `${supabaseBaseUrl}/rest/v1/firebase_profile_mappings?on_conflict=firebase_uid`,
    {
      method: "POST",
      headers: { ...headers, Prefer: "resolution=ignore-duplicates,return=minimal" },
      body: JSON.stringify({ firebase_uid: uid, profile_id: supabaseUserId }),
    },
  );
  if (!mappingResponse.ok) {
    console.error("Firebase-to-Supabase identity mapping failed with status:", mappingResponse.status);
    throw new HttpsError("internal", "The Supabase identity mapping could not be synchronized.");
  }

  const verifiedMappingResponse = await fetch(mappingUrl, { headers });
  if (!verifiedMappingResponse.ok) {
    throw new HttpsError("internal", "The Supabase identity mapping could not be verified.");
  }
  const verifiedMappings = (await verifiedMappingResponse.json()) as Array<{ profile_id: string }>;
  if (verifiedMappings[0]?.profile_id !== supabaseUserId) {
    throw new HttpsError("failed-precondition", "The Supabase identity mapping changed during synchronization.");
  }

  await profileRef.set({ supabaseUserId, supabaseProfileSynced: true }, { merge: true });
  return { profileId: supabaseUserId };
  },
);

// ---------------------------------------------------------------------------
// 3. recomputeMeritScore — server-authoritative replacement for MERIT.js
// ---------------------------------------------------------------------------
// The old src/lib/MERIT.js took `stats` straight from client state and wrote
// meritScore directly to Firestore — fully spoofable. This function instead
// reads the player's *finalized* (peer-verified, geofenced) AP total from
// Supabase and any Firestore-tracked drill/run activity, and is the only
// recomputation writer of users/{uid}.meritScore. The only other writer is
// claimMeritReward, which accepts a fixed server-side reward allowlist.
export const recomputeMeritScore = onCall(
  { enforceAppCheck: true, secrets: [SUPABASE_SERVICE_ROLE_KEY] },
  async (request) => {
  const uid = requireAuth(request);
  await assertRateLimit(`merit:${uid}`, 10, 60, 30);

  const userSnap = await db.collection("users").doc(uid).get();
  if (!userSnap.exists) throw new HttpsError("not-found", "Profile not found.");
  const user = userSnap.data()!;

  // Server-tracked, non-client-writable counters already living in Firestore.
  const drillsCompleted = user.drillsCompleted ?? 0;
  const runsRegistered = user.runsRegistered ?? 0;

  // Verified AP comes from the Supabase ledger (peer-verified check-ins +
  // stat reports only) via a service-role fetch, never from client input.
  const verifiedAp = await fetchVerifiedApFromSupabase(uid);

  const meritRewardPoints = Number(user.meritRewardPoints) || 0;
  const raw = drillsCompleted * 5 + runsRegistered * 8 + verifiedAp * 0.5 + meritRewardPoints;
  const meritScore = Math.max(0, Math.min(100, Math.round(raw)));
  const meritRating = meritRatingForScore(meritScore);

  await db.collection("users").doc(uid).set(
    { meritScore, meritRating, meritScoreUpdatedAt: admin.firestore.FieldValue.serverTimestamp() },
    { merge: true }
  );
  await db.collection("playerDirectory").doc(uid).set({ meritScore, meritRating }, { merge: true });
  await syncSupabaseMeritScore(uid, meritScore);

  return { meritScore, verifiedAp };
  },
);

export const claimMeritReward = onCall(
  { enforceAppCheck: true, secrets: [SUPABASE_SERVICE_ROLE_KEY] },
  async (request) => {
    const uid = requireAuth(request);
    const { rewardId } = request.data as { rewardId?: unknown };
    if (typeof rewardId !== "string" || !Object.prototype.hasOwnProperty.call(MERIT_REWARD_POINTS, rewardId)) {
      throw new HttpsError("invalid-argument", "Unknown Merit reward.");
    }

    await assertRateLimit(`merit_reward:${uid}`, 20, 3600, 60);
    const userRef = db.collection("users").doc(uid);
    const rewardPoints = MERIT_REWARD_POINTS[rewardId];
    const result = await db.runTransaction(async (tx) => {
      const userSnap = await tx.get(userRef);
      if (!userSnap.exists) throw new HttpsError("not-found", "Player profile not found.");
      const user = userSnap.data()!;
      if (user.role !== "ascender") throw new HttpsError("permission-denied", "Only players can claim Merit rewards.");

      const claimedMeritRewards = Array.isArray(user.claimedMeritRewards)
        ? user.claimedMeritRewards.filter((claim: unknown): claim is string => typeof claim === "string")
        : [];
      const currentScore = Math.round(Math.max(0, Math.min(100, Number(user.meritScore) || 0)));
      if (claimedMeritRewards.includes(rewardId)) {
        return {
          meritScore: currentScore,
          meritRating: meritRatingForScore(currentScore),
          claimedMeritRewards,
          alreadyClaimed: true,
        };
      }

      const nextScore = Math.min(100, currentScore + rewardPoints);
      const nextClaimedMeritRewards = [...claimedMeritRewards, rewardId];
      const nextRewardPoints = (Number(user.meritRewardPoints) || 0) + rewardPoints;
      const meritRating = meritRatingForScore(nextScore);
      tx.set(userRef, {
        meritScore: nextScore,
        meritRating,
        meritRewardPoints: nextRewardPoints,
        claimedMeritRewards: nextClaimedMeritRewards,
        meritScoreUpdatedAt: admin.firestore.FieldValue.serverTimestamp(),
      }, { merge: true });
      tx.set(db.collection("playerDirectory").doc(uid), {
        playerId: uid,
        meritScore: nextScore,
        meritRating,
      }, { merge: true });

      return {
        meritScore: nextScore,
        meritRating,
        claimedMeritRewards: nextClaimedMeritRewards,
        alreadyClaimed: false,
      };
    });

    let leaderboardSyncPending = false;
    try {
      await syncSupabaseMeritScore(uid, result.meritScore);
    } catch (error) {
      console.error("Merit reward saved, but the Supabase leaderboard could not be synchronized:", error);
      leaderboardSyncPending = true;
    }
    return { ...result, leaderboardSyncPending };
  },
);

async function syncSupabaseMeritScore(firebaseUid: string, meritPoints: number): Promise<void> {
  const supabaseUrl = process.env.SUPABASE_URL;
  if (!supabaseUrl) throw new HttpsError("failed-precondition", "Supabase is not configured.");
  const supabaseBaseUrl = supabaseUrl.replace(/\/+$/, "");
  const headers = {
    apikey: SUPABASE_SERVICE_ROLE_KEY.value(),
    Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY.value()}`,
    "Content-Type": "application/json",
  };
  const mappingResponse = await fetch(
    `${supabaseBaseUrl}/rest/v1/firebase_profile_mappings?firebase_uid=eq.${encodeURIComponent(firebaseUid)}&select=profile_id`,
    { headers },
  );
  if (!mappingResponse.ok) {
    throw new HttpsError("internal", "The Supabase profile mapping could not be loaded.");
  }
  const mappings = (await mappingResponse.json()) as Array<{ profile_id: string }>;
  const profileId = mappings[0]?.profile_id;
  if (!profileId) return;

  const updateResponse = await fetch(
    `${supabaseBaseUrl}/rest/v1/profiles?id=eq.${encodeURIComponent(profileId)}`,
    {
      method: "PATCH",
      headers: { ...headers, Prefer: "return=minimal" },
      body: JSON.stringify({ merit_points: meritPoints }),
    },
  );
  if (!updateResponse.ok) {
    throw new HttpsError("internal", "The Supabase Merit leaderboard could not be updated.");
  }
}

async function fetchVerifiedApFromSupabase(uid: string): Promise<number> {
  const url = `${process.env.SUPABASE_URL}/rest/v1/player_ap_totals?player_id=eq.${encodeURIComponent(uid)}&select=total_ap`;
  const res = await fetch(url, {
    headers: {
      apikey: SUPABASE_SERVICE_ROLE_KEY.value(),
      Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY.value()}`,
    },
  });
  if (!res.ok) return 0;
  const rows = (await res.json()) as Array<{ total_ap: number }>;
  return rows[0]?.total_ap ?? 0;
}

// ---------------------------------------------------------------------------
// 4. postCommunityMessage — sanitized, rate-limited Firestore chat/board writes
// ---------------------------------------------------------------------------
// firestore.rules already validates shape/length; this callable adds the
// pieces rules can't express well: a real sliding-window rate limit and
// duplicate/spam-burst detection with escalating cooldowns, mirroring
// rpc_post_message on the Supabase side for boards that live in Firestore
// (communityPosts / communityComments).
export const postCommunityMessage = onCall({ enforceAppCheck: true }, async (request) => {
  const uid = requireAuth(request);
  const { kind, postId, title, courtTag, body } = request.data as {
    kind: "post" | "comment";
    postId?: string;
    title?: string;
    courtTag?: string;
    body: string;
  };

  const bucket = kind === "comment" ? `comment:${uid}` : `post:${uid}`;
  await assertRateLimit(bucket, kind === "comment" ? 10 : 5, 60, 30);

  const cleanBody = sanitize(body, kind === "comment" ? 500 : 1500);

  // duplicate-burst spam guard
  const recentDupes = await db
    .collection(kind === "comment" ? "communityComments" : "communityPosts")
    .where("authorId", "==", uid)
    .where("body", "==", cleanBody)
    .where("createdAt", ">", admin.firestore.Timestamp.fromMillis(Date.now() - 2 * 60 * 1000))
    .limit(1)
    .get();
  if (!recentDupes.empty) {
    await assertRateLimit(`dupe:${uid}`, 0, 120, 120); // trips immediately, escalates
  }

  const userSnap = await db.collection("users").doc(uid).get();
  const authorName = userSnap.data()?.username ?? userSnap.data()?.fullName ?? "Ascender";

  if (kind === "comment") {
    if (!postId) throw new HttpsError("invalid-argument", "postId required for comments.");
    const ref = await db.collection("communityComments").add({
      postId,
      authorId: uid,
      authorName,
      body: cleanBody,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    return { id: ref.id };
  }

  const cleanTitle = sanitize(title ?? "", 120);
  const cleanCourtTag = sanitize(courtTag ?? "", 60);
  const ref = await db.collection("communityPosts").add({
    authorId: uid,
    authorName,
    title: cleanTitle,
    body: cleanBody,
    courtTag: cleanCourtTag || "Centura Parc",
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
  });
  return { id: ref.id };
});

function sanitize(text: string, maxLen: number): string {
  const stripped = text
    .replace(/<[^>]*>/g, "")
    .split("")
    .map((character) => {
      const code = character.charCodeAt(0);
      return code <= 0x1f || code === 0x7f ? " " : character;
    })
    .join("")
    .replace(/\s+/g, " ")
    .trim();
  if (!stripped) throw new HttpsError("invalid-argument", "Message is empty after sanitization.");
  return stripped.slice(0, maxLen);
}

// ---------------------------------------------------------------------------
// 5. Rate-limited auth-adjacent endpoints
// ---------------------------------------------------------------------------
// signInWithPassword-equivalent flows go through Firebase Auth SDK directly
// and can't be wrapped server-side, so bot/brute-force defense for those
// relies on Firebase Auth's built-in per-IP throttling + App Check enforcement
// (Console > Authentication > Settings > App Check enforcement, and enable
// "Email enumeration protection"). The callables below cover everything that
// *is* under our control: profile creation and challenge submission.
export const createOrUpdateProfile = onCall({ enforceAppCheck: true }, async (request) => {
  const uid = requireAuth(request);
  await assertRateLimit(`profile:${uid}`, 6, 300, 60);

  const claims = (await admin.auth().getUser(uid)).customClaims ?? {};
  if (typeof claims.deviceId !== "string" || claims.deviceId.length < 8) {
    throw new HttpsError("failed-precondition", "Complete account setup before profile edits.");
  }

  const allowedFields = [
    "fullName", "gender", "userType", "heightFeet", "heightInches", "weight",
    "wingspan", "archetype", "position", "node", "favoritePlaystyle", "homeRegion", "fanBadge",
  ];
  const patch: Record<string, unknown> = {};
  for (const key of allowedFields) {
    if (key in (request.data ?? {})) patch[key] = (request.data as Record<string, unknown>)[key];
  }

  await db.collection("users").doc(uid).set(patch, { merge: true });
  return { ok: true };
});

export const submitChallenge = onCall({ enforceAppCheck: true }, async (request) => {
  const uid = requireAuth(request);
  await assertRateLimit(`challenge:${uid}`, 5, 600, 120);

  const { opponentId, mode, node } = request.data as {
    opponentId: string;
    mode: string;
    node: string;
  };
  if (!opponentId || !mode || !node) {
    throw new HttpsError("invalid-argument", "opponentId, mode, and node are required.");
  }

  const ref = await db.collection("challenges").add({
    challengerId: uid,
    opponentId,
    mode,
    node,
    status: "pending",
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
  });
  return { id: ref.id };
});

// ---------------------------------------------------------------------------
// 6. Keep Supabase's player_directory mirror in sync (feeds rpc_search_players)
// ---------------------------------------------------------------------------
export const syncPlayerDirectory = onDocumentCreated(
  { document: "playerDirectory/{playerId}", secrets: [SUPABASE_SERVICE_ROLE_KEY] },
  async (event) => {
  const data = event.data?.data();
  if (!data) return;
  await fetch(`${process.env.SUPABASE_URL}/rest/v1/player_directory`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_SERVICE_ROLE_KEY.value(),
      Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY.value()}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates",
    },
    body: JSON.stringify({
      player_id: data.playerId,
      display_name: data.displayName,
      node: data.node ?? null,
      position: data.position ?? null,
    }),
    },
  );
});
