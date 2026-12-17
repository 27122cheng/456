// 真實瀏覽器運行檢查（需要 Playwright＋Chromium；用 bash tests/browser.sh 執行）：載入網站 → 完整掃描（以本機產生的日 K 代替 Yahoo）→ 逐頁切換 → 收集 JS 錯誤
const { chromium, devices } = require('playwright');
const PORT = process.env.PORT || 8765;
const BASE = `http://127.0.0.1:${PORT}/index.html`;
const OUT = process.env.OUT || require('os').tmpdir();

function synthChart(sym) {
  let seed = 0; for (const ch of sym) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  const drift = (rnd() - 0.4) * 0.6;
  const ts = [], o = [], h = [], l = [], c = [], v = [];
  const now = new Date(); now.setUTCHours(1, 0, 0, 0);
  const days = [];
  for (let d = new Date(now); days.length < 130; d.setUTCDate(d.getUTCDate() - 1)) { const w = d.getUTCDay(); if (w !== 0 && w !== 6) days.unshift(new Date(d)); }
  let px = 20 + rnd() * 400;
  for (const d of days) {
    const chg = (drift + (rnd() - 0.5) * 2.4) / 100;
    const open = px, close = px * (1 + chg);
    ts.push(Math.floor(d.getTime() / 1000)); o.push(open); c.push(close);
    h.push(Math.max(open, close) * (1 + rnd() * 0.012)); l.push(Math.min(open, close) * (1 - rnd() * 0.012));
    v.push(Math.round((1 + rnd()) * 3e6)); px = close;
  }
  return { chart: { result: [{ timestamp: ts, indicators: { quote: [{ open: o, high: h, low: l, close: c, volume: v }] }, events: {} }] } };
}

async function run(label, ctxOpts) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext(ctxOpts);
  const page = await ctx.newPage();
  const errors = [], warnings = [];
  page.on('pageerror', e => errors.push(`pageerror: ${e.message}`));
  page.on('console', m => {
    const t = m.text();
    if (m.type() === 'error' && !/Failed to load resource|net::ERR|ERR_FAILED|status of 40\d|CORS|blocked/i.test(t)) errors.push(`console.error: ${t.slice(0, 200)}`);
    if (m.type() === 'warning' && /失敗/.test(t)) warnings.push(t.slice(0, 160));
  });
  let yahoo = 0;
  await page.route('**/*', async route => {
    const u = route.request().url();
    if (u.startsWith(`http://127.0.0.1:${PORT}/api/proxy`)) {
      const target = decodeURIComponent(new URL(u).searchParams.get('url') || '');
      const m = target.match(/finance\/chart\/([^?]+)\?interval=1d/);
      if (m) { yahoo++; return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(synthChart(decodeURIComponent(m[1]))) }); }
      return route.fulfill({ status: 404, body: '{}' });
    }
    if (u.startsWith(`http://127.0.0.1:${PORT}/`)) return route.continue();
    return route.abort();
  });
  const t0 = Date.now();
  await page.goto(BASE, { waitUntil: 'domcontentloaded' });
  // 等掃描完成：有分析的股票 ≥ 50 且掃描旗標解除
  let n = 0;
  for (let i = 0; i < 240; i++) {
    await page.waitForTimeout(1000);
    const st = await page.evaluate(() => ({ n: (typeof allStocks !== 'undefined' ? allStocks : []).filter(s => s.analysis).length, scanning: typeof scanning !== 'undefined' ? scanning : true }));
    n = st.n;
    if (n >= 50 && !st.scanning) break;
  }
  const scanSec = Math.round((Date.now() - t0) / 1000);
  await page.waitForTimeout(3000);   // 讓掃描後的收尾工作跑完
  const pages = ['dashboard', 'ranking', 'holdings', 'daytrade', 'journal', 'settings'];
  const pageInfo = {};
  for (const p of pages) {
    await page.evaluate(pg => navigateTo(pg), p);
    await page.waitForTimeout(1200);
    pageInfo[p] = await page.evaluate(pg => {
      const sec = document.getElementById(`page-${pg}`);
      return sec ? { visible: sec.offsetParent !== null || getComputedStyle(sec).display !== 'none', textLen: sec.innerText.length } : null;
    }, p);
  }
  // 關鍵區塊有沒有內容
  await page.evaluate(() => navigateTo('dashboard')); await page.waitForTimeout(800);
  const dash = await page.evaluate(() => ({ todo: document.getElementById('todo-body')?.innerText.slice(0, 80), src: document.getElementById('data-src-body')?.innerText.slice(0, 120) }));
  await page.evaluate(() => navigateTo('holdings')); await page.waitForTimeout(800);
  const hold = await page.evaluate(() => ({ sheet: document.getElementById('order-sheet-body')?.innerText.slice(0, 120), sigs: document.getElementById('entry-signals-body')?.innerText.length }));
  await page.evaluate(() => navigateTo('journal')); await page.waitForTimeout(800);
  const growth = await page.evaluate(() => { try { renderGrowth(); } catch (e) { return 'ERR ' + e.message; } return (document.getElementById('growth-body')?.innerText || '').slice(0, 140); });
  // 個股頁
  const firstId = await page.evaluate(() => allStocks.find(s => s.analysis)?.id);
  await page.evaluate(id => openStock(id), firstId); await page.waitForTimeout(2500);
  const stock = await page.evaluate(() => ({ research: (document.getElementById('research-body')?.innerText || '').slice(0, 120), of: (document.getElementById('of-body')?.innerText || '').length }));
  await page.screenshot({ path: `${OUT}/shot_${label}_stock.png`, fullPage: false });
  await page.evaluate(() => navigateTo('holdings')); await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUT}/shot_${label}_holdings.png`, fullPage: false });
  const telegram = await page.evaluate(async () => { try { return (await execTgCommand({ cmd: 'today' })).slice(0, 220); } catch (e) { return 'ERR ' + e.message; } });
  const mem = await page.evaluate(() => performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null);
  const perf = await page.evaluate(() => { const t = performance.now(); invalidatePipelines(); computeEntrySignals({ includeWatch: true }); return Math.round(performance.now() - t); });
  await browser.close();
  return { label, analysed: n, scanSec, yahoo, errors, warnings: warnings.slice(0, 5), pageInfo, dash, hold, growth, stock, telegram, heapMB: mem, pipelineMs: perf };
}

(async () => {
  const desk = await run('desktop', { viewport: { width: 1366, height: 860 }, deviceScaleFactor: 1 });
  console.log(JSON.stringify(desk, null, 1));
  const phone = await run('phone', { ...devices['iPhone 13'] });
  console.log(JSON.stringify({ label: phone.label, analysed: phone.analysed, scanSec: phone.scanSec, errors: phone.errors, pageInfo: phone.pageInfo, pipelineMs: phone.pipelineMs }, null, 1));
  const bad = [...desk.errors, ...phone.errors].length + (desk.analysed < 50 ? 1 : 0) + (phone.analysed < 50 ? 1 : 0);
  console.log(bad ? `[瀏覽器運行] 失敗：${bad} 個問題` : `[瀏覽器運行] 通過：桌機與手機各分析 ${desk.analysed}／${phone.analysed} 檔、六個頁面無錯誤`);
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error('RUN FAILED', e); process.exit(1); });
