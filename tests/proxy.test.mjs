// ── 代理安全測試：白名單、外站 Origin、網頁降級、轉址只跟白名單 ──────────────
import handler from '../api/proxy.js';
let pass = 0, fail = 0;
const T = (n, c, x) => { if (c) pass++; else { fail++; console.log('  FAIL: ' + n + (x !== undefined ? ' → ' + JSON.stringify(x) : '')); } };
const mkRes = () => { const r = { code: 200, headers: {}, body: null }; r.setHeader = (k, v) => { r.headers[k.toLowerCase()] = v; }; r.status = c => { r.code = c; return r; }; r.json = b => { r.body = b; return r; }; r.send = b => { r.body = b; return r; }; return r; };
const call = async (query, headers = {}) => { const res = mkRes(); await handler({ query, headers: { host: '456-eosin.vercel.app', ...headers } }, res); return res; };
const upstream = {};
globalThis.fetch = async (u, opts) => {
  const h = upstream[u];
  if (!h) throw new Error('unexpected fetch ' + u);
  return { status: h.status || 200, headers: new Map(Object.entries(h.headers || {})), arrayBuffer: async () => Buffer.from(h.body || ''), ...{ headers: { get: k => (h.headers || {})[k.toLowerCase()] ?? null } } };
};
upstream['https://www.twse.com.tw/page'] = { headers: { 'content-type': 'text/html; charset=utf-8' }, body: '<script>steal()</script>' };
upstream['https://openapi.twse.com.tw/v1/x'] = { headers: { 'content-type': 'application/json' }, body: '[1]' };
upstream['https://news.google.com/rss/articles/abc'] = { status: 302, headers: { location: 'https://evil.example.com/x' } };
upstream['https://news.google.com/rss/hop'] = { status: 301, headers: { location: 'https://news.google.com/rss/search?q=a' } };
upstream['https://news.google.com/rss/search?q=a'] = { headers: { 'content-type': 'application/rss+xml' }, body: '<rss/>' };

let r = await call({ url: 'https://evil.example.com/' });
T('non-allowlisted host rejected', r.code === 400, r.code);
r = await call({ url: ['https://openapi.twse.com.tw/v1/x', 'https://evil.example.com/'] });
T('array url rejected', r.code === 400, r.code);
r = await call({ url: 'https://openapi.twse.com.tw/v1/x' }, { origin: 'https://attacker.site' });
T('foreign website origin rejected', r.code === 403, r.code);
r = await call({ url: 'https://openapi.twse.com.tw/v1/x' }, { origin: 'https://456-eosin.vercel.app' });
T('own origin allowed with JSON type', r.code === 200 && r.headers['content-type'] === 'application/json' && r.headers['access-control-allow-origin'] === 'https://456-eosin.vercel.app', r.headers);
r = await call({ url: 'https://www.twse.com.tw/page' });
T('HTML downgraded to text/plain', r.headers['content-type'].startsWith('text/plain'), r.headers['content-type']);
T('nosniff and sandbox CSP set', r.headers['x-content-type-options'] === 'nosniff' && /sandbox/.test(r.headers['content-security-policy']));
r = await call({ url: 'https://news.google.com/rss/articles/abc' });
T('redirect to non-allowlisted host refused', r.code === 400 && r.body?.error === 'redirect not allowed', [r.code, r.body]);
r = await call({ url: 'https://news.google.com/rss/hop' });
T('redirect within allowlist followed', r.code === 200 && String(r.body) === '<rss/>', [r.code, String(r.body)]);
r = await call({ url: 'https://openapi.twse.com.tw/v1/x' }, { origin: 'http://localhost:8765', host: 'localhost:8765' });
T('localhost dev allowed', r.code === 200);
console.log(`[代理安全] pass=${pass} fail=${fail}`);
process.exit(fail ? 1 : 0);
