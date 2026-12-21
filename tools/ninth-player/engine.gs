/**
 * The Ninth Player: the engine behind marvynmylk.com/the-monster-on-tv/the-ninth-player.html
 *
 * Lives inside a Google Sheet (Extensions > Apps Script). It takes casting applications, waits for a
 * thumbs up, builds each season, opens and closes every vote, counts it, and writes the messages to players.
 * No Claude, no website publish and no paid service is involved once it is running.
 *
 * First time: run setup() once, then Deploy > New deployment > Web app (Execute as: Me, Access: Anyone).
 * Safe to run setup() again: it never deletes rows.
 */
var TZ = 'America/Chicago';
var PAGE = 'https://marvynmylk.com/the-monster-on-tv/the-ninth-player.html';
var CASTING = 'https://marvynmylk.com/the-monster-on-tv/get-cast.html';
var UP = '👍', DOWN = '👎';
var COLORS = ['pink', 'red', 'blue', 'yellow', 'green'];

var H = {
  Casting: ['Thumbs', 'Status', 'Name', 'Known for', 'Main link', 'Followers', 'What gets you sent home first?', 'What did you stop hiding?', 'Why should America save you?', 'See their card', 'Contact', 'Glow', 'Came from', 'Applied', 'Invite message', 'Id', 'Code', 'Photo'],
  Season: ['Season', 'Name', 'Status', 'Out in episode', 'Saves', 'Fans brought', 'Visits', 'Follow taps', 'Contact', 'Id', 'Code'],
  Episodes: ['Season', 'Episode', 'Opens', 'Closes', 'Status', 'Voters', 'Sent home', 'Busiest minute', 'Players', 'Results'],
  Messages: ['When', 'To', 'Contact', 'Subject', 'Message', 'Status'],
  Votes: ['When', 'Episode', 'Pick 1', 'Pick 2', 'Came with', 'Phone'],
  Taps: ['When', 'Id', 'Kind'],
  Settings: ['Setting', 'Value', 'What it does']
};
var DEFAULTS = [
  ['Show is on', 'OFF', 'ON lets seasons start and votes open. OFF pauses everything. Casting stays open either way.'],
  ['Players per season', 8, 'A season builds itself as soon as this many people have a thumbs up. Use 4, 6 or 8.'],
  ['Sent home each episode', 2, 'How many players leave after each vote. The finale always sends one home.'],
  ['Vote day', 'Thursday', 'The day each vote opens.'],
  ['Vote opens at', 19, 'Hour of the day, Central time. 19 is 7 PM.'],
  ['Voting lasts (hours)', 24, 'Same as the book: America gets 24 hours.'],
  ['Days of notice', 5, 'The least warning players get before their first episode.'],
  ['Email players for me', 'OFF', 'ON sends the Messages tab from the Google account that owns this sheet, so only turn it on in a Marvyn Mylk account.'],
  ['Email me about new applicants', 'ON', 'One short email a day, only when someone is waiting for a thumbs up.']
];

