import crypto from "node:crypto";
const SESSION_TTL_MS = 1e3 * 60 * 60 * 12;
const activeSessions = /* @__PURE__ */ new Map();
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}
function verifyPassword(password, storedHash) {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, "hex");
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}
function safeCompareString(a, b) {
  const aHash = crypto.createHash("sha256").update(a).digest();
  const bHash = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(aHash, bHash);
}
function issueSession(email, name = "Studio Director", role = "super_admin") {
  const token = crypto.randomBytes(32).toString("hex");
  const now = Date.now();
  const record = {
    token,
    email,
    name,
    role,
    createdAt: now,
    expiresAt: now + SESSION_TTL_MS
  };
  activeSessions.set(token, record);
  return record;
}
function revokeSession(token) {
  activeSessions.delete(token);
}
function getBearerToken(req) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) return null;
  const token = header.slice(7).trim();
  return token.length > 0 ? token : null;
}
function verifyLocalSession(token) {
  const record = activeSessions.get(token);
  if (!record) return null;
  if (Date.now() > record.expiresAt) {
    activeSessions.delete(token);
    return null;
  }
  return record;
}
function createRequireAdminMiddleware(supabase) {
  return async (req, res, next) => {
    const token = getBearerToken(req);
    if (!token) {
      res.status(401).json({ error: "Authentication required. Please sign in to continue." });
      return;
    }
    const localSession = verifyLocalSession(token);
    if (localSession) {
      req.admin = {
        email: localSession.email,
        name: localSession.name,
        role: localSession.role
      };
      next();
      return;
    }
    if (supabase) {
      try {
        const { data, error } = await supabase.auth.getUser(token);
        if (error || !data?.user?.email) {
          res.status(401).json({ error: "Invalid or expired session token." });
          return;
        }
        const { data: adminRow } = await supabase.from("admins").select("name, email, role").or(`auth_user_id.eq.${data.user.id},email.eq.${data.user.email}`).maybeSingle();
        if (!adminRow) {
          res.status(403).json({ error: "Access denied. Account is not registered as a studio admin." });
          return;
        }
        req.admin = {
          email: adminRow.email,
          name: adminRow.name,
          role: adminRow.role
        };
        next();
        return;
      } catch {
        res.status(401).json({ error: "Session verification failed." });
        return;
      }
    }
    res.status(401).json({ error: "Invalid or expired session token." });
  };
}
export {
  createRequireAdminMiddleware,
  getBearerToken,
  hashPassword,
  issueSession,
  revokeSession,
  safeCompareString,
  verifyLocalSession,
  verifyPassword
};
