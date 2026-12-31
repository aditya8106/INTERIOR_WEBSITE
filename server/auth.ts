import crypto from 'node:crypto';
import type { Request, Response, NextFunction } from 'express';
import type { SupabaseClient } from '@supabase/supabase-js';

export interface SessionRecord {
  token: string;
  email: string;
  name: string;
  role: string;
  createdAt: number;
  expiresAt: number;
}

const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours
const activeSessions = new Map<string, SessionRecord>();

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

export function safeCompareString(a: string, b: string): boolean {
  const aHash = crypto.createHash('sha256').update(a).digest();
  const bHash = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(aHash, bHash);
}

export function issueSession(email: string, name = 'Studio Director', role = 'super_admin'): SessionRecord {
  const token = crypto.randomBytes(32).toString('hex');
  const now = Date.now();
  const record: SessionRecord = {
    token,
    email,
    name,
    role,
    createdAt: now,
    expiresAt: now + SESSION_TTL_MS,
  };
  activeSessions.set(token, record);
  return record;
}

export function revokeSession(token: string): void {
  activeSessions.delete(token);
}

export function getBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return null;
  const token = header.slice(7).trim();
  return token.length > 0 ? token : null;
}

export function verifyLocalSession(token: string): SessionRecord | null {
  const record = activeSessions.get(token);
  if (!record) return null;
  if (Date.now() > record.expiresAt) {
    activeSessions.delete(token);
    return null;
  }
  return record;
}

export interface AuthenticatedRequest extends Request {
  admin?: { email: string; name: string; role: string };
}

export function createRequireAdminMiddleware(supabase: SupabaseClient | null) {
  return async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    const token = getBearerToken(req);
    if (!token) {
      res.status(401).json({ error: 'Authentication required. Please sign in to continue.' });
      return;
    }

    // 1. Check in-memory Express session first (handles ADMIN_PASSCODE / first-run claimed login)
    const localSession = verifyLocalSession(token);
    if (localSession) {
      req.admin = {
        email: localSession.email,
        name: localSession.name,
        role: localSession.role,
      };
      next();
      return;
    }

    // 2. If Supabase is configured, validate Supabase Auth JWT & verify membership in public.admins
    if (supabase) {
      try {
        const { data, error } = await supabase.auth.getUser(token);
        if (error || !data?.user?.email) {
          res.status(401).json({ error: 'Invalid or expired session token.' });
          return;
        }
        const { data: adminRow } = await supabase
          .from('admins')
          .select('name, email, role')
          .or(`auth_user_id.eq.${data.user.id},email.eq.${data.user.email}`)
          .maybeSingle();

        if (!adminRow) {
          res.status(403).json({ error: 'Access denied. Account is not registered as a studio admin.' });
          return;
        }
        req.admin = {
          email: adminRow.email,
          name: adminRow.name,
          role: adminRow.role,
        };
        next();
        return;
      } catch {
        res.status(401).json({ error: 'Session verification failed.' });
        return;
      }
    }

    res.status(401).json({ error: 'Invalid or expired session token.' });
  };
}
