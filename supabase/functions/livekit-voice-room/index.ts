const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const firebaseJwksUrl = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
const liveKitBroadcastRoomName = 'centura-parc-blacktop';
const legacyVoiceRooms = new Set(['community-centura', 'community-northside', 'community-miami']);

type FirebaseJwk = JsonWebKey & { kid?: string };
type FirebaseClaims = {
  aud?: unknown;
  auth_time?: unknown;
  exp?: unknown;
  iat?: unknown;
  iss?: unknown;
  sub?: unknown;
};
type VoiceRoom = {
  id: string;
  user_id: string;
  room_name: string;
  title: string;
  topic: string;
  host_name: string;
  host_avatar_url: string | null;
  is_live: boolean;
  created_at: string;
  last_heartbeat_at: string;
};
type VoiceRequest = {
  action?: unknown;
  roomName?: unknown;
  title?: unknown;
  topic?: unknown;
  hostName?: unknown;
  hostAvatarUrl?: unknown;
};

class HttpError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}

let cachedFirebaseKeys: FirebaseJwk[] = [];
let firebaseKeysExpireAt = 0;

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405);

  try {
    const body = await request.json() as VoiceRequest;
    const uid = await verifyFirebaseRequest(request);
    const action = body.action;

    if (action === 'create') {
      return json(await createVoiceRoom(uid, body));
    }

    const roomName = requireRoomName(body.roomName);
    if (action === 'join' || action === 'token') {
      if (action === 'join') {
        await requireActiveVoiceRoom(roomName);
      } else {
        await requireJoinableRoom(roomName);
      }
      const role = await getBroadcastParticipantRole(uid, roomName);
      return json({ token: await createLiveKitToken(uid, roomName, undefined, role) });
    }

    if (action === 'heartbeat') {
      await updateOwnedRoom(uid, roomName, { last_heartbeat_at: new Date().toISOString() });
      return json({ ok: true });
    }

    if (action === 'close') {
      await updateOwnedRoom(uid, roomName, { is_live: false });
      return json({ ok: true });
    }

    throw new HttpError(400, 'Unsupported voice room action.');
  } catch (error) {
    const status = error instanceof HttpError ? error.status : 500;
    const message = error instanceof Error ? error.message : 'Voice room request failed.';
    console.error('LiveKit voice room request failed:', error);
    return json({ error: message }, status);
  }
});

async function createVoiceRoom(uid: string, body: VoiceRequest) {
  const title = cleanText(body.title, 120);
  const topic = cleanText(body.topic, 60);
  if (!title || !topic) throw new HttpError(400, 'Room title and topic are required.');

  const hostName = cleanText(body.hostName, 80) || 'UBA Player';
  const hostAvatarUrl = safeAvatarUrl(body.hostAvatarUrl);
  const roomName = `voice-${crypto.randomUUID()}`;
  const token = await createLiveKitToken(uid, roomName, hostName);
  const createdAt = new Date().toISOString();
  const rows = await databaseRequest<VoiceRoom[]>('active_voice_rooms', {
    method: 'POST',
    headers: { Prefer: 'return=representation' },
    body: JSON.stringify({
      user_id: uid,
      room_name: roomName,
      title,
      topic,
      host_name: hostName,
      host_avatar_url: hostAvatarUrl,
      is_live: true,
      created_at: createdAt,
      last_heartbeat_at: createdAt,
    }),
  });
  const room = rows[0];
  if (!room) throw new Error('The voice room was not created.');
  return { room, token };
}

async function requireActiveVoiceRoom(roomName: string) {
  const rows = await databaseRequest<VoiceRoom[]>('active_voice_rooms', {
    method: 'GET',
    query: {
      select: 'id',
      room_name: `eq.${roomName}`,
      is_live: 'eq.true',
      last_heartbeat_at: `gt.${new Date(Date.now() - 2 * 60_000).toISOString()}`,
      limit: '1',
    },
  });
  if (!rows.length) throw new HttpError(404, 'This voice room is no longer active.');
}

async function requireJoinableRoom(roomName: string) {
  if (legacyVoiceRooms.has(roomName)) return;
  try {
    await requireActiveVoiceRoom(roomName);
    return;
  } catch (error) {
    if (!(error instanceof HttpError) || error.status !== 404) throw error;
  }

  const broadcasts = await databaseRequest<{ room_name: string }[]>('active_broadcasts', {
    method: 'GET',
    query: { select: 'room_name', is_live: 'eq.true', limit: '1' },
  });
  if (roomName === liveKitBroadcastRoomName && broadcasts.length) return;
  throw new HttpError(404, 'This LiveKit room is not active.');
}

async function getBroadcastParticipantRole(uid: string, roomName: string) {
  if (roomName !== liveKitBroadcastRoomName) return undefined;
  const broadcasts = await databaseRequest<{ user_id: string | null }[]>('active_broadcasts', {
    method: 'GET',
    query: {
      select: 'user_id',
      is_live: 'eq.true',
      order: 'created_at.desc',
      limit: '1',
    },
  });
  return broadcasts[0]?.user_id === uid ? 'broadcaster' : 'viewer';
}

async function updateOwnedRoom(uid: string, roomName: string, changes: Record<string, unknown>) {
  const rows = await databaseRequest<{ id: string }[]>('active_voice_rooms', {
    method: 'PATCH',
    query: {
      select: 'id',
      room_name: `eq.${roomName}`,
      user_id: `eq.${uid}`,
      is_live: 'eq.true',
    },
    headers: { Prefer: 'return=representation' },
    body: JSON.stringify(changes),
  });
  if (!rows.length) throw new HttpError(404, 'The active voice room could not be found.');
}

