// ── 基本面／大戶／財報／盤面：口徑、ROE、財報趨勢、法人連買、投信、補齊、寬度 ─────────
(async () => {
  localStorage.clear();
  outlookData.norm = 10; outlookData.regime = { kind: 'trend', confidence: 0.6, vol: { level: 'mid' }, comps: [] };
  // 1) 季報口徑推定
  const fm = {}, rm = {};
  for (let i = 0; i < 40; i++) { const id = String(1100 + i); fm[id] = { year: '115', quarter: '3', revenue: 3000 * (1 + i % 5) * 3 * 3 * (0.9 + (i % 3) * 0.1) }; rm[id] = { rev: 3000 * (1 + i % 5) }; }
  let b = detectFinBasis(fm, rm);
  T('cumulative detected (ratio≈3)', b.q === 3 && b.cumulative === true, b);
  for (const id in fm) fm[id].revenue /= 3;
  b = detectFinBasis(fm, rm);
  T('single-quarter detected (ratio≈1)', b.cumulative === false, b);
  for (const id in fm) fm[id].revenue *= 3 * 1000;
  b = detectFinBasis(fm, rm);
  T('unit ×1000 tolerated, still cumulative', b.cumulative === true, b);
  for (const id in fm) fm[id].quarter = '1';
  T('Q1 needs no basis', detectFinBasis(fm, rm).q === 1);
  T('annual factor', finAnnualFactor('3', { cumulative: true }) === 4 / 3 && finAnnualFactor('3', { cumulative: false }) === 4 && finAnnualFactor('2', null) === 2);

  // 2) 掃描流程算出 ROE（累計口徑 Q3 → ×4/3）
  allStocks = [];
  for (let i = 0; i < 10; i++) allStocks.push(mkStock(String(2300 + i), 'F' + i, 'PCB', synthBars(150, { drift: 0.2, vol: 1.1, seed: 300 + i, volume: 3000000 }), { rev: { yoy: 20, cumYoy: 8, rev: 1000 } }));
  const ofm = fetchFinancialsAll, obm = fetchBalanceSheetAll, orm = fetchRevenueAll;
  const FM = {}, BM = {}, RM = {};
  allStocks.forEach((s, i) => { FM[s.id] = { year: '115', quarter: '3', revenue: 9000, gross: 3600, netInc: 900, eps: 3.0, grossMargin: 40, netMargin: 10 }; BM[s.id] = { year: '115', quarter: '3', equity: 6000, debtRatio: 40 }; RM[s.id] = { rev: 1000, yoy: 20, cumYoy: 8 }; });
  for (let i = 0; i < 30; i++) { FM['9' + (100 + i)] = { year: '115', quarter: '3', revenue: 9000 }; RM['9' + (100 + i)] = { rev: 1000 }; }
  BM['2309'].quarter = '2';   // 期別不同 → 不算 ROE
  fetchFinancialsAll = async () => FM; fetchBalanceSheetAll = async () => BM; fetchRevenueAll = async () => RM;
  await loadFundamentalsAll();
  const s0 = allStocks[0];
  T('ROE computed in scan with cumulative factor', s0._fin.roe === +(900 / 6000 * 100 * 4 / 3).toFixed(1), s0._fin);
  T('ROE skipped when periods differ', allStocks[9]._fin.roe == null, allStocks[9]._fin);
  T('fin-basis saved', JSON.parse(localStorage.getItem('fin-basis')).cumulative === true);
  T('fin-hist recorded for all scanned', Object.keys(JSON.parse(localStorage.getItem('fin-hist'))).length === 10);
  T('trend pending without last year', s0._finTrend?.pending === true, s0._finTrend);
  // 去年同期：EPS 2.0 → 3.0 (+50%)，毛利率 36 → 40 (+4pp)
  const fh = JSON.parse(localStorage.getItem('fin-hist'));
  fh['2300'].unshift({ period: '114Q3', eps: 2.0, grossMargin: 36, cum: true, src: 'official' });
  fh['2301'].unshift({ period: '114Q3', eps: -0.5, grossMargin: 38, cum: true, src: 'official' });
  localStorage.setItem('fin-hist', JSON.stringify(fh));
  const t0 = finTrend('2300'), t1 = finTrend('2301');
  T('EPS YoY +50% and margin +4pp', t0.epsYoY === 50 && t0.gmDelta === 4 && /較去年同期 2/.test(t0.txt), t0);
  T('turnaround detected', t1.turnaround === true, t1);
  s0._finTrend = t0; delete s0._verdict;
  const m0 = buildManagerAnalysis(s0);
  T('evidence includes EPS growth and ROE', m0.evidence.some(e => /EPS 3.*\+50%/.test(e.txt)) && m0.evidence.some(e => /毛利率較去年同期 \+4/.test(e.txt)), m0.evidence.filter(e => e.kind === 'fund').map(e => e.txt));
  fetchFinancialsAll = ofm; fetchBalanceSheetAll = obm; fetchRevenueAll = orm;

  // 3) 營收加速度：沒有歷史時用累計年增
  localStorage.removeItem('rev-hist');
  const rmom = revenueMomentum('2300');
  T('revenue acceleration from cumulative YoY', rmom && rmom.dir === 1 && rmom.basis === 'cum' && /高於今年累計 8/.test(rmom.txt), rmom);

  // 4) 法人連買：跨缺漏日即停、休市不算缺漏、排除自營商、佔股本
  s0._capLots = 100000;
  const H = { '2300': [
    { d: '2026-12-01', f: 500, i: 300, dl: -9000 }, { d: '2026-12-02', f: 400, i: 200, dl: -9000 },
    { d: '2026-12-04', f: 600, i: 100, dl: -9000 }, { d: '2026-12-07', f: 700, i: 400, dl: 0 }, { d: '2026-12-08', f: 100, i: 500, dl: 0 } ] };
  localStorage.setItem('inst-hist', JSON.stringify(H));
  localStorage.setItem('inst-days', JSON.stringify(['2026-12-01', '2026-12-02', '2026-12-04', '2026-12-07', '2026-12-08']));
  localStorage.setItem('inst-nodata', '[]');
  let st = instStreak('2300');
  T('streak stops at unknown gap (12-03 missing)', st.days === 3 && st.gapStop === true && st.total === 2400, st);
  instMarkNoData('2026-12-03');
  st = instStreak('2300');
  T('holiday not treated as gap', st.days === 5 && st.gapStop === false && st.total === 3800, st);
  T('dealer hedging excluded (all would be negative)', instStreak('2300', { who: 'all' }).dir === 1 && instStreak('2300', { who: 'all' }).days === 2);
  T('pct of capital', st.pctCap === 3.8, st.pctCap);
  const tr = instStreak('2300', { who: 'i' });
  T('trust streak', tr.days === 5 && tr.total === 1500 && tr.pctCap === 1.5, tr);
  delete s0._verdict;
  const m1 = buildManagerAnalysis(s0);
  T('trust evidence present', m1.evidence.some(e => /投信連續 5 日買超.*佔股本 1\.50%.*投信認養/.test(e.txt)), m1.evidence.filter(e => e.kind === 'chip').map(e => e.txt));
  T('streak evidence shows pct of capital', m1.evidence.some(e => /外資＋投信連續 5 日買超.*佔股本 3\.80%/.test(e.txt)));
  // migration: inst-days empty → derived from inst-hist
  localStorage.removeItem('inst-days');
  T('inst-days migrated from history', instDaysAll().length === 5);

  // 5) 補齊法人缺漏日
  const oT = fetchT86ByDate; const asked = [];
  localStorage.setItem('inst-days', '[]'); localStorage.setItem('inst-nodata', '[]'); localStorage.setItem('inst-hist', '{}');
  fetchT86ByDate = async ymd => { asked.push(ymd); if (asked.length === 2) return { rows: [], fields: null }; if (asked.length === 3) return null; return { rows: [['2300', 'F0', '', '', '1,000,000', '', '', '', '', '', '200,000', '-50,000']], fields: null }; };
  const filled = await backfillInstHist(4);
  T('backfill fills days, marks holiday, retries failures later', filled === 2 && instNoData().length === 1 && instDaysAll().length === 2, { filled, nod: instNoData(), days: instDaysAll() });
  const h2 = JSON.parse(localStorage.getItem('inst-hist'))['2300'];
  T('backfilled rows parsed in lots', h2.length === 2 && h2[0].f === 1000 && h2[0].i === 200 && h2[0].dl === -50, h2);
  fetchT86ByDate = oT;

  // 6) 本益比歷史：精簡格式、相容舊格式、補齊
  localStorage.setItem('pe-hist', JSON.stringify({ '2300': Array.from({ length: 45 }, (_, i) => ({ d: `2026-09-${String(1 + (i % 28)).padStart(2, '0')}`, pe: 10 + i })) }));
  const pv = peValuation('2300', 30);
  T('old {d,pe} format still read', pv && !pv.insufficient && pv.n === 45, pv);
  allStocks.forEach(s => { s._fd = { pe: 15 }; });
  const oP = fetchPEByDate; let pecalls = 0;
  fetchPEByDate = async () => { pecalls++; const o = {}; allStocks.forEach((s, i) => { o[s.id] = 12 + i; }); return o; };
  const oMO = isMarketOpenTW; isMarketOpenTW = () => false;   // 盤中不補（設計如此），測試固定在盤後
  const pf = await backfillPeHist(5, 20);
  isMarketOpenTW = oMO;
  const ph = JSON.parse(localStorage.getItem('pe-hist'));
  T('pe backfill writes compact tuples', pf === 5 && pecalls === 5 && Array.isArray(ph['2301'][0]) && ph['2301'].length === 5, { pf, sample: ph['2301']?.slice(0, 2) });
  T('pe-days recorded', (JSON.parse(localStorage.getItem('pe-days') || '[]')).length === 5);
  fetchPEByDate = oP;

  // 7) 全市場漲跌家數
  const oDay = _dayAllResolved;
  const D = {}; for (let i = 0; i < 400; i++) D[String(1000 + i)] = { close: 50, chg: i < 260 ? 1 : i < 380 ? -1 : 0, date: '2026-12-14' };
  D['1000'].chg = 4.6; D['1001'].chg = 4.6; D['1399'].chg = -5.5; D['0050'] = { close: 100, chg: 1 };
  _dayAllResolved = D;
  const mb = marketBreadthAll();
  T('breadth counts whole market (ETF excluded)', mb.n === 400 && mb.up === 260 && mb.down === 121 && mb.lu === 2 && mb.ld === 1 && mb.date === '2026-12-14', mb);
  T('summary line', instAndVolumeSummary().some(x => /全市場 上漲 260／下跌 121 家（漲停 2／跌停 1）— 普漲/.test(x)), instAndVolumeSummary());
  for (const k in D) if (D[k].chg) D[k].chg = Math.abs(D[k].chg);
  T('unsigned change field → no fake breadth', marketBreadthAll() === null);
  _dayAllResolved = oDay;

  // 8) 公司股本解析
  const oOJ = officialJSON;
  officialJSON = async url => /tpex/.test(url) ? [{ SecuritiesCompanyCode: '6488', CompanyName: '環球晶', PaidInCapital: '4,350,000,000' }] : [{ '公司代號': '2330', '公司簡稱': '台積電', '產業別': '24', '實收資本額': '259303804580', '普通股每股面額': '新台幣 10.0000元' }];
  _companyPromise = null; localStorage.removeItem('cache:company2');
  const ci = await fetchCompanyInfo();
  T('capital → lots (listed & OTC)', ci['2330'].lots === 25930380 && ci['6488'].lots === 435000, { a: ci['2330'], b: ci['6488'] });
  officialJSON = oOJ; _companyPromise = null;

  // 9) FinMind 補去年同期（自我驗證）
  localStorage.setItem('finmind-token', 'tok');
  const fh3 = {}; fh3['2302'] = [{ period: '115Q3', eps: 3.0, grossMargin: 40, cum: true, src: 'official' }];
  localStorage.setItem('fin-hist', JSON.stringify(fh3));
  const oFW = fetchWithTimeout;
  const mkRows = (y, eps) => [3, 6, 9].flatMap((m, k) => [{ date: `${y}-${String(m).padStart(2, '0')}-30`, type: 'EPS', value: eps[k] }, { date: `${y}-${String(m).padStart(2, '0')}-30`, type: 'Revenue', value: 3000 }, { date: `${y}-${String(m).padStart(2, '0')}-30`, type: 'GrossProfit', value: 1100 }]);
  fetchWithTimeout = async () => ({ json: async () => ({ data: [...mkRows(2025, [0.6, 0.7, 0.7]), ...mkRows(2026, [0.9, 1.0, 1.1])] }) });
  const added = await backfillFinHistFinMind(['2302']);
  const t2 = finTrend('2302');
  T('FinMind backfill adds last-year cumulative period', added === 1 && t2 && !t2.pending && t2.prev.eps === 2 && t2.epsYoY === 50, t2);
  fetchWithTimeout = async () => ({ json: async () => ({ data: [...mkRows(2025, [0.6, 0.7, 0.7]), ...mkRows(2026, [0.2, 0.2, 0.2])] }) });
  localStorage.setItem('fin-hist', JSON.stringify({ '2302': [{ period: '115Q3', eps: 3.0, cum: true }] }));
  T('FinMind data rejected when it disagrees with official', (await backfillFinHistFinMind(['2302'])) === 0);
  fetchWithTimeout = oFW;
  T('SYNC_KEYS has new keys', ['inst-days', 'inst-nodata', 'fin-basis', 'pe-days'].every(k => SYNC_KEYS.includes(k)));
  localStorage.clear();
  done('基本面大戶財報盤面');
  process.exit(process.exitCode || 0);
})();
