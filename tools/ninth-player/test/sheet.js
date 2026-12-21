/** A pretend Google Sheet, just big enough to run engine.gs on a laptop with a clock you can move. */
const fs = require('fs'), vm = require('vm'), path = require('path');
module.exports = function (start) {
  const w = { t: +new Date(start), mail: [], tabs: {}, props: {}, cache: {} };
  class D extends Date { constructor(...a) { a.length ? super(...a) : super(w.t); } static now() { return w.t; } }
  const un = v => typeof v === 'string' && v[0] === "'" ? v.slice(1) : v;
  const chain = o => new Proxy(o, { get: (t, k) => k in t ? t[k] : () => chain(t) });
  function sheet(name) {
    const d = []; let max = 1000;
    return { d, getName: () => name, getMaxRows: () => max, insertRowsAfter: (_, n) => { max += n; },
      deleteRows: (r, n) => { if (max - n < 2) throw Error('cannot delete all non-frozen rows'); d.splice(r - 1, n); max -= n; },
      appendRow: a => { d.push(a.map(un)); max = Math.max(max, d.length); },
      getDataRange: () => ({ getValues: () => { const n = Math.max(...d.map(r => r.length)); return d.map(r => Array.from({ length: n }, (_, i) => r[i] === undefined ? '' : r[i])); } }),
      getRange: (r, c, h, n) => chain({ getSheet: () => ({ getName: () => name }), setValue: v => { while (d.length < r) d.push([]); d[r - 1][c - 1] = un(v); }, setValues: v => { v.forEach((x, i) => { d[r - 1 + i] = x.slice(); }); return chain({}); } }),
      setFrozenRows() {}, setFrozenColumns() {}, hideColumns() {}, setColumnWidth() {} };
  }
  const ss = { getSheetByName: n => w.tabs[n] || null, insertSheet: n => w.tabs[n] = sheet(n), setSpreadsheetTimeZone() {}, setActiveSheet() {}, getUrl: () => 'SHEET' };
  const parts = (d, tz) => Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'long' }).formatToParts(d).map(p => [p.type, p.value]));
  const ctx = { Date: D, Math, JSON, console,
    SpreadsheetApp: { getActiveSpreadsheet: () => ss, flush() {}, newDataValidation: () => chain({}) },
    CacheService: { getScriptCache: () => ({ get: k => w.cache[k] && w.cache[k][1] > w.t ? w.cache[k][0] : null, put: (k, v, s) => { w.cache[k] = [v, w.t + s * 1e3]; }, remove: k => { delete w.cache[k]; } }) },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: k => w.props[k] || null, setProperty: (k, v) => { w.props[k] = v; } }) },
    MailApp: { sendEmail: m => w.mail.push(m) }, Session: { getEffectiveUser: () => ({ getEmail: () => 'owner@example.com' }) },
    ScriptApp: { getProjectTriggers: () => [], newTrigger: () => chain({}) },
    ContentService: { MimeType: { JSON: 1 }, createTextOutput: s => ({ s, setMimeType() { return this; } }) },
    Utilities: { getUuid: () => require('crypto').randomUUID(),
      formatDate: (d, tz, f) => { const p = parts(d, tz), h = +p.hour; return f === 'EEEE' ? p.weekday : f === 'H' ? String(h) : f === 'yyyy-MM-dd' ? `${p.year}-${p.month}-${p.day}` : `${p.weekday}, ${new Date(d).toLocaleString('en-US', { timeZone: tz, month: 'long' })} ${+p.day} at ${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}`; },
      parseDate: (s, tz) => { const guess = new Date(s.replace(' ', 'T') + ':00Z'), p = parts(guess, tz), seen = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute); return new D(+guess + (+guess - seen)); } } };
  vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(__dirname, '../engine.gs'), 'utf8'), ctx);
  w.run = c => vm.runInContext(c, ctx);
  w.get = q => { ctx.__q = { parameter: q }; return JSON.parse(w.run('doGet(__q)').s); };
  w.post = b => { ctx.__q = { postData: { contents: typeof b === 'string' ? b : JSON.stringify(b) } }; return JSON.parse(w.run('doPost(__q)').s); };
  w.rows = n => { ctx.__n = n; return w.run('rows_(__n)'); };
  w.put = (n, r, o) => { ctx.__a = [n, r, o]; w.run('put_(__a[0],__a[1],__a[2])'); };
  w.set = (k, v) => { const r = w.rows('Settings').find(x => x.Setting === k); w.put('Settings', r._r, { Value: v }); w.run('forget_()'); };
  w.pass = ms => { const end = w.t + ms; while (w.t < end) { w.t = Math.min(end, w.t + 3e5); w.run('tick()'); } };
  w.run('setup()'); w.run('setup()');
  return w;
};