/* ---------- small helpers ---------- */
function ss_() { return SpreadsheetApp.getActiveSpreadsheet(); }
function sh_(n) { return ss_().getSheetByName(n); }
function rows_(n) {
  var v = sh_(n).getDataRange().getValues(), h = v[0], out = [];
  for (var i = 1; i < v.length; i++) {
    var o = { _r: i + 1 }, any = false;
    for (var j = 0; j < h.length; j++) { var x = v[i][j]; o[h[j]] = typeof x === 'string' ? x.replace(/^'/, '') : x; if (x !== '') any = true; }
    if (any) out.push(o);
  }
  return out;
}
function put_(n, r, o) { for (var k in o) sh_(n).getRange(r, H[n].indexOf(k) + 1).setValue(o[k]); }
function add_(n, o) { sh_(n).appendRow(H[n].map(function (k) { return o[k] === undefined ? '' : o[k]; })); }
function settings_() { var o = {}; rows_('Settings').forEach(function (r) { o[r.Setting] = r.Value; }); return o; }
function on_(v) { return String(v).toUpperCase() === 'ON' || v === true; }
function clean_(t, max) {
  t = String(t === undefined || t === null ? '' : t).replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
  return /^[=+\-']/.test(t) ? "'" + t : t;                     // never let typed text run as a formula
}
function code_() { return (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '').slice(0, 20); }
function slug_(name, taken) {
  var b = String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 24) || 'player', s = b, i = 2;
  while (taken.indexOf(s) > -1) s = b + '-' + i++;
  return s;
}
function locked_(fn) {
  var l = LockService.getScriptLock(); l.waitLock(25000);
  try { return fn(); } finally { SpreadsheetApp.flush(); l.releaseLock(); }
}
function fmt_(d, f) { return Utilities.formatDate(d, TZ, f); }
function nice_(d) { return fmt_(d, "EEEE, MMMM d 'at' h a") + ' Central'; }
function forget_() { CacheService.getScriptCache().remove('state'); }

/** The first vote-day opening time on or after `after`, always the same clock hour even across daylight saving. */
function slot_(after, cfg) {
  var h = ('0' + Number(cfg['Vote opens at'])).slice(-2);
  for (var i = 0; i < 9; i++) {
    var d = new Date(after.getTime() + i * 864e5);
    if (fmt_(d, 'EEEE') !== String(cfg['Vote day'])) continue;
    var s = Utilities.parseDate(fmt_(d, 'yyyy-MM-dd') + ' ' + h + ':00', TZ, 'yyyy-MM-dd HH:mm');
    if (s >= after) return s;
  }
  throw new Error('Check "Vote day" on the Settings tab: it should be a day name such as Thursday.');
}

/* ---------- the website talks to these two ---------- */
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function doGet(e) {
  var p = (e && e.parameter) || {};
  try {
    if (p.a === 'photos') return json_(photos_());
    if (p.a === 'me') return json_(me_(String(p.code || '')));
    if (p.a === 'card') return json_(card_(String(p.code || '')));
    return json_(state_());
  } catch (err) { return json_({ error: 'busy' }); }
}

function doPost(e) {
  try {
    var b = JSON.parse(e.postData.contents);
    if (b.hp) return json_({ ok: true });                       // a robot filled in the hidden box
    if (b.a === 'vote') return json_(vote_(b));
    if (b.a === 'tap') return json_(tap_(b));
    if (b.a === 'apply') return json_(locked_(function () { return apply_(b); }));
  } catch (err) { return json_({ ok: false, why: 'busy' }); }
  return json_({ ok: false, why: 'unknown' });
}

/* ---------- what the page shows ---------- */
function state_() {
  var c = CacheService.getScriptCache(), hit = c.get('state');
  if (!hit) { hit = JSON.stringify(build_()); c.put('state', hit, 20); }
  var o = JSON.parse(hit); o.now = Date.now(); return o;
}
function build_() {
  var cfg = settings_(), now = Date.now(), all = rows_('Season'), eps = rows_('Episodes'), cast = {}, n = 0;
  var casting = rows_('Casting');
  casting.forEach(function (r) { cast[r.Id] = r; });
  all.forEach(function (r) { n = Math.max(n, Number(r.Season)); });
  var out = { on: on_(cfg['Show is on']), season: null, past: [],
    casting: { have: casting.filter(function (r) { return r.Status === 'Cast'; }).length, need: Number(cfg['Players per season']) } };
  all.forEach(function (r) { if (r.Status === 'Winner' && Number(r.Season) < n) out.past.push({ season: Number(r.Season), name: r.Name, link: (cast[r.Id] || {})['Main link'] || '' }); });
  if (!n) return out;
  var mine = eps.filter(function (x) { return Number(x.Season) === n; });
  var opened = mine.filter(function (x) { return +x.Opens <= now; }).length;
  out.season = {
    n: n,
    players: all.filter(function (r) { return Number(r.Season) === n; }).map(function (r) {
      var a = cast[r.Id] || {};
      return { id: r.Id, name: r.Name, known: a['Known for'] || '', link: a['Main link'] || '', glow: a.Glow || 'yellow', photo: !!a.Photo,
        status: r.Status, outEp: r['Out in episode'] || 0,
        says: [a[H.Casting[6]], a[H.Casting[7]], a[H.Casting[8]]].slice(0, Math.min(3, opened)) };
    }),
    episodes: mine.map(function (x) {
      var o = { n: Number(x.Episode), opens: +x.Opens, closes: +x.Closes, done: x.Status === 'Done', players: JSON.parse(x.Players), results: x.Results ? JSON.parse(x.Results) : null, voters: Number(x.Voters) || 0 };
      if (!o.done && o.opens <= now) {
        var t = tally_(key_(x), o.players); o.voters = t.voters;
        if (t.voters >= 10) o.danger = rank_(o.players, t.saves, {}).slice(0, leave_(o.players.length, cfg));
      }
      return o;
    })
  };
  return out;
}
function photos_() {
  var n = 0, ids = {}, out = {};
  rows_('Season').forEach(function (r) { if (Number(r.Season) > n) { n = Number(r.Season); ids = {}; } if (Number(r.Season) === n) ids[r.Id] = 1; });
  if (n) rows_('Casting').forEach(function (r) { if (ids[r.Id] && r.Photo) out[r.Id] = r.Photo; });
  return out;
}
function byCode_(tab, code) {
  if (!/^[a-f0-9]{20}$/.test(code)) return null;
  var f = rows_(tab).filter(function (r) { return r.Code === code; });
  return f[f.length - 1] || null;
}
/** One person's card, for the sheet's "See their card" link and for filling in an invited person's form. */
function card_(code) {
  var r = byCode_('Casting', code); if (!r) return { error: 'none' };
  return { id: r.Id, name: r.Name, known: r['Known for'], link: r['Main link'], followers: r.Followers, glow: r.Glow || 'yellow', photo: r.Photo || '',
    says: [r[H.Casting[6]], r[H.Casting[7]], r[H.Casting[8]]], status: r.Status };
}
/** A player's private numbers. */
function me_(code) {
  var r = byCode_('Casting', code); if (!r) return { error: 'none' };
  var s = byCode_('Season', code), o = { id: r.Id, name: r.Name, known: r['Known for'], glow: r.Glow || 'yellow', photo: r.Photo || '', status: r.Status, fans: 0, visits: 0, follows: 0, saves: 0 };
  if (!s) return o;
  o.status = s.Status; o.season = Number(s.Season); o.fans = Number(s['Fans brought']) || 0; o.visits = Number(s.Visits) || 0; o.follows = Number(s['Follow taps']) || 0; o.saves = Number(s.Saves) || 0;
  rows_('Taps').forEach(function (t) { if (t.Id === r.Id) { if (t.Kind === 'visit') o.visits++; if (t.Kind === 'follow') o.follows++; } });
  var ep = rows_('Episodes').filter(function (x) { return Number(x.Season) === o.season && x.Status !== 'Done'; })[0];
  if (ep) {
    o.opens = +ep.Opens; o.closes = +ep.Closes;
    var ids = JSON.parse(ep.Players), t = tally_(key_(ep), ids);
    o.fans += t.brought[r.Id] || 0;
    if (t.voters >= 10 && ids.indexOf(r.Id) > -1) o.danger = rank_(ids, t.saves, {}).slice(0, leave_(ids.length, settings_())).indexOf(r.Id) > -1;
  }
  return o;
}

/* ---------- voting ---------- */
function key_(ep) { return 'S' + ep.Season + 'E' + ep.Episode; }
function picks_(left) { return left > 2 ? 2 : 1; }                // save two, until the finale
function leave_(left, cfg) { return left <= 2 ? 1 : Math.min(Number(cfg['Sent home each episode']) || 2, left - 2); }

function vote_(b) {
  var st = state_(), s = st.season; if (!s || !st.on) return { ok: false, why: 'closed' };
  var now = Date.now(), ep = s.episodes.filter(function (x) { return !x.done && x.opens <= now && now < x.closes; })[0];
  if (!ep || Number(b.ep) !== ep.n || Number(b.season) !== s.n) return { ok: false, why: 'closed' };
  var p = (b.picks || []).filter(function (x, i, a) { return ep.players.indexOf(x) > -1 && a.indexOf(x) === i; });
  if (p.length !== picks_(ep.players.length)) return { ok: false, why: 'picks' };
  var phone = String(b.phone || '').replace(/[^a-z0-9]/gi, '').slice(0, 40); if (phone.length < 12) return { ok: false, why: 'picks' };
  var c = CacheService.getScriptCache(), k = 'v' + s.n + '.' + ep.n + '.' + phone;
  if (c.get(k)) return { ok: true, again: true };
  var from = s.players.some(function (x) { return x.id === b.from; }) ? b.from : '';
  add_('Votes', { When: new Date(), Episode: 'S' + s.n + 'E' + ep.n, 'Pick 1': p[0], 'Pick 2': p[1] || '', 'Came with': from, Phone: phone });
  c.put(k, '1', 21600);
  return { ok: true };
}
function tap_(b) {
  var s = state_().season; if (!s || ['visit', 'follow'].indexOf(b.kind) < 0) return { ok: false };
  if (!s.players.some(function (x) { return x.id === b.id; })) return { ok: false };
  add_('Taps', { When: new Date(), Id: b.id, Kind: b.kind });
  return { ok: true };
}
/** Counts one vote per phone. The first one counts; any later one from the same phone is ignored. */
function tally_(key, ids) {
  var t = { voters: 0, saves: {}, brought: {}, busiest: 0 }, seen = {}, minute = {};
  ids.forEach(function (i) { t.saves[i] = 0; t.brought[i] = 0; });
  rows_('Votes').forEach(function (v) {
    if (v.Episode !== key || seen[v.Phone]) return; seen[v.Phone] = 1; t.voters++;
    [v['Pick 1'], v['Pick 2']].forEach(function (p) { if (p in t.saves) t.saves[p]++; });
    if (v['Came with'] in t.brought) t.brought[v['Came with']]++;
    var m = Math.floor(+v.When / 6e4); minute[m] = (minute[m] || 0) + 1; t.busiest = Math.max(t.busiest, minute[m]);
  });
  return t;
}
/** Fewest saves first. Ties: fewer saves all season goes first, then a coin flip. */
function rank_(ids, saves, season) {
  var coin = {}; ids.forEach(function (i) { coin[i] = Math.random(); });
  return ids.slice().sort(function (a, b) { return (saves[a] - saves[b]) || ((season[a] || 0) - (season[b] || 0)) || (coin[a] - coin[b]); });
}

/* ---------- casting ---------- */
function apply_(b) {
  var name = clean_(b.name, 32), link = clean_(b.link, 200), contact = clean_(b.contact, 120);
  if (!name || !clean_(b.known, 60) || !/^https:\/\/[^\s"']+\.[^\s"']+$/.test(link) || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contact)) return { ok: false, why: 'fields' };
  if (!b.adult || !b.agree) return { ok: false, why: 'agree' };
  var says = (b.says || []).map(function (x) { return clean_(x, 160); });
  if (says.length !== 3 || says.some(function (x) { return !x; })) return { ok: false, why: 'fields' };
  var photo = String(b.photo || ''); if (!/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]{100,}$/.test(photo) || photo.length > 48000) photo = '';
  var all = rows_('Casting'), row = b.code ? byCode_('Casting', String(b.code)) : null;
  if (row && ['Invited', 'New'].indexOf(row.Status) < 0) return { ok: false, why: 'already' };
  if (!row && all.some(function (r) { return r.Contact === contact && r.Status === 'New'; })) return { ok: false, why: 'already' };
  if (all.filter(function (r) { return r.Status === 'New'; }).length >= 500) return { ok: false, why: 'busy' };
  var o = { Status: 'New', Name: name, 'Known for': clean_(b.known, 60), 'Main link': link, Followers: clean_(b.followers, 24), Contact: contact,
    Glow: COLORS.indexOf(b.glow) > -1 ? b.glow : 'yellow', 'Came from': clean_(b.from, 40), Applied: new Date(), Photo: photo };
  says.forEach(function (x, i) { o[H.Casting[6 + i]] = x; });
  if (row) { o.Thumbs = ''; put_('Casting', row._r, o); return { ok: true }; }   // new answers always need a fresh thumbs up
  o.Id = slug_(name, all.map(function (r) { return r.Id; })); o.Code = code_(); o['See their card'] = CASTING + '?card=' + o.Code;
  add_('Casting', o); return { ok: true };
}

/** Reads the Thumbs column. Also turns a name you typed in yourself into an invitation. */
function thumbs_() {
  var all = rows_('Casting'), ids = all.map(function (r) { return r.Id; });
  all.forEach(function (r) {
    if (r.Name && !r.Code) {
      var id = slug_(r.Name, ids), code = code_(); ids.push(id);
      put_('Casting', r._r, { Status: 'Invited', Id: id, Code: code, 'See their card': CASTING + '?card=' + code, 'Invite message': invite_(r.Name, code) });
    } else if (r.Status === 'New' && r.Thumbs === UP) {
      put_('Casting', r._r, { Status: 'Cast' });
      tell_(r, "You're cast on The Ninth Player", "You're in! I just gave your card a thumbs up.\n\nYour season gets its dates as soon as the cast is full, and you'll hear from me at least " + settings_()['Days of notice'] + " days before the first vote.\n\nThis is your private player room. Your link, your graphics and your numbers all live there, so keep it to yourself:\n" + PAGE + '?me=' + r.Code);
    } else if (r.Status === 'New' && r.Thumbs === DOWN) put_('Casting', r._r, { Status: 'Passed' });
    else if (r.Status === 'Cast' && r.Thumbs !== UP) put_('Casting', r._r, { Status: r.Thumbs === DOWN ? 'Passed' : 'New' });
    else if (r.Status === 'Passed' && r.Thumbs !== DOWN) put_('Casting', r._r, { Status: 'New' });
  });
}
function invite_(name, code) {
  return 'Hey ' + String(name).split(' ')[0] + "! I'm Marvyn Mylk, a sci-fi author. I'm casting 8 creators for The Ninth Player, an online elimination show where your followers vote to save you. Here's the part I love: every fan has to save TWO players, so everybody else's followers end up meeting you too. It's free and about 10 minutes of work. This is your spot if you want it: " + CASTING + '?invite=' + code;
}

/* ---------- running the seasons ---------- */
function startSeason_(cfg) {
  if (!on_(cfg['Show is on'])) return;
  var past = rows_('Season'); if (past.some(function (r) { return r.Status === 'Playing'; })) return;
  var size = Number(cfg['Players per season']), ready = rows_('Casting').filter(function (r) { return r.Status === 'Cast'; }).slice(0, size);
  if (size < 3 || ready.length < size) return;
  var n = past.reduce(function (m, r) { return Math.max(m, Number(r.Season)); }, 0) + 1;
  var opens = slot_(new Date(Date.now() + Number(cfg['Days of notice']) * 864e5), cfg);
  ready.forEach(function (r) {
    add_('Season', { Season: n, Name: r.Name, Status: 'Playing', Contact: r.Contact, Id: r.Id, Code: r.Code, Saves: 0, 'Fans brought': 0, Visits: 0, 'Follow taps': 0 });
    put_('Casting', r._r, { Status: 'Season ' + n });
    tell_(r, 'Your season of The Ninth Player has a start date', "The cast is full. Season " + n + " starts " + nice_(opens) + " and there's a new vote every " + cfg['Vote day'] + " until one player is left.\n\nYour link, a graphic with your face on it and captions are ready in your player room:\n" + PAGE + '?me=' + r.Code + "\n\nWhen you post, say you're competing on a show from author Marvyn Mylk, so your followers know what it is.");
  });
  episode_(n, 1, opens, ready.map(function (r) { return r.Id; }), cfg);
}
function episode_(n, e, opens, ids, cfg) {
  add_('Episodes', { Season: n, Episode: e, Opens: opens, Closes: new Date(opens.getTime() + Number(cfg['Voting lasts (hours)']) * 36e5), Status: 'Coming up', Players: JSON.stringify(ids) });
}
function finish_(ep, cfg) {
  var ids = JSON.parse(ep.Players), n = Number(ep.Season), t = tally_(key_(ep), ids), cast = {}, total = {};
  rows_('Season').forEach(function (r) { if (Number(r.Season) === n) { cast[r.Id] = r; total[r.Id] = Number(r.Saves) || 0; } });
  if (!t.voters) {                                                  // nobody voted: try again next week, send nobody home
    var again = slot_(new Date(+ep.Opens + 6 * 864e5), cfg);
    put_('Episodes', ep._r, { Opens: again, Closes: new Date(again.getTime() + Number(cfg['Voting lasts (hours)']) * 36e5), Status: 'Coming up' });
    return;
  }
  var gone = ids.filter(function (i) { return cast[i].Status === 'Withdrew'; }), stay = ids.filter(function (i) { return gone.indexOf(i) < 0; });
  var k = Math.max(0, leave_(ids.length, cfg) - gone.length), out = gone.concat(rank_(stay, t.saves, total).slice(0, Math.min(k, Math.max(0, stay.length - 1))));
  var left = ids.filter(function (i) { return out.indexOf(i) < 0; });
  var taps = rows_('Taps'), seen = {};
  taps.forEach(function (x) { var s = seen[x.Id] = seen[x.Id] || { visit: 0, follow: 0 }; s[x.Kind]++; });
  put_('Episodes', ep._r, { Status: 'Done', Voters: t.voters, 'Busiest minute': t.busiest, 'Sent home': out.map(function (i) { return cast[i].Name; }).join(', '),
    Results: JSON.stringify(ids.map(function (i) { return { id: i, pct: Math.round(100 * t.saves[i] / t.voters), out: out.indexOf(i) > -1 }; }).sort(function (a, b) { return a.out - b.out || b.pct - a.pct; })) });
  Object.keys(cast).forEach(function (i) {
    var r = cast[i], s = seen[i] || { visit: 0, follow: 0 }, o = { Visits: (Number(r.Visits) || 0) + s.visit, 'Follow taps': (Number(r['Follow taps']) || 0) + s.follow };
    if (i in t.saves) { o.Saves = total[i] + t.saves[i]; o['Fans brought'] = (Number(r['Fans brought']) || 0) + t.brought[i]; }
    if (out.indexOf(i) > -1) { o['Out in episode'] = Number(ep.Episode); if (r.Status !== 'Withdrew') o.Status = 'Out'; }
    if (left.length === 1 && left[0] === i) o.Status = 'Winner';
    put_('Season', r._r, o);
  });
  trim_('Taps', taps.length); trimVotes_(key_(ep));
  out.forEach(function (i) {
    if (gone.indexOf(i) < 0) tell_(cast[i], 'Your pod is headed back to Earth', "America sent you home in episode " + ep.Episode + ". Thank you for playing. Your card and your follow link stay on the show page, and your final numbers are in your player room:\n" + PAGE + '?me=' + cast[i].Code);
  });
  if (left.length === 1) {
    tell_(cast[left[0]], 'You won The Ninth Player', "America saved you every single time. You're the Ninth Player. Reply to this and I'll sort out your prize.\n\nYour winner graphic is in your player room:\n" + PAGE + '?me=' + cast[left[0]].Code);
  } else if (left.length) {
    var next = slot_(new Date(+ep.Opens + 6 * 864e5), cfg);
    episode_(n, Number(ep.Episode) + 1, next, left, cfg);
    left.forEach(function (i) { tell_(cast[i], 'America saved you', "You're still on the ship. The next vote opens " + nice_(next) + ".\n\nYour player room has a fresh graphic:\n" + PAGE + '?me=' + cast[i].Code); });
  }
}
function trim_(n, count) { if (!count) return; var s = sh_(n); s.insertRowsAfter(s.getMaxRows(), 5); s.deleteRows(2, count); }
/** Keeps the votes of the episode that just ended, so you can look at them, and clears the older ones. */
function trimVotes_(keep) { var v = rows_('Votes'), i = 0; while (i < v.length && v[i].Episode !== keep) i++; trim_('Votes', i); }

/** Runs every five minutes. */
function tick() {
  locked_(function () {
    var cfg = settings_(), now = Date.now();
    thumbs_();
    if (on_(cfg['Show is on'])) rows_('Episodes').forEach(function (ep) {
      if (ep.Status === 'Done') return;
      if (+ep.Closes <= now) finish_(ep, cfg);
      else if (+ep.Opens <= now && ep.Status !== 'Voting is open') {
        put_('Episodes', ep._r, { Status: 'Voting is open' });
        var ids = JSON.parse(ep.Players);
        rows_('Season').forEach(function (r) {
          if (Number(r.Season) === Number(ep.Season) && r.Status === 'Playing' && ids.indexOf(r.Id) > -1)
            tell_(r, "You're in the pod. Voting is open", "Voting is open until " + nice_(new Date(+ep.Closes)) + ". Send your people here, and your name will already be picked for them:\n" + PAGE + '?save=' + r.Id);
        });
      }
    });
    startSeason_(settings_());
    digest_(cfg); forget_();
  });
}
/** Runs the moment you change something in the sheet, so a thumbs up works right away. */
function onThumb(e) {
  var n = e && e.range ? e.range.getSheet().getName() : 'Casting';
  if (n !== 'Casting' && n !== 'Settings') return;
  locked_(function () { thumbs_(); startSeason_(settings_()); forget_(); });
}

/* ---------- messages ---------- */
function tell_(who, subject, text) {
  var body = 'Hey ' + String(who.Name).split(' ')[0] + ',\n\n' + text + '\n\nMarvyn', status = 'Ready to copy';
  if (on_(settings_()['Email players for me']) && who.Contact) {
    try { MailApp.sendEmail({ to: who.Contact, subject: subject, body: body, name: 'Marvyn Mylk' }); status = 'Emailed'; } catch (err) { status = 'Ready to copy (email did not go out)'; }
  }
  add_('Messages', { When: new Date(), To: who.Name, Contact: who.Contact, Subject: subject, Message: body, Status: status });
}
function digest_(cfg) {
  if (!on_(cfg['Email me about new applicants']) || Number(fmt_(new Date(), 'H')) < 9) return;
  var p = PropertiesService.getScriptProperties(), day = fmt_(new Date(), 'yyyy-MM-dd'); if (p.getProperty('digest') === day) return;
  var n = rows_('Casting').filter(function (r) { return r.Status === 'New' && !r.Thumbs; }).length; if (!n) return;
  p.setProperty('digest', day);
  try { MailApp.sendEmail({ to: Session.getEffectiveUser().getEmail(), subject: n + (n === 1 ? ' person wants' : ' people want') + ' to be on The Ninth Player', body: 'Give them a thumbs up or down here:\n' + ss_().getUrl() }); } catch (err) {}
}

/* ---------- run once ---------- */
function setup() {
  var ss = ss_(); ss.setSpreadsheetTimeZone(TZ);
  Object.keys(H).forEach(function (n) {
    var s = ss.getSheetByName(n) || ss.insertSheet(n);
    s.getRange(1, 1, 1, H[n].length).setValues([H[n]]).setFontWeight('bold').setBackground('#1f1a2b').setFontColor('#fbefd8');
    s.setFrozenRows(1);
  });
  var have = rows_('Settings').map(function (r) { return r.Setting; });
  DEFAULTS.forEach(function (d) { if (have.indexOf(d[0]) < 0) sh_('Settings').appendRow(d); });
  var c = sh_('Casting'), list = function (a) { return SpreadsheetApp.newDataValidation().requireValueInList(a, true).setAllowInvalid(false).build(); };
  c.getRange(2, 1, 999, 1).setDataValidation(list([UP, DOWN])).setHorizontalAlignment('center').setFontSize(16);
  c.getRange(2, 3, 999, 7).setNumberFormat('@').setWrap(true);
  c.setFrozenColumns(3); c.hideColumns(H.Casting.indexOf('Id') + 1, 3);
  sh_('Season').getRange(2, 3, 999, 1).setDataValidation(list(['Playing', 'Out', 'Withdrew', 'Winner']));
  sh_('Season').hideColumns(10, 2); sh_('Episodes').hideColumns(9, 2);
  ['Episodes', 'Messages', 'Votes', 'Taps'].forEach(function (n) { sh_(n).getRange(2, n === 'Episodes' ? 3 : 1, 999, n === 'Episodes' ? 2 : 1).setNumberFormat('ddd mmm d, h:mm am/pm'); });
  c.getRange(2, H.Casting.indexOf('Applied') + 1, 999, 1).setNumberFormat('ddd mmm d, h:mm am/pm');
  sh_('Messages').getRange(2, 5, 999, 1).setWrap(true); sh_('Messages').setColumnWidth(5, 520); sh_('Settings').setColumnWidth(1, 230); sh_('Settings').setColumnWidth(3, 620);
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('tick').timeBased().everyMinutes(5).create();
  ScriptApp.newTrigger('onThumb').forSpreadsheet(ss).onEdit().create();
  ss.setActiveSheet(c);
}
