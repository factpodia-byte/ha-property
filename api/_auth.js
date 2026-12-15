const crypto = require('crypto');

const COOKIE_NAME = 'ha_admin_session';

// No defaults: if env vars are missing, admin login is disabled (fail closed).
function getSecrets() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.SESSION_SECRET;
  if (!email || !password || !secret || secret.length < 32 || password.length < 12) return null;
  return { email, password, secret };
}

const sha = s => crypto.createHash('sha256').update(String(s)).digest();
// Constant-time comparison of equal-length digests
function safeEqual(a, b) {
  return crypto.timingSafeEqual(sha(a), sha(b));
}

function signToken(email, secret) {
  const payload = Buffer.from(JSON.stringify({
    email,
    exp: Date.now() + 1000 * 60 * 60 * 12
  })).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(token, secret) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  const expected = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!data.exp || Date.now() > data.exp) return null;
    return data;
  } catch {
    return null;
  }
}

function parseCookies(req) {
  const out = {};
  (req.headers.cookie || '').split(';').forEach(part => {
    const idx = part.indexOf('=');
    if (idx > 0) {
      try { out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim()); } catch { /* ignore bad cookie */ }
    }
  });
  return out;
}

function getAdminSession(req) {
  const s = getSecrets();
  if (!s) return null;
  return verifyToken(parseCookies(req)[COOKIE_NAME], s.secret);
}

function cookieFlags() {
  return `Path=/; HttpOnly; SameSite=Strict${process.env.VERCEL ? '; Secure' : ''}`;
}
function setSessionCookie(res, token) {
  res.setHeader('Set-Cookie', `${COOKIE_NAME}=${encodeURIComponent(token)}; ${cookieFlags()}; Max-Age=43200`);
}
function clearSessionCookie(res) {
  res.setHeader('Set-Cookie', `${COOKIE_NAME}=; ${cookieFlags()}; Max-Age=0`);
}

// Never throws on bad JSON
function readBody(req) {
  try {
    if (typeof req.body === 'string') return JSON.parse(req.body || '{}') || {};
    return req.body && typeof req.body === 'object' ? req.body : {};
  } catch {
    return null;
  }
}

function clientIp(req) {
  return String((req.headers['x-forwarded-for'] || '').split(',')[0] || req.socket?.remoteAddress || 'unknown').trim();
}

// Block cross-site writes: require same-origin Origin header when present
function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try { return new URL(origin).host === req.headers.host; } catch { return false; }
}

module.exports = { getSecrets, safeEqual, signToken, getAdminSession, setSessionCookie, clearSessionCookie, readBody, clientIp, sameOrigin };
