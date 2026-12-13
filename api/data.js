const { sql, init, who } = require('./_lib');
// Data is one JSON document per user. Every write carries the version (_v) the client last saw.
// A write only succeeds if that version is still current, so a stale or empty client
// can never silently overwrite newer data. On a mismatch the server returns 409 + the current data.
module.exports = async (req, res) => {
  try {
    await init();
    const id = await who(req);
    if (!id) return res.status(401).json({ error: 'Signed out' });
    if (req.method === 'PUT') {
      const { d, b } = req.body || {};
      if (!d || typeof d !== 'object' || Array.isArray(d) || !Number.isInteger(b) || b < 0) {
        return res.status(400).json({ error: 'Please refresh the app to update it' });
      }
      const v = b + 1;
      const u = await sql`update users set data = ${JSON.stringify({ ...d, _v: v })}::jsonb where id = ${id} and coalesce((data->>'_v')::int, 0) = ${b} returning id`;
      if (!u.length) {
        const r = await sql`select data from users where id = ${id}`;
        return res.status(409).json({ error: 'conflict', data: r[0] ? r[0].data : null });
      }
      return res.json({ ok: 1, v });
    }
    const r = await sql`select data from users where id = ${id}`;
    res.json({ data: r[0] ? r[0].data : null });
  } catch (e) { res.status(500).json({ error: 'Server error' }); }
};
