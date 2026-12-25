// ── 使用條件體檢、Telegram 傳送結果紀錄、缺資料中性計分 ──────────────────────
(async () => {
  localStorage.clear();
  outlookData.norm = 10; outlookData.regime = { kind: 'trend', confidence: 0.6, vol: { level: 'mid' }, comps: [] };
  allStocks = [];
  for (let i = 0; i < 10; i++) allStocks.push(mkStock(String(5200 + i), 'S' + i, 'PCB', synthBars(160, { drift: 0.3, vol: 1.2, seed: 4400 + i, volume: 4e6 }), { foreign: 0, investment: 0 }));
  // 1) 體檢：沒資金 → bad；沒 Telegram → warn
  let rows = setupCheck(); const lv = k => rows.find(r => r.k === k)?.level;
  T('missing capital is a blocking problem', lv('capital') === 'bad');
  T('command reception neutral until Telegram is set up', lv('tgin') === 'info');
  T('missing Telegram is a warning with fix', lv('tg') === 'warn' && /BotFather/.test(rows.find(r => r.k === 'tg').fix));
  T('todo shows blocking setup problems first', todoItems()[0]?.icon === '🧰' && /資金/.test(todoItems()[0].txt), todoItems()[0]);
  localStorage.setItem('capital', '1000000'); localStorage.setItem('max-accept-loss', '2');
  localStorage.setItem('tg-token', 't'); localStorage.setItem('tg-chatid', '1'); localStorage.setItem('tg-enabled', 'true');
  const og = document.getElementById; document.getElementById = id => id === 's-tg-toggle' ? null : og(id);
  // 2) 傳送失敗會被記下並在體檢顯示
  const of = fetch; globalThis.fetch = async () => ({ json: async () => ({ ok: false, description: 'Bad Request: chat not found' }) });
  await sendTelegram('t', '1', 'x', { quiet: true });
  rows = setupCheck();
  T('failed Telegram send surfaces as blocking', lv('tg') === 'bad' && /chat not found/.test(rows.find(r => r.k === 'tg').state), rows.find(r => r.k === 'tg'));
  globalThis.fetch = async () => ({ json: async () => ({ ok: true }) });
  await sendTelegram('t', '1', 'x', { quiet: true });
  rows = setupCheck();
  T('successful send clears it', lv('tg') === 'ok' && lv('capital') === 'ok');
  globalThis.fetch = of; document.getElementById = og;
  const html = setupCheckHTML();
  T('setup html', /使用條件體檢/.test(html) && /資金與單筆可接受虧損/.test(html));
  const el = { innerHTML: '' }; document.getElementById = id => id === 'setup-check-body' ? el : og(id);
  renderSetupCheck(); T('renders into settings card', /使用條件體檢/.test(el.innerHTML)); document.getElementById = og;
  // 3) 缺資料＝中性：沒有法人歷史 → 籌碼 5/15；只有營收 → 依有資料項目換算
  const s = allStocks[0]; s.rev = { yoy: 15 }; s._fin = null; s._fd = null;
  const m = buildManagerAnalysis(s); const p = buildEntryPlan(s, m);
  if (p?.ok) {
    const q = entryQuality(s, m, p);
    const ch = q.factors.find(f => f.k === '籌碼'), fd = q.factors.find(f => f.k === '基本面');
    T('no institutional history → neutral chips', ch.pts === 5 && /累積中/.test(ch.txt), ch);
    T('revenue-only fundamentals scaled to available data', fd.pts === 9, fd);
    s.foreign = 400; s.investment = 0;
    const lots = s.ohlcv[s.ohlcv.length - 1].volume / 1000;
    s.foreign = Math.ceil(lots * 0.06);
    const q2 = entryQuality(s, m, p); const ch2 = q2.factors.find(f => f.k === '籌碼');
    T("today's strong institutional buying earns chip points", ch2.pts === 3 && /今日外資＋投信買超佔量/.test(ch2.txt), ch2);
    // 有歷史但沒有買盤 → 仍是 0（真的沒籌碼支撐，不是缺資料）
    s.foreign = 0;
    localStorage.setItem('inst-hist', JSON.stringify({ [s.id]: [{ d: '2026-12-01', f: -10, i: 0, dl: 0 }, { d: '2026-12-02', f: -20, i: 0, dl: 0 }] }));
    const q3 = entryQuality(s, m, p); T('history without buying stays at zero', q3.factors.find(f => f.k === '籌碼').pts === 0);
  } else T('plan ok for fixture', false, p);
  localStorage.clear();
  done('使用條件與中性計分');
  process.exit(process.exitCode || 0);
})();
