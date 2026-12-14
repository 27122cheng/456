// ── 冒煙測試：calculateScore → buildManagerAnalysis → buildEntryPlan → computeEntrySignals → 各 render 不拋錯 ──
(async () => {
  localStorage.clear();
  outlookData.norm = 10; outlookData.regime = { kind: 'trend', confidence: 0.6, vol: { level: 'mid' }, comps: [] };
  allStocks = [];
  for (let i = 0; i < 14; i++) allStocks.push(mkStock(String(2000 + i), 'S' + i, ['PCB', '金融', 'IC設計', '光學'][i % 4], synthBars(180, { drift: 0.15 + (i % 5) * 0.06, vol: 1.2, seed: 101 + i, volume: 3000000, startDate: '2026-03-02' }), { foreign: 800 * (i % 3), rev: { yoy: 10 } }));
  T('analysis exists', allStocks.every(s => s.analysis && typeof s.analysis.price === 'number'));
  const m = buildManagerAnalysis(allStocks[0]);
  T('manager analysis', m && typeof m.dir === 'number' && Array.isArray(m.evidence));
  const p = buildEntryPlan(allStocks[0], m);
  T('entry plan object', p && typeof p.ok === 'boolean');
  let picks = null; try { picks = computeEntrySignals({ includeWatch: true }); } catch (e) { console.log(e); }
  T('computeEntrySignals runs', Array.isArray(picks));
  let days = null; try { days = computeDayTradePicks(); } catch (e) { console.log(e); }
  T('computeDayTradePicks runs', Array.isArray(days));
  const s0 = allStocks[0];
  const renders = {
    renderDashboard: () => renderDashboard(), renderRanking: () => renderRanking(), renderEntrySignals: () => renderEntrySignals(),
    renderHoldings: () => renderHoldings(), renderAiSignals: () => renderAiSignals(), renderKpi: () => renderKpi(), renderGrowth: () => renderGrowth(),
    renderTodo: () => renderTodo(), renderOrderSheet: () => renderOrderSheet(), renderSourceAudit: () => renderSourceAudit(),
    renderDaySignals: () => renderDaySignals(), renderOrderFlow: () => renderOrderFlow(s0), renderResearchSummary: () => renderResearchSummary(s0),
    renderEffectiveness: () => renderEffectiveness(), renderSwingLab: () => renderSwingLab(),
  };
  for (const [k, fn] of Object.entries(renders)) { let ok = true, err = null; try { fn(); } catch (e) { ok = false; err = String(e && e.stack || e).slice(0, 200); } T(`${k} no throw`, ok, err); }
  T('tradableListLines', Array.isArray(tradableListLines().lines));
  T('actionBlockLines', actionBlockLines().lines[0] === '📌 現在要做什麼');
  T('stockViewText', typeof stockViewText(s0) === 'string');
  T('learnLoopHTML', /學習迴路體檢/.test(learnLoopHTML()));
  localStorage.clear();
  done('smoke');
})();
