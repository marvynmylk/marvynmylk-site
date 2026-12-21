/** Plays whole seasons against engine.gs. Run: node --test tools/ninth-player/test/season.test.js */
const test = require('node:test'), A = require('node:assert'), make = require('./sheet');
const H = 36e5, DAY = 24 * H, UP = '👍', DOWN = '👎', people = ['Ana', 'Bo', 'Cy', 'Dee', 'Eli', 'Fay', 'Gus', 'Hal'];
const app = (n, x) => ({ a: 'apply', name: n, known: n + ' recaps', link: 'https://www.tiktok.com/@' + n.toLowerCase(), contact: n.toLowerCase() + '@example.com', followers: '1k', glow: 'pink', says: ['one ' + n, 'two ' + n, 'three ' + n], adult: true, agree: true, ...x });
let ph = 0; const phone = () => 'phone' + String(++ph).padStart(12, '0');
const vote = (w, picks, x) => { const s = w.get({}).season, e = s.episodes.at(-1); return w.post({ a: 'vote', season: s.n, ep: e.n, picks, phone: phone(), ...x }); };
const thumb = (w, n, t = UP) => { w.put('Casting', w.rows('Casting').findLast(r => r.Name === n)._r, { Thumbs: t }); w.run('onThumb()'); };
const fill = (w, list = people) => { list.forEach(n => A.ok(w.post(app(n)).ok)); list.forEach(n => thumb(w, n)); };
const go = (at = '2027-01-10T15:00:00Z') => { const w = make(at); w.set('Show is on', 'ON'); return w; };
const toOpen = w => { const e = w.rows('Episodes').at(-1); w.pass(+e.Opens - w.t + 6e4); w.run('forget_()'); };
const toClose = w => { const e = w.rows('Episodes').at(-1); w.pass(+e.Closes - w.t + 3e5); w.run('forget_()'); };

