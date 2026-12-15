const { getAdminSession, readBody, clientIp, sameOrigin } = require('./_auth');
const { hasKv, addEnquiry, listEnquiries, updateEnquiryStatus, hit } = require('./_store');

const ALLOWED_STATUSES = ['New', 'Contacted', 'Site Visit Scheduled', 'Closed', 'Archived'];
const clip = (v, n) => String(v ?? '').trim().slice(0, n);

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'POST') {
    if (!sameOrigin(req)) return res.status(403).json({ error: 'Forbidden.' });
    const body = readBody(req);
    if (!body) return res.status(400).json({ error: 'Invalid request.' });

    // Honeypot: real users never fill this hidden field. Pretend success to bots.
    if (body.website) return res.status(201).json({ enquiry: { id: 'ok' } });

    const name = clip(body.name, 100);
    const phone = clip(body.phone, 20);
    const phoneDigits = phone.replace(/\D/g, '');
    const email = clip(body.email, 120);

    if (name.length < 2) return res.status(400).json({ error: 'Please enter your full name.' });
    if (phoneDigits.length < 10 || phoneDigits.length > 15) return res.status(400).json({ error: 'Please enter a valid 10-digit phone number.' });
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Please enter a valid email address.' });

    if (!hasKv()) {
      return res.status(503).json({ error: 'We could not record your enquiry right now. Please message us on WhatsApp.' });
    }

    const n = await hit(`ha_enq_rate:${clientIp(req)}`, 3600);
    if (n !== null && n > 10) return res.status(429).json({ error: 'Too many enquiries from this connection. Please try again later or use WhatsApp.' });

    const enquiry = {
      id: 'enq_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8),
      name, phone, email,
      property: clip(body.property || 'General Enquiry', 150),
      budget: clip(body.budget || 'Not specified', 60),
      visitDate: clip(body.visitDate, 20),
      message: clip(body.message, 2000),
      source: clip(body.source || 'website', 40),
      status: 'New',
      createdAt: new Date().toISOString()
    };

    const saved = await addEnquiry(enquiry);
    if (!saved) return res.status(503).json({ error: 'We could not record your enquiry right now. Please message us on WhatsApp.' });
    return res.status(201).json({ enquiry });
  }

  // Admin-only below
  const session = getAdminSession(req);
  if (!session) return res.status(401).json({ error: 'Unauthorized. Please sign in as administrator.' });

  if (req.method === 'GET') {
    const list = await listEnquiries();
    if (!list) return res.status(503).json({ error: 'Storage is not connected.' });
    return res.status(200).json({ enquiries: list });
  }

  if (req.method === 'PATCH') {
    if (!sameOrigin(req)) return res.status(403).json({ error: 'Forbidden.' });
    const body = readBody(req);
    if (!body || !body.id || !ALLOWED_STATUSES.includes(body.status)) {
      return res.status(400).json({ error: 'Valid enquiry ID and status are required.' });
    }
    const r = await updateEnquiryStatus(String(body.id), body.status);
    if (!r.ok) return res.status(503).json({ error: 'Storage is not connected.' });
    if (!r.found) return res.status(404).json({ error: 'Enquiry not found.' });
    return res.status(200).json({ enquiry: r.enquiry });
  }

  return res.status(405).json({ error: 'Method not allowed' });
};
