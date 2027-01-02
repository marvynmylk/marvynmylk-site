/* The counter behind Light Up Alabama (Cloudflare Worker + D1). Keeps players per county, which counties sent the
   early voting email, and who brought who. Never gets a name, an email address, or a message.
   GET  /counts -> {p:{County:players}, m:[counties that sent the email], w:winner or null}
   POST /me     {t:secret id, k:public code, c:county, f:friend's code, m:sent the email, p:finished} -> counts + {mine:[counties your friends lit]} */
const ORIGINS = ['https://marvynmylk.com', 'https://www.marvynmylk.com'], PER_DAY = 60;   // new players a day from one internet connection (a church or a school shares one)
const hex = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');

async function counts(env) {
  const { results } = await env.DB.prepare('SELECT county,players,mails,full_at FROM counts').all(), p = {}, m = []; let w = null;
  for (const r of results) { if (r.players) p[r.county] = r.players; if (r.mails) m.push(r.county); if (r.full_at && (!w || r.full_at < w.full_at)) w = r; }
  return { p, m, w: w && w.county };
}
// one connection's hashed address, with a salt that's thrown away the next day. The address itself is never kept
async function tooMany(env, ip) {
  const day = new Date().toISOString().slice(0, 10);
  let s = await env.DB.prepare('SELECT salt FROM days WHERE day=?').bind(day).first();
  if (!s) {
    await env.DB.batch([env.DB.prepare('INSERT OR IGNORE INTO days VALUES(?,?)').bind(day, crypto.randomUUID()), env.DB.prepare('DELETE FROM days WHERE day<?').bind(day), env.DB.prepare('DELETE FROM hits WHERE day<?').bind(day)]);
    s = await env.DB.prepare('SELECT salt FROM days WHERE day=?').bind(day).first();
  }
  const r = await env.DB.prepare('INSERT INTO hits VALUES(?,?,1) ON CONFLICT(day,who) DO UPDATE SET n=n+1 RETURNING n').bind(day, await hex(s.salt + ip)).first();
  return r.n > PER_DAY;
}
async function me(req, env) {
  const raw = await req.text(); if (raw.length > 500) return [400, { error: 'too big' }];
  let b; try { b = JSON.parse(raw); } catch { return [400, { error: 'bad' }]; }
  if (!b || !/^[a-z0-9]{24}$/.test(b.t) || !/^[a-z0-9]{8}$/.test(b.k) || typeof b.c != 'string') return [400, { error: 'bad' }];
  const id = await hex(b.t), m = b.m ? 1 : 0, p = b.p ? 1 : 0, by = /^[a-z0-9]{8}$/.test(b.f) && b.f != b.k ? b.f : null;
  let who = await env.DB.prepare('SELECT code,mailed,played FROM players WHERE id=?').bind(id).first();
  if (!who && (m || p)) {
    if (!await env.DB.prepare('SELECT 1 FROM counts WHERE county=?').bind(b.c).first()) return [400, { error: 'no such county' }];
    if (await tooMany(env, req.headers.get('CF-Connecting-IP') || '')) return [429, { error: 'slow down' }];
    await env.DB.prepare('INSERT OR IGNORE INTO players(id,code,county,friend,mailed,played) VALUES(?,?,?,?,?,?)').bind(id, b.k, b.c, by, m, p).run();
    who = await env.DB.prepare('SELECT code,mailed,played FROM players WHERE id=?').bind(id).first();
    if (!who) return [409, { error: 'code taken' }];
  } else if (who && (m > who.mailed || p > who.played))   // only ever goes up, and the county never changes
    await env.DB.prepare('UPDATE players SET mailed=max(mailed,?),played=max(played,?) WHERE id=?').bind(m, p, id).run();
  const mine = who ? (await env.DB.prepare('SELECT DISTINCT county FROM players WHERE friend=? AND played=1').bind(who.code).all()).results.map(r => r.county) : [];
  return [200, { ...await counts(env), mine }];
}
export default {
  async fetch(req, env, ctx) {
    const o = req.headers.get('Origin'), ok = [...ORIGINS, ...(env.ALSO || '').split(',').filter(Boolean)].includes(o), path = new URL(req.url).pathname;
    const head = { 'Content-Type': 'application/json', 'Vary': 'Origin', 'X-Content-Type-Options': 'nosniff', ...(ok ? { 'Access-Control-Allow-Origin': o } : {}) };
    const say = (s, d, h = {}) => new Response(d == null ? null : JSON.stringify(d), { status: s, headers: { ...head, ...h } });
    try {
      if (req.method == 'OPTIONS') return say(204, null, { 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' });
      if (path == '/counts' && req.method == 'GET') {   // at most one look at the database every 30 seconds per Cloudflare location
        const key = new Request(new URL('/counts', req.url)), hit = await caches.default.match(key);
        if (hit) return say(200, await hit.json());
        const d = await counts(env); ctx.waitUntil(caches.default.put(key, new Response(JSON.stringify(d), { headers: { 'Cache-Control': 'max-age=30' } })));
        return say(200, d);
      }
      if (path == '/me' && req.method == 'POST') { if (!ok) return say(403, { error: 'no' }); const [s, d] = await me(req, env); return say(s, d); }
      return say(404, { error: 'not here' });
    } catch (e) { console.error(e); return say(500, { error: 'try later' }); }
  }
};
