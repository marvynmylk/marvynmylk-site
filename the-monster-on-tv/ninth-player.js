/* The Ninth Player: shared by the-ninth-player.html and get-cast.html.
   API is the web app address from the Google Sheet (tools/ninth-player/SETUP.md). While it is empty, the show page
   stays on "now casting" and applications go to the Netlify form alone. */
var NINTH = (function () {
  var API = '';
  var HERE = 'https://marvynmylk.com/the-monster-on-tv/the-ninth-player.html';
  var QS = ['What gets you sent home first?', 'What did you stop hiding?', 'Why should America save you?'];
  var GLOW = { pink: '#ff6fa8', red: '#ff4b4b', blue: '#6fb4ff', yellow: '#f6c453', green: '#6ee7a0' };
  var HAIR = [
    'M100 44c-30 0-44 20-44 48 0 30 18 52 44 52s44-22 44-52c0-28-14-48-44-48z',
    'M100 40c-36 0-50 24-50 56 0 26-2 44-10 58 16 6 30 2 38-4 12 6 32 6 44 0 8 6 22 10 38 4-8-14-10-32-10-58 0-32-14-56-50-56z',
    'M62 60c-6-18 14-30 28-20 10-10 34-10 42 2 16-2 22 14 14 26 4 40-10 76-46 76S54 108 62 60z',
    'M100 26c12 0 20 8 18 18 20 6 28 24 28 48 0 30-18 52-46 52s-46-22-46-52c0-24 8-42 28-48-2-10 6-18 18-18z'];
  var BODY = 'M82 118h36v36c22 6 42 18 48 50H34c6-32 26-44 48-50z';
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
  function hash(s) { for (var h = 0, i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
  function shape(id) { return HAIR[hash(id || 'x') % HAIR.length]; }
  /* A photo when there is one, otherwise a figure in the dark with glowing eyes. */
  function face(box, p) {
    box.textContent = '';
    if (p.photo && /^data:image\//.test(p.photo)) { var i = el('img'); i.alt = ''; i.src = p.photo; box.appendChild(i); return; }
    var g = GLOW[p.glow] || GLOW.yellow;
    box.innerHTML = '<svg viewBox="0 0 200 200" aria-hidden="true"><path fill="#06040a" d="' + BODY + '"/><path fill="#06040a" d="' + shape(p.id) + '"/><g class="eyes"><circle cx="83" cy="92" r="13" fill="' + g + '" opacity=".35"/><circle cx="117" cy="92" r="13" fill="' + g + '" opacity=".35"/><circle cx="83" cy="92" r="6" fill="' + g + '"/><circle cx="117" cy="92" r="6" fill="' + g + '"/><circle cx="83" cy="92" r="2.4" fill="#fff"/><circle cx="117" cy="92" r="2.4" fill="#fff"/></g></svg>';
  }
  function safeLink(u) { return /^https:\/\/[^\s"'<>]+$/.test(u || '') ? u : ''; }
  function site(u) { try { return new URL(u).hostname.replace(/^www\./, '').replace(/\.(com|net|org|tv|app|fm)$/, ''); } catch (e) { return ''; } }
  var NAMES = { tiktok: 'TikTok', instagram: 'Instagram', youtube: 'YouTube', threads: 'Threads', twitch: 'Twitch', x: 'X', facebook: 'Facebook', bsky: 'Bluesky', substack: 'Substack' };
  function where(u) { return NAMES[site(u)] || 'their page'; }
  /* A player's card: face, name, what they're known for, one answer, follow button. */
  function card(p, q, onFollow) {
    var c = el('div', 'tell'); c.dataset.glow = p.glow; var f = el('span', 'face'); face(f, p); c.appendChild(f);
    c.appendChild(el('h3', '', p.name || 'Your name')); c.appendChild(el('p', 'kn', p.known || 'What people know you for'));
    if (p.says && p.says[q]) { var b = el('blockquote'); b.appendChild(el('small', '', QS[q])); b.appendChild(document.createTextNode('\u201c' + p.says[q] + '\u201d')); c.appendChild(b); }
    c.appendChild(follow(p, onFollow)); return c;
  }
  function follow(p, cb) {
    var u = safeLink(p.link), a = el(u ? 'a' : 'span', 'btn line', 'Follow on ' + where(u));
    if (u) { a.href = u; a.target = '_blank'; a.rel = 'noopener nofollow'; if (cb) a.addEventListener('click', function () { cb(p); }); }
    return a;
  }
  function get(q) {
    if (window.NINTH_DEMO) return Promise.resolve(window.NINTH_DEMO.get(q));
    if (!API) return Promise.resolve(null);
    return fetch(API + '?' + new URLSearchParams(q)).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { if (j.error === 'busy') throw 0; return j; });
  }
  function post(b, quiet) {
    if (window.NINTH_DEMO) return Promise.resolve(window.NINTH_DEMO.post(b));
    if (!API) return Promise.resolve(null);
    var o = { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(b) }; if (quiet) o.keepalive = true;
    return fetch(API, o).then(function (r) { return r.json(); });
  }
  function keep(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem('mm9-' + k)); localStorage.setItem('mm9-' + k, JSON.stringify(v)); } catch (e) {} return null; }
  return { QS: QS, GLOW: GLOW, HERE: HERE, el: el, face: face, shape: shape, BODY: BODY, card: card, follow: follow, where: where, get: get, post: post, keep: keep, live: function () { return !!(API || window.NINTH_DEMO); } };
})();
