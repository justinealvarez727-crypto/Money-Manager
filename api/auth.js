const { sql, init, hash, check, sign } = require('./_lib');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    await init();
    const { a, u = '', p = '' } = req.body || {};
    const login = String(u).trim().toLowerCase();
    if (login.length < 3 || String(p).length < 6) return res.status(400).json({ error: 'Use at least 3 characters for the name and 6 for the password' });
    if (a === 'register') {
      // Closed unless you set ALLOW_SIGNUP=1 in Vercel.
      if (process.env.ALLOW_SIGNUP !== '1') return res.status(403).json({ error: 'Sign-ups are closed' });
      const r = await sql`insert into users (login, hash) values (${login}, ${hash(String(p))}) on conflict do nothing returning id`;
      if (!r.length) return res.status(409).json({ error: 'That name is already taken' });
      return res.json({ token: sign(r[0].id) });
    }
    const locked = () => res.status(429).json({ error: 'Too many tries. Wait 15 minutes or reset your password.' });
    const now = Date.now(), until = now + 15 * 60e3;
    // Count the attempt first, so parallel guesses cannot slip past the limit.
    const r = await sql`update users set fails = fails + 1 where login = ${login} and lock_until <= ${now} returning id, hash, sv, fails`;
    if (!r.length) {
      const x = await sql`select id from users where login = ${login}`;
      return x.length ? locked() : res.status(401).json({ error: 'Wrong name or password' });
    }
    const { id, sv, fails } = r[0];
    const ok = fails <= 5 && check(String(p), r[0].hash);
    if (!ok) {
      if (fails < 5) return res.status(401).json({ error: 'Wrong name or password' });
      await sql`update users set fails = 0, lock_until = ${until} where id = ${id}`;
      return locked();
    }
    await sql`update users set fails = 0 where id = ${id}`;
    res.json({ token: sign(id, sv) });
  } catch (e) { res.status(500).json({ error: 'Server error' }); }
};
