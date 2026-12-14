// Node 測試框架：模擬瀏覽器全域後把三支 JS 與測試檔串成同一個 script 執行
// 用法：node tests/run_ob.cjs tests/smoke.test.js（或 bash tests/run_all.sh 全部跑）
const fs = require('fs'), path = require('path'), vm = require('vm');
const inner = process.argv[2];
if (!inner) { console.error('usage: node run_ob.js <inner_test.js>'); process.exit(2); }
const ROOT = path.resolve(__dirname, '..');

// localStorage（Proxy 讓 Object.keys(localStorage) 可用）
const store = new Map();
const lsApi = {
  getItem: k => (store.has(String(k)) ? store.get(String(k)) : null),
  setItem: (k, v) => { store.set(String(k), String(v)); },
  removeItem: k => { store.delete(String(k)); },
  clear: () => store.clear(),
  key: i => [...store.keys()][i] ?? null,
  get length() { return store.size; },
};
global.localStorage = new Proxy(lsApi, {
  get: (t, p) => (p in t ? (typeof t[p] === 'function' ? t[p] : t[p]) : (store.has(p) ? store.get(p) : undefined)),
  ownKeys: () => [...store.keys()],
  getOwnPropertyDescriptor: (t, p) => (store.has(p) ? { enumerable: true, configurable: true, value: store.get(p) } : undefined),
});
global.sessionStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };

const mkEl = () => ({
  innerHTML: '', textContent: '', value: '', checked: false, dataset: {}, children: [], style: {},
  classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
  addEventListener() {}, removeEventListener() {}, appendChild() {}, removeChild() {}, setAttribute() {}, getAttribute: () => null,
  querySelector: () => mkEl(), querySelectorAll: () => [], click() {}, focus() {}, scrollIntoView() {},
  closest: () => null, remove() {}, insertAdjacentHTML() {}, getContext: () => null,
});
global.document = {
  getElementById: () => mkEl(), querySelector: () => mkEl(), querySelectorAll: () => [],
  createElement: () => mkEl(), addEventListener() {}, removeEventListener() {},
  body: mkEl(), documentElement: mkEl(), hidden: false, visibilityState: 'visible', title: '', wasDiscarded: false,
};
global.window = global;
global.innerWidth = 1280; global.innerHeight = 800;
global.addEventListener = () => {}; global.removeEventListener = () => {};
Object.defineProperty(global, 'navigator', { value: { userAgent: 'Mozilla/5.0 (Macintosh)', hardwareConcurrency: 8, deviceMemory: 8, onLine: true, serviceWorker: undefined }, configurable: true, writable: true });
global.location = { reload() {}, href: 'http://localhost/', origin: 'http://localhost', hostname: 'localhost', search: '' };
global.fetch = async () => { throw new Error('offline (test)'); };
global.alert = () => {}; global.confirm = () => true; global.prompt = () => null;
global.Notification = undefined;
global.performance = global.performance || { now: () => Date.now() };
global.requestAnimationFrame = fn => setTimeout(fn, 0);
global.matchMedia = () => ({ matches: false, addEventListener() {} });

const PRELUDE = `
let __pass = 0, __fail = 0;
function T(name, cond, extra) { if (cond) __pass++; else { __fail++; console.log('  FAIL: ' + name + (extra !== undefined ? ' → ' + JSON.stringify(extra) : '')); } }
function done(label) { console.log('[' + label + '] pass=' + __pass + ' fail=' + __fail); if (__fail) process.exitCode = 1; __pass = 0; __fail = 0; }
function synthBars(n, { start = 100, drift = 0.3, vol = 1.2, seed = 7, volume = 5000, startDate = '2026-03-02' } = {}) {
  let x = seed; const rnd = () => { x = (x * 1103515245 + 12345) & 0x7fffffff; return x / 0x7fffffff; };
  const bars = []; let px = start; const d0 = new Date(startDate + 'T00:00:00Z');
  let day = 0;
  for (let i = 0; i < n; i++) {
    let dt; do { dt = new Date(d0.getTime() + day * 86400000); day++; } while (dt.getUTCDay() === 0 || dt.getUTCDay() === 6);
    const chg = (drift + (rnd() - 0.5) * 2 * vol) / 100;
    const open = px; const close = +(px * (1 + chg)).toFixed(2);
    const high = +(Math.max(open, close) * (1 + rnd() * 0.01)).toFixed(2);
    const low = +(Math.min(open, close) * (1 - rnd() * 0.01)).toFixed(2);
    bars.push({ time: dt.toISOString().slice(0, 10), open: +open.toFixed(2), high, low, close, volume: Math.round(volume * (0.7 + rnd() * 0.6)) });
    px = close;
  }
  return bars;
}
function mkStock(id, name, sector, ohlcv, extra = {}) {
  const s = { id, name, sector, ohlcv, ...extra };
  s.analysis = calculateScore(ohlcv);
  try { s.reversal = detectReversal(ohlcv, s.analysis); } catch {}
  return s;
}
`;
const src = ['js/indicators.js', 'js/api.js', 'js/app.js'].map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n;\n')
  + '\n;\n' + PRELUDE + '\n;\n' + fs.readFileSync(path.resolve(inner), 'utf8');
try { vm.runInThisContext(src, { filename: 'bundle.js' }); }
catch (e) { console.error('LOAD ERROR:', e && e.stack || e); process.exit(1); }
// 測試檔內的計時器跑完後自然結束；保險：60 秒後強制結束
setTimeout(() => process.exit(process.exitCode || 0), 60000).unref();
