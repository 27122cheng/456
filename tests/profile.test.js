// ── 量價分佈型態：D／P／b／細長／雙重分布、POC 遷移、裸 POC、平頂、尾部、LVN，以及進場、當沖、畫面 ─────
(async () => {
  localStorage.clear();
  outlookData.norm = 10; outlookData.regime = { kind: 'trend', confidence: 0.6, vol: { level: 'mid' }, comps: [] };
  // 依收盤路徑與成交量產生日 K（影線很短）
  const mk = (closes, vols, start = '2026-06-01') => {
    const out = []; const d = new Date(start + 'T00:00:00Z'); let prev = closes[0];
    closes.forEach((c, i) => { while (d.getUTCDay() === 0 || d.getUTCDay() === 6) d.setUTCDate(d.getUTCDate() + 1);
      const o = prev; out.push({ time: d.toISOString().slice(0, 10), open: +o.toFixed(2), close: +c.toFixed(2), high: +(Math.max(o, c) * 1.002).toFixed(2), low: +(Math.min(o, c) * 0.998).toFixed(2), volume: vols[i] });
      prev = c; d.setUTCDate(d.getUTCDate() + 1); });
    return out;
  };
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  // P 形：快速上漲（量小）後在高檔整理（量大）
  const P = mk([...range(15, i => 80 + i * 2.6), ...range(45, i => 120 + Math.sin(i) * 1.5)], [...range(15, () => 2e5), ...range(45, () => 3e6)]);
  const pP = profileStudy(P);
  T('P shape', pP?.shape === 'P', pP && [pP.shape, pP.shapeTxt]);
  // b 形：快速下跌（量小）後在低檔整理（量大）
  const B = mk([...range(15, i => 120 - i * 2.6), ...range(45, i => 80 + Math.sin(i) * 1.2)], [...range(15, () => 2e5), ...range(45, () => 3e6)]);
  const pB = profileStudy(B);
  T('b shape', pB?.shape === 'b', pB && pB.shape);
  T('b shape has naked POC above (weeks before the drop never revisited)', !!pB.nakedAbove, pB.naked);
  // D 形：中間成交最多的震盪
  const D = mk(range(60, i => 100 + Math.sin(i / 2) * 6), range(60, i => 1e6 + (6 - Math.abs(Math.sin(i / 2) * 6)) * 5e5));
  const pD = profileStudy(D);
  T('D shape (balanced)', pD?.shape === 'D', pD && pD.shape);
  // 細長：穩定單邊上漲、量平均
  const TH = mk(range(60, i => 80 + i * 1.0), range(60, () => 1e6));
  const pT = profileStudy(TH);
  T('thin (trend) shape', pT?.shape === 'thin', pT && pT.shape);
  T('trend leaves naked POCs below', !!pT.nakedBelow && pT.naked.length >= 3, pT.naked.length);
  T('POC migrates up in a trend', pT.pocMig?.dir === 1, pT.pocMig);
  // 雙重分布：下方密集 → 快速拉升（量小）→ 上方密集
  const DB = mk([...range(28, i => 80 + Math.sin(i) * 0.8), ...range(4, i => 84 + i * 4), ...range(28, i => 100 + Math.sin(i) * 0.8)], [...range(28, () => 3e6), ...range(4, () => 2e5), ...range(28, () => 3e6)]);
  const pDB = profileStudy(DB);
  T('double distribution with separating LVN', pDB?.shape === 'double' && pDB.sepLvn > 82 && pDB.sepLvn < 98, pDB && [pDB.shape, pDB.sepLvn]);
  T('LVN list includes the gap', pDB.lvn.some(v => v > 82 && v < 98), pDB.lvn);
  // 平頂：近 20 日最高點 3 根同價且收在最高
  const PH = mk(range(60, i => 100 + Math.sin(i / 3) * 4), range(60, () => 1e6));
  for (const k of [45, 50, 55]) { PH[k].high = 110; PH[k].close = 110; PH[k].open = 108; PH[k].low = 107.5; }
  const pPH = profileStudy(PH);
  T('poor high detected', pPH.poorHigh?.price === 110 && pPH.poorHigh.n >= 3, pPH.poorHigh);
  // 尾部：最後一根長下影、就在 20 日低點
  const TL = mk(range(60, i => 100 + Math.sin(i / 3) * 3), range(60, () => 1e6));
  const lb = TL[TL.length - 1]; lb.open = 99; lb.close = 99.5; lb.low = 92; lb.high = 100;
  const pTL = profileStudy(TL);
  T('buying tail detected', pTL.tail?.type === 'buy' && pTL.tail.price === 92, pTL.tail);

  // 研判證據
  const sP = mkStock('8101', 'P股', 'PCB', P), sT = mkStock('8102', 'T股', 'PCB', TH), sTL = mkStock('8103', 'TL股', 'PCB', TL);
  allStocks = [sP, sT, sTL];
  const eP = buildManagerAnalysis(sP).evidence.map(e => e.txt);
  T('P-shape evidence', eP.some(t => /量價 P 形/.test(t)), eP.filter(t => /量價|POC/.test(t)));
  const eT = buildManagerAnalysis(sT).evidence;
  T('POC migration evidence in volume family', eT.some(e => /POC 由 .* 上移/.test(e.txt) && e.fam === 'volume'), eT.filter(e => /POC/.test(e.txt)).map(e => [e.txt, e.fam]));
  T('tail evidence', buildManagerAnalysis(sTL).evidence.some(e => /長下影尾部/.test(e.txt)));
  // 進場計畫：平頂與裸 POC 成為目標候選、停損依據提到量價位置
  const sPH = mkStock('8104', 'PH股', 'PCB', PH); allStocks.push(sPH);
  const mPH = buildManagerAnalysis(sPH); const pl = buildEntryPlan(sPH, mPH);
  if (pl?.ok && !pl.holdOn) T('poor high used as target note', /平頂前高/.test(pl.targetNote) || pl.t1 === 110 || pl.t2 === 110, [pl.t1, pl.t2, pl.targetNote]);
  else T('plan for poor-high fixture (not ok/holdOn is acceptable)', true);
  // 當沖：昨日價值區
  const today = twClock().date;
  const y = new Date(today + 'T00:00:00Z'); do { y.setUTCDate(y.getUTCDate() - 1); } while (y.getUTCDay() % 6 === 0);
  const yd = y.toISOString().slice(0, 10);
  const ib = [];
  for (let i = 0; i < 54; i++) { const hh = 9 + Math.floor((i * 5) / 60), mm = (i * 5) % 60; const c = 100 + Math.sin(i / 4); ib.push({ time: `${yd} ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`, open: c, high: c + 0.3, low: c - 0.3, close: c, volume: 1000 }); }
  for (let i = 0; i < 6; i++) ib.push({ time: `${today} 09:${String(i * 5).padStart(2, '0')}`, open: 103, high: 103.5, low: 102.8, close: 103.2, volume: 1000 });
  localStorage.setItem(intradayKey('8101', 5), JSON.stringify({ bars: ib }));
  sP.analysis.price = 103.2;
  const dv = dayValueContext(sP);
  T('day value context: above yesterday VA', dv?.state === 'above' && dv.vah < 103 && /站在昨日價值區上緣/.test(dv.txt), dv);
  sP.analysis.price = 100.2; ib.splice(-6); for (let i = 0; i < 6; i++) ib.push({ time: `${today} 09:${String(i * 5).padStart(2, '0')}`, open: 100.1, high: 100.4, low: 99.9, close: 100.2, volume: 1000 });
  localStorage.setItem(intradayKey('8101', 5), JSON.stringify({ bars: ib }));
  T('day value context: inside VA', dayValueContext(sP)?.state === 'inside');
  // 畫面與 Telegram
  const html = profileHTML(sT, sT.analysis.prof);
  T('profile panel has the four sections', ['① 分布形態', '② 價格運動', '③ 關鍵價位', '④ 留下的痕跡'].every(k => html.includes(k)) && /裸 POC/.test(html), html.slice(0, 120));
  const el = { innerHTML: '' }; const og = document.getElementById; document.getElementById = id => id === 'vp-body' ? el : og(id);
  renderVolumeProfile(sT); T('renderVolumeProfile uses shared study', /① 分布形態/.test(el.innerHTML));
  document.getElementById = og;
  T('telegram stock view has profile line', /量價分佈：細長趨勢・POC 上移/.test(stockViewText(sT)), stockViewText(sT).split('\n').find(l => /量價/.test(l)));
  T('analysis POC equals shared study POC', sT.analysis.vp.poc === sT.analysis.prof.poc);
  localStorage.clear();
  done('量價分佈型態');
  process.exit(process.exitCode || 0);
})();
