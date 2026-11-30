import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import type { NextRequest } from 'next/server';
import { ensureSchema, query } from './db';

export const SESSION_COOKIE_NAME = 'mm_admin_session';
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

// ─── Password hashing (Node built-in scrypt + per-user random salt) ──────────

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 });
  return `scrypt:${salt}:${derived.toString('hex')}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const parts = stored.split(':');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const [, salt, hexHash] = parts;
  const expected = Buffer.from(hexHash, 'hex');
  const actual = crypto.scryptSync(password, salt, expected.length, { N: 16384, r: 8, p: 1 });
  if (actual.length !== expected.length) return false;
  return crypto.timingSafeEqual(actual, expected);
}

function hashToken(rawToken: string): string {
  return crypto.createHash('sha256').update(rawToken).digest('hex');
}

// ─── Login rate limiter (in-memory per IP, 8 attempts / 15 min) ──────────────

const loginAttempts = new Map<string, number[]>();

export function isLoginRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 15 * 60_000;
  const history = (loginAttempts.get(ip) ?? []).filter((t) => now - t < windowMs);
  loginAttempts.set(ip, history);
  return history.length >= 8;
}

export function recordFailedLogin(ip: string): void {
  const now = Date.now();
  const windowMs = 15 * 60_000;
  const history = (loginAttempts.get(ip) ?? []).filter((t) => now - t < windowMs);
  history.push(now);
  loginAttempts.set(ip, history);
}

export function clearFailedLogins(ip: string): void {
  loginAttempts.delete(ip);
}

export function getClientIp(req: NextRequest): string {
  return (
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
    req.headers.get('x-real-ip') ??
    'unknown'
  );
}

// ─── CSRF / Origin check for state-changing requests ─────────────────────────

export function verifySameOrigin(req: NextRequest): boolean {
  const method = req.method.toUpperCase();
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') return true;
  const origin = req.headers.get('origin');
  const host = req.headers.get('host');
  if (!origin || !host) return true; // Non-browser / same-origin fetch without Origin
  try {
    const parsed = new URL(origin);
    return parsed.host === host;
  } catch {
    return false;
  }
}

// ─── Admin Users & Sessions ──────────────────────────────────────────────────

export interface AdminUser {
  id: string;
  email: string;
  name: string;
}

export function isEnvPasswordMode(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim().length > 0);
}

export function verifyEnvPassword(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD?.trim();
  if (!expected) return false;
  const a = crypto.createHash('sha256').update(input).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

export async function ensureOwnerUser(): Promise<AdminUser> {
  await ensureSchema();
  const existing = await query<AdminUser>(
    'SELECT id, email, name FROM admin_users ORDER BY created_at ASC LIMIT 1'
  );
  if (existing.rows[0]) return existing.rows[0];
  const id = 'owner';
  const placeholderHash = hashPassword(crypto.randomBytes(32).toString('hex'));
  await query(
    `INSERT INTO admin_users (id, email, name, password_hash)
     VALUES ($1, 'owner@local', 'Admin', $2)
     ON CONFLICT (id) DO NOTHING`,
    [id, placeholderHash]
  );
  return { id, email: 'owner@local', name: 'Admin' };
}

export async function hasAnyAdminUser(): Promise<boolean> {
  if (isEnvPasswordMode()) return true;
  await ensureSchema();
  const res = await query<{ count: string }>('SELECT COUNT(*)::text AS count FROM admin_users');
  return Number(res.rows[0]?.count ?? 0) > 0;
}

export async function createSession(
  userId: string,
  ip: string,
  userAgent: string
): Promise<{ token: string; expiresAt: Date }> {
  await ensureSchema();
  const token = crypto.randomBytes(32).toString('base64url');
  const tokenHash = hashToken(token);
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  // Clean up expired sessions opportunistically
  await query('DELETE FROM admin_sessions WHERE expires_at < NOW()');

  await query(
    `INSERT INTO admin_sessions (id, user_id, expires_at, ip, user_agent)
     VALUES ($1, $2, $3, $4, $5)`,
    [tokenHash, userId, expiresAt.toISOString(), ip.slice(0, 120), userAgent.slice(0, 300)]
  );

  return { token, expiresAt };
}

export async function setSessionCookie(token: string, expiresAt: Date): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires: expiresAt,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
}

export async function getAdminSession(): Promise<AdminUser | null> {
  try {
    await ensureSchema();
    const cookieStore = await cookies();
    const raw = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!raw || raw.length < 20) return null;

    const tokenHash = hashToken(raw);
    const res = await query<AdminUser>(
      `SELECT u.id, u.email, u.name
       FROM admin_sessions s
       JOIN admin_users u ON u.id = s.user_id
       WHERE s.id = $1 AND s.expires_at > NOW()
       LIMIT 1`,
      [tokenHash]
    );
    return res.rows[0] ?? null;
  } catch {
    return null;
  }
}

export async function revokeCurrentSession(): Promise<void> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (raw) {
    const tokenHash = hashToken(raw);
    await ensureSchema();
    await query('DELETE FROM admin_sessions WHERE id = $1', [tokenHash]);
  }
  await clearSessionCookie();
}

export async function requireAdmin(req?: NextRequest): Promise<AdminUser | null> {
  if (req && !verifySameOrigin(req)) return null;
  return getAdminSession();
}
