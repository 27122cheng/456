// ── 全站體檢修正：台北日期、推薦管線快取正確失效、儲存空間、日評清理 ───────────
(async () => {
  localStorage.clear();
  outlookData.norm = 10; outlookData.regime = { kind: 'trend', confidence: 0.6, vol: { level: 'mid' }, comps: [] };
  allStocks = [];
  for (let i = 0; i < 20; i++) allStocks.push(mkStock(String(4000 + i), 'C' + i, ['PCB', '金融', '光學'][i % 3], synthBars(150, { drift: 0.2 + (i % 5) * 0.05, vol: 1.1, seed: 900 + i, volume: 3000000 }), { foreign: 1200, rev: { yoy: 15 } }));
  // 1) 管線快取
  let raw = 0; const oRaw = computeEntrySignalsRaw;
  computeEntrySignalsRaw = o => { raw++; return oRaw(o); };
  invalidatePipelines();
  const a1 = computeEntrySignals({ includeWatch: true });
  computeEntrySignals(); computeEntrySignals({ includeWatch: true });
  T('same data → computed once', raw === 1, raw);
  T('A list is filter of full list', computeEntrySignals().every(pk => pk.q.grade === 'A') && computeEntrySignals().length <= a1.length);
  localStorage.setItem('my-holdings', JSON.stringify([{ id: '4001', name: 'C1', entry: 100, stop: 95 }]));
  computeEntrySignals();
  T('holdings change → recompute', raw === 2, raw);
  allStocks[3].analysis.price += 1;
  computeEntrySignals();
  T('price change → recompute', raw === 3, raw);
  bumpDataVer(); computeEntrySignals();
  T('data version bump → recompute', raw === 4, raw);
  T('funnel kept on cache hit', _entryFunnel && _entryFunnel.total === 20);
  computeEntrySignalsRaw = oRaw;
  let draw = 0; const oDraw = computeDayTradePicksRaw;
  computeDayTradePicksRaw = () => { draw++; return oDraw(); };
  computeDayTradePicks(); computeDayTradePicks();
  T('day picks cached', draw === 1, draw);
  localStorage.setItem('dt-trades', '[{"id":"x"}]'); computeDayTradePicks();
  T('day trades change → recompute', draw === 2, draw);
  computeDayTradePicksRaw = oDraw;
  // recomputeAnalysis bumps version
  const v0 = _dataVer; recomputeAnalysis(allStocks[0]); T('recomputeAnalysis bumps data version', _dataVer > v0);
  // 2) 台北日期：預測紀錄用 twClock().date
  const origClock = twClock;
  twClock = () => ({ date: '2026-12-15', hour: 1, minute: 30, wd: 'Tue' });
  const origMT = marketModelTxt; marketModelTxt = () => null;
  outlookData.factors = [{ sym: '^TWII', price: 23000, chg5: 1 }]; outlookData.norm = 20;
  localStorage.removeItem('pred-log'); try { recordPredictions(); } catch (e) { console.log(e); }
  const pl = getPredLog();
  T('prediction dated by Taipei date', pl.length === 1 && pl[0].date === '2026-12-15', pl.map(p => p.date));
  marketModelTxt = origMT;
  // 新增持倉日期
  const h = { id: '4002', name: 'C2' };
  try { addHoldingRecord({ id: '4002', name: 'C2', entry: 100, qty: 1, kind: 'long', src: 'manual' }); } catch (e) { console.log(String(e).slice(0, 120)); }
  const rec = getHoldings().find(x => x.id === '4002');
  T('holding addedAt uses Taipei date', !!rec && rec.addedAt === '2026-12-15', rec && rec.addedAt);
  twClock = origClock;
  // 3) 儲存空間
  const u = storageUsage();
  T('storage usage reports MB', typeof u.totalMB === 'number' && u.totalMB >= u.cacheMB && u.dataMB >= 0, u);
  T('freshness has storage row', dataFreshness().some(r => r.k === 'storage'));
  // 4) 日評：離開清單的股票 8 個交易日後放棄
  const old = '2026-11-02';
  localStorage.setItem('fam-daily', JSON.stringify([{ date: old, rows: { '9999': { f: { trend: 1 }, px: 10, sup: null, res: null } } }]));
  famDailyTrack();
  const lg = famDailyLog();
  T('orphan row resolved and trimmed', !lg.some(d => d.date === old), lg.map(d => d.date));
  // 5) 實際瀏覽器跑出來的兩個錯誤
  allStocks = [];
  for (let i = 0; i < 8; i++) allStocks.push(mkStock(String(4100 + i), 'V' + i, 'PCB', synthBars(150, { drift: 0.3, vol: 1, seed: 1200 + i, volume: 3000000 }), { foreign: 800 }));
  const sv = allStocks[0]; sv._fd = null;
  const vt = stockViewText(sv);
  const cm = vt.match(/信心 (\d+)%/);
  T('Telegram stock view confidence is 0~100', !cm || +cm[1] <= 100, cm && cm[0]);
  const rb = { innerHTML: '' }; const og = document.getElementById; document.getElementById = id => id === 'research-body' ? rb : og(id);
  renderResearchSummary(sv);
  const rc = rb.innerHTML.match(/信心 (\d+)%/);
  T('stock page confidence is 0~100', !!rc && +rc[1] <= 100, rc && rc[0]);
  document.getElementById = og;
  currentStockId = sv.id;
  let panelErr = null;
  try { await renderAnalysisPanels(sv, null); } catch (e) { panelErr = String(e && e.message || e); }
  T('stock analysis panels do not crash without P/E', panelErr === null, panelErr);
  // 6) 當沖單跨日 → 一律建議出場
  localStorage.clear();
  outlookData.norm = 10; outlookData.regime = { kind: 'trend', confidence: 0.6, vol: { level: 'mid' }, comps: [] };
  allStocks = [mkStock('4200', 'DT', 'PCB', synthBars(150, { drift: 0.3, vol: 1, seed: 77, volume: 3e6 }))];
  const dtPx = allStocks[0].analysis.price;
  const dtOld = { id: '4200', name: 'DT', entry: dtPx * 0.98, stop: dtPx * 0.9, kind: 'day', addedAt: '2026-01-05' };
  const dtR = checkHoldingExit(dtOld);
  T('overnight day trade flagged exit', dtR.level === 'exit' && /當沖單已跨日/.test(dtR.reasons[0]), dtR && [dtR.level, dtR.reasons[0]]);
  const same = checkHoldingExit({ ...dtOld, addedAt: twClock().date });
  T('same-day day trade not forced out', !(same.reasons[0] || '').includes('跨日'));
  localStorage.setItem('my-holdings', JSON.stringify([dtOld]));
  T('action block says sell for overnight day trade', /🔴 賣出 DT\(4200\).*當沖單已跨日/.test(actionBlockLines().lines.join('\n')));
  localStorage.clear();
  done('全站體檢修正');
  process.exit(process.exitCode || 0);
})();
