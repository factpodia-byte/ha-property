const { getAdminSession, readBody, sameOrigin } = require('./_auth');
const { getProperties, saveProperties } = require('./_store');

const FIELDS = ['id', 'k', 'listingType', 'n', 'loc', 'area', 'bhk', 'beds', 'baths', 'sq', 'cr', 'rentMonthly', 'por', 'st', 'featured', 'rera', 'verifiedMapQuery', 'img', 'story', 'feat', 'amenities', 'near', 'createdAt'];
const KINDS = ['villa', 'plot', 'residence'];
const LISTING = ['sale', 'rent'];
const str = (v, n) => String(v ?? '').trim().slice(0, n);
const num = v => { const x = Number(v); return Number.isFinite(x) && x >= 0 ? x : 0; };
const strList = (v, n, m) => (Array.isArray(v) ? v : []).slice(0, m).map(s => str(s, n)).filter(Boolean);

// Whitelist + coerce: nothing outside these fields is ever stored
function clean(b) {
  const p = {};
  for (const f of FIELDS) if (b[f] !== undefined) p[f] = b[f];
  return {
    id: str(p.id, 80).replace(/[^a-zA-Z0-9_-]/g, ''),
    k: KINDS.includes(p.k) ? p.k : 'villa',
    listingType: LISTING.includes(p.listingType) ? p.listingType : 'sale',
    n: str(p.n, 120), loc: str(p.loc, 80), area: str(p.area, 160), bhk: str(p.bhk, 40),
    beds: num(p.beds), baths: num(p.baths), sq: num(p.sq), cr: num(p.cr),
    rentMonthly: p.rentMonthly === undefined ? undefined : num(p.rentMonthly),
    por: !!p.por, featured: !!p.featured,
    st: str(p.st, 40), rera: str(p.rera, 80), verifiedMapQuery: str(p.verifiedMapQuery, 200),
    story: str(p.story, 3000),
    // Images: bundled names, https URLs, or small JPEG data URIs from the admin uploader (<=180KB each, max 8).
    img: (Array.isArray(p.img) ? p.img : []).slice(0, 8).map(s => String(s || '').trim()).filter(s =>
      (s.length <= 300 && (/^https:\/\//.test(s) || /^[a-z0-9-]+$/i.test(s) || /^img\/[\w.-]+$/.test(s))) ||
      (s.length <= 180000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(s))),
    feat: strList(p.feat, 200, 20), amenities: strList(p.amenities, 80, 30),
    near: (Array.isArray(p.near) ? p.near : []).slice(0, 10).map(r => [str(r?.[0], 120), str(r?.[1], 40)]),
    createdAt: p.createdAt ? str(p.createdAt, 40) : undefined
  };
}

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'GET') {
    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    const stored = await getProperties();
    return res.status(200).json({ properties: Array.isArray(stored) && stored.length ? stored : null });
  }

  res.setHeader('Cache-Control', 'no-store');
  const session = getAdminSession(req);
  if (!session) return res.status(401).json({ error: 'Unauthorized. Please sign in as administrator.' });
  if (!sameOrigin(req)) return res.status(403).json({ error: 'Forbidden.' });

  const body = readBody(req);
  if (!body) return res.status(400).json({ error: 'Invalid request.' });
  let list = await getProperties();
  if (list === null) {
    // First write: storage must be reachable, else refuse (never pretend it saved)
    const probe = await saveProperties([]);
    if (!probe) return res.status(503).json({ error: 'Storage is not connected.' });
    list = [];
  }

  if (req.method === 'POST') {
    const prop = clean({ ...body, id: body.id || 'prop-' + Date.now(), createdAt: body.createdAt || new Date().toISOString() });
    if (!prop.n || !prop.loc) return res.status(400).json({ error: 'Property title and location are required.' });
    list.unshift(prop);
    if (!(await saveProperties(list))) return res.status(503).json({ error: 'Could not save.' });
    return res.status(201).json({ property: prop });
  }

  if (req.method === 'PUT' || req.method === 'PATCH') {
    if (!body.id) return res.status(400).json({ error: 'Property ID is required.' });
    const prop = clean(body);
    if (!prop.n || !prop.loc) return res.status(400).json({ error: 'Property title and location are required.' });
    const idx = list.findIndex(p => p.id === prop.id);
    if (idx === -1) list.unshift({ ...prop, createdAt: prop.createdAt || new Date().toISOString() });
    else list[idx] = { ...list[idx], ...prop, updatedAt: new Date().toISOString() };
    if (!(await saveProperties(list))) return res.status(503).json({ error: 'Could not save.' });
    return res.status(200).json({ property: idx === -1 ? list[0] : list[idx] });
  }

  if (req.method === 'DELETE') {
    const id = String(req.query?.id || body.id || '');
    if (!id) return res.status(400).json({ error: 'Property ID is required.' });
    if (!(await saveProperties(list.filter(p => p.id !== id)))) return res.status(503).json({ error: 'Could not save.' });
    return res.status(200).json({ deleted: id });
  }

  return res.status(405).json({ error: 'Method not allowed' });
};
