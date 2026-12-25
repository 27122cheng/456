// 真實瀏覽器「有資料」流程檢查：先完整掃描，再塞入持倉、模擬單、當沖單、預測紀錄、訊號流水帳，
// 逐一跑每個頁面、持倉詳情、推薦卡、三份 Telegram 報告、全部 Telegram 指令、儲存設定、匯出匯入，收集 JS 錯誤。
// 用 bash tests/browser.sh 執行（需要 Playwright＋Chromium）。
const { chromium } = require('playwright');
const PORT = process.env.PORT || 8765;
const BASE = `http://127.0.0.1:${PORT}/index.html`;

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

(async () => {
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ viewport: { width: 1366, height: 860 } })).newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(`pageerror: ${e.message} @ ${(e.stack || '').split('\n').slice(1, 3).join(' | ')}`));
  page.on('console', m => { const t = m.text(); if (m.type() === 'error' && !/Failed to load resource|net::ERR|ERR_FAILED|status of 40\d|CORS|blocked/i.test(t)) errors.push(`console.error: ${t.slice(0, 200)}`); });
  page.on('dialog', d => d.accept());
  await page.route('**/*', async route => {
    const u = route.request().url();
    if (u.startsWith(`http://127.0.0.1:${PORT}/api/proxy`)) {
      const target = decodeURIComponent(new URL(u).searchParams.get('url') || '');
      const m = target.match(/finance\/chart\/([^?]+)\?interval=1d/);
      if (m) return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(synthChart(decodeURIComponent(m[1]))) });
      return route.fulfill({ status: 404, body: '{}' });
    }
    if (u.startsWith('https://api.telegram.org/')) return route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true,"result":[]}' });
    if (u.startsWith(`http://127.0.0.1:${PORT}/`)) return route.continue();
    return route.abort();
  });
  await page.goto(BASE, { waitUntil: 'domcontentloaded' });
  for (let i = 0; i < 240; i++) {
    await page.waitForTimeout(1000);
    const st = await page.evaluate(() => ({ n: (typeof allStocks !== 'undefined' ? allStocks : []).filter(s => s.analysis).length, scanning: typeof scanning !== 'undefined' ? scanning : true }));
    if (st.n >= 50 && !st.scanning) break;
  }
  await page.waitForTimeout(3000);

  // ── 塞入真實格式的狀態 ──
  const seeded = await page.evaluate(() => {
    const ready = allStocks.filter(s => s.analysis);
    const pick = (i) => ready[i % ready.length];
    const today = twClock().date;
    const back = n => { const d = new Date(today + 'T00:00:00Z'); let k = 0; while (k < n) { d.setUTCDate(d.getUTCDate() - 1); if (d.getUTCDay() % 6) k++; } return d.toISOString().slice(0, 10); };
    const H = [0, 1, 2].map(i => { const s = pick(i); const px = s.analysis.price; return { id: s.id, name: s.name, entry: +(px * (i === 0 ? 0.92 : 1.02)).toFixed(2), stop: +(px * (i === 1 ? 1.01 : 0.9)).toFixed(2), t1: +(px * (i === 0 ? 0.99 : 1.12)).toFixed(2), qty: 2, addedAt: back(8), kind: i === 2 ? 'day' : 'long', src: 'manual' }; });
    localStorage.setItem('my-holdings', JSON.stringify(H));
    const sig = [];
    for (let i = 0; i < 30; i++) { const s = pick(i + 5); sig.push({ id: s.id, name: s.name, date: back(30 - i), entry: 100, hi: 101, stop: 95, t1: 108, holdOn: i % 4 === 0, status: i < 26 ? (i % 3 ? 'win' : 'loss') : (i % 2 ? 'open' : 'pending'), exitDate: i < 26 ? back(20 - Math.floor(i / 2)) : undefined, retPct: i % 3 ? 4 : -5, netPct: i % 3 ? 3.4 : -5.6, maePct: -2, mfePct: 3 + (i % 5), r: 5, simVer: 98, ctx: { qScore: 70 + (i % 20), regime: 'trend', strategy: 'breakout', fams: { trend: 1, chips: -1 }, qf: { 位置: 0.8, 籌碼: 0.4 }, evt: [], sector: 'PCB', mktNorm: 10, agr: 0.7, rsi: 55, adx: 25, ext20: 2 }, famHits: { trend: i % 3 !== 0, chips: i % 3 === 0 }, lossCause: i % 3 ? undefined : 'overext' }); }
    localStorage.setItem('ai-signals', JSON.stringify(sig));
    localStorage.setItem('ai-signals-b', JSON.stringify(sig.slice(0, 12).map(t => ({ ...t, cohort: 'B', ctx: { ...t.ctx, qScore: 65 } }))));
    localStorage.setItem('dt-trades', JSON.stringify([0, 1, 2, 3].map(i => { const s = pick(i + 10); return { id: s.id, name: s.name, date: i < 2 ? back(i + 1) : today, side: i % 2 ? 'short' : 'long', entry: 50, entryLo: 49.8, entryHi: 50.2, stop: 49, target: 51.5, status: ['win', 'loss', 'open', 'pending'][i], retPct: [1.2, -1.1, null, null][i], ctx: { mktNorm: 10, flow: 60 }, lossCause: i === 1 ? 'vwap-lost' : undefined, lossCauseTxt: i === 1 ? '跌破日內 VWAP' : undefined }; })));
    const pl = []; for (let i = 0; i < 20; i++) pl.push({ date: back(30 - i), resolved: i < 15, market: { norm: 20, conf: 0.6, dir: i % 3 ? 1 : 0, twii: 23000 + i * 10, prob: 0.6, hit: i < 15 ? (i % 2 === 0) : null, actualChg: i % 2 ? -0.8 : 1.1 }, x: { fut: 'flat', pcr: 'mid', br: 'up', intl: 'mid', inst: 'buy', tv: 'mid' } });
    localStorage.setItem('pred-log', JSON.stringify(pl));
    logSignal('entry', `${pick(3).name}（${pick(3).id}）符合進場條件`, '測試', { id: pick(3).id, dir: 1, dedupKey: 'flow-test' });
    localStorage.setItem('capital', '1000000'); localStorage.setItem('max-accept-loss', '2');
    localStorage.setItem('tg-token', '123:ABC'); localStorage.setItem('tg-chatid', '1'); localStorage.setItem('tg-enabled', 'true');
    invalidatePipelines(); bumpDataVer();
    return { holdings: H.map(h => h.id) };
  });

  const steps = {};
  const step = async (name, fn, arg) => { try { steps[name] = await page.evaluate(fn, arg); } catch (e) { steps[name] = `THROW ${String(e.message).slice(0, 160)}`; } };
  for (const p of ['dashboard', 'ranking', 'holdings', 'daytrade', 'journal', 'settings']) {
    await step(`page:${p}`, pg => { navigateTo(pg); return document.getElementById(`page-${pg}`)?.innerText.length || 0; }, p);
    await page.waitForTimeout(800);
  }
  await step('renderers', () => {
    const out = {};
    for (const fn of ['renderHoldings', 'renderEntrySignals', 'renderOrderSheet', 'renderAiSignals', 'renderKpi', 'renderGrowth', 'renderEffectiveness', 'renderLearningOverview', 'renderAiLossLearning', 'renderPredAccuracy', 'renderSignalLog', 'renderDaySignals', 'renderDayOpen', 'renderDayLog', 'renderTodo', 'renderSourceAudit', 'renderSwingLab']) {
      try { window[fn](); out[fn] = 'ok'; } catch (e) { out[fn] = 'ERR ' + e.message; }
    }
    return out;
  });
  await step('holding views', ids => { const r = []; for (const id of ids) { try { showHoldingView(id); r.push('ok'); } catch (e) { r.push('ERR ' + e.message); } try { closeHoldingModal(); } catch {} } return r; }, seeded.holdings);
  await step('cards', () => {
    const r = {};
    const s = allStocks.find(x => x.analysis && buildEntryPlan(x, buildManagerAnalysis(x))?.ok);
    if (s) {
      const m = buildManagerAnalysis(s), p = buildEntryPlan(s, m);
      const q = entryQuality(s, m, p); q.penalties = [{ k: '測試', v: 3 }]; q.bonus = []; q.aCut = 75; q.grade = 'A'; q.gapToA = 0; q.weakest = ['位置'];
      const d = scoreStockDimensions(s, 0) || { total: 60, reasons: [] };
      try { r.sig = sigCardHTML({ s, m, p, d, q, pillars: ['chips', 'fund'], corr: [] }, 'swing', new Set()).length; } catch (e) { r.sig = 'ERR ' + e.message; }
      try { r.evid = planEvidenceHTML(p, q).length; } catch (e) { r.evid = 'ERR ' + e.message; }
    } else r.sig = 'no plan-ok stock';
    try { const dp = computeDayTradePicks(); r.dayPicks = dp.length; if (dp[0]) r.day = dayCardHTML(dp[0], new Set()).length; } catch (e) { r.day = 'ERR ' + e.message; }
    try { r.holdCards = getHoldings().map(h => holdingCardHTML(checkHoldingExit(h)).length); } catch (e) { r.holdCards = 'ERR ' + e.message; }
    return r;
  });
  await step('telegram reports', async () => {
    const sent = []; const orig = sendTelegram; sendTelegram = async (t, c, text) => { sent.push(text); return true; };
    const tgl = document.getElementById('s-tg-toggle'); if (tgl) tgl.checked = true;   // 頁面載入後才寫入設定，開關仍是關的
    const oWin = inNotifyWindow, oTraded = marketTradedToday; inNotifyWindow = () => true; marketTradedToday = () => true;
    const r = {};
    try { const b = buildPreOpen(); if (b) notifyPreOpenSend(b, true); r.preopen = sent.length; } catch (e) { r.preopen = 'ERR ' + e.message; }
    try { localStorage.removeItem('tg-postopen'); const oc = twClock; twClock = () => ({ ...oc(), hour: 9, minute: 35 }); notifyPostOpen(); twClock = oc; r.postopen = sent.length; } catch (e) { r.postopen = 'ERR ' + e.message; }
    try { const b = buildAfterClose(); r.afterclose = !!b; } catch (e) { r.afterclose = 'ERR ' + e.message; }
    try { localStorage.removeItem('tg-entry-date'); notifyEntrySignals(); r.entry = sent.length; } catch (e) { r.entry = 'ERR ' + e.message; }
    try { checkEntryZoneHits(); checkTargetHits(); checkStopProximity(); r.live = 'ok'; } catch (e) { r.live = 'ERR ' + e.message; }
    r.firstLines = sent.map(t => t.split('\n')[0]);
    r.allHaveAction = sent.length >= 2 && sent.slice(0, 2).every(t => /要做什麼/.test(t));
    if (!r.allHaveAction) r.problem = 'ERR reports not sent or missing action block';
    sendTelegram = orig; inNotifyWindow = oWin; marketTradedToday = oTraded;
    return r;
  });
  await step('telegram commands', async () => {
    const s = allStocks.find(x => x.analysis); const px = s.analysis.price.toFixed(2);
    const cmds = ['幫助', '持倉', '今日', `買 ${s.id} ${px} 2`, `停損 ${s.id} ${(px * 0.95).toFixed(2)}`, `停利 ${s.id} ${(px * 1.1).toFixed(2)}`, s.id, s.name, `賣 ${s.id} ${(px * 1.03).toFixed(2)}`, `當沖買 ${s.id} ${px}`, `刪 ${s.id}`, '清零', '今天天氣如何'];
    const out = {};
    for (const c of cmds) { try { const rep = await execTgCommand(parseTgCommand(c)); out[c.split(' ')[0]] = typeof rep === 'string' && rep.length > 0 ? 'ok' : 'empty'; } catch (e) { out[c.split(' ')[0]] = 'ERR ' + e.message; } }
    return out;
  });
  await step('settings save', () => { navigateTo('settings'); saveAllSettings(); return 'ok'; });
  await step('export', () => { exportSettings(); return 'ok'; });
  await step('stock pages', async ids => { const r = []; for (const id of ids) { try { await openStock(id); r.push('ok'); } catch (e) { r.push('ERR ' + e.message); } } return r; }, seeded.holdings);
  await page.waitForTimeout(2500);
  await browser.close();

  const bad = [];
  for (const [k, v] of Object.entries(steps)) {
    const flat = JSON.stringify(v);
    if (/ERR |THROW/.test(flat)) bad.push(`${k}: ${flat.slice(0, 300)}`);
  }
  console.log(JSON.stringify(steps, null, 1));
  if (errors.length) console.log('JS errors:\n' + errors.join('\n'));
  if (bad.length) console.log('Step failures:\n' + bad.join('\n'));
  const n = errors.length + bad.length;
  console.log(n ? `[瀏覽器流程] 失敗：${n} 個問題` : '[瀏覽器流程] 通過：持倉、推薦卡、報告、指令、設定、匯出、個股頁皆無錯誤');
  process.exit(n ? 1 : 0);
})().catch(e => { console.error('RUN FAILED', e); process.exit(1); });