async function databaseRequest<T>(
  table: string,
  options: {
    method: 'GET' | 'POST' | 'PATCH';
    query?: Record<string, string>;
    headers?: Record<string, string>;
    body?: string;
  },
): Promise<T> {
  const baseUrl = requiredEnv('SUPABASE_URL');
  const serviceKey = requiredEnv('SUPABASE_SERVICE_ROLE_KEY');
  const url = new URL(`/rest/v1/${table}`, baseUrl);
  Object.entries(options.query ?? {}).forEach(([key, value]) => url.searchParams.set(key, value));

  const response = await fetch(url, {
    method: options.method,
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      'Content-Type': 'application/json',
      ...options.headers,
    },
    body: options.body,
  });
  const responseText = await response.text();
  if (!response.ok) {
    throw new Error(`Supabase request failed (${response.status}): ${responseText}`);
  }
  return (responseText ? JSON.parse(responseText) : []) as T;
}

async function createLiveKitToken(
  uid: string,
  roomName: string,
  displayName?: string,
  role?: 'broadcaster' | 'viewer',
) {
  const apiKey = requiredEnv('LIVEKIT_API_KEY');
  const apiSecret = requiredEnv('LIVEKIT_API_SECRET');
  const now = Math.floor(Date.now() / 1000);
  const header = encodeBase64Url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = encodeBase64Url(JSON.stringify({
    iss: apiKey,
    sub: uid,
    nbf: now - 5,
    exp: now + 60 * 60,
    name: displayName || uid,
    ...(role ? { metadata: JSON.stringify({ role }) } : {}),
    video: {
      roomJoin: true,
      room: roomName,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true,
    },
  }));
  const signingInput = `${header}.${payload}`;
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(apiSecret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(signingInput));
  return `${signingInput}.${encodeBase64Url(new Uint8Array(signature))}`;
}

async function verifyFirebaseRequest(request: Request) {
  const authorization = request.headers.get('authorization') || '';
  const token = authorization.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!token) throw new HttpError(401, 'A Firebase sign-in is required.');

  const segments = token.split('.');
  if (segments.length !== 3) throw new HttpError(401, 'The Firebase token is invalid.');
  const header = decodeJwtPart<{ alg?: string; kid?: string }>(segments[0]);
  const claims = decodeJwtPart<FirebaseClaims>(segments[1]);
  const projectId = requiredEnv('FIREBASE_PROJECT_ID');
  const now = Math.floor(Date.now() / 1000);

  if (header.alg !== 'RS256' || !header.kid) throw new HttpError(401, 'The Firebase token is invalid.');
  if (
    claims.aud !== projectId
    || claims.iss !== `https://securetoken.google.com/${projectId}`
    || typeof claims.sub !== 'string'
    || !claims.sub
    || typeof claims.exp !== 'number'
    || claims.exp <= now
    || typeof claims.iat !== 'number'
    || claims.iat > now + 60
    || typeof claims.auth_time !== 'number'
    || claims.auth_time > now + 60
  ) {
    throw new HttpError(401, 'The Firebase token is expired or has invalid claims.');
  }

  const jwk = await getFirebaseKey(header.kid);
  if (!jwk) throw new HttpError(401, 'The Firebase token signing key is not recognized.');
  const publicKey = await crypto.subtle.importKey(
    'jwk',
    jwk,
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['verify'],
  );
  const valid = await crypto.subtle.verify(
    'RSASSA-PKCS1-v1_5',
    publicKey,
    decodeBase64Url(segments[2]),
    new TextEncoder().encode(`${segments[0]}.${segments[1]}`),
  );
  if (!valid) throw new HttpError(401, 'The Firebase token signature is invalid.');
  return claims.sub;
}

async function getFirebaseKey(kid: string) {
  if (Date.now() >= firebaseKeysExpireAt) {
    const response = await fetch(firebaseJwksUrl);
    if (!response.ok) throw new Error('Could not verify Firebase sign-in.');
    const result = await response.json() as { keys?: FirebaseJwk[] };
    cachedFirebaseKeys = result.keys ?? [];
    firebaseKeysExpireAt = Date.now() + 60 * 60_000;
  }
  return cachedFirebaseKeys.find((key) => key.kid === kid) ?? null;
}

function decodeJwtPart<T>(value: string): T {
  try {
    const binary = atob(value.replace(/-/g, '+').replace(/_/g, '/'));
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes)) as T;
  } catch {
    throw new HttpError(401, 'The Firebase token is malformed.');
  }
}

function decodeBase64Url(value: string) {
  const binary = atob(value.replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

function encodeBase64Url(value: string | Uint8Array) {
  const bytes = typeof value === 'string' ? new TextEncoder().encode(value) : value;
  let binary = '';
  bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
  return btoa(binary).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

function requireRoomName(value: unknown) {
  if (typeof value !== 'string' || !/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,127}$/.test(value)) {
    throw new HttpError(400, 'A valid room name is required.');
  }
  return value;
}

function cleanText(value: unknown, maxLength: number) {
  if (typeof value !== 'string') return '';
  return value.replace(/<[^>]*>/g, '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, maxLength);
}

function safeAvatarUrl(value: unknown) {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.toString() : null;
  } catch {
    return null;
  }
}

function requiredEnv(name: string) {
  const value = Deno.env.get(name);
  if (!value) throw new Error(`Missing Edge Function configuration: ${name}.`);
  return value;
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}
