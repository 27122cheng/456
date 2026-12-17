// ── 掃描速度／不掉股、Telegram 直白動作與盤中即時提醒 ───────────────────────
(async () => {
  localStorage.clear();
  outlookData.norm = 10; outlookData.regime = { kind: 'trend', confidence: 0.6, vol: { level: 'mid' }, comps: [] };
  // 1) adaptive leaders
  T('no stats → 30', adaptiveLeadersN() === 30);
  localStorage.setItem('scan-stats', JSON.stringify({ durSec: 500, total: 100, failed: 2, skipped: 0, leadersN: 30 }));
  T('slow → minus 20', adaptiveLeadersN() === 10);
  localStorage.setItem('scan-stats', JSON.stringify({ durSec: 120, total: 100, failed: 1, skipped: 0, leadersN: 45 }));
  T('fast → plus 10 capped 50', adaptiveLeadersN() === 50);
  localStorage.setItem('scan-stats', JSON.stringify({ durSec: 200, total: 100, failed: 20, skipped: 5, leadersN: 10 }));
  T('many failures → floor 0', adaptiveLeadersN() === 0);
  localStorage.removeItem('scan-stats');

  // 2) runScan with stubs
  const today = twClock().date;
  const mkBars = seed => { const b = synthBars(150, { drift: 0.2, vol: 1.1, seed, volume: 3000000, startDate: '2026-01-05' }); const d = new Date(today + 'T00:00:00Z'); for (let i = b.length - 1; i >= 0; i--) { b[i].time = d.toISOString().slice(0, 10); do { d.setUTCDate(d.getUTCDate() - 1); } while (d.getUTCDay() === 0 || d.getUTCDay() === 6); } return b; };
  localStorage.setItem('custom-stocks', JSON.stringify([{ id: '1101', name: 'A1', sector: 'PCB' }, { id: '1102', name: 'A2', sector: 'PCB' }, { id: '1103', name: 'A3', sector: '金融' }, { id: '1104', name: 'A4', sector: '金融' }, { id: '1105', name: 'A5', sector: '光學' }, { id: '1106', name: 'A6', sector: '光學' }]));
  localStorage.setItem('auto-stocks', JSON.stringify([{ id: '2201', name: 'B1', sector: '法人動向', auto: true, lastHit: today }]));
  localStorage.setItem('my-holdings', JSON.stringify([{ id: '1106', name: 'A6', entry: 100, stop: 95, addedAt: '2026-10-01', kind: 'long' }]));
  localStorage.setItem('universe-mode', 'wide');
  const day = {}; for (let i = 0; i < 5; i++) day[String(3300 + i)] = { open: 49.5, high: 50.5, low: 49, close: 50, volume: (10 - i) * 1e6, name: 'L' + i };
  const origDay = fetchTWDayAll, origInfo = fetchCompanyInfo, origOHLCV = fetchStockOHLCV, origTh = histThrottleStatus, origLive = liveWindowTW;
  // 固定在非盤中：盤中掃描後會用即時報價備援抓分鐘線，會讓「這輪抓了哪些股票」的計數跟著時鐘變
  liveWindowTW = () => null;
  fetchTWDayAll = async () => day; fetchCompanyInfo = async () => null;
  const calls = [];
  let failIds = new Set();
  fetchStockOHLCV = async (id, tf, range, opts = {}) => { calls.push({ id, months: opts.months }); return failIds.has(id) ? [] : mkBars(+id); };
  await runScan();
  T('all stocks analysed in first scan', allStocks.length === 12 && allStocks.every(s => s.analysis), allStocks.length);
  T('holding fetched first', calls[0].id === '1106', calls.slice(0, 3));
  const firstLeader = calls.findIndex(c => c.id.startsWith('33')), lastCore = Math.max(...calls.map((c, i) => c.id.startsWith('11') ? i : -1));
  T('leaders fetched after core', firstLeader > lastCore, { firstLeader, lastCore });
  T('months tiered: core 14, auto 9, leader 7', calls.find(c => c.id === '1101').months === 14 && calls.find(c => c.id === '2201').months === 9 && calls.find(c => c.id === '3300').months === 7, calls.slice(0, 12));
  const st = scanStats();
  T('scan stats saved', st && st.total === 12 && st.failed === 0 && st.carried === 0 && typeof st.durSec === 'number', st);
  // second scan: core 1102 fails → carried from previous; leader 3301 fails → dropped
  calls.length = 0; failIds = new Set(['1102', '3301']);
  await runScan();
  const s1102 = allStocks.find(s => s.id === '1102');
  T('failed core stock carried over, not dropped', !!s1102 && s1102._carried === true && !!s1102.analysis, s1102 && { c: s1102._carried });
  T('failed leader without old data... carried if previously had data', !!allStocks.find(s => s.id === '3301'));
  T('stats count carried', scanStats().carried >= 1, scanStats());
  T('leaders not retried', calls.filter(c => c.id === '3301').length === 1, calls.filter(c => c.id === '3301'));
  // third scan: throttle paused → leaders skipped; brand-new leader with no old data gets dropped
  calls.length = 0; failIds = new Set(); day['3399'] = { open: 59, high: 61, low: 58, close: 60, volume: 99e6, name: 'NEW' };
  histThrottleStatus = () => ({ paused: true, secondsLeft: 30 });
  await runScan();
  T('leaders skipped when throttled', !calls.some(c => c.id.startsWith('33')), calls.map(c => c.id));
  T('new leader with no data not listed', !allStocks.some(s => s.id === '3399'));
  T('skipped counted', scanStats().skipped >= 1, scanStats());
  T('freshness line shows last scan duration', /上輪 \d+ 分/.test(dataFreshnessHTML()));
  fetchTWDayAll = origDay; fetchCompanyInfo = origInfo; fetchStockOHLCV = origOHLCV; histThrottleStatus = origTh; liveWindowTW = origLive;

  // 3) action block
  const origCE = computeEntrySignals, origHE = checkHoldingExit, origDP = computeDayTradePicks;
  const mkPk = (id, name, px, lo, hi) => { const s = { id, name, analysis: { price: px } }; return { s, p: { lo, hi, stop: +(lo * 0.95).toFixed(2), t1: +(hi * 1.08).toFixed(2), holdOn: false, sizing: { shares: 2 } }, q: { grade: 'A', score: 80 } }; };
  computeEntrySignals = () => [mkPk('5001', '甲', 50.2, 50, 50.5), mkPk('5002', '乙', 60, 55, 56)];
  computeDayTradePicks = () => [];
  localStorage.setItem('my-holdings', JSON.stringify([
    { id: '6001', name: '賣', entry: 100, stop: 95, t1: 120, addedAt: '2026-10-01' },
    { id: '6002', name: '半', entry: 100, stop: 95, t1: 110, addedAt: '2026-10-01' },
    { id: '6003', name: '看', entry: 100, stop: 95, t1: 130, addedAt: '2026-10-01' },
    { id: '6004', name: '抱', entry: 100, stop: 95, t1: 130, addedAt: '2026-10-01' }]));
  const lv = { '6001': ['exit', 93], '6002': ['hold', 111], '6003': ['watch', 98], '6004': ['hold', 105] };
  checkHoldingExit = h => ({ h, price: lv[h.id][1], level: lv[h.id][0], reasons: ['跌破停損 95（依紀律出場）'], retPct: 0 });
  const ab = actionBlockLines();
  const txt = ab.lines.join('\n');
  T('header first', ab.lines[0] === '📌 現在要做什麼');
  T('sell first', /^🔴 賣出 賣\(6001\)：現價 93\.00｜跌破停損 95/.test(ab.lines[1]), ab.lines[1]);
  T('take half second', /^🟡 賣一半 半\(6002\)：現價 111\.00 已到停利 110｜剩下的停損移到成本 100/.test(ab.lines[2]), ab.lines[2]);
  T('watch line', /👀 留意 看\(6003\).*跌破 95 就賣/.test(txt));
  T('in-zone buy is direct', /🟢 可以買 甲\(5001\)：現價 50\.20 在掛買區內 → 限價 50\.5 以下買 2 張｜停損 47\.5｜停利 54\.54/.test(txt), txt);
  T('above-zone says wait', /⏳ 等回檔 乙\(5002\)：現價 60\.00 高於掛買區 → 回到 56 以下才買 2 張/.test(txt));
  T('remaining holdings summarized', /其餘持倉 1 檔續抱/.test(txt));
  const abT = actionBlockLines({ tomorrow: true }).lines.join('\n');
  T('tomorrow mode', /📌 明天要做什麼/.test(abT) && /🟢 明天掛買 甲\(5001\)：50~50\.5｜2 張/.test(abT), abT);
  computeEntrySignals = () => []; localStorage.removeItem('my-holdings');
  T('empty → no action line', /✅ 今天不用動作/.test(actionBlockLines().lines.join('\n')));

  // 4) live alerts
  const origWin = inNotifyWindow, origLW = liveWindowTW, origSend = sendTelegram, origMaster = isSignalMaster, origGet = document.getElementById;
  inNotifyWindow = () => true; liveWindowTW = () => 'open'; isSignalMaster = () => true;
  document.getElementById = id => id === 's-tg-toggle' ? null : origGet(id);
  localStorage.setItem('tg-token', 'x'); localStorage.setItem('tg-chatid', '1'); localStorage.setItem('tg-enabled', 'true');
  const sent = []; sendTelegram = async (tk, ch, text) => { sent.push(text); return true; };
  _lastPicks = { at: Date.now(), list: [mkPk('5001', '甲', 50.2, 50, 50.5), mkPk('5002', '乙', 60, 55, 56)] };
  T('zone hit pushes once for in-zone only', checkEntryZoneHits() === 1 && /🟢 現在可以買：甲\(5001\)/.test(sent[0]) && /限價 50\.5 以下買進 2 張/.test(sent[0]), sent);
  T('zone hit deduped', checkEntryZoneHits() === 0);
  liveWindowTW = () => 'post'; _lastPicks.list.push(mkPk('5003', '丙', 40, 39.8, 40.5));
  T('no zone alert after close', checkEntryZoneHits() === 0);
  liveWindowTW = () => 'open';
  allStocks = [{ id: '6002', name: '半', analysis: { price: 111 } }, { id: '6004', name: '抱', analysis: { price: 105 } }];
  localStorage.setItem('my-holdings', JSON.stringify([{ id: '6002', name: '半', entry: 100, stop: 95, t1: 110 }, { id: '6004', name: '抱', entry: 100, stop: 95, t1: 130 }]));
  sent.length = 0;
  T('target hit pushes once', checkTargetHits() === 1 && /🎯 到停利了：半\(6002\)/.test(sent[0]) && /先賣一半落袋，剩下的停損移到成本 100/.test(sent[0]), sent);
  T('target hit deduped', checkTargetHits() === 0);
  // 今日 command
  computeEntrySignals = () => [mkPk('5001', '甲', 50.2, 50, 50.5)];
  allStocks = Array.from({ length: 6 }, (_, i) => ({ id: '70' + i, name: 'x', analysis: { price: 1 } }));
  const reply = await execTgCommand({ cmd: 'today' });
  T('今日 reply is the action block', /要做什麼/.test(reply) && /甲\(5001\)/.test(reply), reply);
  inNotifyWindow = origWin; liveWindowTW = origLW; sendTelegram = origSend; isSignalMaster = origMaster; document.getElementById = origGet;
  computeEntrySignals = origCE; checkHoldingExit = origHE; computeDayTradePicks = origDP;
  T('SYNC_KEYS has scan-stats', SYNC_KEYS.includes('scan-stats'));
  localStorage.clear();
  done('掃描速度與直白推播');
  process.exit(process.exitCode || 0);
})();
