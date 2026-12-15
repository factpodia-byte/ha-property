// Storage via Upstash Redis / Vercel KV (REST). No /tmp fallback: serverless
// /tmp is wiped between invocations, so "saved" data would silently vanish.
async function kv(...cmd) {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return { ok: false, unavailable: true };
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(cmd.map(String))
    });
    if (!res.ok) return { ok: false };
    const data = await res.json();
    return { ok: true, result: data.result };
  } catch {
    return { ok: false };
  }
}

const hasKv = () => !!(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);

// Properties: one JSON document (admin-only writes, low contention)
async function getProperties() {
  const r = await kv('GET', 'ha_properties');
  if (!r.ok || !r.result) return null;
  try { return JSON.parse(r.result); } catch { return null; }
}
async function saveProperties(list) {
  const r = await kv('SET', 'ha_properties', JSON.stringify(list));
  return r.ok;
}

// Enquiries: Redis list, so concurrent submissions never overwrite each other
async function addEnquiry(enq) {
  const r = await kv('LPUSH', 'ha_enquiries', JSON.stringify(enq));
  return r.ok;
}
async function listEnquiries() {
  const r = await kv('LRANGE', 'ha_enquiries', 0, 999);
  if (!r.ok) return null;
  return (r.result || []).map(s => { try { return JSON.parse(s); } catch { return null; } }).filter(Boolean);
}
async function updateEnquiryStatus(id, status) {
  const all = await listEnquiries();
  if (!all) return { ok: false };
  const idx = all.findIndex(e => e.id === id);
  if (idx === -1) return { ok: true, found: false };
  all[idx].status = status;
  all[idx].updatedAt = new Date().toISOString();
  const r = await kv('LSET', 'ha_enquiries', idx, JSON.stringify(all[idx]));
  return { ok: r.ok, found: true, enquiry: all[idx] };
}

// Fixed-window counter for rate limiting. Returns count, or null if KV is down.
async function hit(key, windowSeconds) {
  const r = await kv('INCR', key);
  if (!r.ok) return null;
  if (r.result === 1) await kv('EXPIRE', key, windowSeconds);
  return Number(r.result);
}

module.exports = { hasKv, getProperties, saveProperties, addEnquiry, listEnquiries, updateEnquiryStatus, hit };
