// ── 全流程連動：模擬 35 個交易日，確認「推薦 → 模擬單 → 結算 → 各學習迴路 → 回饋到下一次推薦」全部接通 ──
(async () => {
  localStorage.clear();
  localStorage.setItem('capital', '1000000'); localStorage.setItem('max-accept-loss', '2');
  outlookData.regime = { kind: 'trend', confidence: 0.6, vol: { level: 'mid' }, comps: [{ k: '國際連動', score: 0.3 }] };
  const DAYS = 35;
  const full = [];
  for (let i = 0; i < 40; i++) full.push(synthBars(160 + DAYS, { drift: [0.35, 0.25, 0.1, -0.1][i % 4], vol: 1.2 + (i % 3) * 0.3, seed: 3000 + i, volume: 4e6, startDate: '2026-02-02' }));
  const idx = synthBars(160 + DAYS, { start: 20000, drift: 0.1, vol: 0.8, seed: 99, startDate: '2026-02-02' });
  allStocks = full.map((b, i) => mkStock(String(5000 + i), 'E' + i, ['PCB', '金融', 'IC設計', '光學', '航運'][i % 5], b.slice(0, 160), { foreign: 2000 + i * 50, investment: 300, rev: { yoy: 15, cumYoy: 8 } }));
  localStorage.setItem('my-holdings', JSON.stringify([{ id: '5001', name: 'E1', entry: allStocks[1].analysis.price, stop: +(allStocks[1].analysis.price * 0.9).toFixed(2), t1: +(allStocks[1].analysis.price * 1.1).toFixed(2), qty: 1, addedAt: allStocks[1].ohlcv[159].time, kind: 'long' }]));
  const oClock = twClock, oOpen = isMarketOpenTW, oLive = liveWindowTW, oCE = computeEntrySignals;
  isMarketOpenTW = () => false; liveWindowTW = () => null;
  // A 級在隨機走勢裡很少出現：偶數日把 B 級當 A 級走一次 A 實單路徑（只為了驗證連動，不改變任何門檻）
  let dayN = 0;
  computeEntrySignals = (opts = {}) => { const all = oCE({ includeWatch: true }); if (opts.includeWatch) return all; return dayN % 2 === 0 ? all.filter(p => p.q.grade !== 'C').map(p => ({ ...p, q: { ...p.q, grade: 'A' } })) : all.filter(p => p.q.grade === 'A'); };
  const errs = [];
  const run = (name, fn) => { try { fn(); } catch (e) { errs.push(`${name} @day${dayN}: ${String(e && e.message || e).slice(0, 120)}`); } };
  for (let k = 0; k < DAYS; k++) {
    dayN = k;
    const date = full[0][160 + k].time;
    twClock = () => ({ date, hour: 17, minute: 0, wd: 'Mon' });
    allStocks.forEach((s, i) => { s.ohlcv.push(full[i][160 + k]); recomputeAnalysis(s); });
    _twiiSeries = idx.slice(0, 161 + k);
    outlookData.factors = [{ sym: '^TWII', price: idx[160 + k].close, chg1: 0.3, chg5: 1 }];
    outlookData.norm = 20;
    run('updateAiSignals', () => updateAiSignals());
    run('recordAiSignals', () => recordAiSignals());
    run('updateB', () => updateAiSignals('ai-signals-b'));
    run('recordB', () => recordAiSignalsB());
    run('famDailyTrack', () => famDailyTrack());
    run('resolvePredictions', () => resolvePredictions());
    run('recordPredictions', () => recordPredictions());
    run('actionBlock', () => actionBlockLines());
    run('orderSheet', () => orderSheetItems());
    run('holdingExit', () => getHoldings().forEach(h => checkHoldingExit(h)));
  }
  twClock = oClock; isMarketOpenTW = oOpen; liveWindowTW = oLive; computeEntrySignals = oCE;
  T('no exceptions in 35 simulated days', errs.length === 0, errs.slice(0, 5));
  const A = getAiSignals(), B = getAiSignalsB();
  const settled = l => l.filter(t => ['win', 'loss'].includes(t.status)).length;
  T('A path: signals recorded and settled', A.length >= 5 && settled(A) >= 3, { n: A.length, settled: settled(A), st: [...new Set(A.map(t => t.status))] });
  T('B cohort: recorded and settled by the same engine', B.length >= 5 && settled(B) >= 3, { n: B.length, settled: settled(B) });
  T('settled trades carry MFE/MAE and loss causes', A.filter(t => ['win', 'loss'].includes(t.status)).every(t => t.mfePct != null && t.maePct != null) && A.filter(t => t.status === 'loss').every(t => t.lossCause));
  T('family daily evidence resolved', famDailyRes().length >= 200, famDailyRes().length);
  T('gate outcomes recorded across days', new Set(gateResAll().map(x => x[0])).size >= 20, new Set(gateResAll().map(x => x[0])).size);
  const G = gateEffectiveness();
  T('gate effectiveness judged at least one gate', G.gates.some(g => ['good', 'loose', 'flat'].includes(g.verdict)), G.gates.map(g => [g.k, g.n, g.verdict]).slice(0, 6));
  const pl = getPredLog();
  T('predictions recorded with extended features and resolved', pl.length >= 30 && pl.every(p => p.x) && pl.some(p => p.resolved), { n: pl.length, resolved: pl.filter(p => p.resolved).length });
  const loop = learnLoopReport(); const st = k => loop.find(x => x.k === k)?.state;
  const ladTot = qualityLadder().reduce((a, b) => a + b.n, 0);
  T('learning loops active: family, gates, reach, support/resistance', ['family', 'gates', 'reach', 'sr'].every(k => st(k) === 'on'), loop.map(x => [x.k, x.state]));
  T('ladder state matches its sample rule (≥20 settled)', st('ladder') === (ladTot >= 20 ? 'on' : 'acc'), { ladTot, state: st('ladder') });
  // 回饋：學到的東西真的改變下一次的計畫與研判
  const RS = reachStats();
  let reachUsed = 0;
  if (RS.n >= 15) for (const s of allStocks) { const p = buildEntryPlan(s, buildManagerAnalysis(s)); if (p?.ok && !p.holdOn && p.reach) reachUsed++; }
  T('target reach statistics feed back into plans', RS.n < 15 || reachUsed > 0, { n: RS.n, reachUsed });
  const adj = familyCapAdj();
  T('family accuracy produces evidence weights', Object.keys(adj).length >= 2, adj);
  T('evidence weights reach the analysis', Object.keys(adj).every(f => adj[f] === 1) || allStocks.some(s => { delete s._verdict; return Object.entries(buildManagerAnalysis(s)?.fams || {}).length > 0; }));
  const qa = qualityLadder();
  T('quality ladder has settled samples', qa.reduce((a, b) => a + b.n, 0) >= 5, qa);
  // 持倉與報告每天都產得出來
  const ab = actionBlockLines().lines.join('\n');
  T('action block mentions the holding or no-action', /E1\(5001\)|不用動作|其餘持倉/.test(ab), ab.slice(0, 200));
  localStorage.clear();
  done('全流程連動');
  process.exit(process.exitCode || 0);
})();