test('nothing starts without a thumbs up on every card', () => {
  const w = go(); people.forEach(n => w.post(app(n))); people.slice(0, 7).forEach(n => thumb(w, n)); w.pass(DAY);
  A.equal(w.get({}).season, null); A.equal(w.get({}).casting.have, 7);
  thumb(w, 'Hal', DOWN); w.pass(DAY); A.equal(w.get({}).season, null);
  thumb(w, 'Hal'); w.pass(DAY); A.equal(w.get({}).season.n, 1);
});
test('the master switch holds everything', () => { const w = make('2027-01-10T15:00:00Z'); fill(w); w.pass(DAY); A.equal(w.get({}).season, null); w.set('Show is on', 'ON'); w.run('onThumb()'); A.equal(w.get({}).season.n, 1); });
test('a full season: 8 to 6 to 4 to 2 to a winner, then the next one builds itself', () => {
  const w = go(); fill(w);
  const e1 = w.rows('Episodes')[0]; A.equal(new Date(e1.Opens).toISOString(), '2027-01-22T01:00:00.000Z');  // Thu Jan 21, 7 PM Central
  A.equal(vote(w, ['ana', 'bo']).why, 'closed');
  const order = ['ana', 'bo', 'cy', 'dee', 'eli', 'fay', 'gus', 'hal'];
  [8, 6, 4, 2].forEach((left, i) => {
    toOpen(w); const e = w.get({}).season.episodes.at(-1); A.equal(e.players.length, left);
    A.equal(w.get({}).season.players[0].says.length, Math.min(3, i + 1), 'answers unlock one at a time');
    for (let k = 0; k < left; k++) for (let v = 0; v < 2 * (left - k); v++) A.ok(vote(w, left > 2 ? [order[k], order[(k + 1) % (left - 1)] === order[k] ? order[k + 1] : order[(k + 1) % (left - 1)]] : [order[k]], { from: order[k] }).ok);
    toClose(w); const r = w.get({}).season.episodes[i]; A.ok(r.done); A.equal(r.results.filter(x => x.out).length, left > 2 ? 2 : 1);
  });
  const s = w.get({}).season; A.equal(s.players.filter(p => p.status === 'Winner').length, 1); A.equal(s.players.filter(p => p.status === 'Out').length, 7); A.equal(s.episodes.length, 4);
  const win = s.players.find(p => p.status === 'Winner'), row = w.rows('Season').find(r => r.Id === win.id); A.ok(row['Fans brought'] > 0); A.ok(row.Saves > 0);
  people.map(n => n + '2').forEach(n => w.post(app(n))); people.forEach(n => thumb(w, n + '2'));
  const st = w.get({}); A.equal(st.season.n, 2); A.equal(st.past[0].name, win.name);
  A.equal(new Date(w.rows('Episodes').at(-1).Opens).toISOString(), '2027-02-19T01:00:00.000Z');  // Thu Feb 18
});
test('daylight saving does not move the start time', () => { const w = go('2027-03-06T15:00:00Z'); fill(w); toOpen(w); vote(w, ['ana', 'bo']); A.equal(new Date(w.rows('Episodes')[0].Opens).toISOString(), '2027-03-12T01:00:00.000Z'); toClose(w); A.equal(new Date(w.rows('Episodes')[1].Opens).toISOString(), '2027-03-19T00:00:00.000Z'); });
test('votes: one per phone, two different players, only while open', () => {
  const w = go(); fill(w); toOpen(w);
  A.equal(vote(w, ['ana']).why, 'picks'); A.equal(vote(w, ['ana', 'ana']).why, 'picks'); A.equal(vote(w, ['ana', 'nobody']).why, 'picks');
  const p = phone(); A.ok(vote(w, ['ana', 'bo'], { phone: p }).ok); A.ok(vote(w, ['ana', 'bo'], { phone: p }).again); w.cache = {}; vote(w, ['ana', 'bo'], { phone: p });
  A.equal(w.get({}).season.episodes[0].voters, 1);
  w.set('Show is on', 'OFF'); A.equal(vote(w, ['ana', 'bo']).why, 'closed'); w.set('Show is on', 'ON');
  w.t += DAY; w.run('forget_()'); A.equal(vote(w, ['ana', 'bo']).why, 'closed');
});
test('nobody votes: the episode runs again and nobody goes home', () => { const w = go(); fill(w); toOpen(w); toClose(w); const s = w.get({}).season; A.equal(s.episodes.length, 1); A.equal(s.episodes[0].done, false); A.equal(s.episodes[0].opens, +new Date('2027-01-29T01:00:00Z')); });
test('a player who quits takes one of the exits', () => { const w = go(); fill(w); toOpen(w); w.put('Season', w.rows('Season').find(r => r.Id === 'ana')._r, { Status: 'Withdrew' }); for (let i = 0; i < 9; i++) vote(w, ['ana', 'bo']); toClose(w); const o = w.get({}).season.episodes[0].results.filter(x => x.out).map(x => x.id); A.equal(o.length, 2); A.ok(o.includes('ana')); });
test('invites: type a name, get a message, they fill in the same row', () => {
  const w = go(); w.run("add_('Casting',{Name:'Zed Tok'})"); w.run('onThumb()'); let r = w.rows('Casting')[0]; A.equal(r.Status, 'Invited'); A.match(r['Invite message'], /Hey Zed!.*invite=[a-f0-9]{20}/);
  A.equal(w.get({ a: 'card', code: r.Code }).name, 'Zed Tok'); A.ok(w.post(app('Zed', { code: r.Code })).ok); A.equal(w.rows('Casting').length, 1); thumb(w, 'Zed'); A.equal(w.rows('Casting')[0].Status, 'Cast');
  A.equal(w.post(app('Changed', { code: r.Code })).why, 'already', 'an approved card cannot be rewritten');
});
test('changing answers before approval clears an old thumbs down', () => { const w = go(); w.post(app('Ana')); const c = w.rows('Casting')[0].Code; w.put('Casting', 2, { Thumbs: UP }); w.post(app('Ana', { code: c, known: 'new words' })); w.run('onThumb()'); A.equal(w.rows('Casting')[0].Status, 'New'); });
test('bad input stays out', () => {
  const w = go(); A.ok(w.post(app('=IMPORTXML("x")', { link: 'https://x.com/a' })).ok); const raw = w.tabs.Casting.d[1][2]; A.equal(raw, '=IMPORTXML("x")');  // stored as text: the leading quote is stripped by the pretend sheet, as Sheets does
  A.equal(w.run(`clean_('=1+1',9)`), "'=1+1"); A.equal(w.post(app('X', { link: 'javascript:alert(1)' })).why, 'fields'); A.equal(w.post(app('X', { adult: false })).why, 'agree'); A.equal(w.post('nope').ok, false);
  A.ok(w.post(app('Bot', { hp: 'x' })).ok); A.equal(w.rows('Casting').length, 1); A.ok(!/<|>/.test(w.run(`clean_('<b>hi</b>',50)`)));
  w.post(app('P', { photo: 'data:image/svg+xml;base64,AAAA' })); A.equal(w.rows('Casting')[1].Photo, '');
});
test('private things never reach the public page', () => { const w = go(); fill(w); toOpen(w); const s = JSON.stringify(w.get({})); A.ok(!/example\.com/.test(s)); w.rows('Casting').forEach(r => A.ok(!s.includes(r.Code))); A.equal(w.get({ a: 'me', code: 'x' }).error, 'none'); A.equal(w.get({ a: 'card', code: '' }).error, 'none'); });
test('player email is off until it is switched on', () => { const w = go(); w.post(app('Ana')); thumb(w, 'Ana'); A.equal(w.mail.length, 0); A.equal(w.rows('Messages')[0].Status, 'Ready to copy'); w.set('Email players for me', 'ON'); w.post(app('Bo')); thumb(w, 'Bo'); A.equal(w.mail[0].to, 'bo@example.com'); });
test('Marvyn gets one email a day at most, only when somebody is waiting', () => { const w = go(); w.pass(DAY); A.equal(w.mail.length, 0); w.post(app('Ana')); w.post(app('Bo')); w.pass(DAY / 2); A.equal(w.mail.length, 1); A.equal(w.mail[0].to, 'owner@example.com'); });
test('smaller casts of 6 and 4 also end with one winner', () => { [6, 4].forEach(n => { const w = go(); w.set('Players per season', n); fill(w, people.slice(0, n)); for (let i = 0; i < n / 2; i++) { toOpen(w); const p = w.get({}).season.episodes.at(-1).players; vote(w, p.length > 2 ? p.slice(0, 2) : [p[0]]); toClose(w); } A.equal(w.get({}).season.players.filter(p => p.status === 'Winner').length, 1); }); });
