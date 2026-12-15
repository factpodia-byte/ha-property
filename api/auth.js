const { getSecrets, safeEqual, signToken, getAdminSession, setSessionCookie, clearSessionCookie, readBody, clientIp, sameOrigin } = require('./_auth');
const { hit } = require('./_store');

const MAX_FAILS = 5;
const WINDOW_S = 15 * 60;
const mem = new Map(); // fallback limiter when KV is unavailable (per instance)

async function failCount(ip) {
  const n = await hit(`ha_login_fail:${ip}`, WINDOW_S);
  if (n !== null) return n;
  const now = Date.now();
  const e = mem.get(ip);
  if (!e || now - e.t > WINDOW_S * 1000) { mem.set(ip, { t: now, n: 1 }); return 1; }
  e.n += 1;
  return e.n;
}

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'GET') {
    const session = getAdminSession(req);
    return res.status(200).json({ authenticated: !!session, email: session?.email || null });
  }

  if (!sameOrigin(req)) return res.status(403).json({ error: 'Forbidden.' });

  if (req.method === 'POST') {
    const secrets = getSecrets();
    if (!secrets) return res.status(503).json({ authenticated: false, error: 'Admin login is not configured.' });

    const body = readBody(req);
    if (!body) return res.status(400).json({ error: 'Invalid request.' });
    const ip = clientIp(req);

    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    const ok = safeEqual(email, secrets.email.toLowerCase()) & safeEqual(password, secrets.password);

    if (!ok) {
      const n = await failCount(ip);
      if (n > MAX_FAILS) return res.status(429).json({ authenticated: false, error: 'Too many attempts. Try again in 15 minutes.' });
      return res.status(401).json({ authenticated: false, error: 'Invalid email or password.' });
    }

    setSessionCookie(res, signToken(secrets.email, secrets.secret));
    return res.status(200).json({ authenticated: true, email: secrets.email });
  }

  if (req.method === 'DELETE') {
    clearSessionCookie(res);
    return res.status(200).json({ authenticated: false });
  }

  return res.status(405).json({ error: 'Method not allowed' });
};
