const { neon } = require('@neondatabase/serverless');
const crypto = require('crypto');
const nodemailer = require('nodemailer');
const sql = neon(process.env.DATABASE_URL);
const SECRET = process.env.AUTH_SECRET || '';
const mac = b => crypto.createHmac('sha256', SECRET).update(b).digest('base64url');
const hash = (p, salt = crypto.randomBytes(16).toString('hex')) => salt + ':' + crypto.scryptSync(p, salt, 64).toString('hex');
module.exports = {
  sql, hash,
  init: async () => { await sql`create table if not exists users (id serial primary key, login text unique not null, hash text not null, data jsonb)`; await sql`create table if not exists resets (user_id int, th text, exp bigint)`; await sql`alter table users add column if not exists fails int not null default 0, add column if not exists lock_until bigint not null default 0, add column if not exists sv int not null default 0`; },
  sendMail: (to, subject, html) => nodemailer.createTransport({ service: 'gmail', auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS } }).sendMail({ from: process.env.MAIL_USER, to, subject, html }),
  check: (p, h) => { const [s, k] = h.split(':'); return crypto.timingSafeEqual(Buffer.from(hash(p, s).split(':')[1], 'hex'), Buffer.from(k, 'hex')); },
  sign: (id, sv = 0) => { const b = Buffer.from(JSON.stringify({ id, sv, exp: Date.now() + 30 * 864e5 })).toString('base64url'); return b + '.' + mac(b); },
  who: async req => {
    let o;
    try {
      const [b, s] = (req.headers.authorization || '').slice(7).split('.');
      if (!b || !s || !SECRET || mac(b) !== s) return null;
      o = JSON.parse(Buffer.from(b, 'base64url').toString());
      if (!(o.exp > Date.now())) return null;
    } catch (e) { return null; }
    // Outside the try: a database error must not look like a sign-out.
    const r = await sql`select sv from users where id = ${o.id}`;
    return r.length && r[0].sv === (o.sv || 0) ? o.id : null;
  }
};
