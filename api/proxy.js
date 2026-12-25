// Vercel Serverless Function：自家資料代理
// 行情來源（Yahoo / TWSE / TPEx / Google News）不允許瀏覽器跨域直接存取，
// 過去依賴第三方免費 CORS proxy（不穩定、常被限流 → 大量資料載入失敗）。
// 改由自家函式代抓：穩定、快速、無第三方依賴，並用 CDN 快取降低回源次數。

const ALLOW = [
  /^https:\/\/query[12]\.finance\.yahoo\.com\//,
  /^https:\/\/www\.twse\.com\.tw\//,
  /^https:\/\/openapi\.twse\.com\.tw\//,
  /^https:\/\/www\.tpex\.org\.tw\//,
  /^https:\/\/news\.google\.com\//,
  /^https:\/\/stooq\.com\/q\//,
  /^https:\/\/mis\.twse\.com\.tw\//,
  /^https:\/\/opendata\.tdcc\.com\.tw\//,
  /^https:\/\/openapi\.taifex\.com\.tw\//,
];

// 證交所 MIS 需要有效的 session cookie —— 只帶 Referer 仍常回空的 msgArray。
// 這裡先請求來源頁取得 cookie，再帶著它呼叫 API。cookie 在 warm instance 內
// 重複使用 10 分鐘，避免每次都多打一次來源頁。
let misCookie = null;
let misCookieAt = 0;

function readSetCookie(headers) {
  try {
    if (typeof headers.getSetCookie === 'function') {
      const all = headers.getSetCookie();
      if (all?.length) return all.map(c => String(c).split(';')[0]).join('; ');
    }
  } catch {}
  const one = headers.get('set-cookie');
  return one ? String(one).split(',').map(c => c.split(';')[0].trim()).join('; ') : null;
}

async function getMisCookie(ua) {
  if (misCookie && Date.now() - misCookieAt < 10 * 60 * 1000) return misCookie;
  try {
    const r = await fetch('https://mis.twse.com.tw/stock/fibest.jsp', {
      headers: { 'User-Agent': ua, 'Accept': 'text/html,*/*', 'Accept-Language': 'zh-TW,zh;q=0.9' },
      redirect: 'follow',
      signal: AbortSignal.timeout(7000),
    });
    const ck = readSetCookie(r.headers);
    if (ck) { misCookie = ck; misCookieAt = Date.now(); return ck; }
  } catch {}
  return null;
}

const allowed = u => typeof u === 'string' && ALLOW.some(re => re.test(u));

// 安全：代理的回應一律不能在本站網域「被當成網頁執行」。
// 先前上游回 text/html 就原樣以 text/html 回傳，加上 redirect: 'follow'（Google News 連結會轉址到任意網站），
// 一個精心構造的連結就能讓外部網頁在本站網域執行、讀走 localStorage 裡的 Telegram／FinMind 金鑰。
function safeHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Security-Policy', "default-src 'none'; sandbox");
  res.setHeader('Referrer-Policy', 'no-referrer');
}
// 只跟隨「目的地仍在白名單內」的轉址（最多 3 次）
async function fetchAllowed(url, opts) {
  let cur = url;
  for (let i = 0; i < 4; i++) {
    const r = await fetch(cur, { ...opts, redirect: 'manual' });
    if (r.status < 300 || r.status >= 400) return r;
    const loc = r.headers.get('location');
    if (!loc) return r;
    const next = new URL(loc, cur).toString();
    if (!allowed(next)) { const e = new Error('redirect target not allowed'); e.code = 'REDIRECT'; throw e; }
    cur = next;
  }
  throw new Error('too many redirects');
}

export default async function handler(req, res) {
  safeHeaders(res);
  // 只服務本站頁面：其他網站的瀏覽器請求（帶 Origin）一律拒絕，避免別人拿本站代理去打 Yahoo、把共用 IP 打到被限流
  const origin = req.headers.origin;
  const host = req.headers.host;
  if (origin) {
    let oh = null; try { oh = new URL(origin).host; } catch {}
    if (oh !== host && !/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(oh || '')) { res.status(403).json({ error: 'origin not allowed' }); return; }
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  const url = req.query.url;
  if (!allowed(url)) {
    res.status(400).json({ error: 'url not allowed' });
    return;
  }
  // 證交所 MIS 即時報價：未帶 Referer 時常回空的 msgArray（形同「查無報價」）。
  // 這是即時價長期沒更新的主因之一 —— 補上來源頁 Referer 與 Origin。
  const isMIS = /^https:\/\/mis\.twse\.com\.tw\//.test(url);
  const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
  let extra = {};
  if (isMIS) {
    extra = { 'Referer': 'https://mis.twse.com.tw/stock/fibest.jsp', 'Origin': 'https://mis.twse.com.tw',
              'X-Requested-With': 'XMLHttpRequest' };
    const ck = await getMisCookie(UA);
    if (ck) extra['Cookie'] = ck;
  }

  try {
    const doFetch = () => fetchAllowed(url, {
      headers: {
        'User-Agent': UA,
        'Accept': 'application/json, text/xml, text/html, */*',
        'Accept-Language': 'zh-TW,zh;q=0.9,en;q=0.8',
        ...extra,
      },
      signal: AbortSignal.timeout(9000),
    });
    let upstream = await doFetch();
    // 上游限流/暫時錯誤 → 等 400ms 重試一次（Yahoo 對雲端 IP 偶發 429）
    if (upstream.status === 429 || upstream.status >= 500) {
      await new Promise(r => setTimeout(r, 400));
      upstream = await doFetch();
    }
    const body = Buffer.from(await upstream.arrayBuffer());
    // MIS 回了但 msgArray 是空的 → session 多半已失效，清掉 cookie 讓下次重新取得
    if (isMIS && body.length < 400 && /"msgArray"\s*:\s*\[\s*\]/.test(body.toString('utf8'))) {
      misCookie = null; misCookieAt = 0;
    }
    // 即時報價絕不可快取：CDN 快取 2 分鐘會讓「每 15 秒更新」實際變成 2 分鐘一次。
    // 其餘來源維持 CDN 快取 2 分鐘 + 過期後 10 分鐘內先回舊值背景更新。
    res.setHeader('Cache-Control', isMIS ? 'no-store, max-age=0' : 's-maxage=120, stale-while-revalidate=600');
    // 網頁類型一律降為純文字（前端只讀 JSON／XML／CSV 文字，從不需要以網頁顯示）
    const ct = upstream.headers.get('content-type') || 'text/plain; charset=utf-8';
    res.setHeader('Content-Type', /html|javascript|svg|xhtml/i.test(ct) ? 'text/plain; charset=utf-8' : ct);
    res.status(upstream.status).send(body);
  } catch (e) {
    res.status(e && e.code === 'REDIRECT' ? 400 : 502).json({ error: e && e.code === 'REDIRECT' ? 'redirect not allowed' : 'upstream failed' });
  }
}
