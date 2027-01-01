/* Section tabs, menu, tap-through stories and the 'Keep going' feed. Data comes from more-data.js (tools/more.py). */
(function () {
'use strict';
var MM = window.MM; if (!MM) return;
var me = document.querySelector('script[src*="more.js"]').getAttribute('src'), ROOT = me.slice(0, me.indexOf('assets/'));
var PAGES = MM.pages, BY = {}, SEC = {}, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
PAGES.forEach(function (p, i) { p.o = i; BY[p.p] = p; });
MM.sections.forEach(function (s) { SEC[s.k] = s; });
SEC.monster = { k: 'monster', n: 'The Monster on TV', u: 'the-monster-on-tv/', c: '#2b2140', ink: '#fbefd8' };

function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function el(h) { var d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild; }
function thumb(p) { return ROOT + 'images/t/' + p.i.replace(/\.\w+$/, '.webp'); }
function url(p) { return ROOT + p.p; }
function say(name) { try { window.goatcounter && goatcounter.count && goatcounter.count({ path: 'more-' + name, title: 'Keep going: ' + name, event: true }); } catch (e) {} }
function skin(k) { return '--c:' + SEC[k].c + ';--k:' + SEC[k].ink; }
function verb(p) { return p.play ? 'Play it' : /^books\/|people\//.test(p.p) ? 'Take a look' : 'Read it'; }

/* ---------- section drawings ---------- */
var ART = {
  elections: '<path class="drop" d="M34 14h32v34H34z" fill="#fff"/><path class="drop" d="M41 30l6 7 12-14" fill="none" stroke="#e0245e" stroke-width="5"/><path d="M18 50h64v34H18z" fill="#16121f"/><path d="M28 50h44v6H28z" fill="#ffc93c"/><path d="M18 64h64v5H18z" fill="#fff"/>',
  town: '<path d="M34 12L65 11 71 53 70 61 72 79 43 80 44 89 39 92 36 84 34 91 30 90 29 55z" fill="#16121f"/><g class="m1"><path d="M50 40c-9-11-8-20 0-20s9 9 0 20z" fill="#e0245e"/><circle cx="50" cy="27" r="3" fill="#fff"/></g><g class="m2"><path d="M42 60c-8-10-7-18 0-18s8 8 0 18z" fill="#2f5bff"/><circle cx="42" cy="48" r="2.6" fill="#fff"/></g><g class="m3"><path d="M60 72c-8-10-7-18 0-18s8 8 0 18z" fill="#fbefd8"/><circle cx="60" cy="60" r="2.6" fill="#16121f"/></g>',
  know: '<g class="rock"><path d="M20 22h60v42H50L36 80V64H20z" fill="#e0245e"/><path d="M41 38c0-12 19-12 19 0 0 7-9 7-9 13" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="51" cy="58" r="3.4" fill="#fff"/></g>',
  reality: '<path d="M36 12l14 16 16-18" fill="none" stroke="#16121f" stroke-width="5" stroke-linecap="round"/><rect x="16" y="28" width="68" height="50" rx="9" fill="#16121f"/><rect x="23" y="35" width="42" height="36" rx="6" fill="#fbefd8"/><g class="lid"><ellipse cx="44" cy="53" rx="14" ry="9" fill="#fff"/><circle cx="44" cy="53" r="7" fill="#2f5bff"/><circle cx="44" cy="53" r="3" fill="#16121f"/></g><circle class="bl" cx="74" cy="42" r="4.5" fill="#ff3347"/><path d="M71 56h7M71 63h7" stroke="#fbefd8" stroke-width="3"/><path d="M30 78l-5 10M70 78l5 10" stroke="#16121f" stroke-width="5" stroke-linecap="round"/>',
  books: '<rect x="20" y="70" width="60" height="13" rx="2" fill="#e0245e"/><rect x="26" y="58" width="52" height="12" rx="2" fill="#16121f"/><path d="M50 52C40 44 28 44 18 48V22c10-4 22-4 32 4z" fill="#fff"/><path d="M50 52c10-8 22-8 32-4V22c-10-4-22-4-32 4z" fill="#fbefd8"/><path class="turn" d="M50 52c8-9 18-10 28-8V18c-10-2-20 0-28 8z" fill="#fff" stroke="#16121f" stroke-width="1.5"/><path d="M50 26v26" stroke="#16121f" stroke-width="2.5"/>',
  play: '<g class="roll"><rect x="25" y="27" width="50" height="50" rx="11" fill="#e0245e"/><g fill="#fff"><circle cx="38" cy="40" r="5"/><circle cx="62" cy="40" r="5"/><circle cx="50" cy="52" r="5"/><circle cx="38" cy="64" r="5"/><circle cx="62" cy="64" r="5"/></g></g>',
  monster: '<rect width="100" height="100" fill="#14101c"/><path d="M50 14c-20 0-27 17-26 37 1 15 6 25 12 33H16v16h68V84H64c6-8 11-18 12-33 1-20-6-37-26-37z" fill="#2a2238"/><g class="lid"><ellipse class="eye" cx="40" cy="48" rx="6" ry="4.4"/><ellipse class="eye" cx="61" cy="48" rx="6" ry="4.4"/></g>'
};
function art(k) { return '<svg class="mm-a" viewBox="0 0 100 100" aria-hidden="true">' + ART[k] + '</svg>'; }
document.querySelectorAll('[data-art]').forEach(function (e) { e.insertAdjacentHTML('afterbegin', art(e.dataset.art)); });

/* ---------- a place's move from 2024 to 2026 (minus is Republican, plus is Democratic; blue sits on the left) ---------- */
function pos(v) { return Math.max(3, Math.min(97, 50 - v * 50 / 80)); }
function lead(v, y) { var n = y === 24 ? ['Trump', 'Harris'] : ['Tuberville', 'Jones']; return v === 0 ? 'Tied' : n[v > 0 ? 1 : 0] + ' +' + Math.abs(v); }
function move(p) {
  return '<span class="mm-pic"><span class="mm-move' + (p.s[1] < 0 ? ' r' : '') + '" data-a="' + p.s[0] + '" data-b="' + p.s[1] + '"><strong>' + esc(p.n) + '</strong><span><em>' + lead(p.s[0], 24) + '</em></span>' +
    '<i><u style="--a:' + pos(p.s[0]) + '%;--b:' + pos(p.s[1]) + '%"></u></i></span></span>';
}
function runMove(m) {
  var a = +m.dataset.a, b = +m.dataset.b, em = m.querySelector('em');
  if (calm) { em.textContent = lead(b, 26); return; }
  em.textContent = lead(a, 24); var t0 = performance.now() + 650;
  (function f(t) {
    if (!m.closest('.live')) return;
    var k = Math.max(0, Math.min(1, (t - t0) / 1500)), v = Math.round(a + (b - a) * (1 - Math.pow(1 - k, 3)));
    em.textContent = k === 0 ? lead(a, 24) : lead(v, 26); if (k < 1) requestAnimationFrame(f);
  })(performance.now());
}
var seen = new IntersectionObserver(function (es) {
  es.forEach(function (e) {
    var on = e.isIntersecting; e.target.classList.toggle('live', on);
    var m = on && e.target.querySelector('.mm-move'); if (m) runMove(m);
  });
}, { threshold: .6 });
function pic(p) { return p.s ? move(p) : '<span class="mm-pic"><img src="' + thumb(p) + '" alt="" loading="lazy" width="720" height="378"></span>'; }
function big(p) { return '<a class="mm-card" href="' + url(p) + '">' + pic(p) + '<b>' + esc(p.t) + '</b><small>' + esc(p.b) + '</small></a>'; }
function row(p) { return '<a class="mm-r" href="' + url(p) + '"><img src="' + thumb(p) + '" alt="" loading="lazy" width="720" height="378"><span><b>' + esc(p.t) + '</b><small>' + esc(p.b) + '</small></span></a>'; }

/* ---------- questions ---------- */
function question(q, k, done) {
  var p = BY[q.p], b = el('<div class="mm-q" style="' + skin(k) + '"></div>');
  function finish(t) {
    b.classList.add('done');
    b.appendChild(el('<p class="an" role="status">' + esc(t) + '</p>'));
    b.appendChild(el('<a class="go" href="' + url(p) + '">' + (q.k === 'swing' ? 'See the whole story' : verb(p)) + ' →</a>'));
    say('answer'); if (done) done();
  }
  if (q.k === 'ask') {
    b.innerHTML = '<h3>' + esc(q.q) + '</h3><div class="o">' + q.o.map(function (o) { return '<button type="button">' + esc(o) + '</button>'; }).join('') + '</div>';
    var bs = b.querySelectorAll('button');
    bs.forEach(function (x, i) {
      x.addEventListener('click', function () {
        if (b.classList.contains('done')) return;
        if (q.a < 0) x.classList.add('y'); else { bs[q.a].classList.add('y'); if (i !== q.a) x.classList.add('n'); }
        finish((q.a < 0 ? '' : i === q.a ? 'You got it. ' : '') + q.r);
      });
    });
    return b;
  }
  var a = p.s[0], r = p.s[1];
  b.innerHTML = '<h3>Where did ' + esc(p.n) + ' land in 2026?</h3><p class="was">In 2024 it went ' + lead(a, 24) + '. Drag to guess the governor’s race.</p>' +
    '<div class="sl"><div class="bar"></div><input type="range" min="-80" max="80" value="' + (-a) + '" aria-label="Your guess for ' + esc(p.n) + '"><div class="dot me nudge"><span></span></div></div>' +
    '<button type="button" class="go">Lock it in</button>';
  var inp = b.querySelector('input'), dot = b.querySelector('.dot'), tag = dot.firstChild;
  function put() { var v = -inp.value; dot.style.left = pos(v) + '%'; tag.textContent = lead(v, inp.dataset.t ? 26 : 24); inp.setAttribute('aria-valuetext', lead(v, 26)); }
  put();
  inp.addEventListener('input', function () { inp.dataset.t = 1; dot.classList.remove('nudge'); put(); });
  b.querySelector('.go').addEventListener('click', function () {
    var g = -inp.value, off = Math.abs(g - r); inp.disabled = true; dot.classList.remove('nudge'); inp.dataset.t = 1; put(); this.remove();
    var d = el('<div class="dot real" style="left:' + pos(a) + '%"><span>' + lead(r, 26) + '</span></div>'); b.querySelector('.sl').appendChild(d);
    setTimeout(function () { d.style.left = pos(r) + '%'; }, 60);
    setTimeout(function () { finish((off <= 2 ? 'Nailed it. ' : off <= 8 ? 'So close. ' : '') + lead(r, 26) + '. It moved ' + Math.abs(r - a) + ' points' + (off > 2 ? ', and you were ' + off + ' off.' : '.')); }, calm ? 0 : 1300);
  });
  return b;
}

/* ---------- full-screen stories ---------- */
var dlg, stage, S = { list: [], k: '', i: 0, order: [] };
function build() {
  dlg = el('<dialog class="mm-play" aria-label="Stories"><div class="mm-stage" tabindex="-1" autofocus><div class="mm-top"><div class="mm-seg"></div><div class="mm-who"></div></div><div class="mm-slide"></div></div></dialog>');
  document.body.appendChild(dlg); stage = dlg.firstElementChild;
  dlg.addEventListener('close', function () { document.documentElement.style.overflow = ''; stage.querySelector('.mm-seg').innerHTML = ''; });
  dlg.addEventListener('keydown', function (e) {
    if (e.target.type === 'range') return;
    if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1);
  });
  var t0 = 0, x0 = 0, y0 = 0, own = false;
  stage.addEventListener('pointerdown', function (e) { own = !e.target.closest('a,button,input'); t0 = Date.now(); x0 = e.clientX; y0 = e.clientY; if (own) stage.classList.add('hold'); });
  ['pointerup', 'pointercancel'].forEach(function (n) {
    stage.addEventListener(n, function (e) {
      stage.classList.remove('hold'); if (!own || n === 'pointercancel') return; own = false;
      var dx = e.clientX - x0, dy = e.clientY - y0;
      if (dy > 90 && dy > Math.abs(dx)) return dlg.close();
      if (Math.abs(dx) > 50) return go(dx < 0 ? 1 : -1);
      if (Date.now() - t0 > 350) return;
      var r = stage.getBoundingClientRect(); go(e.clientX - r.left < r.width * .3 ? -1 : 1);
    });
  });
  stage.addEventListener('animationend', function (e) { if (e.animationName === 'mm-fill') go(1); });
}
function open(k, i, order) {
  if (!dlg) build();
  S.order = order; load(k, i || 0); document.documentElement.style.overflow = 'hidden';
  if (!dlg.open) dlg.showModal(); stage.focus(); say('story-' + k);
}
function load(k, i) {
  S.k = k; S.list = MM.slides[k]; S.i = i; var s = SEC[k];
  stage.style.cssText = skin(k);
  stage.querySelector('.mm-who').innerHTML = art(k) + '<a href="' + ROOT + s.u + '">' + esc(s.n) + '</a><button type="button" aria-label="Close">×</button>';
  stage.querySelector('.mm-who button').onclick = function () { dlg.close(); };
  try { localStorage.setItem('mm-seen-' + k, '1'); } catch (e) {}
  document.querySelectorAll('.mm-ring[data-k="' + k + '"]').forEach(function (r) { r.classList.add('seen'); });
  show();
}
function go(d) {
  stage.classList.toggle('back', d < 0); var i = S.i + d, at = S.order.indexOf(S.k);
  if (i >= S.list.length) { if (at + 1 < S.order.length) load(S.order[at + 1], 0); else dlg.close(); return; }
  if (i < 0) { if (at > 0) load(S.order[at - 1], MM.slides[S.order[at - 1]].length - 1); return; }
  S.i = i; show();
}
function show() {
  var q = S.list[S.i], p = BY[q.p], n = el('<div class="mm-slide"></div>');
  stage.querySelector('.mm-seg').innerHTML = S.list.map(function (_, j) { return '<i class="' + (j < S.i ? 'd' : j === S.i ? 'on' : '') + '"></i>'; }).join('');
  stage.classList.toggle('wait', q.k !== 'big');
  if (q.k === 'big') {
    n.innerHTML = '<span class="mm-pic"><img src="' + ROOT + 'images/' + p.i + '" alt="" width="1200" height="630"></span><h3 class="l">' +
      q.q.split(' ').map(function (w, j) { return '<span style="--n:' + j + '">' + esc(w) + '</span>'; }).join(' ') + '</h3><a class="go" href="' + url(p) + '">' + verb(p) + ' →</a>';
  } else n.appendChild(question(q, S.k));
  stage.replaceChild(n, stage.querySelector('.mm-slide'));
}

/* ---------- the feed ---------- */
function tall(q, k, i) {
  var p = BY[q.p], c = '<button type="button" class="mm-tall" data-k="' + k + '" data-i="' + i + '" style="' + skin(k) + '">';
  if (q.k === 'swing') return c + '<span class="tk"></span><b>Guess where ' + esc(p.n) + ' landed</b></button>';
  return c + (q.k === 'big' ? '<img src="' + thumb(p) + '" alt="" loading="lazy">' : art(k)) + '<b>' + esc(q.q) + '</b></button>';
}
function shelf(k) {
  var s = SEC[k];
  return el('<section class="mm-shelf"><div class="hd">' + esc(s.n) + '<a href="' + ROOT + s.u + '">See all</a></div><div class="tr">' + MM.slides[k].map(function (q, i) { return tall(q, k, i); }).join('') + '</div></section>');
}
function sortFor(cur, book) {
  var m = BY[cur], k = m && m.c[0];
  var pool = PAGES.filter(function (p) { return p.p !== cur && !p.who && !(book && p.pol) && p.p !== 'books/index.html'; });
  var near = pool.filter(function (p) { return m && p.c.indexOf(k) > -1; }), far = pool.filter(function (p) { return near.indexOf(p) < 0; });
  function d(p) { return m && m.pin && p.pin ? Math.hypot(p.pin[0] - m.pin[0], p.pin[1] - m.pin[1]) : 99 + p.o; }
  near.sort(function (a, b) { return d(a) - d(b); });
  /* mix the other sections so the feed never turns into ten of the same thing */
  var by = {}, mix = []; far.forEach(function (p) { (by[p.c[0]] = by[p.c[0]] || []).push(p); });
  var ks = Object.keys(by); while (ks.some(function (x) { return by[x].length; })) ks.forEach(function (x) { if (by[x].length) mix.push(by[x].shift()); });
  var out = []; while (near.length || mix.length) { out = out.concat(near.splice(0, 2), mix.splice(0, near.length ? 1 : 3)); }
  return out;
}
function feed(box) {
  var cur = box.dataset.cur, book = box.dataset.book === '1', m = BY[cur], k0 = m ? m.c[0] : (book ? 'monster' : 'elections');
  var ks = (book ? ['monster', 'reality', 'play', 'books'] : ['elections', 'town', 'know', 'reality', 'books', 'play']);
  if (ks.indexOf(k0) > 0) { ks.splice(ks.indexOf(k0), 1); ks.unshift(k0); }
  var rings = box.querySelector('.mm-rings');
  rings.innerHTML = ks.map(function (k) {
    var s = false; try { s = localStorage.getItem('mm-seen-' + k); } catch (e) {}
    return '<button type="button" class="mm-ring' + (s ? ' seen' : '') + '" data-k="' + k + '" style="--c:' + (k === 'monster' ? '#ff3347' : SEC[k].c) + '"><span>' + art(k) + '</span>' + esc(SEC[k].n) + '</button>';
  }).join('');
  var list = sortFor(cur, book), out = box.querySelector('.mm-feed'), btn = box.querySelector('.mm-btn'), turn = 0;
  if (cur === 'index.html') { /* the home page's first stories are picked by hand (HOME in tools/more.py); Netlify trims .html off links on the live site */
    var top = [].map.call(out.querySelectorAll('.mm-r'), function (a) { var h = a.getAttribute('href').replace(/^\//, ''); return BY[h] || BY[h + '.html'] || BY[h + 'index.html']; }).filter(Boolean);
    list = top.concat(list.filter(function (p) { return top.indexOf(p) < 0; }));
  }
  /* one question from each section in turn, never about the page you just read */
  var asks = []; for (var r = 0; r < 9; r++) ks.forEach(function (k) {
    var q = MM.slides[k].filter(function (x) { return x.k !== 'big' && x.p !== cur; })[r]; if (q) asks.push([q, k]);
  });
  function add(n) { out.appendChild(n); if (n.matches('.mm-card')) seen.observe(n); }
  function more() {
    var c = list.splice(0, 6); if (c[0]) add(el(big(c[0])));
    var q = asks.shift(); if (q) add(question(q[0], q[1]));
    if (c[1]) add(el(big(c[1])));
    if (c.length > 2) add(el('<div class="mm-rows">' + c.slice(2, 5).map(row).join('') + '</div>'));
    if (turn < ks.length) add(shelf(ks[(turn + 1) % ks.length]));
    if (c[5]) add(el(big(c[5])));
    turn++;
    if (!list.length) btn.remove();
  }
  out.textContent = ''; more();
  var b = el('<button type="button" class="mm-btn">Show me more</button>'), all = btn; all.className = 'mm-all'; all.textContent = 'See everything';
  box.insertBefore(b, all); btn = b;
  b.addEventListener('click', function () { var h = out.lastElementChild; more(); say('show-more'); var f = h.nextElementSibling; if (f && f.focus) { f.focus({ preventScroll: true }); } });
  box.addEventListener('click', function (e) {
    var t = e.target.closest('.mm-ring,.mm-tall'); if (t) return open(t.dataset.k, +t.dataset.i || 0, ks);
    if (e.target.closest('a')) say('tap');
  });
}
document.querySelectorAll('.mm-more').forEach(feed);

/* ---------- section pages: cards come alive, and the button opens that section's stories ---------- */
document.querySelectorAll('.mm-sec').forEach(function (sec) {
  sec.querySelectorAll('.mm-card').forEach(function (c) {
    var p = BY[c.dataset.p]; if (p && p.s) c.replaceChild(el(move(p)), c.querySelector('.mm-pic')); seen.observe(c);
  });
  var k = sec.dataset.k, b = sec.querySelector('.hero button'); if (b) b.addEventListener('click', function () { open(k, 0, [k]); });
  var g = sec.querySelector('[data-ask]'); if (g) { var q = MM.slides[k].filter(function (x) { return x.k !== 'big'; })[1]; if (q) g.appendChild(question(q, k)); else g.remove(); }
});
/* my books: they turn as you scroll or point at them, and Lora's eyes change when you tap her */
/* lines from the book; the colors are never explained */
var MOOD = [['#ff8a4a', 'Don’t let them see.'], ['#ff8fcf', 'My eyes get warmer.'], ['#ffd84a', 'The more I think about it, the worse it will get.'], ['#5aa9ff', 'I can’t stand it when people can see it.'], ['#5fe08a', 'Don’t think about it. Don’t let your eyes glow.'], ['#ff2d45', 'They just got brighter and brighter.']];
var bks = document.querySelectorAll('.mm-bk');
bks.forEach(function (bk) {
  var b = bk.querySelector('.b3'), n = 0;
  bk.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse' || calm) return; var r = b.getBoundingClientRect();
    b.style.setProperty('--ry', Math.max(-20, Math.min(34, (e.clientX - r.left - r.width / 2) / -14 + 8)) + 'deg');
    b.style.setProperty('--rx', Math.max(-10, Math.min(10, (e.clientY - r.top - r.height / 2) / 30)) + 'deg');
  });
  if (b.matches('button')) b.addEventListener('click', function () { var m = MOOD[n++ % MOOD.length]; bk.style.setProperty('--eye', m[0]); bk.querySelector('.mood').textContent = m[1]; say('mood'); });
});
if (bks.length && !calm) {
  var turnBooks = function () { bks.forEach(function (bk) { var b = bk.querySelector('.b3'), r = b.getBoundingClientRect(), t = (r.top + r.height / 2) / innerHeight; if (t > -.5 && t < 1.5) b.style.setProperty('--ry', (4 + t * 40) + 'deg'); }); };
  addEventListener('scroll', turnBooks, { passive: true }); turnBooks();
}
document.querySelectorAll('[data-open]').forEach(function (b) { b.addEventListener('click', function () { open(b.dataset.open, 0, [b.dataset.open]); }); });
document.querySelectorAll('.mm-tabs [aria-current],.mm-sub [aria-current]').forEach(function (t) { t.parentNode.scrollLeft = t.offsetLeft - (t.closest('.mm-sub') ? 76 : 16); });

/* ---------- menu ---------- */
var mb = document.querySelector('.mnb'), nav = document.querySelector('.mnv');
if (mb && nav && nav.querySelector('.mm-menu')) {
  var set = function (o) {
    if (o) nav.hidden = false; requestAnimationFrame(function () { nav.classList.toggle('open', o); }); mb.setAttribute('aria-expanded', o);
    document.documentElement.style.overflow = o ? 'hidden' : ''; if (!o) setTimeout(function () { if (!nav.classList.contains('open')) nav.hidden = true; }, 260);
  };
  mb.addEventListener('click', function () { set(true); }); nav.querySelector('.x').addEventListener('click', function () { set(false); mb.focus(); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) set(false); });
  var ly = scrollY; addEventListener('scroll', function () { var y = scrollY; mb.classList.toggle('hide', y > ly && y > 120); ly = y; }, { passive: true });
  /* the latest pages, right under the search box. They come from more-data.js, so a new page shows up here on its own. */
  var calmPage = document.querySelector('meta[name="mm:ending"][content="book"],meta[name="mm:ending"][content="reader"]');
  var fresh = PAGES.filter(function (p) { return !p.q && !p.who && !(calmPage && p.pol); }).slice(0, 6);
  nav.querySelector('.mm-rest').insertAdjacentHTML('afterbegin', '<div class="mm-new in"><div class="hd"><h2>Just added</h2></div><div class="tr">' + fresh.map(function (p) {
    return '<a class="mm-card" href="' + url(p) + '"><span class="mm-pic"><img src="' + thumb(p) + '" alt="" loading="lazy" width="720" height="378"></span><b>' + esc(p.t) + '</b></a>'; }).join('') + '</div></div>');
  var inp = nav.querySelector('input'), found = nav.querySelector('.mm-found'), rest = nav.querySelector('.mm-rest');
  inp.addEventListener('input', function () {
    var v = inp.value.trim().toLowerCase(); rest.hidden = !!v; found.hidden = !v; if (!v) return;
    var ws = v.split(/\s+/), hit = PAGES.filter(function (p) {
      var h = (p.t + ' ' + p.b + ' ' + p.k + ' ' + p.p).toLowerCase();
      return ws.every(function (w) { return /^\d+$/.test(w) ? new RegExp('(^|\\D)' + w + '(\\D|$)').test(h) : h.indexOf(w) > -1; });
    }).sort(function (a, b) { return (b.t.toLowerCase().indexOf(v) > -1) - (a.t.toLowerCase().indexOf(v) > -1); });
    found.innerHTML = hit.slice(0, 20).map(row).join('') || '<p>Nothing on that yet. <a href="#join">Ask me for it</a></p>';
  });
}
})();
