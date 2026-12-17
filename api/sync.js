// Stats sync between devices. Each sync code maps (by SHA-256, done in the browser) to a folder in Vercel Blob.
// Every save is a new file named by its timestamp, so reads never hit a stale CDN copy; older files are deleted.
const { put, list, del } = require('@vercel/blob');

const ok = id => typeof id === 'string' && /^[a-f0-9]{64}$/.test(id);

async function latest(id) {
  const { blobs } = await list({ prefix: 'sync/' + id + '/' });
  blobs.sort((a, b) => b.pathname.localeCompare(a.pathname));
  return blobs;
}
const revOf = b => +b.pathname.split('/').pop().replace('.json', '');

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'GET') {
      const id = req.query.id;
      if (!ok(id)) return res.status(400).json({ error: 'bad id' });
      const blobs = await latest(id);
      if (!blobs.length) return res.status(404).json({ error: 'none' });
      const r = await fetch(blobs[0].url, { cache: 'no-store' });
      const data = await r.json();
      return res.status(200).json({ rev: revOf(blobs[0]), data });
    }
    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      const { id, base, data, force } = body || {};
      if (!ok(id) || !data || typeof data !== 'object') return res.status(400).json({ error: 'bad request' });
      const blobs = await latest(id);
      const cur = blobs.length ? revOf(blobs[0]) : 0;
      if (!force && cur && cur !== base) return res.status(409).json({ error: 'conflict', rev: cur });
      const rev = Math.max(Date.now(), cur + 1);
      await put('sync/' + id + '/' + String(rev).padStart(15, '0') + '.json', JSON.stringify(data), {
        access: 'public', contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true
      });
      if (blobs.length) await del(blobs.map(b => b.url)).catch(() => {});
      return res.status(200).json({ rev });
    }
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'method' });
  } catch (e) {
    return res.status(500).json({ error: String(e && e.message || e) });
  }
};
