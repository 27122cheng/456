// ── 勝率與準確度：門檻實證、B 級對照組、停利到達率、大盤擴充特徵模型 ──────────
(async () => {
  localStorage.clear();
  outlookData.norm = 10; outlookData.regime = { kind: 'trend', confidence: 0.6, vol: { level: 'mid' }, comps: [] };
  // 1) 門檻實證（以同一天平均為基準的超額報酬）
  const R = [];
  const days = [261101, 261102, 261103, 261104, 261105, 261108];
  for (const d of days) {
    for (let i = 0; i < 10; i++) R.push([d, i % 2 ? 'A' : 'B', 2 + (i % 3) - 1, 76]);     // 通過組：當天 +2 左右
    for (let i = 0; i < 9; i++) R.push([d, 'weekly', -1 + (i % 3) - 1, null]);           // 被擋：當天比通過組差 3pp → 有效
    for (let i = 0; i < 9; i++) R.push([d, 'pillars', 3 + (i % 3) - 1, null]);           // 被擋：當天比通過組好 → 可能多餘
    R.push([d, 'trap', 0, null]);                                                          // 樣本不足
    for (let i = 0; i < 9; i++) R.push([d, 'heat', 0.5, null]);                            // 全池層級
  }
  localStorage.setItem('gate-res', JSON.stringify(R));
  const G = gateEffectiveness();
  const gv = k => G.gates.find(g => g.k === k)?.verdict;
  T('passed cohort stats', G.passed.n === 60 && G.passed.avg === 1.9 && G.passed.days === 6, G.passed);
  T('gate verdicts: weekly good, pillars loose, trap accumulating, heat system-level', gv('weekly') === 'good' && gv('pillars') === 'loose' && gv('trap') === 'acc' && gv('heat') === 'sys', G.gates.map(g => [g.k, g.verdict]));
  // 大盤漲跌不該混進比較：被擋的股票全在大跌日、通過的全在大漲日 → 扣掉當天平均後應該不判為有效
  const M = [];
  for (const d of [261110, 261111, 261112, 261113, 261114]) { for (let i = 0; i < 10; i++) M.push([d, 'A', 5 + (i % 2), 80]); for (let i = 0; i < 10; i++) M.push([d, 'fresh', 5 + (i % 2), null]); }
  for (const d of [261115, 261116, 261117, 261118, 261119]) { for (let i = 0; i < 10; i++) M.push([d, 'fresh', -5 + (i % 2), null]); for (let i = 0; i < 10; i++) M.push([d, 'A', -5 + (i % 2), 80]); }
  for (const d of [261120, 261121, 261122, 261123, 261124]) for (let i = 0; i < 12; i++) M.push([d, 'fresh', -6 + (i % 2), null]);
  for (const d of [261125, 261126, 261127, 261128, 261129]) for (let i = 0; i < 12; i++) M.push([d, 'A', 6 + (i % 2), 80]);
  localStorage.setItem('gate-res', JSON.stringify(M));
  const G2 = gateEffectiveness(); const fr = G2.gates.find(g => g.k === 'fresh');
  T('market moves removed: rejected stocks on down days not judged "effective"', fr.verdict !== 'good' && Math.abs(fr.ex - G2.passed.ex) < 0.5, { fr: [fr.avg, fr.ex], passed: [G2.passed.avg, G2.passed.ex] });
  localStorage.setItem('gate-res', JSON.stringify(R));
  const gh = gateEffectHTML();
  T('gate html', /推薦門檻實證/.test(gh) && /可能多餘/.test(gh) && /週線逆勢/.test(gh) && /扣大盤/.test(gh) && /全池層級/.test(gh));
  const loop = learnLoopReport();
  T('loop has gates/ladder/reach/mktx', ['gates', 'ladder', 'reach', 'mktx'].every(k => loop.some(x => x.k === k)), loop.map(x => x.k));
  T('loop flags loose gate', /可能多餘 1（三支柱缺二）/.test(loop.find(x => x.k === 'gates').effect), loop.find(x => x.k === 'gates').effect);
  T('growth html includes gate table', /推薦門檻實證/.test(growthHTML()));

  // 2) 日評記錄門檻與 5 日報酬
  const today = twClock().date;
  allStocks = [];
  for (let i = 0; i < 12; i++) { const b = synthBars(120, { drift: 0.2, vol: 1, seed: 500 + i, volume: 3000000 }); b[b.length - 1].time = today; allStocks.push(mkStock(String(5100 + i), 'G' + i, 'PCB', b, { foreign: 800, rev: { yoy: 10 } })); }
  localStorage.removeItem('fam-daily'); localStorage.removeItem('fam-daily-res'); invalidatePipelines();
  famDailyTrack();
  const lg = famDailyLog(); const rows = Object.values(lg[0]?.rows || {});
  T('snapshot rows carry gate', rows.length >= 10 && rows.every(r => typeof r.g === 'string'), rows.slice(0, 2));
  const bars = allStocks[0].ohlcv; const recDate = bars[bars.length - 7].time;
  localStorage.setItem('fam-daily', JSON.stringify([{ date: recDate, rows: { '5100': { f: { trend: 1 }, px: bars[bars.length - 7].close, sup: null, res: null, g: 'weekly', q: null } } }, ...famDailyLog()]));
  localStorage.removeItem('gate-res');
  famDailyTrack();
  const gr = gateResAll()[0];
  T('gate result stored compactly with date', Array.isArray(gr) && gr[0] === peDnum(recDate) && gr[1] === 'weekly' && typeof gr[2] === 'number', gr);
  T('evidence log keeps only rows with family/SR content', famDailyRes().every(r => Object.keys(r.f || {}).length || r.s != null || r.r != null));

  // 3) B 級對照組
  localStorage.setItem('ai-signals', '[]'); localStorage.setItem('ai-signals-b', '[]');
  const oCE = computeEntrySignals;
  const s5 = allStocks[5]; const px = s5.analysis.price;
  computeEntrySignals = () => [{ s: s5, p: { ok: true, lo: +(px * 0.99).toFixed(2), hi: +(px * 1.01).toFixed(2), stop: +(px * 0.95).toFixed(2), t1: +(px * 1.08).toFixed(2), holdOn: false, mode: 'breakout' }, q: { grade: 'B', score: 70 } }];
  T('B cohort recorded', recordAiSignalsB() === 1 && getAiSignalsB()[0].cohort === 'B' && getAiSignalsB()[0].ctx.qScore === 70);
  T('B cohort not in real signals', getAiSignals().length === 0);
  T('B cohort idempotent same day', recordAiSignalsB() === 0);
  computeEntrySignals = oCE;
  // 模擬：把訊號日期往前放，讓之後的 K 棒去成交與結算
  const lb = getAiSignalsB(); lb[0].date = s5.ohlcv[s5.ohlcv.length - 25].time; lb[0].entry = s5.ohlcv[s5.ohlcv.length - 24].low * 1.01; lb[0].hi = lb[0].entry * 1.01; lb[0].stop = lb[0].entry * 0.9; lb[0].t1 = lb[0].entry * 1.02;
  localStorage.setItem('ai-signals-b', JSON.stringify(lb));
  updateAiSignals('ai-signals-b');
  const after = getAiSignalsB()[0];
  T('B cohort simulated with same engine', after.status !== 'pending' && after.mfePct != null, { st: after.status, mfe: after.mfePct });
  T('real list untouched', getAiSignals().length === 0);
  // 階梯
  const mk = (q, st, net) => ({ status: st, netPct: net, ctx: { qScore: q } });
  localStorage.setItem('ai-signals', JSON.stringify([mk(78, 'win', 3), mk(78, 'loss', -2), mk(85, 'win', 4)]));
  localStorage.setItem('ai-signals-b', JSON.stringify([mk(72, 'loss', -2), mk(72, 'loss', -1), mk(65, 'win', 2)]));
  const L = qualityLadder();
  T('ladder bands', L[0].n === 1 && L[0].win === 100 && L[1].n === 2 && L[1].win === 0 && L[2].n === 2 && L[2].win === 50 && L[3].n === 1, L);

  // 4) 停利到達率
  const trades = []; for (let i = 0; i < 20; i++) trades.push({ status: i % 2 ? 'win' : 'loss', entry: 100, stop: 95, mfePct: 5 * (1.0 + (i % 5) * 0.1), netPct: 1 });   // MFE 1.0~1.4R
  localStorage.setItem('ai-signals', JSON.stringify(trades)); localStorage.setItem('ai-signals-b', '[]');
  const RS = reachStats();
  T('reach stats', RS.n === 20 && RS.prob(1) === 1 && RS.prob(2) === 0, { n: RS.n, p1: RS.prob(1), p2: RS.prob(2) });
  let found = null, adjN = 0;
  for (let i = 0; i < 60 && adjN < 3; i++) {
    const s = mkStock(String(6000 + i), 'D' + i, 'PCB', synthBars(160, { drift: 0.05 + (i % 6) * 0.06, vol: 1.4, seed: 900 + i, volume: 3000000 }));
    const p = buildEntryPlan(s, buildManagerAnalysis(s));
    if (p?.ok && !p.holdOn && p.reach?.adjusted) { adjN++; found = found || p; }
  }
  T('some far targets get pulled in', adjN >= 1, adjN);
  if (found) {
    const R1 = (found.t1 - found.lo) / (found.lo - found.stop);
    T('target pulled to reachable distance, original kept as 2nd target', R1 <= 1.45 && R1 >= 0.99 && found.t2 === found.reach.orig && found.reach.origProb < 35 && /依實績調整/.test(found.targetNote), { R1, reach: found.reach });
    T('evidence shows reach probability', /過去約 \d+% 的單到得了，已拉近/.test(planEvidenceHTML(found, null)));
  }

  // 5) 大盤擴充特徵模型
  const D = {}; for (let i = 0; i < 400; i++) D[String(1000 + i)] = { close: 50, chg: i < 300 ? 1 : -1 }; _dayAllResolved = D;
  outlookData.derivs = { ftx: { net: 20000 }, pcr: { ratio: 0.7 } };
  const fx = marketExtFeatures();
  T('features bucketed', fx.fut === 'long' && fx.pcr === 'lo' && fx.br === 'up' && fx.inst === 'na', fx);
  const PL = []; const d0 = new Date('2026-01-05T00:00:00Z');
  for (let i = 0; i < 90; i++) { const up = i % 2 === 0; PL.push({ date: new Date(d0.getTime() + i * 86400000).toISOString().slice(0, 10), resolved: true, x: { fut: 'flat', pcr: 'mid', br: up ? 'up' : 'dn', intl: 'mid', inst: 'na', tv: 'mid' }, market: { dir: 0, actualChg: up ? 1.2 : -1.1 } }); }
  localStorage.setItem('pred-log', JSON.stringify(PL));
  const em = marketExtModel();
  T('ext model trains, validates, usable when predictive', em.n === 90 && em.usable === true && em.valAcc >= 90 && em.probNow > 0.6, em);
  localStorage.setItem('pred-log', JSON.stringify(PL.slice(0, 30)));
  T('ext model waits for 60 samples', marketExtModel().usable === false && marketExtModel().need === 60);
  localStorage.removeItem('pred-log');
  outlookData.factors = [{ sym: '^TWII', price: 23000, chg5: 1 }];
  try { recordPredictions(); } catch (e) { console.log(e); }
  T('prediction log stores extended features', getPredLog()[0]?.x?.br === 'up', getPredLog()[0]?.x);
  T('SYNC_KEYS has ai-signals-b and gate-res', SYNC_KEYS.includes('ai-signals-b') && SYNC_KEYS.includes('gate-res'));

  // 6) 策略覆寫目標時清掉舊的到達率
  const trades2 = []; for (let i = 0; i < 20; i++) trades2.push({ status: 'win', entry: 100, stop: 95, mfePct: 6, netPct: 1 });
  localStorage.setItem('ai-signals', JSON.stringify(trades2));
  let tunedChecked = 0;
  for (let i = 0; i < 40 && tunedChecked < 3; i++) {
    const s = mkStock(String(6500 + i), 'U' + i, 'PCB', synthBars(160, { drift: 0.05 + (i % 6) * 0.06, vol: 1.4, seed: 1900 + i, volume: 3000000 }));
    const m = buildManagerAnalysis(s);
    const pt = buildEntryPlan(s, m, { mode: 'breakout', tuned: { targetR: 2, stopATR: 2 } });
    if (pt?.ok) { tunedChecked++; T(`tuned plan has no stale reach (${s.id})`, pt.reach == null, pt.reach); }
  }
  T('found tuned plans to check', tunedChecked > 0);

  // 7) 個股頁寫入的逐季紀錄帶口徑，能與去年同期比較
  localStorage.setItem('fin-basis', JSON.stringify({ q: 3, cumulative: true }));
  localStorage.setItem('fin-hist', JSON.stringify({ '7777': [{ period: '114Q3', eps: 2, grossMargin: 30, cum: true, src: 'official' }] }));
  const oF = fetchFinancials, oB = fetchBalanceSheetAll;
  fetchFinancials = async () => ({ year: '115', quarter: '3', revenue: 900, gross: 330, netInc: 90, eps: 3, grossMargin: 36.6667, netMargin: 10 });
  fetchBalanceSheetAll = async () => ({ '7777': { year: '115', quarter: '3', equity: 1000 } });
  const full = await fetchFullFinancials('7777');
  const rec = JSON.parse(localStorage.getItem('fin-hist'))['7777'].find(x => x.period === '115Q3');
  T('stock page record carries basis and source', rec.cum === true && rec.src === 'official' && rec.gross === 330, rec);
  T('stock page ROE uses cumulative factor', Math.abs(full.roe - 90 / 1000 * 100 * 4 / 3) < 1e-9, full.roe);
  T('year-over-year works after opening the stock page', finTrend('7777')?.epsYoY === 50, finTrend('7777'));
  fetchFinancials = oF; fetchBalanceSheetAll = oB;
  localStorage.clear();
  done('勝率與準確度');
  process.exit(process.exitCode || 0);
})();
