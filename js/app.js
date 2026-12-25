// ── State ──────────────────────────────────────────────────────────────────

// mkt: 'twse'=上市 / 'tpex'=上櫃。興櫃無官方日 K（STOCK_DAY／tradingStock 均不涵蓋），
// 故預設清單不收興櫃；使用者自行加入的興櫃股會誠實顯示「查無官方日 K」。
const DEFAULT_STOCKS = [
  // ── 上市：半導體/IC ──
  { id:'2330', name:'台積電',    sector:'半導體', mkt:'twse' },
  { id:'2303', name:'聯電',      sector:'半導體', mkt:'twse' },
  { id:'2454', name:'聯發科',    sector:'半導體', mkt:'twse' },
  { id:'3711', name:'日月光投控',sector:'半導體', mkt:'twse' },
  { id:'2379', name:'瑞昱',      sector:'IC設計', mkt:'twse' },
  { id:'3034', name:'聯詠',      sector:'IC設計', mkt:'twse' },
  { id:'6770', name:'力積電',    sector:'半導體', mkt:'twse' },
  { id:'3443', name:'創意',      sector:'IC設計', mkt:'twse' },
  { id:'3661', name:'世芯-KY',   sector:'IC設計', mkt:'twse' },
  { id:'6415', name:'矽力-KY',   sector:'IC設計', mkt:'twse' },
  { id:'2344', name:'華邦電',    sector:'記憶體', mkt:'twse' },
  { id:'2337', name:'旺宏',      sector:'記憶體', mkt:'twse' },
  { id:'6239', name:'力成',      sector:'封測',   mkt:'twse' },
  { id:'2449', name:'京元電子',  sector:'封測',   mkt:'twse' },
  // ── 上市：電子製造/AI 供應鏈 ──
  { id:'2317', name:'鴻海',      sector:'電子製造', mkt:'twse' },
  { id:'2382', name:'廣達',      sector:'AI伺服器', mkt:'twse' },
  { id:'6669', name:'緯穎',      sector:'AI伺服器', mkt:'twse' },
  { id:'3231', name:'緯創',      sector:'AI伺服器', mkt:'twse' },
  { id:'2356', name:'英業達',    sector:'AI伺服器', mkt:'twse' },
  { id:'2308', name:'台達電',    sector:'電子零組件', mkt:'twse' },
  { id:'2301', name:'光寶科',    sector:'電子零組件', mkt:'twse' },
  { id:'2385', name:'群光',      sector:'電子零組件', mkt:'twse' },
  { id:'2327', name:'國巨',      sector:'被動元件', mkt:'twse' },
  { id:'2492', name:'華新科',    sector:'被動元件', mkt:'twse' },
  { id:'3037', name:'欣興',      sector:'PCB',    mkt:'twse' },
  { id:'2383', name:'台光電',    sector:'PCB',    mkt:'twse' },
  { id:'8046', name:'南電',      sector:'PCB',    mkt:'twse' },
  { id:'2313', name:'華通',      sector:'PCB',    mkt:'twse' },
  { id:'2357', name:'華碩',      sector:'電腦',   mkt:'twse' },
  { id:'2353', name:'宏碁',      sector:'電腦',   mkt:'twse' },
  { id:'2376', name:'技嘉',      sector:'電腦',   mkt:'twse' },
  { id:'2377', name:'微星',      sector:'電腦',   mkt:'twse' },
  { id:'2324', name:'仁寶',      sector:'電腦',   mkt:'twse' },
  { id:'4938', name:'和碩',      sector:'電子製造', mkt:'twse' },
  { id:'2354', name:'鴻準',      sector:'機殼',   mkt:'twse' },
  { id:'2474', name:'可成',      sector:'機殼',   mkt:'twse' },
  { id:'2395', name:'研華',      sector:'工業電腦', mkt:'twse' },
  { id:'2345', name:'智邦',      sector:'網通',   mkt:'twse' },
  { id:'2360', name:'致茂',      sector:'量測設備', mkt:'twse' },
  { id:'6176', name:'瑞儀',      sector:'背光模組', mkt:'twse' },
  // ── 上市：光電/面板 ──
  { id:'3008', name:'大立光',    sector:'光學',   mkt:'twse' },
  { id:'3019', name:'亞光',      sector:'光學',   mkt:'twse' },
  { id:'2409', name:'友達',      sector:'面板',   mkt:'twse' },
  { id:'3481', name:'群創',      sector:'面板',   mkt:'twse' },
  // ── 上市：金融 ──
  { id:'2881', name:'富邦金',    sector:'金融',   mkt:'twse' },
  { id:'2882', name:'國泰金',    sector:'金融',   mkt:'twse' },
  { id:'2886', name:'兆豐金',    sector:'金融',   mkt:'twse' },
  { id:'2891', name:'中信金',    sector:'金融',   mkt:'twse' },
  { id:'2892', name:'第一金',    sector:'金融',   mkt:'twse' },
  { id:'5880', name:'合庫金',    sector:'金融',   mkt:'twse' },
  { id:'2884', name:'玉山金',    sector:'金融',   mkt:'twse' },
  { id:'2885', name:'元大金',    sector:'金融',   mkt:'twse' },
  { id:'2880', name:'華南金',    sector:'金融',   mkt:'twse' },
  { id:'2883', name:'開發金',    sector:'金融',   mkt:'twse' },
  { id:'2887', name:'台新金',    sector:'金融',   mkt:'twse' },
  { id:'2890', name:'永豐金',    sector:'金融',   mkt:'twse' },
  { id:'5871', name:'中租-KY',   sector:'租賃',   mkt:'twse' },
  { id:'5876', name:'上海商銀',  sector:'金融',   mkt:'twse' },
  // ── 上市：航運/航空 ──
  { id:'2603', name:'長榮',      sector:'航運',   mkt:'twse' },
  { id:'2609', name:'陽明',      sector:'航運',   mkt:'twse' },
  { id:'2615', name:'萬海',      sector:'航運',   mkt:'twse' },
  { id:'2618', name:'長榮航',    sector:'航空',   mkt:'twse' },
  { id:'2610', name:'華航',      sector:'航空',   mkt:'twse' },
  // ── 上市：傳產/電信/內需 ──
  { id:'2412', name:'中華電',    sector:'電信',   mkt:'twse' },
  { id:'4904', name:'遠傳',      sector:'電信',   mkt:'twse' },
  { id:'3045', name:'台灣大',    sector:'電信',   mkt:'twse' },
  { id:'1301', name:'台塑',      sector:'塑化',   mkt:'twse' },
  { id:'1303', name:'南亞',      sector:'塑化',   mkt:'twse' },
  { id:'1326', name:'台化',      sector:'塑化',   mkt:'twse' },
  { id:'6505', name:'台塑化',    sector:'石化',   mkt:'twse' },
  { id:'2002', name:'中鋼',      sector:'鋼鐵',   mkt:'twse' },
  { id:'2027', name:'大成鋼',    sector:'鋼鐵',   mkt:'twse' },
  { id:'1605', name:'華新',      sector:'電線電纜', mkt:'twse' },
  { id:'1101', name:'台泥',      sector:'水泥',   mkt:'twse' },
  { id:'1102', name:'亞泥',      sector:'水泥',   mkt:'twse' },
  { id:'2105', name:'正新',      sector:'輪胎',   mkt:'twse' },
  { id:'2207', name:'和泰車',    sector:'汽車',   mkt:'twse' },
  { id:'2912', name:'統一超',    sector:'零售',   mkt:'twse' },
  { id:'1216', name:'統一',      sector:'食品',   mkt:'twse' },
  { id:'9904', name:'寶成',      sector:'製鞋',   mkt:'twse' },
  { id:'9910', name:'豐泰',      sector:'製鞋',   mkt:'twse' },
  { id:'1476', name:'儒鴻',      sector:'紡織',   mkt:'twse' },
  { id:'1402', name:'遠東新',    sector:'紡織',   mkt:'twse' },
  { id:'0050', name:'元大台灣50',sector:'ETF',    mkt:'twse' },
  { id:'0056', name:'元大高股息',sector:'ETF',    mkt:'twse' },
  // ── 上櫃（TPEx）──
  { id:'5483', name:'中美晶',    sector:'半導體', mkt:'tpex' },
  { id:'6488', name:'環球晶',    sector:'半導體', mkt:'tpex' },
  { id:'3105', name:'穩懋',      sector:'砷化鎵', mkt:'tpex' },
  { id:'5347', name:'世界先進',  sector:'半導體', mkt:'tpex' },
  { id:'8299', name:'群聯',      sector:'記憶體', mkt:'tpex' },
  { id:'3529', name:'力旺',      sector:'IC設計', mkt:'tpex' },
  { id:'4966', name:'譜瑞-KY',   sector:'IC設計', mkt:'tpex' },
  { id:'5274', name:'信驊',      sector:'IC設計', mkt:'tpex' },
  { id:'6510', name:'精測',      sector:'半導體檢測', mkt:'tpex' },
  { id:'8069', name:'元太',      sector:'電子紙', mkt:'tpex' },
  { id:'3293', name:'鈊象',      sector:'遊戲',   mkt:'tpex' },
  { id:'6180', name:'橘子',      sector:'遊戲',   mkt:'tpex' },
  { id:'8044', name:'網家',      sector:'電商',   mkt:'tpex' },
  { id:'6446', name:'藥華藥',    sector:'生技',   mkt:'tpex' },
  { id:'1795', name:'美時',      sector:'生技',   mkt:'tpex' },
];

let allStocks = [];       // { ...meta, ohlcv, analysis, reversal }
let currentPage = 'dashboard';
let currentTF = '1d';
let refreshInterval = null;
let refreshSec = 60;
let refreshTimer = null;
let currentStockId = null;
let rankingFilter = 'all';
let rankingSort = { col: 'score', dir: -1 };
let scanning = false;

// ── Init ───────────────────────────────────────────────────────────────────

async function initApp() {
  // 任一面板初始化失敗都不得中斷後續流程 —— 尤其不能擋住掃描啟動
  const safe = (label, fn) => { try { const r = fn(); if (r?.catch) r.catch(e => console.warn(label, e)); }
                                catch (e) { console.warn(`初始化 ${label} 失敗:`, e); } };
  safe('設定', loadSettings);
  safe('自選股清單', renderCustomStocksList);
  safe('搜尋', initNavSearch);
  safe('事件監聽', initEventListeners);
  // Hide loader immediately — scan runs in background with its own progress bar
  safe('載入遮罩', hideLoader);
  safe('財經事件', renderEvents);
  safe('資金流動', renderCapitalFlow);
  safe('本週新聞', renderWeeklyNews);
  safe('頂底反轉', renderTopBottomReversal);
  safe('刷新循環', startRefreshCycle);
  safe('推播排程器', startNotificationScheduler);
  safe('長時間運行保護', startUptimeGuard);
  safe('主機心跳', startHeartbeat);
  safe('主機模式', startHostMode);
  safe('Telegram 指令', startTgInbound);
  safe('掃描', startScan);
}

// ── Scan ───────────────────────────────────────────────────────────────────

async function startScan() {
  if (scanning) return;
  scanning = true;
  // 最後防線：無論發生什麼事，15 分鐘後一定解除鎖定，避免 scanning 永遠卡在 true。
  // 先前設 60 秒 —— 比一輪掃描還短，鎖定被提前解除後下一輪掃描會疊上去跑（重複請求、資料互相覆蓋）
  const failsafe = setTimeout(() => {
    if (scanning) { scanning = false; showScanBar(false); console.warn('掃描逾時，已自動解除鎖定'); logSysError('掃描逾時 15 分鐘，已強制解除鎖定'); }
  }, 15 * 60 * 1000);
  try {
    await runScan();
  } catch (e) {
    console.error('掃描發生錯誤:', e);
    showToast('掃描過程發生錯誤，下輪將自動重試', 'error');
  } finally {
    clearTimeout(failsafe);
    scanning = false;
    showScanBar(false);
  }
}

// ── 掃描母體模式 ──────────────────────────────────────────────────────────
// 推薦變多最誠實的方法不是放寬門檻，而是讓同一把尺量更多股票。
// wide：內建清單 ＋ 法人粗篩自動追蹤 ＋ 全市場成交金額前 50（排除 ETF）；
// base：只掃內建與自動追蹤。auto：桌機 wide、手機／低效能 base（掃描時間約加倍）。
const UNIVERSE_LEADERS_N = 50;
function universeMode() {
  const v = localStorage.getItem('universe-mode') || 'auto';
  if (v === 'wide' || v === 'base') return v;
  return isLowPowerDevice() ? 'base' : 'wide';
}
// 全市場成交金額領先股（官方當日行情，不另外打請求）；排除 ETF／權證類代號與已在清單者
function turnoverLeaders(dayMap, excludeIds, n = UNIVERSE_LEADERS_N) {
  if (!dayMap) return [];
  const rows = [];
  for (const [id, q] of Object.entries(dayMap)) {
    if (!/^\d{4}$/.test(id) || id.startsWith('00')) continue;      // 只取四碼普通股，排除 ETF（00xx）
    if (excludeIds.has(id) || !(q?.close > 0) || !(q?.volume > 0)) continue;
    rows.push({ id, name: q.name || id, turnover: q.close * q.volume });
  }
  rows.sort((a, b) => b.turnover - a.turnover);
  return rows.slice(0, n).map(r => ({ id: r.id, name: r.name, sector: '成交熱門', auto: true, leader: true }));
}
let _universeInfo = { mode: 'base', base: 0, auto: 0, leaders: 0 };
// ── 掃描速度與穩定性 ──────────────────────────────────────────────────────
// 先前：擴大母體後一輪要抓上千個官方月份頁（被限流）→ 跑很久、部分股票抓不到就從清單消失。
// 現在：
//   ・優先序：持倉／正在看／追蹤中訊號 → 內建清單 → 法人追蹤 → 成交熱門
//   ・月數分級：核心 14 個月、法人追蹤 9 個月、成交熱門 7 個月
//   ・時間預算：成交熱門屬「加分母體」，掃描超過 4 分鐘或官方來源限流中就略過剩下的
//   ・抓不到就沿用上一輪的資料（標示資料日期，過期照樣擋推薦），不讓股票消失
//   ・成交熱門檔數依上一輪表現自動調整（慢或失敗多就減、順就加）
const SCAN_LEADER_BUDGET_MS = 4 * 60 * 1000;
function scanStats() { try { return JSON.parse(localStorage.getItem('scan-stats') || 'null'); } catch { return null; } }
function adaptiveLeadersN() {
  const st = scanStats();
  if (!st) return 30;
  const bad = st.total ? (st.failed + st.skipped) / st.total : 0;
  let n = st.leadersN ?? 30;
  if (st.durSec > 420 || bad > 0.15) n -= 20;
  else if (st.durSec < 240 && bad < 0.05) n += 10;
  return Math.max(0, Math.min(UNIVERSE_LEADERS_N, n));
}
function scanPriorityIds() {
  const ids = new Set();
  try { if (currentStockId) ids.add(currentStockId); } catch {}
  try { for (const h of getHoldings()) ids.add(h.id); } catch {}
  try { for (const t of getAiSignals()) if (t.status === 'open' || t.status === 'pending') ids.add(t.id); } catch {}
  return ids;
}
async function runScan() {

  // 掃描範圍 = 正式清單 + 法人自動追蹤清單（全市場粗篩自動納入，不必手動加）＋（wide）成交熱門股
  const baseList = getStockList();
  const baseIds = new Set(baseList.map(x => x.id));
  const autos = getAutoStocks().filter(a => !baseIds.has(a.id));
  let leaders = [];
  const uMode = universeMode();
  if (uMode === 'wide') {
    try {
      const day = await fetchTWDayAll();
      const ex = new Set([...baseIds, ...autos.map(a => a.id)]);
      leaders = turnoverLeaders(day, ex, adaptiveLeadersN());
      // 產業別：有公司基本資料就補上，沒有就誠實標「成交熱門」
      try { const info = await fetchCompanyInfo(); if (info) for (const l of leaders) { const c = info[l.id]; if (c?.sector) l.sector = c.sector; if (c?.name) l.name = c.name; } } catch {}
    } catch {}
  }
  _universeInfo = { mode: uMode, base: baseList.length, auto: autos.length, leaders: leaders.length };
  const prio = scanPriorityIds();
  const tierOf = s => prio.has(s.id) ? 0 : s.leader ? 3 : s.auto ? 2 : 1;
  const monthsOf = t => t === 3 ? 7 : t === 2 ? 9 : 14;
  const stocks = [...baseList, ...autos, ...leaders];
  // 上一輪成功的資料留著備用：這輪抓不到就沿用，不讓股票從清單消失
  const prevById = new Map((allStocks || []).filter(s => s.ohlcv?.length >= 20 && s.analysis).map(s => [s.id, s]));
  const scanStart = Date.now();
  allStocks = stocks.map(s => ({ ...s, ohlcv: [], analysis: null, reversal: null, _tier: tierOf(s) }));
  // 上櫃股預先標記市場別，跳過「先試上市再試上櫃」的空探（100 檔時差很多）
  allStocks.forEach(s => {
    if (s.mkt === 'tpex') {
      try { localStorage.setItem(`sym-suffix:${s.id}`, 'TWO'); localStorage.setItem(`mkt:${s.id}`, 'tpex'); } catch {}
    }
  });

  showScanBar(true);
  updateLoadingText('掃描台股技術指標...');
  try { cacheBudgetTrim(); } catch {}   // 快取總量超標先汰舊，不要等寫入失敗才在主執行緒上大掃除

  // Fetch market index + outlook + institutional overview in parallel
  fetchTWII().then(renderMarketIndex).catch(() => {});
  loadMarketOutlook();
  loadInstitutionalOverview();
  fetchTWDayAll().catch(() => {});   // 預熱官方全市場行情（不走 proxy，供全部個股合併最新價）
  fetchMarketAlerts().then(m => {    // 注意股/處置股警示（進場前的必要風險檢查）
    if (!m) return;
    allStocks.forEach(s => { s._alert = m[s.id] || null; });
  }).catch(() => {});
  // 預熱月營收與季報，掛到 allStocks 供推薦 AI 的基本面維度使用
  fetchRevenueAll().then(m => {
    if (!m) return;
    allStocks.forEach(s => { if (m[s.id]) s.rev = m[s.id]; });
    // 逐月累積營收歷史，供「成長動能加速/減速」判斷（官方僅提供最新月）
    try {
      const h = JSON.parse(localStorage.getItem('rev-hist') || '{}');
      const tracked = new Set([
        ...getHoldings().map(x => x.id),
        ...getLongTermList().map(x => x.id),
        ...getAiSignals().filter(t => t.status === 'open' || t.status === 'pending').map(t => t.id),
      ]);
      allStocks.forEach(s => {
        const r = m[s.id];
        if (!r?.ym) return;
        const arr = h[s.id] = h[s.id] || [];
        if (!arr.some(x => x.ym === r.ym)) {
          arr.push({ ym: r.ym, yoy: r.yoy, mom: r.mom });
          // 基本面即時：新月份營收「剛公布」— 標記供研判註記，追蹤標的記入流水帳
          s._revNew = r.ym;
          if (tracked.has(s.id) && r.yoy != null)
            logSignal(r.yoy >= 0 ? 'entry' : 'alert', `${s.name}（${s.id}）${r.ym} 營收公布`,
              `年增 ${r.yoy >= 0 ? '+' : ''}${r.yoy.toFixed(1)}%${r.mom != null ? `｜月增 ${r.mom >= 0 ? '+' : ''}${r.mom.toFixed(1)}%` : ''} — 剛公布，留意開盤反應`,
              { id: s.id, dir: r.yoy >= 10 ? 1 : r.yoy <= -10 ? -1 : 0, dedupKey: `rev-${s.id}-${r.ym}` });
        }
        arr.sort((a, b) => String(a.ym).localeCompare(String(b.ym)));
        h[s.id] = arr.slice(-24);
      });
      localStorage.setItem('rev-hist', JSON.stringify(h));
    } catch {}
    renderFocusStocks();
  }).catch(() => {});
  // 財報＋資產負債＋月營收一起到齊後再合併：先前兩份各自掛上去，ROE 從沒在掃描流程算過
  loadFundamentalsAll().catch(e => console.warn('財報合併失敗', e));
  // 公司股本：法人買賣超換算成「佔股本 %」，大小股票才能一把尺比較
  fetchCompanyInfo().then(m => { if (m) allStocks.forEach(s => { if (m[s.id]?.lots) s._capLots = m[s.id].lots; }); }).catch(() => {});
  fetchTWFundAll().then(m => {
    if (!m) return;
    allStocks.forEach(s => { if (m[s.id]) s._fd = m[s.id]; });
    // 估值歷史：每日記一筆 PE，累積成「這檔自己的估值區間」。
    // PE 20 對台積電可能偏貴、對某傳產可能便宜 —— 絕對值沒有意義，
    // 相對自身歷史的位階才有。無外部歷史 API，只能自己一天天累積。
    try {
      const h = JSON.parse(localStorage.getItem('pe-hist') || '{}');
      const d = twClock().date, dn = peDnum(d);
      // 只留目前掃描與持倉的股票（成交熱門會換人，舊的不該一直占空間）
      const keep = new Set([...allStocks.map(s => s.id), ...getHoldings().map(x => x.id)]);
      for (const id of Object.keys(h)) if (!keep.has(id)) delete h[id];
      for (const s of allStocks) {
        const pe = m[s.id]?.pe;
        if (!(pe > 0) || pe > 200) continue;              // 異常值不入庫
        const arr = (h[s.id] || []).map(x => Array.isArray(x) ? x : [peDnum(x.d), x.pe]);   // 舊格式 {d,pe} → [日期數字, pe]
        if (!arr.some(x => x[0] === dn)) arr.push([dn, +pe.toFixed(1)]);
        h[s.id] = arr.slice(-160);                        // 約 8 個月交易日（儲存空間有限）
      }
      localStorage.setItem('pe-hist', JSON.stringify(h));
      allStocks.forEach(s => { s._pePct = peValuation(s.id, s._fd?.pe); });
    } catch {}
  }).catch(() => {});
  // 使用者於目錄頁啟用的額外資料集，之後自動補上優先序清單（不重複、有預算）
  loadEnabledDatasets().catch(() => {})
    .then(() => loadAutoDatasets().catch(e => console.warn('自動資料集載入失敗:', e)))
    .then(() => {
      // 資料集是掃描後才到位：不讓研判快取失效，個股頁與排名會一直用「資料到位前」的研判
      let n = 0;
      for (const s of allStocks) if (s._oapi && Object.keys(s._oapi).length) { delete s._verdict; n++; }
      if (n) { try { renderLiveTick(); } catch {} }
    });
  // FinMind 啟用的資料集（每檔一請求，故只取重點標的）
  (async () => {
    const prio = [currentStockId, ...getHoldings().map(h => h.id),
      ...allStocks.map(x => x.id)].filter(Boolean);
    const m = await fetchFinmindDatasets([...new Set(prio)], 10).catch(() => ({}));
    for (const [id, sets] of Object.entries(m)) {
      const s2 = allStocks.find(x => x.id === id);
      if (!s2) continue;
      s2._oapi = s2._oapi || {};
      for (const [ds, row] of Object.entries(sets)) s2._oapi[`FinMind:${ds}`] = row;
    }
  })().catch(() => {});
  // 全市場產業別（證交所公司基本資料）：讓清單外／自動加入的股票也有正確族群，
  // 族群排名因此能涵蓋任何加入的標的，而不是只顯示「自訂」「法人動向」
  fetchCompanyInfo().then(m => {
    if (!m) return;
    let changed = false;
    allStocks.forEach(s => {
      const info = m[s.id];
      if (!info) return;
      if (info.sector && (!s.sector || ['自訂', '法人動向', '其他'].includes(s.sector))) { s.sector = info.sector; changed = true; }
      if (info.name && (!s.name || s.name === s.id)) { s.name = info.name; changed = true; }
    });
    if (changed) { try { renderRanking(); } catch {} }
  }).catch(() => {});
  // 當日沖銷成交量：當沖推薦需要知道該股當天是否真的有當沖成交、比重多高
  fetchDayTradeStats().then(m => {
    if (!m) return;
    allStocks.forEach(s => { s._dayTrade = m[s.id] || null; });
  }).catch(() => {});
  // 官方除權息表：以精確的權值息值標記 K 棒，取代用缺口反推
  fetchExDividend().then(list => {
    if (!list?.length) return;
    const byId = {};
    for (const e of list) (byId[e.id] = byId[e.id] || []).push(e);
    allStocks.forEach(s => {
      const evs = byId[s.id];
      if (!evs || !s.ohlcv?.length) return;
      for (const e of evs) {
        const bar = s.ohlcv.find(b => b.time === e.date);
        if (bar) { bar.exDiv = true; bar.divAmt = e.amt; }   // 官方金額優先於缺口推算
      }
    });
  }).catch(() => {});
  // 除權息「預告」：持倉遇到即將除息要提前警示（跳空與棄息賣壓風險）
  fetchExDivCalendar().then(list => { if (list?.length) { _exDivCal = list; renderHoldings(); } }).catch(() => {});
  // 外資持股比率（存量）：單日買賣超只看得到流量，看不到水位
  fetchForeignHolding().then(m => {
    if (!m) return;
    allStocks.forEach(s => { if (m[s.id]) s._fgn = m[s.id]; });
    accumulateForeignHist(m);
    allStocks.forEach(s => { if (m[s.id]) s._fgnTrend = foreignTrend(s.id); });
  }).catch(() => {});
  // 集保股權分散（週更）：千張大戶持股比率 — 比單日法人買賣超更穩定的大戶證據
  fetchTDCCAll(new Set(allStocks.map(s => s.id))).then(m => {
    if (!m) return;
    allStocks.forEach(s => { if (m[s.id]) s._tdcc = m[s.id]; });
    accumulateTDCCHist(m);
    allStocks.forEach(s => { if (m[s.id]) s._tdccTrend = tdccTrend(s.id); });
  }).catch(() => {});
  // 預熱官方加權指數日線（供相對強弱、Beta、市場面計算；不再依賴 Yahoo）
  fetchTWIIOHLC(5).then(bars => {
    if (bars?.length) { _twiiSeries = bars; renderFocusStocks(); }
  }).catch(() => {});
  // 大盤歷史校準模型：用 14 個月加權指數日線訓練（每 5 個交易日重訓一次，結果快取）
  fetchTWIIOHLC(14).then(bars => {
    if (bars?.length >= 120) { _twiiLong = bars; try { marketHistModel(true); } catch (e) { console.warn('大盤模型', e); } try { renderMarketOutlook(); } catch {} }
  }).catch(() => {});

  // 並行掃描（5 個 worker 同時抓，取代逐檔串行 + 300ms 延遲 → 快 5-8 倍）
  const queue = [...allStocks].sort((a, b) => a._tier - b._tier);
  const total = allStocks.length;
  let done = 0, skipped = 0;
  async function scanWorker() {
    while (queue.length) {
      const s = queue.shift();
      // 加分母體（成交熱門）超出時間預算或官方限流中 → 這輪略過，不拖慢整體
      if (s._tier === 3) {
        let th = { paused: false }; try { th = histThrottleStatus(); } catch {}
        if (Date.now() - scanStart > SCAN_LEADER_BUDGET_MS || th.paused) { s._skipped = true; skipped++; done++; continue; }
      }
      try {
        const ohlcv = await fetchStockOHLCV(s.id, currentTF, currentTF === '1d' ? '6mo' : '2y', { months: monthsOf(s._tier) });
        s.ohlcv = ohlcv;
        if (ohlcv.length >= 20) {
          s.analysis = calculateScore(ohlcv);
          s.reversal = detectReversal(ohlcv, s.analysis);
        }
      } catch (e) {
        console.warn(`Failed ${s.id}:`, e);
      }
      done++;
      // 渲染錯誤絕不能讓 worker 死掉 —— 否則 Promise.all 中斷、scanning 永遠卡在 true
      try {
        setScanProgress((done / total) * 100, `分析 ${s.name} (${s.id})... ${done}/${total}`);
        if (done % 5 === 0 || done === total) {
          renderDashboard();
          renderFocusStocks(); // 邊掃邊更新，掃描未完成也不會卡在初始文字
          if (currentPage === 'ranking') renderRanking();
        }
      } catch (e) { console.warn('渲染失敗（不影響掃描）:', e); }
    }
  }
  // 自家代理有 CDN 快取且無限流，可提高並行度；請求本身已去重
  await Promise.all(Array.from({ length: 8 }, scanWorker));

  // 第一輪失敗的個股再重試一次（免費 proxy 偶發逾時很常見，重試通常就會成功）
  // 加分母體（成交熱門）不重試：抓不到就這輪不列，避免拖長掃描
  const failed = allStocks.filter(s => !s.ohlcv?.length && s._tier !== 3);
  if (failed.length) {
    setScanProgress(99, `重試 ${failed.length} 檔載入失敗個股...`);
    for (const s of failed) {
      try {
        const ohlcv = await fetchStockOHLCV(s.id, currentTF, currentTF === '1d' ? '6mo' : '2y', { months: monthsOf(s._tier) });
        s.ohlcv = ohlcv;
        if (ohlcv.length >= 20) {
          s.analysis = calculateScore(ohlcv);
          s.reversal = detectReversal(ohlcv, s.analysis);
        }
      } catch {}
    }
    renderDashboard();
  }
  // 沿用上一輪資料：仍抓不到的股票掛回上一輪成功的 K 線與分析（標示沿用；過期照樣被推薦門檻擋下）
  let carried = 0;
  for (const s of allStocks) {
    if (s.ohlcv?.length) continue;
    const p = prevById.get(s.id);
    if (p) { s.ohlcv = p.ohlcv; s.analysis = p.analysis; s.reversal = p.reversal; s._carried = true; carried++; }
  }
  // 成交熱門抓不到又沒有舊資料 → 這輪不列（它們是加分母體，不該變成「無資料」的雜訊）
  const leaderFail = allStocks.filter(s => s._tier === 3 && !s.ohlcv?.length).length;
  allStocks = allStocks.filter(s => s._tier !== 3 || s.ohlcv?.length);
  {
    const still = allStocks.filter(s => !s.ohlcv?.length);
    if (still.length) {
      // 歷史 K 線抓不到 → 至少掛上官方當日行情，個股頁還能看到價格
      try {
        const dayAll = await fetchTWDayAll();
        still.forEach(s => { if (dayAll?.[s.id]) s.official = dayAll[s.id]; });
      } catch {}
      const why = ohlcvFailReason[still[0].id];
      showToast(`⚠ ${still.length} 檔歷史資料載入失敗：${still.slice(0, 5).map(x => x.name).join('、')}${still.length > 5 ? '…' : ''}${why ? `。原因：${why}` : '（價格改用官方行情，下輪自動重試）'}`, 'error');
    }
  }

  // 掃描統計：下一輪成交熱門檔數依此自動調整；資料更新度列顯示
  try {
    const failedN = allStocks.filter(s => !s.ohlcv?.length).length + leaderFail;
    const st = { at: Date.now(), durSec: Math.round((Date.now() - scanStart) / 1000), total, ok: allStocks.filter(s => s.analysis && !s._carried).length,
                 failed: failedN, skipped, carried, leadersN: _universeInfo.leaders };
    localStorage.setItem('scan-stats', JSON.stringify(st));
    Object.assign(_universeInfo, { skipped, carried, failed: failedN, durSec: st.durSec, leadersKept: allStocks.filter(s => s._tier === 3).length });
  } catch {}

  // 資料過期重抓：有資料但停在數個交易日前者，清「最後一根 K 之後」的快取後全部重抓
  // （先前只抓前 30 檔、只清當月快取 → 停在上個月底的股票永遠補不上）
  await refetchStaleStocks({ progress: true });
  // 波段改法實驗室：每 7 天用最新日 K 自動重跑一次（背景，不擋掃描收尾），讓「有效／無效」判定跟著市況更新
  try { setTimeout(() => { labScheduler().catch(() => {}); }, 4000); } catch {}

  setScanProgress(100, '掃描完成');
  setTimeout(() => showScanBar(false), 1500);
  const lu = document.getElementById('last-updated');
  if (lu) lu.textContent = new Date().toLocaleTimeString('zh-TW');

  // 掃描後的收尾工作各自獨立，任一失敗都不影響其他項目
  const after = (label, fn) => { try { fn(); } catch (e) { console.warn(`${label} 失敗:`, e); } };
  bumpDataVer();   // 新一輪掃描結果：推薦管線快取失效
  after('市場多空總覽', renderMarketOutlook);   // 需等 breadth（多空家數）算完
  // 回填今日法人歷史的收盤價（掃描開始時 analysis 尚未就緒，當時存的是 null）
  after('法人價格回填', () => {
    const hist = JSON.parse(localStorage.getItem('inst-hist') || '{}');
    let changed = false;
    allStocks.forEach(s => {
      const arr = hist[s.id];
      if (!arr?.length || !s.analysis?.price) return;
      const last = arr[arr.length - 1];
      if (last.p == null) { last.p = s.analysis.price; changed = true; }
    });
    if (changed) localStorage.setItem('inst-hist', JSON.stringify(hist));
  });
  after('重點關注股', renderFocusStocks);
  // AI 預測準確度：先結算到期預測，再記錄今日預測（順序不可調換）
  after('結算預測', resolvePredictions);
  after('記錄預測', recordPredictions);
  after('預測準確度', renderPredAccuracy);
  after('分析基準價', () => { allStocks.forEach(s => { if (s.analysis) s._anaPrice = s.analysis.price; }); });
  // 官方收盤合併補跑：掃描開始時全市場行情尚未抓回，前半段處理的股票根本沒合併到今日收盤
  // （競態）→ 同一天有些股票有今日 K、有些沒有，就是「有些要手動更新」的來源之一
  after('官方收盤合併', () => { mergeOfficialCloses().catch(e => console.warn('官方收盤合併失敗:', e)); });
  after('即時報價復原', () => { reapplyLiveQuotes(); refreshLivePrices(); });   // 復原後立即再抓一次，不等下個 tick
  after('我的持倉', () => { updateTrailingStops(); renderHoldings(); });
  after('實倉跟單表', renderOrderSheet);
  after('證據家族日評', famDailyTrack);
  after('使用條件體檢', renderSetupCheck);
  after('法人缺漏日補齊', () => { setTimeout(() => { backfillInstHist().then(n => { if (n) { try { renderEntrySignals(); } catch {} } }).catch(() => {}); }, 3000); });
  after('本益比歷史補齊', () => { setTimeout(() => { backfillPeHist().catch(() => {}); }, 6000); });
  after('財報去年同期補齊', () => { setTimeout(() => { const ids = [...new Set([...getHoldings().map(h => h.id), ...(computeEntrySignals({ includeWatch: true }) || []).slice(0, 12).map(pk => pk.s.id)])]; backfillFinHistFinMind(ids).catch(() => {}); }, 9000); });
  after('套用新版', reloadIfUpdated);
  after('資料來源健檢', () => { renderSourceAudit(); setTimeout(() => { sourceAuditMaybe().catch(() => {}); }, 8000); });
  after('候選股新聞', () => { setTimeout(() => { refreshCandidateNews().then(n => { if (n) { try { renderEntrySignals(); renderSourceAudit(); } catch {} } }).catch(() => {}); }, 2000); });
  after('AI 訊號追蹤', () => { updateAiSignals(); recordAiSignals(); renderAiSignals(); try { renderAiLossLearning(); } catch {} });
  after('B 級對照組', () => { updateAiSignals('ai-signals-b'); recordAiSignalsB(); });
  after('大戶動向偵測', () => { detectWhales().catch(e => console.warn('大戶偵測失敗:', e)); });
  after('全市場大戶粗篩', () => { marketWideWhaleScreen().catch(e => console.warn('全市場粗篩失敗:', e)); });
  after('價格警報', checkAlerts);
  after('本週開盤佈局', () => { renderWeeklyBrief(); });
  after('訊號流水帳', () => { renderSignalLog(); });
  after('當沖追蹤', () => {
    try { recordDayTradeSignals(); settleDayTrades(); } catch (e) { console.warn('當沖追蹤失敗:', e); }
    if (currentPage === 'daytrade') { try { renderDayTradePage(); } catch {} }
  });
  // 掃描剛完成、資料最新 → 立刻檢查一次排程推播（平時由每分鐘的排程器負責）
  after('Telegram 推送', () => { runScheduledNotifications(); });
}

// ── Dashboard Rendering ────────────────────────────────────────────────────

// ── 今日待辦：把「今天該做的事」從各處彙整成一張清單（持倉動作、可進場、當沖、事件、系統狀態）──
// ── 使用條件體檢 ─────────────────────────────────────────────────────────
// 網站能不能正常替你交易，取決於幾個「你這邊」的條件：主機有沒有開、Telegram 設好沒、資金填了沒……
// 先前這些都要出事才知道（例如推播沒動靜、張數一直顯示「填資金後計算」）。這裡逐項檢查並寫出怎麼修。
function setupCheck() {
  const rows = [];
  const add = (k, level, name, state, fix) => rows.push({ k, level, name, state, fix });   // level: ok / warn / bad / info
  const ago = ms => { const m = Math.round((Date.now() - ms) / 60000); return m < 60 ? `${m} 分鐘前` : m < 1440 ? `${Math.round(m / 60)} 小時前` : `${Math.round(m / 1440)} 天前`; };
  // 主機
  const master = (() => { try { return isSignalMaster(); } catch { return true; } })();
  add('master', master ? 'ok' : 'warn', '訊號主機', master ? '這台裝置負責推播與讀取 Telegram 指令' : '這台不是訊號主機（不推播、不讀指令）', master ? null : '只在要當主機的那台電腦開啟「訊號主機」；手機與其他裝置保持關閉，避免重複推播');
  const hm = (() => { try { return hostModeOn(); } catch { return false; } })();
  add('host', hm ? 'ok' : 'warn', '主機模式（防休眠）', hm ? '已開啟' : '未開啟', hm ? null : '主機電腦請在設定頁開啟「主機模式」，並在 Chrome 設定 → 效能 → 記憶體節省 把本網站加入例外');
  const gaps = (() => { try { return hostGaps().filter(g => Date.now() - new Date(g.at).getTime() < 7 * 86400000); } catch { return []; } })();
  if (gaps.length) add('gaps', gaps.some(g => g.mins >= 120) ? 'warn' : 'info', '主機中斷紀錄（7 天內）', `${gaps.length} 次，最長 ${Math.max(...gaps.map(g => g.mins))} 分鐘`, '中斷期間不會推播也不會學習；電腦請設定「不睡眠」，分頁不要關');
  // Telegram
  let creds = { token: '', chatId: '', enabled: false }; try { creds = tgCreds(); } catch {}
  if (!creds.token || !creds.chatId) add('tg', 'warn', 'Telegram 推播', '未設定 Bot Token 或 Chat ID', '設定頁填入 Bot Token（@BotFather 取得）與 Chat ID，按「測試」確認收得到');
  else if (!creds.enabled) add('tg', 'warn', 'Telegram 推播', '已設定但未開啟', '設定頁開啟 Telegram 推播開關並儲存');
  else {
    let last = null; try { last = JSON.parse(localStorage.getItem('tg-last') || 'null'); } catch {}
    if (last && !last.ok) add('tg', 'bad', 'Telegram 推播', `最近一次傳送失敗（${ago(last.at)}）：${last.err}`, '確認 Bot Token 正確、Chat ID 是你和機器人的聊天室，並先對機器人按過 /start');
    else add('tg', 'ok', 'Telegram 推播', last ? `正常（最近一次成功：${ago(last.at)}）` : '已開啟（尚無傳送紀錄，可按「測試」）', null);
  }
  try {
    const it = tgInboundStatusTxt();
    const bad = /錯誤|已關閉|非訊號主機|其他聊天室/.test(it);
    if (!creds.token || !creds.chatId) add('tgin', 'info', 'Telegram 指令接收', '需先設定 Telegram', null);
    else add('tgin', bad ? 'warn' : /尚未讀取過/.test(it) ? 'info' : 'ok', 'Telegram 指令接收', it.replace(/^Telegram 指令：/, ''), bad ? '設定頁開啟「Telegram 指令」；Chat ID 要和你傳訊息的聊天室相同' : null);
  } catch {}
  // 下單計算
  const cap = +(localStorage.getItem('capital') || 0), mal = +(localStorage.getItem('max-accept-loss') || 0);
  add('capital', cap > 0 && mal > 0 ? 'ok' : 'bad', '資金與單筆可接受虧損', cap > 0 && mal > 0 ? `資金 ${(cap / 10000).toFixed(0)} 萬・單筆最多虧 ${mal}%` : '未填寫 — 推薦單無法算出要買幾張', '設定頁填入總資金與單筆可接受虧損（建議 1~2%），跟單表與推播才會給張數');
  // 資料
  let ss = null; try { ss = scanStats(); } catch {}
  if (!ss) add('scan', 'warn', '掃描', '尚未完成過掃描', '開著網站等第一輪掃描完成（約 1~5 分鐘）');
  else {
    const bad = ss.total ? (ss.failed + ss.skipped) / ss.total : 0;
    add('scan', Date.now() - ss.at > 6 * 3600000 ? 'warn' : bad > 0.2 ? 'warn' : 'ok', '掃描', `${ago(ss.at)}・${ss.total} 檔・${Math.floor(ss.durSec / 60)} 分 ${ss.durSec % 60} 秒${ss.failed ? `・抓不到 ${ss.failed}` : ''}${ss.carried ? `・沿用舊資料 ${ss.carried}` : ''}`, Date.now() - ss.at > 6 * 3600000 ? '超過 6 小時沒有掃描：主機可能睡眠或分頁被關' : bad > 0.2 ? '抓不到的比例偏高：到設定頁「資料來源健檢」看哪個來源失效，或填 FinMind token 增加備援' : null);
  }
  try { const stale = allStocks.filter(s => s._staleDays >= STALE_LIMIT).length; if (stale) add('stale', 'warn', '過期資料', `${stale} 檔資料落後 ≥3 個交易日（不會被推薦）`, '系統每 10 分鐘自動重抓；長期過期多半是來源限流'); } catch {}
  const a = (() => { try { return getSourceAudit(); } catch { return null; } })();
  add('audit', !a ? 'info' : a.bad?.length ? 'warn' : 'ok', '資料來源健檢', a ? `${a.date}・${a.okCount}/${a.total} 條正常${a.bad?.length ? `・無資料：${a.bad.join('、')}` : ''}` : '尚未健檢（掃描後自動執行）', a?.bad?.length ? '有來源失效時已自動改用其他來源；若日 K 類全部失效，請填 FinMind token' : null);
  add('finmind', finmindToken() ? 'ok' : 'info', 'FinMind token（選填）', finmindToken() ? '已設定' : '未設定', finmindToken() ? null : '免費註冊可多一條不受限流影響的備援，也能立即補齊財報去年同期');
  // 交易設定
  const vm = (() => { try { return volumeModeParams(); } catch { return { name: '嚴選' }; } })();
  add('mode', 'info', '訊號數量模式', `${vm.name}${edgeGateOn() ? '・優勢閘門開啟' : '・優勢閘門關閉'}`, '訊號太少可改「平衡」；放寬的是品質門檻，不放寬停損與部位風控');
  const lab = (() => { try { return swingLabResult(); } catch { return null; } })(), dl = (() => { try { return getStrategyRank(); } catch { return null; } })();
  add('lab', lab && dl ? 'ok' : 'info', '實驗室', `波段 ${lab?.at || '未執行'}・當沖 ${dl?.at || '未執行'}`, lab && dl ? null : '電腦版在非盤中自動執行；手機不會自動跑');
  // 系統
  const sw = typeof navigator !== 'undefined' && navigator.serviceWorker?.controller;
  add('sw', sw ? 'ok' : 'info', '自動更新', sw ? '已啟用（新版會自動套用）' : '尚未啟用（第一次開啟後重新整理一次即可）', null);
  try { const u = storageUsage(); add('storage', u.totalMB >= 4.5 ? 'warn' : 'ok', '瀏覽器儲存空間', `${u.totalMB} MB（學習與設定 ${u.dataMB}、快取 ${u.cacheMB}）`, u.totalMB >= 4.5 ? '接近上限：到設定頁匯出備份；快取會自動清，學習資料優先保留' : null); } catch {}
  return rows;
}
function setupCheckHTML() {
  const rows = setupCheck();
  const col = { ok: 'var(--bull)', warn: 'var(--yellow)', bad: 'var(--bear)', info: 'var(--text3)' };
  const icon = { ok: '✓', warn: '⚠', bad: '✗', info: '·' };
  const bad = rows.filter(r => r.level === 'bad').length, warn = rows.filter(r => r.level === 'warn').length;
  return `<div style="font-size:0.84rem;font-weight:800">🧰 使用條件體檢 <span style="font-size:0.68rem;font-weight:400;color:${bad ? 'var(--bear)' : warn ? 'var(--yellow)' : 'var(--bull)'}">${bad ? `${bad} 項會影響交易` : warn ? `${warn} 項建議調整` : '全部正常'}</span></div>
    ${rows.map(r => `<div style="display:flex;gap:8px;align-items:flex-start;padding:5px 0;border-top:1px solid rgba(255,255,255,0.04);font-size:0.72rem;line-height:1.5">
      <span style="flex:none;width:16px;color:${col[r.level]};font-weight:800">${icon[r.level]}</span>
      <div style="flex:1"><b style="color:var(--text1)">${r.name}</b>　<span style="color:var(--text2)">${r.state}</span>${r.fix ? `<br><span style="color:${col[r.level]}">→ ${r.fix}</span>` : ''}</div></div>`).join('')}`;
}
function renderSetupCheck() { const el = document.getElementById('setup-check-body'); if (el) { try { el.innerHTML = setupCheckHTML(); } catch (e) { el.innerHTML = `<div style="font-size:0.74rem;color:var(--text3)">體檢失敗：${e?.message || e}</div>`; } } }

function todoItems() {
  const out = [];
  const add = (level, icon, txt, go) => out.push({ level, icon, txt, go });
  try { for (const r of setupCheck().filter(x => x.level === 'bad')) add('bad', '🧰', `${r.name}：${r.state} — ${r.fix || ''}`, "navigateTo('settings')"); } catch {}
  try {
    for (const h of getHoldings()) {
      const r = checkHoldingExit(h); if (!r) continue;
      if (r.level === 'exit') add('bad', '🚪', `${h.name}(${h.id}) 建議出場 — ${r.reasons[0]}`, `showHoldingView('${h.id}')`);
      else if (r.level === 'watch') add('warn', '👀', `${h.name}(${h.id}) 留意 — ${r.reasons[0]}`, `showHoldingView('${h.id}')`);
      if (h.trailNote && /上移|收至|吊燈/.test(h.trailNote)) add('ok', '🔒', `${h.name}(${h.id}) 停損已自動調整：${h.trailNote.split('（')[0]}`, `showHoldingView('${h.id}')`);
    }
  } catch {}
  try {
    const env = entryEnv();
    if (env.breaker?.on) add('bad', '⛔', '回撤斷路器啟動中：今日不開新倉', "navigateTo('journal')");
    else if (env.noEdge) add('warn', '🚫', `目前盤性（${KIND_NAME[env.strategy?.kind] || '不明'}）無經驗證優勢：今日不發新訊號`, "navigateTo('journal')");
    else if (env.cooldown?.on) add('warn', '🧊', '系統冷卻中：新倉部位一律減半', "navigateTo('journal')");
    const picks = computeEntrySignals();
    for (const pk of picks.slice(0, 4)) add('ok', '🟢', `可進場 ${pk.s.name}(${pk.s.id})：掛買 ${pk.p.lo}~${pk.p.hi}、停損 ${pk.p.stop}、${pk.p.holdOn ? '續抱' : `目標 ${pk.p.t1}`}（${pk.q.grade} ${pk.q.score}）`, `openStock('${pk.s.id}')`);
    if (!picks.length && !env.breaker?.on && !env.noEdge) add('info', '🔎', `今日無 A 級進場訊號（候選 ${_entryFunnel?.total ?? '--'} 檔，主要卡在 ${(() => { const F = _entryFunnel || {}; const top = Object.entries(F).filter(([k]) => FUNNEL_LABELS[k] && F[k] > 0).sort((a, b) => b[1] - a[1])[0]; return top ? FUNNEL_LABELS[top[0]] : '—'; })()}）`, "navigateTo('holdings')");
  } catch {}
  try {
    const days = computeDayTradePicks().slice(0, 2);
    for (const d of days) add('info', d.side === 'short' ? '🔴' : '⚡', `當沖${d.side === 'short' ? '做空' : '做多'}候選 ${d.s.name}(${d.s.id})${d.plan ? `：掛 ${d.plan.entryLo}~${d.plan.entryHi}、停損 ${d.plan.stop}、停利 ${d.plan.target}` : '（等開盤後 5 分 K）'}`, "navigateTo('daytrade')");
    if (days.length && liveWindowTW() === 'open') add('info', '⏰', '當沖鐵律：13:00 前未達停利準備平倉，收盤前出清', "navigateTo('daytrade')");
  } catch {}
  try { for (const e of imminentEvents(2).slice(0, 2)) add('warn', '📅', `${e.days != null ? (e.days === 0 ? '今日' : `${e.days} 天後`) : ''} ${e.name}${e.dir ? `（${e.dir}）` : ''} — 事件前後波動放大，縮小部位`, "navigateTo('dashboard')"); } catch {}
  try { const stale = allStocks.filter(s => s._staleDays >= STALE_LIMIT).length; if (stale) add('warn', '🕓', `${stale} 檔資料過期，系統自動重抓中`, "navigateTo('journal')"); } catch {}
  const order = { bad: 0, warn: 1, ok: 2, info: 3 };
  return out.sort((a, b) => order[a.level] - order[b.level]).slice(0, 10);
}
function todoHTML() {
  const items = todoItems();
  const c = { bad: 'var(--bear)', warn: 'var(--yellow)', ok: 'var(--bull)', info: 'var(--text3)' };
  if (!items.length) return '<div style="font-size:0.78rem;color:var(--text3)">今日沒有需要動作的事：持倉續抱、無新訊號。</div>';
  return `<div style="font-size:0.84rem;font-weight:800;color:var(--text1);margin-bottom:6px">📋 今日待辦 <span style="font-size:0.66rem;color:var(--text3);font-weight:400">依急迫度排序，點一下跳到對應頁面</span></div>` +
    items.map(it => `<div onclick="${it.go || ''}" style="display:flex;gap:8px;align-items:flex-start;padding:6px 9px;margin-bottom:4px;border-radius:7px;background:${c[it.level]}10;border-left:3px solid ${c[it.level]};font-size:0.76rem;color:var(--text2);cursor:pointer;line-height:1.5"><span style="flex:none">${it.icon}</span><span>${it.txt}</span></div>`).join('');
}
function renderTodo() {
  const el = document.getElementById('todo-body');
  if (!el) return;
  if (allStocks.filter(s => s.analysis).length < 5) { el.innerHTML = '<div class="adv-loading">掃描完成後產生今日待辦</div>'; return; }
  try { el.innerHTML = todoHTML(); } catch (e) { el.innerHTML = `<div style="font-size:0.76rem;color:var(--text3)">待辦產生失敗：${e?.message || e}</div>`; }
}

function renderDashboard() {
  const ready = allStocks.filter(s => s.analysis);

  const bull   = ready.filter(s => verdictScore(s) >= getThreshold('bull'));
  const bear   = ready.filter(s => verdictScore(s) <= getThreshold('bear'));
  const neutral = ready.filter(s => verdictScore(s) > getThreshold('bear') && verdictScore(s) < getThreshold('bull'));

  // Counters
  document.getElementById('ov-total').textContent   = ready.length;
  document.getElementById('ov-bull').textContent    = bull.length;
  document.getElementById('ov-bear').textContent    = bear.length;
  document.getElementById('ov-neutral').textContent = neutral.length;

  // Bull table
  const bullSorted = [...bull].sort((a, b) => verdictScore(b) - verdictScore(a)).slice(0, 10);
  document.getElementById('bull-count').textContent = bull.length;
  document.getElementById('bull-tbody').innerHTML = bullSorted.length
    ? bullSorted.map(s => stockTableRow(s)).join('')
    : '<tr><td colspan="6" style="text-align:center;color:var(--text3);padding:16px">目前無多頭訊號</td></tr>';

  // Bear table
  const bearSorted = [...bear].sort((a, b) => verdictScore(a) - verdictScore(b)).slice(0, 10);
  document.getElementById('bear-count').textContent = bear.length;
  document.getElementById('bear-tbody').innerHTML = bearSorted.length
    ? bearSorted.map(s => stockTableRow(s)).join('')
    : '<tr><td colspan="6" style="text-align:center;color:var(--text3);padding:16px">目前無空頭訊號</td></tr>';

  // 反轉機會區塊已移除：逆勢抄底與整套順勢系統矛盾，擺在頁面上只是在誘惑逆勢單
  try { renderTodo(); } catch {}
}

function stockTableRow(s) {
  const a = s.analysis;
  const price = a.price?.toFixed(2) ?? '--';
  const prev  = a.prevClose;
  const chg   = prev ? ((a.price - prev) / prev * 100) : null;
  const chgHtml = chg !== null
    ? `<span class="${chg >= 0 ? 'change-up' : 'change-dn'}">${chg >= 0 ? '+' : ''}${chg.toFixed(2)}%</span>`
    : '--';
  const v = getVerdict(s);
  const vScore = v?.score ?? a.score;
  const vSignal = v?.signal ?? a.signal;
  const scoreColor = scoreToColor(vScore);

  return `<tr onclick="openStock('${s.id}')">
    <td>
      <div class="stock-cell">
        <div class="stock-avatar">${s.id.slice(-2)}</div>
        <div class="stock-cell-info">
          <span class="stock-cell-id">${s.id}</span>
          <span class="stock-cell-name">${s.name}</span>
        </div>
      </div>
    </td>
    <td class="price-mono">${price}</td>
    <td><span class="trend-badge trend-${signalClass(vSignal)}">${vSignal}</span></td>
    <td>
      <div class="score-inline">
        <div class="score-mini-bar"><div class="score-mini-fill" style="width:${vScore}%;background:${scoreColor}"></div></div>
        <span class="score-val">${vScore}</span>
      </div>
    </td>
    <td class="${rsiClass(a.rsi)}">${a.rsi?.toFixed(1) ?? '--'}</td>
    <td class="vol-cell">${fmtVol(a.lastVol)}</td>
  </tr>`;
}

// ── Market Outlook (多空總覽) ──────────────────────────────────────────────

let outlookData = { factors: [], instTotal: null };

const OUTLOOK_SYMBOLS = [
  { sym: '^TWII', name: '加權指數',     weight: 2, type: 'index' },
  { sym: '^SOX',  name: '費城半導體',   weight: 2, type: 'index' },
  { sym: '^GSPC', name: 'S&P 500',     weight: 1, type: 'index' },
  { sym: '^IXIC', name: '那斯達克',     weight: 1, type: 'index' },
  { sym: '^DJI',  name: '道瓊工業',     weight: 1, type: 'index' },
  { sym: '^VIX',  name: 'VIX 恐慌指數', weight: 1, type: 'vix' },
  { sym: 'TWD=X', name: '美元兌台幣',   weight: 1, type: 'fx' },
];

async function loadMarketOutlook() {
  // 7 個指數並行抓（過去序列 + 150ms 延遲 → 最壞要等 7 輪逾時）
  const results = await Promise.all(OUTLOOK_SYMBOLS.map(async cfg => {
    const q = await fetchIndexQuote(cfg.sym).catch(() => null);
    return q ? { ...cfg, ...q } : null;
  }));
  outlookData.factors = results.filter(Boolean);
  renderMarketOutlook();
  // 隔夜訊號（台積電 ADR / EWT）— 需要 2330 收盤價算溢價，抓到再刷新
  loadOvernight();
  // 大盤量能（無量下跌／爆量止跌）— 另外抓，回來再刷新一次
  fetchMarketTurnover().then(rows => {
    const t = analyzeTurnover(rows);
    if (t) { outlookData.turnover = t; renderMarketOutlook(); }
  }).catch(() => {});
  // 期貨籌碼（外資台指期淨部位＋選擇權 PCR）— 現貨看不到的方向部位
  loadDerivatives();
}

// ── 期貨籌碼載入與解讀 ─────────────────────────────────────────────────────
async function loadDerivatives() {
  try {
    const [pcr, ftx] = await Promise.all([
      fetchTaifexPCR().catch(() => null),
      fetchTaifexForeignTX().catch(() => null),
    ]);
    if (!pcr && !ftx) { outlookData.derivs = null; return; }   // 誠實無資料
    outlookData.derivs = { pcr, ftx };
    renderMarketOutlook();
  } catch { outlookData.derivs = null; }
}

// 期貨籌碼摘要（給儀表板與簡報共用）；無資料回 null
function derivsSummary() {
  const d = outlookData.derivs;
  if (!d) return null;
  const parts = [];
  let dir = 0;
  if (d.ftx?.net != null) {
    const n = d.ftx.net;
    const lvl = Math.abs(n) >= 30000 ? '大幅' : Math.abs(n) >= 10000 ? '明顯' : '小幅';
    parts.push(`外資台指期淨${n >= 0 ? '多' : '空'}單 ${Math.abs(n).toLocaleString()} 口（${lvl}${n >= 0 ? '偏多' : '偏空'}）`);
    if (Math.abs(n) >= 10000) dir += n > 0 ? 1 : -1;
    // 期現貨背離：現貨研判偏多但期貨大空（或反向）→ 提醒
    const norm = outlookData.norm ?? 0;
    if (n <= -20000 && norm >= 15) parts.push('⚠ 現貨面偏多但外資期貨大幅偏空 — 期現背離，慎防誘多');
    else if (n >= 20000 && norm <= -15) parts.push('現貨面偏空但外資期貨大幅偏多 — 期現背離，空方追價需謹慎');
  }
  if (d.pcr?.ratio != null) {
    const r = d.pcr.ratio;
    parts.push(`選擇權 P/C 比 ${r.toFixed(2)}（${r >= 1.2 ? '避險情緒偏高' : r <= 0.8 ? '樂觀偏貪婪' : '中性'}）`);
    if (r >= 1.3) dir -= 0.5;                 // 極端避險常伴隨壓回
    else if (r <= 0.7) dir += 0.5;
  }
  if (!parts.length) return null;
  return { parts, dir, date: d.ftx?.date || d.pcr?.date || null };
}

// 隔夜訊號載入：台積電 ADR 溢價需要 2330 收盤價（掃描或官方行情皆可）
async function loadOvernight() {
  try {
    let tsmcClose = allStocks.find(s => s.id === '2330')?.analysis?.price ?? null;
    if (!tsmcClose) {
      const day = await fetchTWDayAll().catch(() => null);
      tsmcClose = day?.['2330']?.close ?? null;
    }
    const o = await fetchOvernightSignals(tsmcClose);
    if (o) { outlookData.overnight = o; renderMarketOutlook(); }
  } catch (e) { console.warn('隔夜訊號載入失敗:', e); }
}

// 隔夜訊號評分：ADR 漲跌 + 溢價率，並與費半去重（同向時不重複計分）
// 誠實界限：隔夜訊號對「開盤方向」預測力強，對「收盤」弱 → 權重控制在 1.5
function scoreOvernight(o, soxPts) {
  if (!o?.adr) return null;
  const adrChg = o.adr.chg1;
  let pts = 0;
  if (adrChg > 2) pts = 1.5; else if (adrChg > 0.8) pts = 1;
  else if (adrChg < -2) pts = -1.5; else if (adrChg < -0.8) pts = -1;
  // 溢價率：>3% 台股開盤有補漲空間、<-2% ADR 已先反映利空
  if (o.premium != null) {
    if (o.premium > 3) pts += 0.5; else if (o.premium < -2) pts -= 0.5;
  }
  // EWT 佐證（涵蓋台積電以外）
  if (o.ewt) {
    if (o.ewt.chg1 > 1 && pts > 0) pts += 0.3;
    else if (o.ewt.chg1 < -1 && pts < 0) pts -= 0.3;
  }
  // 去重：費半與 ADR 同向時，隔夜訊號只計一半（兩者本質是同一件事）
  if (soxPts != null && Math.sign(soxPts) === Math.sign(pts) && pts !== 0) pts *= 0.5;
  pts = Math.max(-2, Math.min(2, pts));
  const parts = [`ADR ${adrChg >= 0 ? '+' : ''}${adrChg}%`];
  if (o.premium != null) parts.push(`溢價 ${o.premium >= 0 ? '+' : ''}${o.premium}%`);
  if (o.ewt) parts.push(`EWT ${o.ewt.chg1 >= 0 ? '+' : ''}${o.ewt.chg1}%`);
  return { pts, display: parts.join('・'), dir: pts > 0.05 ? 'up' : pts < -0.05 ? 'dn' : 'flat' };
}

// Score one factor: returns { pts, dir } where dir is 'up'|'dn'|'flat' for display
function scoreFactor(f) {
  if (f.type === 'vix') {
    // VIX: level matters more than change. >25 fear, <16 calm.
    if (f.price >= 28) return { pts: -2 * f.weight, dir: 'dn' };
    if (f.price >= 22) return { pts: -1 * f.weight, dir: 'dn' };
    if (f.price <= 15) return { pts: 1 * f.weight, dir: 'up' };
    return { pts: 0, dir: 'flat' };
  }
  if (f.type === 'fx') {
    // USD/TWD rising = TWD depreciation = foreign outflow pressure = bearish for TW stocks
    if (f.chg5 > 0.8) return { pts: -1 * f.weight, dir: 'dn' };
    if (f.chg5 < -0.8) return { pts: 1 * f.weight, dir: 'up' };
    return { pts: 0, dir: 'flat' };
  }
  // Regular index: 5 日趨勢為主（權重 2/3）、1 日為輔（1/3）
  // 過去 1 日與 5 日等權，導致「5 日跌 1.2% 但今日小漲」被判成偏多的矛盾
  let p5 = 0;
  if (f.chg5 > 1.5) p5 = 1; else if (f.chg5 > 0.4) p5 = 0.5;
  else if (f.chg5 < -1.5) p5 = -1; else if (f.chg5 < -0.4) p5 = -0.5;
  let p1 = 0;
  if (f.chg1 > 0.8) p1 = 1; else if (f.chg1 > 0.3) p1 = 0.5;
  else if (f.chg1 < -0.8) p1 = -1; else if (f.chg1 < -0.3) p1 = -0.5;
  const pts = (p5 * 0.67 + p1 * 0.33) * f.weight;
  return { pts, dir: pts > 0.05 ? 'up' : pts < -0.05 ? 'dn' : 'flat' };
}

// 各成分的歷史獨立命中率（從預測日誌的成分快照回推）
function componentAccuracy() {
  const out = {};
  try {
    for (const p of getPredLog()) {
      if (!p.resolved || !p.comps || p.market?.actualChg == null) continue;
      const actual = Math.sign(p.market.actualChg);
      if (actual === 0 || Math.abs(p.market.actualChg) < 0.5) continue;   // 持平不計分
      for (const [k, sc] of Object.entries(p.comps)) {
        if (!sc) continue;
        const o = out[k] = out[k] || { n: 0, hit: 0 };
        o.n++;
        if (Math.sign(sc) === actual) o.hit++;
      }
    }
  } catch {}
  for (const k of Object.keys(out)) out[k].pct = out[k].n ? out[k].hit / out[k].n * 100 : null;
  return out;
}

// ── 大盤走向引擎 ───────────────────────────────────────────────────────────
// 舊版 norm 幾乎全由「國際指數昨日/五日漲跌」決定 —— 那是同步指標不是領先指標，
// 拿它預測台股 7 日後的方向，準確度自然接近擲硬幣。
// 改為五路成分加權，其中「大盤自身技術結構」給最高權重：
// 指數的趨勢慣性才是短中期方向最強的預測因子（動能持續性）。
// 另外新增「信心度」= 五路成分的方向一致性 —— 分歧時不該給方向預測。
// 盤性遲滯：記錄每日原判，連 2 個交易日相同才更新「生效盤性」
function stableRegimeKind(raw) {
  const today = twClock().date;
  let hist = {}, eff = null;
  try { hist = JSON.parse(localStorage.getItem('regime-kind-hist') || '{}'); eff = localStorage.getItem('regime-kind-eff') || null; } catch {}
  hist[today] = raw;
  const days = Object.keys(hist).sort();
  for (const d of days.slice(0, Math.max(0, days.length - 12))) delete hist[d];
  const prev = days.filter(d => d < today).pop();
  const confirmed = !eff || (prev && hist[prev] === raw) || raw === eff;
  const kind = confirmed ? raw : eff;
  try { localStorage.setItem('regime-kind-hist', JSON.stringify(hist)); localStorage.setItem('regime-kind-eff', kind); } catch {}
  return { kind, raw, confirmed };
}

function marketRegime() {
  const comps = [];
  const add = (k, score, w, txt) => comps.push({ k, score: Math.max(-1, Math.min(1, score)), w, txt });

  // ① 大盤自身技術結構（30%）— 用同一套趨勢引擎跑在指數上，全站判斷一致
  if (_twiiSeries?.length >= 60) {
    const bars = _twiiSeries;
    const closes = bars.map(b => b.close);
    const px = closes[closes.length - 1];
    // calcEMA 回傳整條序列 → 取最後一個有效值
    const lastVal = arr => { for (let i = arr.length - 1; i >= 0; i--) if (arr[i] != null) return arr[i]; return null; };
    const e20 = lastVal(calcEMA(closes, 20)), e60 = lastVal(calcEMA(closes, 60));
    const t = (() => { try { return classifyTrend(bars); } catch { return null; } })();
    let sc = 0; const why = [];
    if (e20 && e60) {
      if (px > e20 && e20 > e60) { sc += 0.6; why.push('站上月線且月線在季線之上'); }
      else if (px < e20 && e20 < e60) { sc -= 0.6; why.push('跌破月線且月線在季線之下'); }
      else if (px > e20) { sc += 0.2; why.push('站上月線但中期未轉強'); }
      else { sc -= 0.2; why.push('位於月線之下'); }
    }
    if (t) {
      if (t.phase === 'strong-up') sc += 0.4;
      else if (t.phase === 'up') sc += 0.25;
      else if (t.phase === 'strong-down') sc -= 0.4;
      else if (t.phase === 'down') sc -= 0.25;
      why.push(t.phaseTxt);
      if (t.maturity === 'late' && sc > 0) { sc -= 0.15; why.push('（末段，追價風險）'); }
    }
    add('大盤技術結構', sc, 0.30, why.join('・'));
  }

  // ② 國際連動（25%）— 保留但降權：同步指標
  const intlPts = (outlookData.factors || []).reduce((n, f) => n + scoreFactor(f).pts, 0);
  const intlMax = OUTLOOK_SYMBOLS.reduce((n, c) => n + Math.abs(c.weight) * (c.type === 'vix' ? 2 : 1), 0) || 1;
  const intlMult = (() => { try { return marketLearnedRules().intlMult; } catch { return 1; } })();
  if (outlookData.factors?.length)
    add('國際連動', intlPts / intlMax * 2, 0.25 * intlMult,
        `費半/美股/VIX 綜合（${intlPts >= 0 ? '+' : ''}${intlPts.toFixed(1)}）`);

  // ③ 市場寬度與其動能（20%）— 寬度「正在改善/惡化」比絕對值更有預測力
  const ready = allStocks.filter(s => s.analysis);
  if (ready.length >= 10) {
    const bullN = ready.filter(s => verdictScore(s) >= getThreshold('bull')).length;
    const bearN = ready.filter(s => verdictScore(s) <= getThreshold('bear')).length;
    const pct = bullN / ready.length;
    let sc = pct > 0.5 ? 1 : pct > 0.35 ? 0.5 : (bearN / ready.length) > 0.5 ? -1 : (bearN / ready.length) > 0.35 ? -0.5 : 0;
    let txt = `多 ${bullN} / 空 ${bearN} / 共 ${ready.length}`;
    // 全市場漲跌家數（約 1,800 檔）：掃描池偏大型股，真正的盤面寬度看全市場
    const mb = (() => { try { return marketBreadthAll(); } catch { return null; } })();
    if (mb) {
      txt += `｜全市場 漲 ${mb.up}／跌 ${mb.down}（漲停 ${mb.lu}／跌停 ${mb.ld}）`;
      if (mb.ratio >= 0.65) sc += 0.3; else if (mb.ratio <= 0.35) sc -= 0.3;
      if (mb.ld >= 30 && mb.ld > mb.lu * 2) { sc -= 0.2; txt += '｜跌停家數偏多'; }
    }
    // 寬度動能：與上一交易日的多方家數比較（來自預測日誌的歷史快照）
    const prev = getPredLog().filter(p => p.breadth != null).slice(-1)[0];
    if (prev && prev.date !== twClock().date) {
      const d = pct - prev.breadth;
      if (d >= 0.08) { sc += 0.3; txt += `｜寬度改善 +${(d * 100).toFixed(0)}pp`; }
      else if (d <= -0.08) { sc -= 0.3; txt += `｜寬度惡化 ${(d * 100).toFixed(0)}pp`; }
    }
    // 寬度背離：指數創高但參與家數萎縮＝少數權值撐盤（頂部前兆）；
    // 指數破底但下跌家數收斂＝賣壓衰竭（底部前兆）。最經典的領先訊號。
    if (prev && prev.breadth != null && _twiiSeries?.length >= 6) {
      const tw = _twiiSeries.map(b => b.close).filter(v => v > 0);
      const hi5 = Math.max(...tw.slice(-6, -1));
      const lo5 = Math.min(...tw.slice(-6, -1));
      const pxNow = tw[tw.length - 1];
      const dB = pct - prev.breadth;
      if (pxNow >= hi5 && dB <= -0.05) {
        sc -= 0.5;
        txt += '｜⚠ 寬度背離：指數創 5 日新高但參與家數萎縮 — 少數權值撐盤，追高風險';
      } else if (pxNow <= lo5 && dB >= 0.05) {
        sc += 0.5;
        txt += '｜寬度背離：指數破 5 日低但下跌家數收斂 — 賣壓衰竭跡象';
      }
    }
    add('市場寬度', sc, 0.20, txt);
  }

  // ④ 籌碼：外資現貨 + 期貨淨部位（15%）— 期貨方向部位先前完全沒進大盤評分
  {
    let sc = 0; const why = [];
    const it = outlookData.instTotal;
    if (it) {
      sc += it.foreign > 5000 ? 0.6 : it.foreign > 0 ? 0.3 : it.foreign < -5000 ? -0.6 : it.foreign < 0 ? -0.3 : 0;
      why.push(`外資現貨 ${fmtK(it.foreign)}`);
    }
    const dv = outlookData.derivs?.ftx?.net;
    if (dv != null) {
      sc += dv >= 20000 ? 0.5 : dv >= 8000 ? 0.25 : dv <= -20000 ? -0.5 : dv <= -8000 ? -0.25 : 0;
      why.push(`外資期貨淨${dv >= 0 ? '多' : '空'} ${Math.abs(dv).toLocaleString()} 口`);
    }
    if (why.length) add('法人籌碼', sc, 0.15, why.join('｜'));
  }

  // ⑤ 量能確認（10%）— 價漲有量才是真突破；無量下跌未必是崩盤
  const tv = outlookData.turnover;
  if (tv) add('大盤量能', tv.tone === 'bull' ? 0.7 : tv.tone === 'bear' ? -0.7 : 0, 0.10,
              `${(tv.amount / 1e8).toFixed(0)} 億（20日均量 ${tv.ratio.toFixed(2)} 倍）`);

  if (!comps.length) return { score: 0, confidence: 0, comps: [], coverage: 0 };
  // 成分權重自我校正：以各成分的歷史獨立命中率調整權重（0.6~1.4 倍）。
  // 長期表現差的成分自動降權 — 有預測日誌卻不回頭學習等於白記。
  const acc = componentAccuracy();
  for (const c of comps) {
    const a = acc[c.k];
    if (a && a.n >= 12) {
      const mult = Math.max(0.6, Math.min(1.4, 0.6 + (a.pct / 100) * 1.6));
      c.wBase = c.w;
      c.w = +(c.w * mult).toFixed(3);
      c.accTxt = `實績命中 ${a.pct.toFixed(0)}%（${a.n} 次）→ 權重 ×${mult.toFixed(2)}`;
    }
  }
  const wSum = comps.reduce((n, c) => n + c.w, 0);
  // 分母固定為 1（完整成分權重）：資料缺漏時分數自然縮小，不會虛張聲勢
  const score = Math.round(comps.reduce((n, c) => n + c.score * c.w, 0) / Math.max(wSum, 0.75) * 100);
  // 信心度：以權重計的方向一致性（全部同向 = 1；互相抵銷 = 0）
  const dirW = comps.reduce((n, c) => n + Math.sign(c.score) * c.w, 0);
  const absW = comps.reduce((n, c) => n + (c.score !== 0 ? c.w : 0), 0);
  const confidence = absW > 0 ? +Math.abs(dirW / absW).toFixed(2) : 0;
  // 盤性分類：趨勢盤／盤整盤／轉換中 —— 不同盤性該用不同打法。
  // 趨勢盤：順勢追突破有效；盤整盤：突破多為假、拉回進場才活；轉換中：縮手。
  // 另加波動位階：高波動要縮部位、低波動要防突然放大。
  let kind = null, kindTxt = '', vol = null;
  if (_twiiSeries?.length >= 60) {
    try {
      const t = classifyTrend(_twiiSeries);
      const adx = t?.adx ?? null, chop = t?.chop ?? null;
      if (adx != null && chop != null) {
        if (adx >= 25 && chop < 55) { kind = 'trend'; kindTxt = `趨勢盤（ADX ${adx}、Chop ${chop}）— 順勢與突破策略有效`; }
        else if (chop >= 61 || adx < 18) { kind = 'range'; kindTxt = `盤整盤（ADX ${adx}、Chop ${chop}）— 突破多為假，拉回進場才活；當沖偏向區間邊緣反向`; }
        else { kind = 'transition'; kindTxt = `轉換中（ADX ${adx}、Chop ${chop}）— 方向未定，縮小部位等表態`; }
        // 盤性遲滯：原判要連 2 個交易日相同才切換 —— 盤性天天跳動會讓策略跟著天天換，等於沒有策略
        const st = stableRegimeKind(kind);
        if (st.kind !== kind) { kindTxt = `${{ trend: '趨勢盤', range: '盤整盤', transition: '轉換中' }[st.kind]}（維持；今日原判${{ trend: '趨勢', range: '盤整', transition: '轉換' }[kind]}，需連 2 日確認才切換）`; kind = st.kind; }
      }
      const bars = _twiiSeries;
      if (bars.length >= 130 && bars[0].high != null) {
        const tr = [];
        for (let i = 1; i < bars.length; i++)
          tr.push(Math.max(bars[i].high - bars[i].low, Math.abs(bars[i].high - bars[i - 1].close), Math.abs(bars[i].low - bars[i - 1].close)) / bars[i].close);
        const atrs = [];
        for (let i = 14; i <= tr.length; i++) atrs.push(tr.slice(i - 14, i).reduce((a, b) => a + b, 0) / 14);
        const cur = atrs[atrs.length - 1];
        const hist = atrs.slice(-120).sort((a, b) => a - b);
        const pct = Math.round(hist.filter(v => v < cur).length / hist.length * 100);
        vol = { pct, level: pct >= 80 ? 'high' : pct <= 20 ? 'low' : 'normal',
                txt: pct >= 80 ? `波動位階第 ${pct} 百分位（高）— 部位縮至 3/4、停損放寬` : pct <= 20 ? `波動位階第 ${pct} 百分位（低）— 防突然放大，突破後易有大行情` : `波動位階第 ${pct} 百分位（常態）` };
      }
    } catch {}
  }
  return { score: Math.max(-100, Math.min(100, score)), confidence, comps,
           coverage: Math.round(wSum * 100), kind, kindTxt, vol };
}

function renderMarketOutlook() {
  const el = document.getElementById('market-outlook-body');
  if (!el) return;
  const { factors, instTotal } = outlookData;
  if (!factors.length) {
    el.innerHTML = '<div class="adv-loading">載入市場多空分析...</div>';
    return;
  }

  let totalPts = 0, maxPts = 0;
  const rows = factors.map(f => {
    const { pts, dir } = scoreFactor(f);
    totalPts += pts;
    maxPts += Math.abs(f.weight) * (f.type === 'vix' ? 2 : 1);
    return { f, pts, dir };
  });

  // 隔夜訊號 factor（台積電 ADR / 溢價 / EWT）— 與費半去重後計分
  const soxRow = rows.find(r => r.f.sym === '^SOX');
  const ov = scoreOvernight(outlookData.overnight, soxRow?.pts ?? null);
  if (ov) {
    totalPts += ov.pts; maxPts += 2;
    rows.push({ f: { name: '隔夜訊號(台積電ADR)', price: null, chg1: null, display: ov.display },
                pts: ov.pts, dir: ov.dir });
  }

  // 三大法人 factor
  if (instTotal !== null) {
    let pts = 0;
    if (instTotal.foreign > 5000) pts = 2;
    else if (instTotal.foreign > 0) pts = 1;
    else if (instTotal.foreign < -5000) pts = -2;
    else if (instTotal.foreign < 0) pts = -1;
    totalPts += pts; maxPts += 2;
    rows.push({
      f: { name: '外資買賣超(全市場)', price: null, chg1: null,
           display: fmtK(instTotal.foreign) },
      pts, dir: pts > 0 ? 'up' : pts < 0 ? 'dn' : 'flat',
    });
  }

  // 市場寬度 factor (from scanned stocks)
  const ready = allStocks.filter(s => s.analysis);
  if (ready.length >= 10) {
    const bullN = ready.filter(s => verdictScore(s) >= getThreshold('bull')).length;
    const bearN = ready.filter(s => verdictScore(s) <= getThreshold('bear')).length;
    const pct = bullN / ready.length;
    let pts = 0;
    if (pct > 0.5) pts = 2; else if (pct > 0.35) pts = 1;
    else if (bearN / ready.length > 0.5) pts = -2;
    else if (bearN / ready.length > 0.35) pts = -1;
    totalPts += pts; maxPts += 2;
    rows.push({
      f: { name: '市場寬度(掃描池)', price: null, chg1: null,
           display: `多${bullN} / 空${bearN} / 共${ready.length}` },
      pts, dir: pts > 0 ? 'up' : pts < 0 ? 'dn' : 'flat',
    });
  }

  // Composite verdict: normalize to -100..+100
  // 分母用「完整因子組」的理論總權重，而非只用抓到的因子 —
  // 否則只成功 3~4 項時，全部同向就會給出 ±100 的假滿分（與實際盤勢矛盾）
  // 大盤評分改由 marketRegime() 決定（大盤自身技術結構最高權重 + 期貨籌碼 +
  // 寬度動能）；上方 rows 僅保留為「因子明細」顯示用
  const reg = marketRegime();
  const norm = reg.comps.length ? reg.score
    : (() => { // 極早期（連 K 線都沒有）才退回舊式國際因子換算
        const fullMax = OUTLOOK_SYMBOLS.reduce((n, c) => n + Math.abs(c.weight) * (c.type === 'vix' ? 2 : 1), 0) + 2 + 2 + 2;
        const denom = Math.max(maxPts, fullMax * 0.75);
        return denom ? Math.round((totalPts / denom) * 100) : 0;
      })();
  const coverage = reg.comps.length ? reg.coverage
    : Math.round(maxPts / (OUTLOOK_SYMBOLS.reduce((n, c) => n + Math.abs(c.weight) * (c.type === 'vix' ? 2 : 1), 0) + 6) * 100);
  outlookData.norm = norm;
  outlookData.coverage = coverage;
  outlookData.regime = reg;
  // 成分列加入顯示（讓使用者看得到「這個分數是誰貢獻的」）
  for (const c of reg.comps)
    rows.push({ f: { name: `【${c.k}】權重 ${(c.w * 100).toFixed(0)}%`, price: null, chg1: null, display: c.txt },
                pts: c.score * c.w * 10, dir: c.score > 0.05 ? 'up' : c.score < -0.05 ? 'dn' : 'flat' });
  let vClass, vIcon, vTitle, vAction;
  if (norm >= 35)       { vClass = 'v-bull';    vIcon = '🐂'; vTitle = '偏多 BULLISH';   vAction = '順勢偏多操作，回檔找買點'; }
  else if (norm >= 15)  { vClass = 'v-bull';    vIcon = '📈'; vTitle = '中性偏多';        vAction = '可小幅偏多，嚴設停損'; }
  else if (norm <= -35) { vClass = 'v-bear';    vIcon = '🐻'; vTitle = '偏空 BEARISH';   vAction = '降低持股、避免追高，反彈減碼'; }
  else if (norm <= -15) { vClass = 'v-bear';    vIcon = '📉'; vTitle = '中性偏空';        vAction = '保守操作，現金為王'; }
  else                  { vClass = 'v-neutral'; vIcon = '⚖️'; vTitle = '中性盤整';        vAction = '區間操作，等待方向表態'; }

  // Prediction text from the strongest factors
  const sorted = [...rows].sort((a, b) => Math.abs(b.pts) - Math.abs(a.pts));
  const drivers = sorted.filter(r => r.pts !== 0).slice(0, 4)
    .map(r => `${r.f.name}${r.pts > 0 ? '偏多' : '偏空'}`).join('、');
  const twii = factors.find(f => f.sym === '^TWII');
  const sox  = factors.find(f => f.sym === '^SOX');
  const confTxt = reg.comps.length
    ? `　信心度 <strong style="color:${reg.confidence >= 0.6 ? 'var(--bull)' : reg.confidence >= 0.35 ? 'var(--yellow)' : 'var(--bear)'}">${(reg.confidence * 100).toFixed(0)}%</strong>${reg.confidence < 0.35 ? '（成分方向分歧 — 此時的方向預測不可信，宜觀望）' : ''}`
    : '';
  let predict = `綜合 ${rows.length} 項因子，市場評分 <strong>${norm > 0 ? '+' : ''}${norm}</strong>（區間 -100 ~ +100）${confTxt}`;
  if (reg.kindTxt) predict += `<br><span style="color:${reg.kind === 'trend' ? 'var(--bull)' : reg.kind === 'range' ? 'var(--yellow)' : 'var(--text3)'}">盤性：${reg.kindTxt}</span>`;
  if (reg.vol?.txt) predict += `<br><span style="color:${reg.vol.level === 'high' ? 'var(--bear)' : 'var(--text3)'}">${reg.vol.txt}</span>`;
  try { const pos = marketPositionTxt(); if (pos) predict += `<br><span style="color:var(--text3)">📍 ${pos}</span>`; } catch {}
  try { const mm = marketModelTxt(); if (mm) predict += `<br><span style="color:${!mm.usable ? 'var(--text3)' : mm.pct >= 55 ? 'var(--bull)' : mm.pct <= 45 ? 'var(--bear)' : 'var(--yellow)'}">📐 ${mm.txt}</span>${mm.why ? `<br><span style="color:var(--text3);font-size:0.72rem">　依據：${mm.why}</span>` : ''}`; } catch {}
  try { const cm = {}; for (const c of reg.comps || []) cm[c.k] = c.score; const mp = marketDirProbability(cm, reg.kind); if (mp.prob != null) predict += `<br><span style="color:${mp.abstain ? 'var(--yellow)' : mp.pct >= 58 ? 'var(--bull)' : 'var(--bear)'}">🎲 ${mp.txt}</span>`; else predict += `<br><span style="color:var(--text3)">🎲 方向機率模型：${mp.txt}</span>`; } catch {}
  predict += coverage >= 85
    ? '。'
    : `，<span style="color:var(--yellow)">資料完整度 ${coverage}%（部分來源未回應，評分僅供參考）</span>。`;
  if (drivers) predict += `主要驅動：${drivers}。`;
  if (twii?.chg5 != null) predict += ` 加權指數 5 日${twii.chg5 >= 0 ? '上漲' : '下跌'} ${Math.abs(twii.chg5).toFixed(1)}%`;
  if (sox?.chg5 != null)  predict += `，費半 5 日${sox.chg5 >= 0 ? '+' : ''}${sox.chg5.toFixed(1)}%（台股電子權值高度連動）`;
  predict += `。<strong>後市看法：${vAction}。</strong>`;

  const arrow = d => d === 'up' ? '<span style="color:var(--bull)">▲</span>' : d === 'dn' ? '<span style="color:var(--bear)">▼</span>' : '<span style="color:var(--text3)">─</span>';

  el.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
      <h3 style="font-size:0.88rem;font-weight:600;color:var(--text2);display:flex;align-items:center;gap:8px">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
        市場多空總覽
      </h3>
      <span style="font-size:0.72rem;color:var(--text3)">台股・美股・匯率・法人・寬度 綜合判斷</span>
    </div>

    <div class="verdict-box ${vClass}">
      <div class="verdict-icon">${vIcon}</div>
      <div>
        <div class="verdict-title">${vTitle}</div>
        <div class="verdict-sub">${vAction}</div>
      </div>
      <div class="verdict-score-wrap">
        <div class="verdict-score" style="color:${norm >= 15 ? 'var(--bull)' : norm <= -15 ? 'var(--bear)' : 'var(--yellow)'}">${norm > 0 ? '+' : ''}${norm}</div>
        <div class="verdict-score-lbl">綜合評分 (-100~+100)</div>
      </div>
    </div>

    <div class="factor-grid">
      ${rows.map(({ f, dir }) => `
        <div class="factor-row">
          <span class="factor-arrow">${arrow(dir)}</span>
          <span class="factor-name">${f.name}</span>
          <span class="factor-val">${f.display ?? (f.price != null ? f.price.toLocaleString(undefined, { maximumFractionDigits: 2 }) : '--')}</span>
          ${f.chg1 != null ? `<span class="factor-chg ${f.chg1 >= 0 ? 'change-up' : 'change-dn'}">${f.chg1 >= 0 ? '+' : ''}${f.chg1.toFixed(2)}%</span>` : ''}
        </div>`).join('')}
    </div>

    ${outlookData.turnover ? (() => {
      const t = outlookData.turnover;
      const c = t.tone === 'bull' ? 'var(--bull)' : t.tone === 'bear' ? 'var(--bear)' : 'var(--yellow)';
      return `<div style="margin-top:10px;padding:10px 12px;border-radius:8px;background:${c}0d;border-left:3px solid ${c};font-size:0.82rem">
        <span style="color:var(--text3);font-size:0.72rem">大盤量能 ${t.date}｜成交 ${(t.amount/1e8).toFixed(0)} 億（20日均量的 ${t.ratio.toFixed(2)} 倍）</span><br>
        <strong style="color:${c}">${t.verdict}</strong>
      </div>`;
    })() : ''}

    ${(() => {
      const dv = derivsSummary();
      if (!dv) return '';
      const c = dv.dir >= 1 ? 'var(--bull)' : dv.dir <= -1 ? 'var(--bear)' : 'var(--yellow)';
      return `<div style="margin-top:10px;padding:10px 12px;border-radius:8px;background:${c}0d;border-left:3px solid ${c};font-size:0.8rem">
        <span style="color:var(--text3);font-size:0.72rem">期貨籌碼（期交所${dv.date ? '・' + dv.date : ''}）</span><br>
        ${dv.parts.map(p => `<span style="color:${p.startsWith('⚠') ? 'var(--bear)' : 'var(--text1)'}">${p}</span>`).join('<br>')}
      </div>`;
    })()}

    <div class="outlook-text">${predict}<br>
      <span style="font-size:0.75rem;color:var(--text3)">⚠ 以上為技術面與資金面的規則化分析，僅供參考，非投資建議。</span>
    </div>`;

  // Refresh dependent widgets
  renderSentiment();
  renderEvents();
}

// ── 台股恐慌貪婪指數 ───────────────────────────────────────────────────────
// 自行計算（台股無官方恐貪 API）：VIX、大盤動能、市場寬度、外資資金流 加權合成

function computeFearGreed() {
  const { factors, instTotal } = outlookData;
  if (!factors.length) return null;

  let score = 50;
  const vix  = factors.find(f => f.type === 'vix');
  const twii = factors.find(f => f.sym === '^TWII');
  const sox  = factors.find(f => f.sym === '^SOX');

  // VIX: 12→+15, 35→-25
  if (vix) score += Math.max(-25, Math.min(15, (20 - vix.price) * 1.8));
  // TWII momentum
  if (twii) { score += Math.max(-12, Math.min(12, twii.chg5 * 3)); score += Math.max(-6, Math.min(6, twii.chg1 * 4)); }
  // SOX momentum
  if (sox) score += Math.max(-8, Math.min(8, sox.chg5 * 2));
  // Foreign flow
  if (instTotal) score += instTotal.foreign > 0 ? Math.min(10, instTotal.foreign / 2000) : Math.max(-10, instTotal.foreign / 2000);
  // Breadth
  const ready = allStocks.filter(s => s.analysis);
  if (ready.length >= 10) {
    const bullPct = ready.filter(s => verdictScore(s) >= getThreshold('bull')).length / ready.length;
    score += (bullPct - 0.3) * 40;
  }

  return Math.max(0, Math.min(100, Math.round(score)));
}

function fgLabel(v) {
  if (v >= 75) return { txt: '極度貪婪', color: 'var(--bull)' };
  if (v >= 60) return { txt: '貪婪', color: '#86efac' };
  if (v >= 40) return { txt: '中性', color: 'var(--neutral)' };
  if (v >= 25) return { txt: '恐慌', color: '#fca5a5' };
  return { txt: '極度恐慌', color: 'var(--bear)' };
}

function renderSentiment() {
  const el = document.getElementById('sentiment-body');
  if (!el) return;
  const fg = computeFearGreed();
  if (fg === null) { el.innerHTML = '<div class="adv-loading">計算台股恐貪指數...</div>'; return; }
  const lbl = fgLabel(fg);

  // 今日 / 本週 AI 偏向
  const twii = outlookData.factors.find(f => f.sym === '^TWII');
  const biasOf = chg => chg > 0.4 ? { txt: '偏多 📈', c: 'var(--bull)' } : chg < -0.4 ? { txt: '偏空 📉', c: 'var(--bear)' } : { txt: '中性 ⚖️', c: 'var(--yellow)' };
  const today = twii ? biasOf(twii.chg1) : { txt: '--', c: 'var(--text3)' };
  const week  = twii ? biasOf(twii.chg5) : { txt: '--', c: 'var(--text3)' };

  el.innerHTML = `
    <h3 style="font-size:0.88rem;font-weight:600;color:var(--text2);margin-bottom:4px">台股恐慌貪婪指數</h3>
    <span style="font-size:0.7rem;color:var(--text3)">VIX・大盤動能・市場寬度・外資資金流 合成</span>
    <div class="fg-gauge-wrap">
      <div>
        <div class="fg-value" style="color:${lbl.color}">${fg}</div>
        <div class="fg-label" style="color:${lbl.color}">${lbl.txt}</div>
      </div>
      <div style="flex:1">
        <div class="fg-bar-track"><div class="fg-bar-marker" style="left:${fg}%"></div></div>
        <div class="fg-scale"><span>0 極恐</span><span>25</span><span>50</span><span>75</span><span>100 極貪</span></div>
      </div>
    </div>
    <div class="bias-chips">
      <div class="bias-chip">
        <div class="bias-chip-lbl">今日 AI 走勢偏向</div>
        <div class="bias-chip-val" style="color:${today.c}">${today.txt}</div>
      </div>
      <div class="bias-chip">
        <div class="bias-chip-lbl">本週 AI 走勢偏向</div>
        <div class="bias-chip-val" style="color:${week.c}">${week.txt}</div>
      </div>
    </div>`;
}

// ── 重要財經事件倒計時 ─────────────────────────────────────────────────────

// N 個日曆日內的重大事件（含今日 day=0）— 簡報倒數與研判環境註記共用。
// 用台北日曆日差，不用時數（時數 ceil 會把今天下午的事件標成「1 天後」）
function imminentEvents(withinDays = 5) {
  const fmtTW = d => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei' }).format(d);
  const todayTW = twClock().date;
  const dirLbl = { in: '資金流入', out: '資金流出', mix: '雙向波動' };
  // 數據行事曆＋資金面季節行事曆（繳稅/農曆年/連假/外資長假…）一併倒數
  const merged = [
    ...(getUpcomingEvents() || []),
    ...(getCapitalFlowEvents() || []).map(e => ({ name: e.name, date: e.date, impact: dirLbl[e.dir] || '資金面', dir: e.dir, desc: e.desc })),
  ];
  const seen = new Set();
  return merged
    .map(e => {
      const iso = (() => { try { return fmtTW(e.date instanceof Date ? e.date : new Date(e.date)); } catch { return null; } })();
      if (!iso) return null;
      const days = Math.round((new Date(iso + 'T00:00:00Z') - new Date(todayTW + 'T00:00:00Z')) / 86400000);
      return { name: e.name, impact: e.impact, days, dir: e.dir ?? null, desc: e.desc ?? null };
    })
    .filter(e => {
      if (!e || e.days < 0 || e.days > withinDays) return false;
      if (seen.has(e.name)) return false;
      seen.add(e.name);
      return true;
    })
    .sort((a, b) => a.days - b.days);
}

function getUpcomingEvents() {
  const now = new Date();
  const events = [];

  // 每月10日：台灣上市公司營收公布截止
  const rev = new Date(now.getFullYear(), now.getMonth(), 10);
  if (rev < now) rev.setMonth(rev.getMonth() + 1);
  events.push({ name: '台灣上市櫃月營收公布截止', date: rev, impact: '個股波動' });

  // 美國 CPI（約每月 13 日公布）
  const cpi = new Date(now.getFullYear(), now.getMonth(), 13);
  if (cpi < now) cpi.setMonth(cpi.getMonth() + 1);
  events.push({ name: '美國 CPI 通膨數據', date: cpi, impact: '全球風向' });

  // FOMC 2026 會議（已知排程）
  const fomcDates = ['2026-01-28','2026-03-18','2026-04-29','2026-06-17','2026-07-29','2026-09-16','2026-10-28','2026-12-09'];
  const nextFomc = fomcDates.map(d => new Date(d + 'T14:00:00')).find(d => d > now);
  if (nextFomc) events.push({ name: 'FOMC 利率決議', date: nextFomc, impact: '重大' });

  // 台灣央行理監事會（季度，2026 約 3/6/9/12 月中下旬）
  const cbcDates = ['2026-03-19','2026-06-18','2026-09-24','2026-12-17'];
  const nextCbc = cbcDates.map(d => new Date(d)).find(d => d > now);
  if (nextCbc) events.push({ name: '台灣央行理監事會議', date: nextCbc, impact: '台股利率' });

  // 台指期結算（每月第三個週三）— 台股自身最固定的波動日，結算前後易有異常拉抬/摜壓
  const settle = (() => {
    const d = new Date(now.getFullYear(), now.getMonth(), 1);
    while (d.getDay() !== 3) d.setDate(d.getDate() + 1);
    d.setDate(d.getDate() + 14);
    if (d < now) {
      const n2 = new Date(now.getFullYear(), now.getMonth() + 1, 1);
      while (n2.getDay() !== 3) n2.setDate(n2.getDate() + 1);
      n2.setDate(n2.getDate() + 14);
      return n2;
    }
    return d;
  })();
  events.push({ name: '台指期月結算', date: settle, impact: '台股波動' });

  // 美國非農（每月第一個週五）
  const nfp = new Date(now.getFullYear(), now.getMonth(), 1);
  while (nfp.getDay() !== 5) nfp.setDate(nfp.getDate() + 1);
  if (nfp < now) {
    nfp.setMonth(nfp.getMonth() + 1); nfp.setDate(1);
    while (nfp.getDay() !== 5) nfp.setDate(nfp.getDate() + 1);
  }
  events.push({ name: '美國非農就業數據', date: nfp, impact: '全球風向' });

  return events.sort((a, b) => a.date - b.date).slice(0, 5);
}

// 事件反應追蹤：事件當天記下大盤位置，之後看第一波反應（隔日）能否延續（3 日）——
// 「突破後站穩」與「很快退回區間」代表的強弱不同；這是消息判讀原則的「反應」那一步
function trackEventReactions() {
  try {
    const log = JSON.parse(localStorage.getItem('event-react') || '[]');
    const today = twClock().date;
    const tw = _twiiSeries; if (!tw?.length) return log;
    const closes = tw.map(b => b.close), dates = tw.map(b => b.time);
    const idx = d => dates.indexOf(d);
    for (const e of imminentEvents(0)) {
      if (e.days !== 0) continue;
      if (log.some(x => x.name === e.name && x.date === today)) continue;
      const i = idx(today);
      const before = i > 0 ? closes[i - 1] : closes[closes.length - 1];
      log.push({ name: e.name, date: today, before, impact: e.impact || null });
    }
    for (const x of log) {
      if (x.d3 != null) continue;
      const i = idx(x.date); if (i < 0) continue;
      if (i + 1 < closes.length && x.d1 == null) x.d1 = +((closes[i + 1] - x.before) / x.before * 100).toFixed(2);
      if (i + 3 < closes.length) { x.d3 = +((closes[i + 3] - x.before) / x.before * 100).toFixed(2); x.sustained = x.d1 != null && Math.sign(x.d1) === Math.sign(x.d3) && Math.abs(x.d3) >= Math.abs(x.d1) * 0.5; }
    }
    localStorage.setItem('event-react', JSON.stringify(log.slice(-40)));
    return log;
  } catch { return []; }
}
function eventReactionHTML() {
  let log = []; try { log = JSON.parse(localStorage.getItem('event-react') || '[]'); } catch {}
  const rows = log.slice(-6).reverse();
  if (!rows.length) return '';
  return `<div style="margin-top:10px;padding:8px 10px;border-radius:8px;background:rgba(255,255,255,0.02);font-size:0.72rem;color:var(--text2)">
      <div style="font-size:0.7rem;font-weight:700;color:var(--text1);margin-bottom:3px">📎 事件反應追蹤 <span style="color:var(--text3);font-weight:400">事件前記位置 → 隔日第一波 → 3 日後是否延續</span></div>
      ${rows.map(x => `<div style="padding:2px 0;border-bottom:1px solid rgba(255,255,255,0.04)"><span style="font-family:var(--mono);color:var(--text3)">${x.date.slice(5)}</span> ${x.name}：第一波 ${x.d1 != null ? `<b style="color:${x.d1 >= 0 ? 'var(--bull)' : 'var(--bear)'}">${x.d1 >= 0 ? '+' : ''}${x.d1}%</b>` : '等隔日'}，3 日 ${x.d3 != null ? `<b style="color:${x.d3 >= 0 ? 'var(--bull)' : 'var(--bear)'}">${x.d3 >= 0 ? '+' : ''}${x.d3}%</b> → ${x.sustained ? '✅ 延續' : '↩ 退回／反轉'}` : '等 3 日'}</div>`).join('')}
    </div>`;
}

function renderEvents() {
  const el = document.getElementById('events-body');
  if (!el) return;
  const events = getUpcomingEvents();
  const now = new Date();
  try { trackEventReactions(); } catch {}

  // AI 預測：以當前綜合多空評分作為事件前偏向
  const twii = outlookData.factors?.find(f => f.sym === '^TWII');
  const bias = twii && twii.chg5 > 0.5 ? { txt: '預測偏多', bg: 'rgba(34,197,94,0.12)', c: 'var(--bull)' }
             : twii && twii.chg5 < -0.5 ? { txt: '預測偏空', bg: 'rgba(239,68,68,0.12)', c: 'var(--bear)' }
             : { txt: '預測中性', bg: 'rgba(245,158,11,0.1)', c: 'var(--yellow)' };

  el.innerHTML = `
    <h3 style="font-size:0.88rem;font-weight:600;color:var(--text2);margin-bottom:4px">重要財經事件倒計時</h3>
    <span style="font-size:0.7rem;color:var(--text3)">AI 依當前市場動能給出事件前偏向預測</span>
    <div style="margin-top:10px">
      ${events.map(e => {
        const days = Math.ceil((e.date - now) / 86400000);
        const dateStr = `${e.date.getMonth()+1}/${e.date.getDate()}`;
        return `<div class="event-row">
          <div class="event-countdown">${days <= 0 ? '今日' : days + '天'}</div>
          <div>
            <div class="event-name">${e.name}</div>
            <div class="event-date">${dateStr} · 影響：${e.impact}</div>
          </div>
          <span class="event-predict" style="background:${bias.bg};color:${bias.c}">${bias.txt}</span>
        </div>`;
      }).join('')}
    </div>
    <div style="font-size:0.66rem;color:var(--text3);margin-top:6px">數據公布後看第一波反應能否延續：突破後站穩與很快退回區間代表的強弱不同；公布前先記下價格區間</div>
    ${eventReactionHTML()}`;
}

// ── 交易日誌 + 止損學習系統 ────────────────────────────────────────────────



// ── 匯入 / 匯出 ────────────────────────────────────────────────────────────








// ── AI 自動交易系統（待進場 → 回踩成交 → 持倉 → 自動止損/停利） ─────────────


// ── SQ 訊號品質評分（台股 12 因子，等級 SS≥11 / S≥9 / A≥6 / B≥4 / C≥2 / D<2）──
// 未達 A 級（6分）不建單；掛單期間每次掃描重評，跌破 B 級自動取消
function computeSQ(s) {
  const a = s.analysis;
  if (!a) return { sq: 0, grade: 'D', gradeLabel: '無數據', factors: [] };
  let sq = 0;
  const factors = [];
  const volR = a.volMA ? a.lastVol / a.volMA : 1;

  // ① EMA 均線結構
  if (a.ema20 > a.ema50 && a.price > a.ema20) { sq += 2; factors.push('✅ EMA 多頭排列且站上 EMA20 +2'); }
  else if (a.price > a.ema20) { sq += 1; factors.push('✅ 站上 EMA20 +1'); }
  else { sq -= 1; factors.push('❌ 均線結構偏弱 -1'); }
  // ② 長線結構 EMA200
  if (a.ema200 && a.price > a.ema200) { sq += 1; factors.push('✅ EMA200 上方（長多結構）+1'); }
  else if (a.ema200 && a.price < a.ema200) { sq -= 1; factors.push('❌ EMA200 下方 -1'); }
  // ③ RSI 健康多頭區
  if (a.rsi != null && a.rsi >= 50 && a.rsi < 68) { sq += 1; factors.push(`✅ RSI ${a.rsi.toFixed(0)} 健康多頭區 +1`); }
  else if (a.rsi != null && a.rsi >= 72) { sq -= 1; factors.push(`❌ RSI ${a.rsi.toFixed(0)} 過熱 -1`); }
  // ④ MACD
  if (a.macd?.macd > a.macd?.signal && a.macd?.hist > 0) { sq += 1; factors.push('✅ MACD 金叉且柱體擴張 +1'); }
  else if (a.macd?.macd < a.macd?.signal) { sq -= 1; factors.push('❌ MACD 死叉 -1'); }
  // ⑤ ADX 趨勢強度
  if (a.adx >= 30) { sq += 1; factors.push(`✅ ADX ${a.adx.toFixed(0)} 趨勢強勁 +1`); }
  else if (a.adx != null && a.adx < 20) { sq -= 1; factors.push(`❌ ADX ${a.adx.toFixed(0)} 過弱 -1`); }
  // ⑥ 量能（溫和放量最佳，爆量或萎縮扣分）
  if (volR >= 1.3 && volR <= 3) { sq += 1; factors.push(`✅ 溫和放量 ${volR.toFixed(1)}x +1`); }
  else if (volR < 0.6) { sq -= 1; factors.push(`❌ 量能萎縮 ${volR.toFixed(1)}x -1`); }
  // ⑦ 綜合評分強度
  if (a.score >= 80) { sq += 2; factors.push(`✅ 綜合評分 ${a.score} 極強 +2`); }
  else if (a.score >= 72) { sq += 1; factors.push(`✅ 綜合評分 ${a.score} +1`); }
  // ⑧ 大盤環境
  const norm = outlookData.norm ?? 0;
  if (norm >= 15) { sq += 1; factors.push(`✅ 大盤偏多（${Math.round(norm)}）+1`); }
  else if (norm <= -15) { sq -= 2; factors.push(`❌ 大盤偏空（${Math.round(norm)}）-2`); }
  // ⑨ 法人籌碼（loadInstitutionalOverview 附掛的外資買賣超）
  if (s.foreign != null) {
    if (s.foreign > 1000) { sq += 1; factors.push(`✅ 外資買超 ${s.foreign.toLocaleString()} 張 +1`); }
    else if (s.foreign < -1000) { sq -= 1; factors.push(`❌ 外資賣超 ${Math.abs(s.foreign).toLocaleString()} 張 -1`); }
  }
  // ⑩ 布林位置（中軌與上軌之間 = 多頭有序推進）
  if (a.boll && a.price > a.boll.middle && a.price < a.boll.upper) { sq += 1; factors.push('✅ 布林中上軌區間推進 +1'); }
  // ⑪ 20 日動能
  const closes = s.ohlcv.map(d => d.close);
  if (closes.length >= 21) {
    const ret20 = (a.price - closes[closes.length - 21]) / closes[closes.length - 21] * 100;
    if (ret20 > 5) { sq += 1; factors.push(`✅ 20日動能 +${ret20.toFixed(1)}% +1`); }
    else if (ret20 < -5) { sq -= 1; factors.push(`❌ 20日動能 ${ret20.toFixed(1)}% -1`); }
  }
  // ⑫ 突破結構（貼近 20 日高點）
  const hi20 = Math.max(...s.ohlcv.slice(-20).map(d => d.high));
  if (a.price >= hi20 * 0.99) { sq += 1; factors.push('✅ 貼近 20 日高點（突破結構）+1'); }

  sq = Math.max(0, sq);
  const grade = sq >= 11 ? 'SS' : sq >= 9 ? 'S' : sq >= 6 ? 'A' : sq >= 4 ? 'B' : sq >= 2 ? 'C' : 'D';
  const gradeLabel = { SS: '完美訊號', S: '頂級訊號', A: '優質訊號', B: '良好訊號', C: '一般訊號', D: '訊號偏弱' }[grade];
  return { sq, grade, gradeLabel, factors };
}

function sqGradeColor(grade) {
  return { SS: '#ff6ef7', S: '#f0c040', A: '#22c55e', B: '#60a5fa', C: '#f59e0b', D: '#ef4444' }[grade] || '#9ca3af';
}












// 某年某月的第三個星期五（富時/ETF 成分股調整生效日）
function thirdFriday(y, m) {
  const d = new Date(y, m, 1);
  // 先找到當月第一個週五，再加兩週
  d.setDate(1 + ((5 - d.getDay() + 7) % 7) + 14);
  return d;
}

function getCapitalFlowEvents() {
  const now = new Date();
  const horizon = 183 * 86400000;
  const out = [];
  const push = (d, name, dir, desc) => {
    const diff = d - now;
    if (diff > -86400000 && diff <= horizon) out.push({ date: d, name, dir, desc });
  };
  // 農曆春節（查表 — 農曆無法用公式算；表外年份誠實跳過該項）
  const CNY = { 2026: '2026-02-17', 2027: '2027-02-06', 2028: '2028-01-26' };
  // 台灣主要連假首日（清明/端午/中秋/國慶；端午中秋依農曆，逐年查表）
  const TW_HOLIDAYS = {
    2026: [['2026-04-03', '清明連假'], ['2026-06-19', '端午連假'], ['2026-09-25', '中秋連假'], ['2026-10-09', '國慶連假']],
    2027: [['2027-04-03', '清明連假'], ['2027-06-09', '端午連假'], ['2027-09-15', '中秋連假'], ['2027-10-09', '國慶連假']],
  };
  for (const y of [now.getFullYear(), now.getFullYear() + 1]) {
    push(new Date(y, 0, 10), '年終獎金＋外資年初回補行情', 'in', '散戶資金回流、外資年度預算重啟布局，1 月常見淨流入');
    push(new Date(y, 4, 1),  '綜所稅繳稅賣壓（5月）', 'out', '繳稅資金抽離市場＋Sell in May 全球資金季節性同步，量能轉弱');
    push(new Date(y, 6, 1),  '除權息旺季（7-8月）', 'in', '現金股利逾兆元回流市場，高股息與權值股受惠');
    push(new Date(y, 11, 15), '外資年終長假效應（12月中旬起）', 'out', '外資交易員休假、量縮，年底常見獲利了結與投組調整');
    for (const m of [1, 4, 7, 10]) push(new Date(y, m, 28), 'MSCI 季度調整生效', 'mix', '外資被動資金調整台股權重，尾盤爆量');
    for (const m of [2, 5, 8, 11]) push(thirdFriday(y, m), '富時/ETF 成分股調整', 'mix', '0050 等被動基金換股，成分股進出現大量');
    for (const m of [2, 5, 8, 11]) push(new Date(y, m + 1, 0), '投信季底作帳', 'in', '投信拉抬持股淨值，集中買超中小型股');
    for (const m of [0, 3, 6, 9]) push(new Date(y, m, 15), '台積電法說會', 'mix', '電子權值風向球，半導體族群波動加大');
    // 美國感恩節（11 月第四個週四）：外資休假、國際量縮
    const tg = new Date(y, 10, 1);
    while (tg.getDay() !== 4) tg.setDate(tg.getDate() + 1);
    tg.setDate(tg.getDate() + 21);
    push(tg, '美國感恩節連假（外資量縮）', 'mix', '外資休假、國際市場量縮，台股易窄幅盤整');
    // 農曆年：年前現金需求賣壓 → 年後紅包行情
    if (CNY[y]) {
      const cny = new Date(CNY[y] + 'T00:00:00');
      push(new Date(cny.getTime() - 10 * 86400000), '農曆年前資金需求（春節前約兩週）', 'out', '年前現金需求＋長假風險趨避，外資與散戶同步降風險；台股休市期間國際變化無法反應');
      push(new Date(cny.getTime() + 6 * 86400000), '春節開紅盤行情', 'in', '長假資金回流，歷史上開紅盤週上漲機率偏高');
    }
    // 台灣連假：假前降風險（休市期間國際風險無法即時反應）
    for (const [d, name] of (TW_HOLIDAYS[y] || []))
      push(new Date(d + 'T00:00:00'), `${name}前風險調整`, 'mix', '連假休市期間國際變化無法反應，假前外資常先降風險、量縮');
  }
  return out.sort((a, b) => a.date - b.date).slice(0, 10);
}

function renderCapitalFlow() {
  const el = document.getElementById('capital-flow-body');
  if (!el) return;
  const events = getCapitalFlowEvents();
  const now = new Date();
  const dirTag = d => d === 'in'
    ? '<span class="event-predict" style="background:rgba(34,197,94,0.12);color:var(--bull)">資金流入</span>'
    : d === 'out'
    ? '<span class="event-predict" style="background:rgba(239,68,68,0.12);color:var(--bear)">資金流出</span>'
    : '<span class="event-predict" style="background:rgba(245,158,11,0.1);color:var(--yellow)">雙向波動</span>';

  el.innerHTML = `
    <h3 style="font-size:0.88rem;font-weight:600;color:var(--text2);margin-bottom:4px">台股資金流動事件</h3>
    <span style="font-size:0.7rem;color:var(--text3)">未來六個月內影響台股資金動能的關鍵日程</span>
    <div style="margin-top:10px">
      ${events.map(e => {
        const days = Math.max(0, Math.ceil((e.date - now) / 86400000));
        return `<div class="event-row">
          <div class="event-countdown">${days === 0 ? '本週' : days + '天'}</div>
          <div style="min-width:0">
            <div class="event-name">${e.name}</div>
            <div class="event-date">${e.date.getMonth()+1}/${e.date.getDate()} · ${e.desc}</div>
          </div>
          ${dirTag(e.dir)}
        </div>`;
      }).join('')}
    </div>`;
}

// ── 策略報表（月度 / 年度） ────────────────────────────────────────────────

let reportPeriod = 'month';



// ── Institutional Overview (全市場三大法人) ────────────────────────────────

async function loadInstitutionalOverview() {
  const el = document.getElementById('institutional-body');
  const rows = await fetchT86All();
  if (!rows || !rows.length) {
    if (el) el.innerHTML = '<p style="color:var(--text3);font-size:0.85rem">三大法人資料暫時無法取得（非交易日或 TWSE API 未更新）</p>';
    return;
  }

  // Sum market-wide totals (張) — 欄位以名稱定位，避免索引錯位
  let foreign = 0, investment = 0, dealer = 0, total = 0;
  const idx = t86ColIdx();
  const parsed = rows.map(r => parseT86Row(r, idx)).filter(p => isRealStockId(p.id));
  parsed.forEach(p => { foreign += p.foreign; investment += p.investment; dealer += p.dealer; total += p.total; });

  // 把個股法人買賣超附加到 allStocks（供機會實驗室「主力吸貨」偵測用）
  const instMap = {};
  parsed.forEach(p => { if (p.id) instMap[p.id] = p; });
  allStocks.forEach(s => {
    const m = instMap[s.id];
    if (m) { s.foreign = m.foreign; s.investment = m.investment; s.dealer = m.dealer; s.instTotal = m.total; }
  });

  // 逐日累積個股法人真實歷史（個股頁 5 日籌碼趨勢用真實數據取代模擬）
  try {
    const hist = JSON.parse(localStorage.getItem('inst-hist') || '{}');
    const dataDate = localStorage.getItem('t86-last-date') || twClock().date;
    allStocks.forEach(s => {
      const m = instMap[s.id];
      if (!m) return;
      const arr = hist[s.id] = hist[s.id] || [];
      if (!arr.some(r => r.d === dataDate))
        arr.push({ d: dataDate, f: m.foreign, i: m.investment, dl: m.dealer, p: s.analysis?.price ?? null });
      else {
        const rec = arr.find(r => r.d === dataDate);
        if (rec && rec.p == null && s.analysis?.price) rec.p = s.analysis.price;
      }
      arr.sort((a, b) => a.d.localeCompare(b.d));
      if (arr.length > 20) hist[s.id] = arr.slice(-20);
    });
    localStorage.setItem('inst-hist', JSON.stringify(hist));
    instMarkDay(dataDate);   // 這一天的全市場法人資料已完整記錄
  } catch {}

  outlookData.instTotal = { foreign, investment, dealer, total };
  renderMarketOutlook();

  const topBuy  = [...parsed].sort((a, b) => b.foreign - a.foreign).slice(0, 5);
  const topSell = [...parsed].sort((a, b) => a.foreign - b.foreign).slice(0, 5);

  const fmtInst = v => {
    const cls = v > 0 ? 'inst-bull' : v < 0 ? 'inst-bear' : 'inst-neutral';
    return `<span class="${cls}">${v > 0 ? '+' : ''}${v.toLocaleString()} 張</span>`;
  };

  if (el) el.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
      <h3 style="font-size:0.88rem;font-weight:600;color:var(--text2)">三大法人全市場買賣超</h3>
      <span style="font-size:0.72rem;color:var(--text3)">單位：張</span>
    </div>
    <div class="inst-grid">
      <div class="inst-card"><div class="inst-card-lbl">外資</div><div class="inst-card-val">${fmtInst(foreign)}</div></div>
      <div class="inst-card"><div class="inst-card-lbl">投信</div><div class="inst-card-val">${fmtInst(investment)}</div></div>
      <div class="inst-card"><div class="inst-card-lbl">自營商</div><div class="inst-card-val">${fmtInst(dealer)}</div></div>
    </div>
    <div class="inst-top-row">
      <div class="inst-top-list">
        <div class="inst-top-ttl">🟢 外資買超 Top 5</div>
        ${topBuy.map(p => `<div class="inst-top-item" onclick="openStock('${p.id}')"><span>${p.id} ${p.name}</span>${fmtInst(p.foreign)}</div>`).join('')}
      </div>
      <div class="inst-top-list">
        <div class="inst-top-ttl">🔴 外資賣超 Top 5</div>
        ${topSell.map(p => `<div class="inst-top-item" onclick="openStock('${p.id}')"><span>${p.id} ${p.name}</span>${fmtInst(p.foreign)}</div>`).join('')}
      </div>
    </div>`;
}

// ── Market Index ───────────────────────────────────────────────────────────

function renderMarketIndex(data) {
  if (!data || data.length < 2) {
    document.getElementById('market-index-body').innerHTML = '<p style="color:var(--text3);font-size:0.85rem">大盤指數暫時無法載入</p>';
    return;
  }
  const last = data[data.length - 1];
  const prev = data[data.length - 2];
  const chg  = last.close - prev.close;
  const chgPct = (chg / prev.close * 100);
  const isUp = chg >= 0;
  const color = isUp ? 'var(--bull)' : 'var(--bear)';

  document.getElementById('market-index-body').innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
      <h3 style="font-size:0.88rem;font-weight:600;color:var(--text2);display:flex;align-items:center;gap:8px">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 7 13.5 15.5 8.5 10.5 1 18"/></svg>
        大盤指數
      </h3>
      <span style="font-size:0.75rem;color:var(--text3)">${last.time}</span>
    </div>
    <div class="index-row">
      <div class="index-card">
        <div class="index-card-lbl">加權指數 TWII</div>
        <div class="index-card-val" style="color:${color}">${last.close.toLocaleString()}</div>
        <div class="index-card-chg" style="color:${color}">${isUp ? '▲' : '▼'} ${Math.abs(chg).toFixed(2)} (${chgPct > 0 ? '+' : ''}${chgPct.toFixed(2)}%)</div>
      </div>
      <div class="index-card">
        <div class="index-card-lbl">今日開盤</div>
        <div class="index-card-val">${last.open?.toLocaleString() ?? '--'}</div>
      </div>
      <div class="index-card">
        <div class="index-card-lbl">今日最高</div>
        <div class="index-card-val" style="color:var(--bull)">${last.high?.toLocaleString() ?? '--'}</div>
      </div>
      <div class="index-card">
        <div class="index-card-lbl">今日最低</div>
        <div class="index-card-val" style="color:var(--bear)">${last.low?.toLocaleString() ?? '--'}</div>
      </div>
    </div>`;
}



// ── 即時價流入完整分析 ─────────────────────────────────────────────────────
// 先前只更新 analysis.price，指標（RSI/MACD/EMA/ADX/趨勢/型態）與研判評分
// 仍停在掃描當下 —— 價格是即時的，結論卻是舊的。
// 這裡以更新後的 K 棒重算整份分析，研判快取因物件更換而自動失效。
function recomputeAnalysis(s) {
  if (!s?.ohlcv || s.ohlcv.length < 20) return false;
  try {
    const prev = s.analysis;
    const next = calculateScore(s.ohlcv);
    // 重算結果不完整就保留原分析 —— 寧可指標稍舊，也不能讓整份分析消失
    if (!next || next.price == null) return false;
    s.analysis = next;
    s.reversal = detectReversal(s.ohlcv, next);
    bumpDataVer();
    if (!next.prevClose && prev?.prevClose) next.prevClose = prev.prevClose;
    s._anaPrice = next.price;                   // 記錄重算當下的價格，供漲跌幅門檻判斷
    const prevStance = s._verdict?.stance, prevDir = s._verdict?.dir;
    delete s._verdict;                          // 研判必須跟著重算
    // 即時價帶動研判翻轉（多↔空）時記一筆流水帳 —— 盤中最需要被看見的變化
    if (prevStance) {
      const v = getVerdict(s);
      if (v && v.stance !== prevStance && Math.sign(v.dir) !== Math.sign(prevDir) && Math.sign(v.dir) !== 0)
        logSignal('flip', `${s.name}（${s.id}）研判由「${prevStance}」轉為「${v.stance}」`,
          `現價 ${next.price}｜綜合 ${v.score}`, { id: s.id, dir: Math.sign(v.dir), dedupKey: `${s.id}|${v.stance}` });
    }
    return true;
  } catch (e) { console.warn(`重算分析失敗 ${s.id}:`, e); return false; }
}

// 決定哪些股票需要重算：正在檢視的、持倉、追蹤中的訊號一定重算；
// 其餘只在價格較上次重算變動 >=0.2% 時才重算（避免每 15 秒空轉 100 檔）
function pickRecomputeTargets(updated, cap = 40) {
  const must = new Set([currentStockId,
    ...getHoldings().map(h => h.id),
    ...getAiSignals().filter(t => t.status === 'open' || t.status === 'pending').map(t => t.id)].filter(Boolean));
  const moved = [];
  for (const s of updated) {
    if (must.has(s.id)) continue;
    const base = s._anaPrice;
    const d = base > 0 ? Math.abs(s.analysis.price - base) / base : 1;
    if (d >= 0.002) moved.push({ s, d });
  }
  moved.sort((a, b) => b.d - a.d);
  return [...updated.filter(s => must.has(s.id)), ...moved.slice(0, Math.max(0, cap - must.size)).map(x => x.s)];
}

// ── 資料新鮮度：日 K 落後幾個交易日 ────────────────────────────────────────
// 為什麼需要：當月 STOCK_DAY 請求失敗時，過去月份仍有 7 天快取，
// 於是資料停在上個月底卻「有資料」，既不會被重試、也照樣拿去算分數與給建議。
function tradingDaysBetween(fromISO, toISO) {
  if (!fromISO || !toISO || fromISO >= toISO) return 0;
  let n = 0;
  const d = new Date(`${fromISO}T00:00:00Z`), end = new Date(`${toISO}T00:00:00Z`);
  while (d < end) {
    d.setUTCDate(d.getUTCDate() + 1);
    const w = d.getUTCDay();
    if (w !== 0 && w !== 6) n++;
  }
  return n;
}

function dataAgeDays(s) {
  if (!s?.ohlcv?.length) return null;
  const last = String(s.ohlcv[s.ohlcv.length - 1].time).slice(0, 10);
  return tradingDaysBetween(last, twClock().date);
}

// 資料落後 3 個交易日以上即視為過期：分數與建議都不該再採信
const STALE_LIMIT = 3;
function isStaleData(s) { const n = dataAgeDays(s); return n != null && n >= STALE_LIMIT; }

// ── 權威研判：全站唯一結論來源 ─────────────────────────────────────────────
// 過去有三套獨立評分並存 —— 排名頁用 calculateScore（純技術）、交易員視角與
// AI 研判用 buildManagerAnalysis（證據加權，含籌碼／基本面／趨勢引擎／新聞）、
// 推薦交易用 scoreStockDimensions（五維度）。同一檔股票因此會在不同頁面得到
// 相反結論。現在一律以 buildManagerAnalysis 為準，排名分數由其淨方向換算，
// 五維度僅用於「推薦與否」的額外門檻，不再影響方向判定。
function getVerdict(s) {
  if (!s?.analysis) return null;
  // 資料過期就不該再給方向與分數 —— 用三週前的 K 線算出「強勢多頭」會誤導決策
  if (s._staleDays >= STALE_LIMIT)
    return { score: 50, signal: '資料過期', dir: 0, stance: '資料過期',
             stanceColor: 'var(--yellow)', agr: 0, conf: 0, m: null, stale: s._staleDays };
  if (s._verdict && s._verdictOf === s.analysis) return s._verdict;
  // 再入防護：研判的任何輸入若不慎回頭呼叫本函式，退回技術分而非無限遞迴
  if (s._verdictBusy) return { score: s.analysis.score, signal: s.analysis.signal, dir: 0,
                               stance: s.analysis.signal, agr: 0, conf: 0, m: null };
  s._verdictBusy = true;
  let m = null;
  try { m = buildManagerAnalysis(s); } finally { s._verdictBusy = false; }
  if (!m) return null;
  // 淨方向 → 0~100（dir 實務區間約 ±10；±6 已是極端）
  const score = Math.max(0, Math.min(100, Math.round(50 + m.dir * 6)));
  const bull = getThreshold('bull'), bear = getThreshold('bear');
  const signal = score >= bull + 15 ? '強勢多頭' : score >= bull ? '多頭'
               : score <= bear - 10 ? '強勢空頭' : score <= bear ? '空頭' : '中性';
  const v = { score, signal, dir: m.dir, stance: m.stance, stanceColor: m.stanceColor,
              agr: m.agr, conf: m.conf, m };
  s._verdict = v; s._verdictOf = s.analysis;
  return v;
}
// 排名／寬度等處統一取用（取不到研判時退回技術分，並標記來源）
function verdictScore(s) { return getVerdict(s)?.score ?? s.analysis?.score ?? 50; }
function verdictSignal(s) { return getVerdict(s)?.signal ?? s.analysis?.signal ?? '中性'; }

// ── 族群排名（依成交量）─────────────────────────────────────────────────────
// 先看資金流向哪個族群，再看族群內誰最強 —— 比一次攤開 100 檔更符合實際選股順序。
// 成交金額（價 × 量）比成交張數公平：低價股的張數天生較大。
let sectorOpen = null;

function sectorStats() {
  const ready = allStocks.filter(s => s.analysis && s.ohlcv?.length);
  const map = {};
  for (const s of ready) {
    const sec = s.sector || '其他';
    const g = map[sec] = map[sec] || { sector: sec, value: 0, vol: 0, n: 0, bull: 0, bear: 0, chgSum: 0, stocks: [] };
    const a = s.analysis;
    const vol = a.lastVol || 0;                    // 股
    g.value += vol * a.price;                      // 成交金額（元）
    g.vol += vol;
    g.n++;
    const sig = verdictSignal(s);
    if (sig.includes('多')) g.bull++;
    else if (sig.includes('空')) g.bear++;
    const chg = a.prevClose ? (a.price - a.prevClose) / a.prevClose * 100 : 0;
    g.chgSum += chg;
    g.stocks.push(s);
  }
  return Object.values(map)
    .map(g => ({ ...g, avgChg: g.n ? g.chgSum / g.n : 0,
                 rotation: sectorRotation(g.stocks),
                 score: g.n ? Math.round(g.stocks.reduce((x, s) => x + verdictScore(s), 0) / g.n) : 50 }))
    .sort((a, b) => b.value - a.value);
}

// 族群資金輪動：近 5 日平均報酬 −（近 20 日平均報酬 ÷ 4）＝短期是否「加速」。
// 排名快照只看得到「現在誰大」，輪動看的是「資金正往哪裡去」— 波段要買
// 加速中的族群，不是已經漲完的族群。
function sectorRotation(stocks) {
  let r5s = 0, r20s = 0, n = 0;
  for (const s of stocks) {
    const c = s.ohlcv?.map(b => b.close);
    if (!c || c.length < 21) continue;
    const p = c[c.length - 1];
    r5s += (p - c[c.length - 6]) / c[c.length - 6] * 100;
    r20s += (p - c[c.length - 21]) / c[c.length - 21] * 100;
    n++;
  }
  if (n < 2) return null;                              // 樣本太少不判
  const r5 = r5s / n, r20 = r20s / n;
  const accel = +(r5 - r20 / 4).toFixed(2);            // 近 5 日跑贏自身月線步調的幅度
  return { r5: +r5.toFixed(2), r20: +r20.toFixed(2), accel,
           state: accel >= 1.5 ? 'in' : accel <= -1.5 ? 'out' : 'flat' };
}

// ── 族群論點引擎：哪個族群現在好、為什麼、有什麼佐證 ─────────────────────
// 「AI 族群🔥流入」只是現象；論點要能回答為什麼 — 動能／量能／籌碼／
// 新聞／基本面五路證據各自具名，缺哪路就誠實少哪路，湊不齊就不喊看好。
function sectorThesis() {
  const stats = sectorStatsCached();
  const out = [];
  stats.forEach((g, idx) => {
    if (g.n < 2) return;                       // 單檔不成族群
    const ev = [];
    let pts = 0;
    // ① 資金動能（輪動加速度）
    if (g.rotation?.state === 'in') { pts += 2; ev.push(`資金動能：5 日平均 ${g.rotation.r5 >= 0 ? '+' : ''}${g.rotation.r5}%，相對自身月線步調加速（資金流入中）`); }
    else if (g.rotation?.state === 'out') { pts -= 2; ev.push(`資金動能：5 日 ${g.rotation.r5}%，資金流出中`); }
    // ② 量能地位
    if (idx < 5) { pts += 1; ev.push(`量能：成交金額全市場第 ${idx + 1} 名 — 主戰場，進出不愁流動性`); }
    // ③ 籌碼（成分股法人合計）
    const net = g.stocks.reduce((a, s) => a + ((s.foreign ?? 0) + (s.investment ?? 0)), 0);
    if (net > 500) { pts += 1; ev.push(`籌碼：成分股法人合計買超 ${net.toLocaleString()} 張`); }
    else if (net < -500) { pts -= 1; ev.push(`籌碼：成分股法人合計賣超 ${Math.abs(net).toLocaleString()} 張`); }
    // ④ 新聞佐證（近 7 日，引用實際標題）
    const ns = _newsSignals?.sectors?.[g.sector];
    if (ns && Math.abs(ns.score) >= 2) {
      pts += ns.score > 0 ? 2 : -2;
      const cite = ns.items?.length ? `，如「${typeof ns.items[0] === 'object' ? ns.items[0].h : ns.items[0]}」` : '';
      ev.push(`新聞面：近 7 日 ${ns.n} 則相關新聞偏${ns.score > 0 ? '多' : '空'}${cite}`);
    }
    // ⑤ 基本面佐證（成分股營收）
    const yoys = g.stocks.map(s => s.rev?.yoy).filter(v => v != null);
    if (yoys.length >= 2) {
      const avg = yoys.reduce((a, b) => a + b, 0) / yoys.length;
      const grow = yoys.filter(v => v >= 10).length;
      if (avg >= 10) { pts += 2; ev.push(`基本面：平均營收年增 +${avg.toFixed(0)}%（${grow}/${yoys.length} 檔雙位數成長）— 漲勢有獲利支撐`); }
      else if (avg <= -5) { pts -= 2; ev.push(`基本面：平均營收年減 ${avg.toFixed(0)}% — 缺乏獲利支撐`); }
      else ev.push(`基本面：平均營收年增 ${avg >= 0 ? '+' : ''}${avg.toFixed(0)}% — 支撐普通，漲勢偏資金行情`);
    }
    // ⑥ 內部寬度
    if (g.bull >= 2 && g.bull > g.bear * 2) { pts += 1; ev.push(`寬度：族群內 ${g.bull}/${g.n} 檔偏多 — 是族群行情不是單兵`); }
    const leader = [...g.stocks].sort((a, b) => verdictScore(b) - verdictScore(a))[0];
    out.push({ sector: g.sector, pts, ev, n: g.n,
               leader: leader ? { id: leader.id, name: leader.name, score: verdictScore(leader) } : null });
  });
  out.sort((a, b) => b.pts - a.pts);
  return out;
}

function renderSectorThesis() {
  const el = document.getElementById('sector-thesis-body');
  if (!el) return;
  const all = sectorThesis();
  if (!all.length) { el.innerHTML = '<div class="adv-loading">等待掃描完成...</div>'; return; }
  const good = all.filter(x => x.pts >= 4).slice(0, 3);
  const bad = all.filter(x => x.pts <= -2).slice(-2);
  const card = (x, tone) => `
    <div style="padding:11px 13px;border-radius:9px;background:${tone}0d;border-left:3px solid ${tone};margin-bottom:8px">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <strong style="font-size:0.86rem">${x.sector}</strong>
        <span style="font-size:0.66rem;padding:1px 8px;border-radius:9px;background:${tone}22;color:${tone};font-weight:700">論點分 ${x.pts > 0 ? '+' : ''}${x.pts}</span>
        ${x.leader ? `<span style="margin-left:auto;font-size:0.7rem;color:var(--text3)">領頭羊 <span style="cursor:pointer;color:var(--blue)" onclick="openStock('${x.leader.id}')">${x.leader.name}</span>（評分 ${x.leader.score}）</span>` : ''}
      </div>
      <div style="font-size:0.75rem;color:var(--text2);margin-top:5px;line-height:1.8">${x.ev.map(e => `・${e}`).join('<br>')}</div>
    </div>`;
  el.innerHTML =
    (good.length
      ? good.map(x => card(x, 'var(--bull)')).join('')
      : '<div style="font-size:0.78rem;color:var(--text3);margin-bottom:8px">目前沒有族群同時具備「動能＋佐證」的完整論點（論點分 ≥4）— 輪動不明朗時，個股選擇比族群押注重要。</div>') +
    (bad.length ? `<div style="font-size:0.72rem;color:var(--text3);margin:6px 0 4px">看淡（證據偏空）</div>` + bad.map(x => card(x, 'var(--bear)')).join('') : '');
}

function renderSectorRanking() {
  const el = document.getElementById('sector-body');
  if (!el) return;
  const cnt = document.getElementById('sector-count');
  const list = sectorStats();
  if (cnt) cnt.textContent = list.length;
  if (!list.length) { el.innerHTML = '<div class="adv-loading">等待掃描完成...</div>'; return; }
  const maxVal = Math.max(...list.map(g => g.value), 1);
  const fmtVal = v => v >= 1e8 ? `${(v / 1e8).toFixed(1)} 億` : `${Math.round(v / 1e4).toLocaleString()} 萬`;

  // 輪動摘要列：資金正在流入／流出哪些族群（依加速度排序）
  const withRot = list.filter(g => g.rotation);
  const inflow = withRot.filter(g => g.rotation.state === 'in').sort((a, b) => b.rotation.accel - a.rotation.accel).slice(0, 3);
  const outflow = withRot.filter(g => g.rotation.state === 'out').sort((a, b) => a.rotation.accel - b.rotation.accel).slice(0, 3);
  const rotBar = (inflow.length || outflow.length) ? `
    <div style="padding:8px 14px;border-bottom:1px solid var(--border);font-size:0.73rem;line-height:1.9">
      ${inflow.length ? `<span style="color:var(--text3)">🔥 資金流入中：</span>${inflow.map(g => `<span style="color:var(--bull);font-weight:600">${g.sector}（5日+${g.rotation.r5}%）</span>`).join('・')}` : ''}
      ${inflow.length && outflow.length ? '<br>' : ''}
      ${outflow.length ? `<span style="color:var(--text3)">🧊 資金流出中：</span>${outflow.map(g => `<span style="color:var(--bear);font-weight:600">${g.sector}（5日${g.rotation.r5}%）</span>`).join('・')}` : ''}
      <span style="display:block;font-size:0.66rem;color:var(--text3)">輪動＝近 5 日報酬相對自身月線步調的加速度；波段優先選加速中的族群</span>
    </div>` : '';

  el.innerHTML = rotBar + list.map((g, i) => {
    const pct = g.value / maxVal * 100;
    const c = g.avgChg >= 0 ? 'var(--bull)' : 'var(--bear)';
    return `
    <div style="display:flex;align-items:center;gap:12px;padding:9px 14px;border-bottom:1px solid var(--border);cursor:pointer"
         onclick="openSector('${g.sector.replace(/'/g, "\\'")}')">
      <span style="font-family:var(--mono);font-size:0.72rem;color:var(--text3);min-width:22px">${i + 1}</span>
      <div style="min-width:104px">
        <div style="font-size:0.85rem;font-weight:700">${g.sector}${g.rotation?.state === 'in' ? ' <span style="font-size:0.62rem;color:var(--bull)">🔥流入</span>' : g.rotation?.state === 'out' ? ' <span style="font-size:0.62rem;color:var(--bear)">🧊流出</span>' : ''}</div>
        <div style="font-size:0.68rem;color:var(--text3)">${g.n} 檔・多 ${g.bull} / 空 ${g.bear}</div>
      </div>
      <div style="flex:1;min-width:70px">
        <div style="height:6px;background:rgba(255,255,255,0.05);border-radius:3px;overflow:hidden">
          <div style="height:100%;width:${pct}%;background:var(--blue)"></div>
        </div>
      </div>
      <span style="font-family:var(--mono);font-size:0.76rem;min-width:74px;text-align:right">${fmtVal(g.value)}</span>
      <span style="font-family:var(--mono);font-size:0.76rem;color:${c};min-width:56px;text-align:right">${g.avgChg >= 0 ? '+' : ''}${g.avgChg.toFixed(2)}%</span>
      <span style="font-size:0.72rem;color:var(--text3);min-width:44px;text-align:right">評分 ${g.score}</span>
    </div>`;
  }).join('');
}

function openSector(sector) {
  sectorOpen = sector;
  const card = document.getElementById('sector-detail');
  const secCard = document.getElementById('sector-card');
  const body = document.getElementById('sector-detail-body');
  const title = document.getElementById('sector-detail-name');
  if (!card || !body) return;
  if (title) title.textContent = `${sector} · 依成交量排名`;
  if (secCard) secCard.style.display = 'none';
  card.style.display = '';

  const inSector = allStocks.filter(s => s.analysis && (s.sector || '其他') === sector);
  const byMkt = { twse: [], tpex: [] };
  inSector.forEach(s => { (byMkt[stockMarket(s)] || byMkt.twse).push(s); });
  const sortVol = arr => arr.sort((a, b) => (b.analysis.lastVol * b.analysis.price) - (a.analysis.lastVol * a.analysis.price));

  const block = (label, arr) => {
    if (!arr.length) return `<div style="padding:10px 14px"><div style="font-size:0.78rem;font-weight:700;color:var(--text2);margin-bottom:4px">${label}</div>
      <div style="font-size:0.76rem;color:var(--text3)">此族群無${label}標的</div></div>`;
    return `<div style="padding:10px 14px 4px">
      <div style="font-size:0.78rem;font-weight:700;color:var(--text2);margin-bottom:6px">${label}（${arr.length} 檔）</div>
      <div class="tbl-scroll"><table class="data-tbl" style="width:100%">
        <thead><tr><th>#</th><th>股票</th><th>股價</th><th>今日漲跌</th><th>成交量</th><th>成交金額</th><th>研判</th><th>評分</th></tr></thead>
        <tbody>${sortVol(arr).map((s, i) => {
          const a = s.analysis;
          const chg = a.prevClose ? (a.price - a.prevClose) / a.prevClose * 100 : null;
          const val = (a.lastVol || 0) * a.price;
          const sig = verdictSignal(s), sc = verdictScore(s);
          return `<tr onclick="openStock('${s.id}')">
            <td style="color:var(--text3)">${i + 1}</td>
            <td><div class="stock-cell"><div class="stock-cell-info">
              <span class="stock-cell-id">${s.id}</span><span class="stock-cell-name">${s.name}</span></div></div></td>
            <td class="price-mono">${a.price?.toFixed(2) ?? '--'}</td>
            <td>${chg != null ? `<span class="${chg >= 0 ? 'change-up' : 'change-dn'}">${chg >= 0 ? '+' : ''}${chg.toFixed(2)}%</span>` : '--'}</td>
            <td class="vol-cell">${fmtVol(a.lastVol)}</td>
            <td class="price-mono" style="color:var(--text2)">${val >= 1e8 ? (val / 1e8).toFixed(2) + ' 億' : Math.round(val / 1e4).toLocaleString() + ' 萬'}</td>
            <td><span class="trend-badge trend-${signalClass(sig)}">${sig}</span></td>
            <td><span class="score-val" style="color:${scoreToColor(sc)}">${sc}</span></td>
          </tr>`;
        }).join('')}</tbody>
      </table></div></div>`;
  };
  body.innerHTML = block('上市', byMkt.twse) + block('上櫃', byMkt.tpex);
}

function closeSectorDetail() {
  sectorOpen = null;
  const card = document.getElementById('sector-detail');
  const secCard = document.getElementById('sector-card');
  if (card) card.style.display = 'none';
  if (secCard) secCard.style.display = '';
}

// ── Ranking ────────────────────────────────────────────────────────────────

// 市場別判定：清單標記優先，其次看掃描過程記住的來源（自選股）
function stockMarket(s) {
  if (s.mkt) return s.mkt;
  try {
    if (localStorage.getItem(`mkt:${s.id}`) === 'tpex' || localStorage.getItem(`sym-suffix:${s.id}`) === 'TWO') return 'tpex';
    if (localStorage.getItem(`mkt:${s.id}`) === 'twse') return 'twse';
  } catch {}
  return 'twse'; // 無標記的自選股預設歸上市（興櫃無官方日 K，不支援）
}

let rankingMarket = 'all';

function renderRanking() {
  const ready = allStocks.filter(s => s.analysis);
  const q = (document.getElementById('dash-search')?.value || '').trim().toLowerCase();

  let filtered;
  if (q) {
    // 搜尋是明確意圖：不受多空/市場篩選限制，且包含尚未取得分析的標的
    filtered = allStocks.filter(s => s.id.toLowerCase().includes(q) || (s.name || '').toLowerCase().includes(q));
  } else {
    filtered = rankingFilter === 'all' ? ready
      : rankingFilter === '可進場' ? ready.filter(s => s._gate === 'A')
      : rankingFilter === '觀察' ? ready.filter(s => s._gate === 'B')
      : rankingFilter === '持倉' ? ready.filter(s => getHoldings().some(h => h.id === s.id))
      : ready.filter(s => verdictSignal(s) === rankingFilter);
    if (rankingMarket !== 'all') filtered = filtered.filter(s => stockMarket(s) === rankingMarket);
  }

  // Sort
  filtered.sort((a, b) => {
    // 尚未取得分析的排在後面（搜尋時才會出現）
    if (!a.analysis !== !b.analysis) return a.analysis ? -1 : 1;
    if (!a.analysis) return 0;
    let va, vb;
    if (rankingSort.col === 'score') { va = verdictScore(a); vb = verdictScore(b); }
    else if (rankingSort.col === 'price') { va = a.analysis.price; vb = b.analysis.price; }
    else if (rankingSort.col === 'rsi') { va = a.analysis.rsi || 0; vb = b.analysis.rsi || 0; }
    else if (rankingSort.col === 'adx') { va = a.analysis.adx || 0; vb = b.analysis.adx || 0; }
    else { va = verdictScore(a); vb = verdictScore(b); }
    return rankingSort.dir * (vb - va);
  });

  renderSectorRanking();
  try { renderSectorThesis(); } catch {}
  if (sectorOpen) openSector(sectorOpen);   // 掃描更新時保持已展開的族群

  // 搜尋時把結果表移到族群排名上方 —— 否則結果落在下方看不見，像是「查不到」
  const rankCard = document.getElementById('ranking-results');
  const secCard = document.getElementById('sector-card');
  const detCard = document.getElementById('sector-detail');
  if (rankCard?.parentNode && secCard && rankCard.parentNode === secCard.parentNode) {
    if (q) {
      if (rankCard.nextElementSibling !== secCard) secCard.parentNode.insertBefore(rankCard, secCard);
    } else {
      const anchor = detCard && detCard.parentNode === rankCard.parentNode ? detCard.nextElementSibling : secCard.nextElementSibling;
      if (rankCard !== anchor) rankCard.parentNode.insertBefore(rankCard, anchor);
    }
  }
  document.getElementById('ranking-subtitle').textContent = q
    ? `搜尋「${q}」· 找到 ${filtered.length} 檔（搜尋時不套用多空／市場篩選）`
    : `共 ${filtered.length} 檔 · 依評分排名（研判與交易員視角同源）`;

  let body;
  if (filtered.length) body = filtered.map((s, i) => rankingRow(s, i + 1)).join('');
  else if (q) {
    // 掃描清單內找不到 → 到全市場找，可一鍵加入掃描
    const outside = searchStocks(q, 8).filter(x => !x.inList);
    body = outside.length
      ? `<tr><td colspan="9" style="padding:12px 14px;color:var(--text3);font-size:0.8rem">掃描清單中無符合項目，以下為全市場搜尋結果：</td></tr>` +
        outside.map(x => `<tr>
          <td style="color:var(--text3)">—</td>
          <td><div class="stock-cell"><div class="stock-cell-info">
            <span class="stock-cell-id">${x.id}</span><span class="stock-cell-name">${x.name}</span></div></div></td>
          <td class="price-mono">${x.close != null ? x.close.toFixed(2) : '--'}</td>
          <td colspan="5" style="color:var(--text3);font-size:0.78rem">未在掃描清單 — 加入後下輪即有完整分析</td>
          <td><button class="btn-ghost" style="padding:3px 12px;font-size:0.72rem" onclick="event.stopPropagation();openStockAnywhere('${x.id}','${(x.name || '').replace(/'/g, "\\'")}')">＋ 加入</button></td>
        </tr>`).join('')
      : '<tr><td colspan="9" style="text-align:center;color:var(--text3);padding:24px">查無「' + q + '」— 請確認代號或中文名稱（僅支援上市櫃）</td></tr>';
  } else {
    body = '<tr><td colspan="9" style="text-align:center;color:var(--text3);padding:24px">無符合條件的股票</td></tr>';
  }
  document.getElementById('ranking-tbody').innerHTML = body;
}

// 排名表的門檻標籤：一眼看出這檔「可進場／觀察／卡在哪一道」
function gateTag(s) {
  const g = s?._gate; if (!g) return '';
  const style = g === 'A' ? 'background:rgba(34,197,94,0.16);color:var(--bull)' : g === 'B' ? 'background:rgba(245,158,11,0.14);color:var(--yellow)' : 'background:rgba(255,255,255,0.06);color:var(--text3)';
  const txt = g === 'A' ? '✅ 可進場' : g === 'B' ? '⏳ 觀察' : `✗ ${FUNNEL_LABELS[g] || g}`;
  return `<span style="font-size:0.62rem;padding:1px 6px;border-radius:7px;${style};margin-left:4px;white-space:nowrap" title="推薦門檻體檢結果">${txt}</span>`;
}
function rankingRow(s, rank) {
  const a = s.analysis;
  // 搜尋結果可能包含尚未取得分析的標的 —— 顯示載入中而不是整列崩掉
  if (!a) {
    return `<tr onclick="openStock('${s.id}')">
      <td style="color:var(--text3)">${rank}</td>
      <td><div class="stock-cell"><div class="stock-avatar">${s.id.slice(-2)}</div>
        <div class="stock-cell-info"><span class="stock-cell-id">${s.id}</span>
        <span class="stock-cell-name">${s.name || s.id}</span></div></div></td>
      <td class="price-mono">${s.official?.close != null ? s.official.close.toFixed(2) : '--'}</td>
      <td colspan="6" style="color:var(--text3);font-size:0.78rem">在掃描清單中，本輪尚未取得歷史資料（下輪自動重試）</td>
    </tr>`;
  }
  const price = a.price?.toFixed(2) ?? '--';
  const prev  = a.prevClose;
  const chg   = prev ? ((a.price - prev) / prev * 100) : null;
  const chgHtml = chg !== null
    ? `<span class="${chg >= 0 ? 'change-up' : 'change-dn'}">${chg >= 0 ? '+' : ''}${chg.toFixed(2)}%</span>`
    : '--';
  const scoreColor = scoreToColor(a.score);

  return `<tr onclick="openStock('${s.id}')">
    <td>${rank}</td>
    <td>
      <div class="stock-cell">
        <div class="stock-avatar">${s.id.slice(-2)}</div>
        <div class="stock-cell-info">
          <span class="stock-cell-id">${s.id}</span>
          <span class="stock-cell-name">${s.name}${gateTag(s)}</span>
        </div>
      </div>
    </td>
    <td class="price-mono">${price}</td>
    <td><span class="trend-badge trend-${signalClass(a.signal)}">${a.signal}</span></td>
    <td>
      <div class="score-inline">
        <div class="score-mini-bar"><div class="score-mini-fill" style="width:${a.score}%;background:${scoreColor}"></div></div>
        <span class="score-val">${a.score}</span>
      </div>
    </td>
    <td class="${rsiClass(a.rsi)}">${a.rsi?.toFixed(1) ?? '--'}</td>
    <td style="color:var(--text3)">${a.adx?.toFixed(1) ?? '--'}</td>
    <td class="vol-cell">${fmtVol(a.lastVol)}</td>
    <td>${chgHtml}</td>
  </tr>`;
}

// ── 集保股權分散：週度快照累積與趨勢 ──────────────────────────────────────
// 官方只提供最新一週，故逐週累積本機歷史（週更 → 一週開一次網頁即可，
// 不像法人買賣超需要每天開）。保留最近 12 週。
function accumulateTDCCHist(map) {
  try {
    const hist = JSON.parse(localStorage.getItem('tdcc-hist') || '{}');
    let changed = false;
    for (const [id, v] of Object.entries(map)) {
      if (!v?.d) continue;
      const arr = hist[id] = hist[id] || [];
      if (arr.some(r => r.d === v.d)) continue;
      arr.push({ d: v.d, big: v.big, mid: v.mid, retail: v.retail, holders: v.holders });
      arr.sort((a, b) => String(a.d).localeCompare(String(b.d)));
      hist[id] = arr.slice(-12);
      changed = true;
    }
    if (changed) localStorage.setItem('tdcc-hist', JSON.stringify(hist));
  } catch {}
}

// 千張大戶持股比率的週變化（需累積 ≥2 週才有結論 — 樣本不足就誠實回 null）
function tdccTrend(stockId) {
  let arr = [];
  try { arr = JSON.parse(localStorage.getItem('tdcc-hist') || '{}')[stockId] || []; } catch {}
  if (arr.length < 2) return null;
  const last = arr[arr.length - 1], prev = arr[arr.length - 2];
  const dBig = +(last.big - prev.big).toFixed(2);
  const dHolders = last.holders != null && prev.holders != null
    ? Math.round((last.holders - prev.holders) / prev.holders * 1000) / 10 : null;
  // 連續增加/減少的週數
  let streak = 0;
  const dir = dBig > 0 ? 1 : dBig < 0 ? -1 : 0;
  if (dir) {
    for (let i = arr.length - 1; i > 0; i--) {
      const d = arr[i].big - arr[i - 1].big;
      if (dir > 0 ? d > 0 : d < 0) streak++; else break;
    }
  }
  return { big: last.big, mid: last.mid, retail: last.retail, dBig, dir, streak,
           weeks: arr.length, dHolders, date: last.d };
}

// ── 外資持股比率：逐日累積與趨勢 ────────────────────────────────────────────
// 官方只給當日快照，故逐日累積本機歷史（保留 20 筆），才能看出「水位變化」。
function accumulateForeignHist(map) {
  try {
    const hist = JSON.parse(localStorage.getItem('fgn-hist') || '{}');
    const d = localStorage.getItem('t86-last-date') || twClock().date;
    let changed = false;
    for (const [id, v] of Object.entries(map)) {
      if (v?.pct == null) continue;
      const arr = hist[id] = hist[id] || [];
      if (arr.some(r => r.d === d)) continue;
      arr.push({ d, p: v.pct });
      hist[id] = arr.slice(-20);
      changed = true;
    }
    if (changed) localStorage.setItem('fgn-hist', JSON.stringify(hist));
  } catch {}
}

// 外資持股比率的變化（需 ≥2 筆才有結論；樣本不足誠實回 null）
function foreignTrend(stockId) {
  let arr = [];
  try { arr = JSON.parse(localStorage.getItem('fgn-hist') || '{}')[stockId] || []; } catch {}
  if (arr.length < 2) return null;
  const last = arr[arr.length - 1];
  const base = arr[Math.max(0, arr.length - 6)];        // 約一週前
  const d = +(last.p - base.p).toFixed(2);
  return { pct: last.p, delta: d, days: arr.length - 1 - Math.max(0, arr.length - 6), n: arr.length };
}

// 法人連續買/賣超天數（依 inst-hist 逐日累積的真實資料）
// opts.who：'fi'＝外資＋投信（預設；自營商多為權證避險，雜訊大）、'i'＝投信、'f'＝外資、'all'＝三大法人
// 依「有完整資料的市場交易日」逐日往回數；兩個資料日之間若有未知的交易日（網站沒開、尚未補齊）就停，不跨過去
function instStreak(stockId, opts = {}) {
  const who = opts.who || 'fi';
  const hist = instHistAll()[stockId] || [];
  if (hist.length < 2) return null;
  const byD = new Map(hist.map(r => [r.d, r]));
  const days = [...new Set([...instDaysAll(), ...hist.map(r => r.d)])].sort().reverse();
  const nod = new Set(instNoData());
  const val = r => !r ? 0 : who === 'i' ? (r.i || 0) : who === 'f' ? (r.f || 0) : who === 'all' ? (r.f || 0) + (r.i || 0) + (r.dl || 0) : (r.f || 0) + (r.i || 0);
  const last = val(byD.get(days[0]));
  if (!last) return null;
  const dir = last > 0 ? 1 : -1;
  let n = 0, total = 0, gapStop = false;
  for (let k = 0; k < days.length; k++) {
    if (k > 0 && weekdaysBetween(days[k], days[k - 1]).some(x => !nod.has(x))) { gapStop = true; break; }
    const v = val(byD.get(days[k]));
    if (dir > 0 ? v > 0 : v < 0) { n++; total += v; } else break;
  }
  const s = allStocks.find(x => x.id === stockId);
  return { dir, days: n, total, gapStop, who, pctCap: capPct(s, total) };
}

// ── 同業比較：產業內相對強度 ────────────────────────────────────────────────
// 先前 sector 欄位只用來顯示標籤，從未拿來比較 —— 但「同產業中誰最強」
// 才是選股的核心：整個產業都漲時個股上漲不算本事，逆勢抗跌才是。
function sectorComparison(stockId) {
  const meta = getStockList();
  const me = meta.find(m => m.id === stockId);
  if (!me?.sector) return null;
  const peers = allStocks.filter(s => {
    const m = meta.find(x => x.id === s.id);
    return m?.sector === me.sector && s.analysis && s.ohlcv?.length >= 21;
  });
  if (peers.length < 2) return null;

  const ret20 = s => {
    const c = s.ohlcv.map(d => d.close);
    return c.length >= 21 ? (c[c.length-1] - c[c.length-21]) / c[c.length-21] * 100 : 0;
  };
  // 注意：此處必須用原始技術分，不可用 getVerdict —
  // sectorComparison 是 buildManagerAnalysis 的輸入，用 verdict 會造成無限遞迴
  const rows = peers.map(s => ({
    id: s.id, name: s.name, score: s.analysis.score, ret: ret20(s),
    foreign: s.foreign ?? null,
  })).sort((a, b) => b.score - a.score);

  const rank = rows.findIndex(r => r.id === stockId) + 1;
  const avgRet = rows.reduce((n, r) => n + r.ret, 0) / rows.length;
  const avgScore = rows.reduce((n, r) => n + r.score, 0) / rows.length;
  const mine = rows.find(r => r.id === stockId);
  if (!mine) return null;
  const excess = mine.ret - avgRet;

  let txt;
  if (rank === 1) txt = `${me.sector}族群中評分最高（共 ${rows.length} 檔），為族群領頭羊`;
  else if (rank <= Math.ceil(rows.length / 3)) txt = `${me.sector}族群中排名第 ${rank}／${rows.length}，屬前段班`;
  else if (rank > rows.length * 0.66) txt = `${me.sector}族群中排名第 ${rank}／${rows.length}，落後同業`;
  else txt = `${me.sector}族群中排名第 ${rank}／${rows.length}，位居中段`;

  return {
    sector: me.sector, rank, total: rows.length, rows: rows.slice(0, 6),
    excess: +excess.toFixed(1), avgRet: +avgRet.toFixed(1), avgScore: Math.round(avgScore),
    myRet: +mine.ret.toFixed(1), txt,
    // 族群整體是否走強 —— 個股再好，逆族群趨勢也吃力
    sectorTrend: avgRet > 3 ? 'strong' : avgRet < -3 ? 'weak' : 'flat',
  };
}

// ── 法人成本估算 ────────────────────────────────────────────────────────────
// 用逐日累積的法人買賣超 × 當日收盤，估算法人的加權平均成本。
// 現價低於法人成本 = 法人套牢（有解套賣壓）；高於則法人獲利（有支撐動機）。
function institutionalCost(stockId) {
  let hist = [];
  try { hist = JSON.parse(localStorage.getItem('inst-hist') || '{}')[stockId] || []; } catch {}
  const withPrice = hist.filter(r => r.p > 0 && (r.f + r.i + r.dl) > 0);
  if (withPrice.length < 3) return null;
  let qty = 0, cost = 0;
  for (const r of withPrice) {
    const net = r.f + r.i + r.dl;
    qty += net; cost += net * r.p;
  }
  if (qty <= 0) return null;
  const avg = cost / qty;
  const s = allStocks.find(x => x.id === stockId);
  const price = s?.analysis?.price;
  if (!price) return null;
  const diff = (price - avg) / avg * 100;
  return {
    avg: +avg.toFixed(2), days: withPrice.length, qty,
    diff: +diff.toFixed(1),
    txt: diff >= 3 ? `現價高於法人估算成本 ${avg.toFixed(2)} 約 ${diff.toFixed(1)}%，法人處於獲利狀態，回檔時有護盤動機`
       : diff <= -3 ? `現價低於法人估算成本 ${avg.toFixed(2)} 約 ${Math.abs(diff).toFixed(1)}%，法人套牢中，反彈至成本區恐有解套賣壓`
       : `現價貼近法人估算成本 ${avg.toFixed(2)}，此區為多空成本交界，突破與否具指標意義`,
    dir: diff >= 3 ? 1 : diff <= -3 ? -1 : 0,
  };
}

// ── 財報口徑與逐季歷史 ───────────────────────────────────────────────────
// 官方季報彙總常是「今年累計」數字（Q3 = 1~9 月）。先前一律 ×4 年化 → 第 3 季 ROE 被放大 3 倍。
// 口徑不用猜：拿全市場「季報營收 ÷（最新月營收×3）」的中位數，接近 1 是單季、接近 Q 是累計
// （同時容許千元／元的單位差）。結果存 fin-basis，個股頁與掃描共用。
function detectFinBasis(fm, rm) {
  const qs = {};
  for (const r of Object.values(fm || {})) { const q = +r.quarter; if (q >= 1 && q <= 4) qs[q] = (qs[q] || 0) + 1; }
  const Q = +(Object.entries(qs).sort((a, b) => b[1] - a[1])[0]?.[0] || 0);
  if (!Q) return null;
  if (Q === 1) return { q: 1, cumulative: null, ratio: null, n: 0 };
  const ratios = [];
  for (const [id, r] of Object.entries(fm)) { if (+r.quarter !== Q) continue; const m = rm?.[id]; if (r.revenue > 0 && m?.rev > 0) ratios.push(r.revenue / (m.rev * 3)); }
  if (ratios.length < 20) {
    let prev = null; try { prev = JSON.parse(localStorage.getItem('fin-basis') || 'null'); } catch {}
    return prev && prev.q === Q ? prev : { q: Q, cumulative: null, ratio: null, n: ratios.length };
  }
  ratios.sort((a, b) => a - b);
  const med = ratios[Math.floor(ratios.length / 2)];
  let best = null;
  for (const scale of [1, 1000, 0.001]) for (const mult of [1, Q]) {
    const dd = Math.abs(Math.log(med) - Math.log(mult * scale));
    if (!best || dd < best.dd) best = { dd, mult };
  }
  return { q: Q, cumulative: best.mult === Q, ratio: +med.toFixed(3), n: ratios.length };
}
// 年化倍數：累計 4/Q；單季 4；口徑未知時以累計計（低估比高估安全）
function finAnnualFactor(quarter, basis) { const Q = +quarter || basis?.q || 4; return basis?.cumulative === false ? 4 : 4 / Q; }
function finBasisTxt(basis) { if (!basis || basis.q === 1) return '第一季（單季＝累計）'; return basis.cumulative === false ? '官方季報為單季數字' : basis.cumulative ? `官方季報為今年累計（1~${basis.q} 季），已換算年化` : '口徑未能確認，以累計保守換算'; }
let _finBasis = null;
async function loadFundamentalsAll() {
  const [fm, bm, rm] = await Promise.all([fetchFinancialsAll().catch(() => null), fetchBalanceSheetAll().catch(() => null), fetchRevenueAll().catch(() => null)]);
  if (!fm && !bm) return;
  const basis = fm ? detectFinBasis(fm, rm) : null;
  if (basis) { _finBasis = basis; try { localStorage.setItem('fin-basis', JSON.stringify(basis)); } catch {} }
  for (const s of allStocks) {
    const f = fm?.[s.id], b = bm?.[s.id];
    if (!f && !b) continue;
    const fin = { ...(f || {}) };
    if (b) Object.assign(fin, { assets: b.assets, liab: b.liab, equity: b.equity, bps: b.bps, debtRatio: b.debtRatio });
    // ROE 只在同一期的損益與權益才算（期別不同就不湊）
    if (fin.netInc != null && fin.equity > 0 && (!b || !f || (b.year === f.year && b.quarter === f.quarter)))
      fin.roe = +(fin.netInc / fin.equity * 100 * finAnnualFactor(fin.quarter, basis)).toFixed(1);
    s._fin = fin;
  }
  recordFinHistAll(basis);
  for (const s of allStocks) { try { s._finTrend = finTrend(s.id); } catch {} }
  bumpDataVer();
  try { renderFocusStocks(); } catch {}
}
// 逐季歷史：先前只在點開個股頁時才記，推薦流程從沒用到。現在全部掃描股都記（最多 8 季）
function recordFinHistAll(basis) {
  let hist = {}; try { hist = JSON.parse(localStorage.getItem('fin-hist') || '{}'); } catch {}
  const keep = new Set([...allStocks.map(s => s.id), ...getHoldings().map(h => h.id)]);
  for (const id of Object.keys(hist)) if (!keep.has(id)) delete hist[id];
  for (const s of allStocks) {
    const f = s._fin; if (!f?.year || !f?.quarter) continue;
    const period = `${f.year}Q${f.quarter}`;
    const rec = { period, revenue: f.revenue ?? null, gross: f.gross ?? null, netInc: f.netInc ?? null, eps: f.eps ?? null,
                  grossMargin: f.grossMargin != null ? +f.grossMargin.toFixed(2) : null, netMargin: f.netMargin != null ? +f.netMargin.toFixed(2) : null,
                  roe: f.roe ?? null, cum: basis?.q === 1 ? null : (basis?.cumulative ?? true), src: 'official' };
    const arr = hist[s.id] = hist[s.id] || [];
    const i = arr.findIndex(x => x.period === period);
    if (i >= 0) { if (arr[i].src !== 'official' || arr[i].eps !== rec.eps) arr[i] = rec; } else arr.push(rec);
    arr.sort((a, b) => a.period.localeCompare(b.period, 'en', { numeric: true }));
    hist[s.id] = arr.slice(-8);
  }
  try { localStorage.setItem('fin-hist', JSON.stringify(hist)); } catch {}
}
// 財報趨勢：今年這一期 vs 去年同一期（同口徑才比；累計對累計、單季對單季）
function finTrend(stockId) {
  let arr = []; try { arr = JSON.parse(localStorage.getItem('fin-hist') || '{}')[stockId] || []; } catch {}
  if (!arr.length) return null;
  const cur = arr[arr.length - 1];
  const m = String(cur.period).match(/^(\d+)Q(\d)$/); if (!m) return null;
  const lyP = `${+m[1] - 1}Q${m[2]}`;
  const prev = arr.find(x => x.period === lyP && (x.cum ?? null) === (cur.cum ?? null)) || arr.find(x => x.period === lyP && +m[2] === 1);
  if (!prev) return { pending: true, n: arr.length, period: cur.period };
  const out = { period: cur.period, lyPeriod: lyP, cur, prev, epsYoY: null, turnaround: false, turnLoss: false, gmDelta: null };
  if (cur.eps != null && prev.eps != null) {
    if (prev.eps > 0) out.epsYoY = +((cur.eps - prev.eps) / prev.eps * 100).toFixed(1);
    else if (cur.eps > 0) out.turnaround = true;
    if (prev.eps > 0 && cur.eps <= 0) out.turnLoss = true;
  }
  if (cur.grossMargin != null && prev.grossMargin != null) out.gmDelta = +(cur.grossMargin - prev.grossMargin).toFixed(2);
  const parts = [];
  if (out.turnaround) parts.push(`EPS 由去年同期 ${prev.eps} 轉為 ${cur.eps}（轉虧為盈）`);
  else if (out.turnLoss) parts.push(`EPS 由去年同期 ${prev.eps} 轉為 ${cur.eps}（轉盈為虧）`);
  else if (out.epsYoY != null) parts.push(`EPS ${cur.eps}，較去年同期 ${prev.eps} ${out.epsYoY >= 0 ? '+' : ''}${out.epsYoY}%`);
  if (out.gmDelta != null) parts.push(`毛利率 ${cur.grossMargin.toFixed(1)}%（${out.gmDelta >= 0 ? '+' : ''}${out.gmDelta.toFixed(1)}pp）`);
  out.txt = `${cur.period} ${parts.join('、')}${cur.cum ? '（今年累計對去年同期累計）' : ''}`;
  return out;
}
// FinMind 補齊「去年同一期」（有 token 才跑，候選股優先）：
// FinMind 給的是單季值；官方若是累計，就把去年 Q1~Q 加總成同口徑。
// 先拿 FinMind 換算出的「今年這一期」和官方數字比對，對得上才寫入（自我驗證，對不上就不用）。
async function backfillFinHistFinMind(ids, limit = 8) {
  const token = finmindToken(); if (!token) return 0;
  let hist = {}; try { hist = JSON.parse(localStorage.getItem('fin-hist') || '{}'); } catch {}
  let added = 0, tried = 0;
  for (const id of ids) {
    if (tried >= limit) break;
    const tr = (() => { try { return finTrend(id); } catch { return null; } })();
    if (!tr?.pending) continue;
    const arr = hist[id] || []; const cur = arr[arr.length - 1];
    const m = String(cur?.period || '').match(/^(\d+)Q(\d)$/); if (!m) continue;
    tried++;
    const rocY = +m[1], Q = +m[2], adY = rocY + 1911;
    const url = `https://api.finmindtrade.com/api/v4/data?dataset=TaiwanStockFinancialStatements&data_id=${encodeURIComponent(id)}&start_date=${adY - 1}-01-01&token=${encodeURIComponent(token)}`;
    let rows = null;
    try { const res = await fetchWithTimeout(url, 10000); if (res) rows = (await res.json())?.data; } catch {}
    if (!Array.isArray(rows) || !rows.length) continue;
    const by = {};   // `${year}Q${q}` → { EPS, Revenue, GrossProfit }
    for (const r of rows) {
      const d = String(r.date || ''); const mm = +d.slice(5, 7); const yy = +d.slice(0, 4);
      if (!yy || ![3, 6, 9, 12].includes(mm)) continue;
      const key = `${yy}Q${mm / 3}`;
      if (['EPS', 'Revenue', 'GrossProfit'].includes(r.type)) (by[key] = by[key] || {})[r.type] = +r.value;
    }
    const agg = (y, q, cum) => {
      const qs = cum ? Array.from({ length: q }, (_, i) => i + 1) : [q];
      const vals = qs.map(k => by[`${y}Q${k}`]); if (vals.some(v => !v)) return null;
      const sum = t => vals.every(v => v[t] != null) ? vals.reduce((a, v) => a + v[t], 0) : null;
      return { eps: sum('EPS'), revenue: sum('Revenue'), gross: sum('GrossProfit') };
    };
    const cum = cur.cum === true;
    const curFM = agg(adY, Q, cum), lyFM = agg(adY - 1, Q, cum);
    if (!lyFM || lyFM.eps == null) continue;
    // 自我驗證：今年這一期 EPS 與官方相差 ≤15%（或差距 ≤0.05 元）才採用
    const ok = curFM?.eps != null && cur.eps != null && (Math.abs(curFM.eps - cur.eps) <= Math.max(0.05, Math.abs(cur.eps) * 0.15));
    if (!ok) continue;
    const period = `${rocY - 1}Q${Q}`;
    if (arr.some(x => x.period === period)) continue;
    arr.push({ period, revenue: lyFM.revenue, gross: lyFM.gross, netInc: null, eps: +lyFM.eps.toFixed(2),
               grossMargin: lyFM.revenue > 0 && lyFM.gross != null ? +(lyFM.gross / lyFM.revenue * 100).toFixed(2) : null,
               netMargin: null, roe: null, cum: cur.cum ?? null, src: 'finmind' });
    arr.sort((a, b) => a.period.localeCompare(b.period, 'en', { numeric: true }));
    hist[id] = arr.slice(-8); added++;
    const s = allStocks.find(x => x.id === id); if (s) { try { localStorage.setItem('fin-hist', JSON.stringify(hist)); s._finTrend = finTrend(id); } catch {} }
  }
  if (added) { try { localStorage.setItem('fin-hist', JSON.stringify(hist)); } catch {} bumpDataVer(); }
  return added;
}

// ── 公司大小換算：法人張數 → 佔股本 % ─────────────────────────────────────
function capPct(s, lots) { return s?._capLots > 0 && lots != null ? +(lots / s._capLots * 100).toFixed(3) : null; }

// ── 法人逐日歷史：記錄「哪些交易日有完整資料」，補齊網站沒開的日子 ─────────────
// 先前連買天數只數網站有開的那幾天，主機關機的日子被直接跳過 → 「連 5 日」可能中間斷過。
// 解析快取：同一份字串只 JSON.parse 一次（推薦管線每檔會查好幾次，180 檔量測多花約 1 秒）
const _lsParseCache = {};
function lsJSON(key, fallback) {
  let raw = null; try { raw = localStorage.getItem(key); } catch {}
  const c = _lsParseCache[key];
  if (c && c.raw === raw) return c.val;
  let val = fallback; try { val = raw ? JSON.parse(raw) : fallback; } catch {}
  _lsParseCache[key] = { raw, val };
  return val;
}
function instHistAll() { return lsJSON('inst-hist', {}) || {}; }
function instDaysAll() {
  let days = [...(lsJSON('inst-days', []) || [])];
  if (!days.length) {   // 舊資料遷移：既有個股紀錄的日期都是當時有資料的交易日
    try {
      const h = JSON.parse(localStorage.getItem('inst-hist') || '{}'); const set = new Set();
      for (const arr of Object.values(h)) for (const r of arr || []) if (r?.d) set.add(r.d);
      days = [...set].sort().slice(-30);
      if (days.length) localStorage.setItem('inst-days', JSON.stringify(days));
    } catch {}
  }
  return days;
}
function instMarkDay(d) { const days = new Set(instDaysAll()); days.add(d); try { localStorage.setItem('inst-days', JSON.stringify([...days].sort().slice(-30))); } catch {} }
function instNoData() { return [...(lsJSON('inst-nodata', []) || [])]; }
function instMarkNoData(d) { const s = new Set(instNoData()); s.add(d); try { localStorage.setItem('inst-nodata', JSON.stringify([...s].sort().slice(-40))); } catch {} }
function weekdaysBetween(a, b) {   // a < x < b 的平日（ISO）
  const out = []; const d = new Date(a + 'T00:00:00Z'); const end = new Date(b + 'T00:00:00Z');
  for (d.setUTCDate(d.getUTCDate() + 1); d < end; d.setUTCDate(d.getUTCDate() + 1)) { const w = d.getUTCDay(); if (w !== 0 && w !== 6) out.push(d.toISOString().slice(0, 10)); }
  return out;
}
let _instBfBusy = false;
async function backfillInstHist(maxReq = 4) {
  if (_instBfBusy) return 0;
  _instBfBusy = true;
  try {
    const have = new Set(instDaysAll()), nod = new Set(instNoData());
    const cands = []; const d = new Date(twClock().date + 'T00:00:00Z');
    for (let i = 0; cands.length < 15 && i < 30; i++) { d.setUTCDate(d.getUTCDate() - 1); const w = d.getUTCDay(); if (w === 0 || w === 6) continue; cands.push(d.toISOString().slice(0, 10)); }
    const missing = cands.filter(x => !have.has(x) && !nod.has(x)).slice(0, maxReq);
    let filled = 0;
    for (const iso of missing) {
      const r = await fetchT86ByDate(iso.replace(/-/g, ''));
      if (r === null) continue;                       // 連線失敗：下次再試
      if (!r.rows.length) { instMarkNoData(iso); continue; }   // 休市
      const idx = t86ColIdx(r.fields || _t86Fields);
      let hist = {}; try { hist = JSON.parse(localStorage.getItem('inst-hist') || '{}'); } catch {}
      const byId = new Map(allStocks.map(s => [s.id, s]));
      for (const row of r.rows) {
        const p = parseT86Row(row, idx); const s = byId.get(p.id); if (!s) continue;
        const arr = hist[p.id] = hist[p.id] || [];
        if (arr.some(x => x.d === iso)) continue;
        const bar = s.ohlcv?.find(b => b.time === iso);
        arr.push({ d: iso, f: p.foreign, i: p.investment, dl: p.dealer, p: bar ? bar.close : null });
        arr.sort((a, b) => a.d.localeCompare(b.d));
        hist[p.id] = arr.slice(-20);
      }
      try { localStorage.setItem('inst-hist', JSON.stringify(hist)); } catch {}
      instMarkDay(iso); filled++;
    }
    if (filled) bumpDataVer();
    return filled;
  } finally { _instBfBusy = false; }
}

// ── 全上市本益比歷史一次補齊（BWIBBU_d：一個日期一個請求涵蓋所有上市股）──────────
// 先前要自己累積 40 個交易日才開始判斷估值位階。每輪掃描（非盤中）補 8 天，約兩週補滿半年。
function peDnum(iso) { return +String(iso).replace(/-/g, '').slice(2); }   // 2026-11-05 → 261105（省空間）
function peFetchedDays() { try { return JSON.parse(localStorage.getItem('pe-days') || '[]'); } catch { return []; } }
let _peBfBusy = false;
async function backfillPeHist(maxReq = 8, spanDays = 120) {
  if (_peBfBusy || isMarketOpenTW()) return 0;
  _peBfBusy = true;
  try {
    let h = {}; try { h = JSON.parse(localStorage.getItem('pe-hist') || '{}'); } catch {}
    const listed = allStocks.filter(s => s._fd?.pe > 0 && localStorage.getItem(`mkt:${s.id}`) !== 'tpex');
    const short = listed.filter(s => (h[s.id] || []).length < 40).length;
    if (!listed.length || short / listed.length < 0.2) return 0;   // 大多數已有足夠歷史就不補
    const done = new Set(peFetchedDays());
    const want = []; const d = new Date(twClock().date + 'T00:00:00Z');
    for (let i = 0; want.length < spanDays && i < spanDays * 2; i++) { d.setUTCDate(d.getUTCDate() - 1); const w = d.getUTCDay(); if (w === 0 || w === 6) continue; want.push(d.toISOString().slice(0, 10)); }
    const todo = want.filter(x => !done.has(x)).slice(0, maxReq);
    const ids = new Set(allStocks.map(s => s.id));
    let filled = 0;
    for (const iso of todo) {
      const m = await fetchPEByDate(iso.replace(/-/g, ''));
      if (m === null) continue;   // 連線失敗：下次再試
      const dn = peDnum(iso);
      for (const [id, pe] of Object.entries(m)) {
        if (!ids.has(id)) continue;
        const arr = (h[id] || []).map(x => Array.isArray(x) ? x : [peDnum(x.d), x.pe]);
        if (!arr.some(x => x[0] === dn)) arr.push([dn, pe]);
        arr.sort((a, b) => a[0] - b[0]);
        h[id] = arr.slice(-160);
      }
      done.add(iso); filled++;
    }
    try { localStorage.setItem('pe-hist', JSON.stringify(h)); localStorage.setItem('pe-days', JSON.stringify([...done].sort().slice(-spanDays - 10))); } catch {}
    if (filled) { allStocks.forEach(s => { s._pePct = peValuation(s.id, s._fd?.pe); }); bumpDataVer(); }
    return filled;
  } finally { _peBfBusy = false; }
}

// ── 全市場漲跌家數（官方當日行情約 1,800 檔）────────────────────────────────
// 先前大盤寬度只看自己掃描的約 180 檔（偏大型股）。全市場家數才是真正的盤面寬度。
function marketBreadthAll() {
  const m = typeof _dayAllResolved !== 'undefined' ? _dayAllResolved : null;
  if (!m) return null;
  let up = 0, down = 0, flat = 0, lu = 0, ld = 0, n = 0; const dates = {};
  for (const [id, q] of Object.entries(m)) {
    if (!/^\d{4}$/.test(id) || id.startsWith('00')) continue;
    if (q?.chg == null || !(q.close > 0)) continue;
    const prev = q.close - q.chg; if (!(prev > 0)) continue;
    n++;
    const pct = q.chg / prev * 100;
    if (q.chg > 0) up++; else if (q.chg < 0) down++; else flat++;
    if (pct >= 9.4) lu++; else if (pct <= -9.4) ld++;
    if (q.date) dates[q.date] = (dates[q.date] || 0) + 1;
  }
  if (n < 300) return null;
  if (down === 0 && up > n * 0.95) return null;   // 漲跌欄沒有正負號（格式變更）→ 不給假數字
  const date = Object.entries(dates).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
  return { up, down, flat, lu, ld, n, ratio: +(up / ((up + down) || 1)).toFixed(3), date };
}

// ── 營收動能加速度：YoY 是在改善還是惡化 ────────────────────────────────────
// 單看本月 YoY 不夠 —— 從 +30% 掉到 +10% 是減速，從 -20% 回到 -5% 是改善。
// 估值歷史分位：現在的 PE 在自己過去區間的第幾百分位
function peValuation(stockId, curPe) {
  if (!(curPe > 0)) return null;
  let arr = [];
  try { arr = JSON.parse(localStorage.getItem('pe-hist') || '{}')[stockId] || []; } catch {}
  const pes = arr.map(x => Array.isArray(x) ? x[1] : x.pe).filter(v => v > 0);
  if (pes.length < 40) return { pe: +curPe.toFixed(1), n: pes.length, insufficient: true,
    txt: `本益比 ${curPe.toFixed(1)}x（自身歷史樣本 ${pes.length} 日，不足 40 日無法判斷位階 — 系統每日累積中）` };
  const sorted = [...pes].sort((a, b) => a - b);
  const below = sorted.filter(v => v < curPe).length;
  const pct = Math.round(below / sorted.length * 100);
  const lo = sorted[Math.floor(sorted.length * 0.2)], hi = sorted[Math.floor(sorted.length * 0.8)];
  const zone = pct >= 80 ? 'high' : pct <= 20 ? 'low' : 'mid';
  return {
    pe: +curPe.toFixed(1), pct, n: pes.length, zone,
    lo: +lo.toFixed(1), hi: +hi.toFixed(1),
    txt: `本益比 ${curPe.toFixed(1)}x 位於自身 ${sorted.length} 日歷史的第 ${pct} 百分位` +
         `（常態區間 ${lo.toFixed(1)}~${hi.toFixed(1)}x）` +
         `${zone === 'high' ? ' — 估值偏貴，長抱的安全邊際較薄' : zone === 'low' ? ' — 估值相對便宜，長抱起點有利' : ''}`,
  };
}

function revenueMomentum(stockId) {
  let hist = [];
  try { hist = JSON.parse(localStorage.getItem('rev-hist') || '{}')[stockId] || []; } catch {}
  if (hist.length < 2) {
    // 官方月營收本來就附「今年累計年增率」：本月年增明顯高於累計＝加速，明顯低於＝減速
    const r = allStocks.find(x => x.id === stockId)?.rev;
    if (r?.yoy == null || r?.cumYoy == null) return null;
    const delta = r.yoy - r.cumYoy;
    const dir = delta >= 10 ? 1 : delta <= -10 ? -1 : 0;
    const txt = dir > 0 ? `本月營收年增 ${r.yoy.toFixed(1)}%，高於今年累計 ${r.cumYoy.toFixed(1)}% — 成長加速`
              : dir < 0 ? `本月營收年增 ${r.yoy.toFixed(1)}%，低於今年累計 ${r.cumYoy.toFixed(1)}% — 成長減速`
              : `本月營收年增 ${r.yoy.toFixed(1)}%，與今年累計 ${r.cumYoy.toFixed(1)}% 相近 — 動能持平`;
    return { delta: +delta.toFixed(1), cur: r.yoy, prev: r.cumYoy, months: 1, basis: 'cum', dir, txt };
  }
  const last = hist[hist.length - 1], prev = hist[hist.length - 2];
  if (last.yoy == null || prev.yoy == null) return null;
  const delta = last.yoy - prev.yoy;
  let dir, txt;
  if (delta >= 10) { dir = 1; txt = `營收年增率由 ${prev.yoy.toFixed(1)}% 加速至 ${last.yoy.toFixed(1)}%，成長動能轉強`; }
  else if (delta <= -10) { dir = -1; txt = `營收年增率由 ${prev.yoy.toFixed(1)}% 減速至 ${last.yoy.toFixed(1)}%，成長動能轉弱`; }
  else { dir = 0; txt = `營收年增率由 ${prev.yoy.toFixed(1)}% 變為 ${last.yoy.toFixed(1)}%，動能大致持平`; }
  return { delta: +delta.toFixed(1), cur: last.yoy, prev: prev.yoy, months: hist.length, dir, txt };
}

// ── 資深股票經理人研判引擎 ───────────────────────────────────────────────────
// 綜合技術、趨勢強度、動能、量能、法人籌碼、融資融券 O.I、多週期、波動、
// 相對位置，輸出一位資深操盤手的完整決策：方向、當沖適配、進出場點位、
// 持有期、長線出場價、關鍵風險。s._inst / s._oi / s._mtf 到齊時自動升級。
// ── 主力誘多／洗盤判別 ─────────────────────────────────────────────────────
// 「看起來要突破，實際可能是在出貨。」誘多與洗盤表面都是漲勢中的震盪，
// 差別在：位置（階段高點 vs 上升途中）、量價（放量不漲 vs 回檔縮量）、
// 籌碼（邊拉邊賣 vs 法人續抱）、後續（跌破關鍵位 vs 回踩守住）。
// 這裡把六個訊號各自命名計分，給出 trap／caution／washout／none 的結論。
function trapAnalysis(s) {
  const a = s?.analysis, bars = s?.ohlcv;
  if (!a || !bars || bars.length < 30) return null;
  const n = bars.length, last = bars[n - 1];
  const vols = bars.map(b => b.volume);
  const avgV = vols.slice(-21, -1).reduce((x, y) => x + y, 0) / 20 || 1;
  const trap = [], wash = [];
  const T = (k, w, txt) => trap.push({ k, w, txt }), W = (k, w, txt) => wash.push({ k, w, txt });

  // ① 位置：階段高點／前高壓力位 vs 上升途中
  const hi60 = Math.max(...bars.slice(Math.max(0, n - 61), n - 1).map(b => b.high));
  const nearHigh = last.close >= hi60 * 0.97;
  const trendUp = !!(a.trend?.phase && /up/.test(a.trend.phase));
  if (a.pctile?.zone === 'high' || nearHigh)
    T('pos', 2, `位置偏高：${a.pctile?.zone === 'high' ? '長期高位階' : ''}${a.pctile?.zone === 'high' && nearHigh ? '＋' : ''}${nearHigh ? '貼近前高／壓力位 ' + hi60.toFixed(2) : ''}`);
  else if (trendUp && a.pctile?.zone !== 'high') W('pos', 1.5, '位置在上升途中（非階段高點）');

  // ② 量價：近 3 根放量不漲／衝高回落 vs 近 5 日回檔縮量
  let noGain = 0, upperTail = 0;
  for (let i = n - 3; i < n; i++) {
    const b = bars[i], prev = bars[i - 1];
    const volR = b.volume / avgV, ret = (b.close - prev.close) / prev.close * 100;
    const rng = b.high - b.low, tail = rng > 0 ? (b.high - Math.max(b.open, b.close)) / rng : 0;
    if (volR >= 1.5 && ret < 0.5) noGain++;
    if (volR >= 1.5 && tail >= 0.4) upperTail++;
  }
  if (noGain >= 1) T('vol', 2, `放量不漲：近 3 日有 ${noGain} 天量放大 1.5 倍以上但漲幅不到 0.5%`);
  if (upperTail >= 1) T('tail', 2, `衝高回落：近 3 日有 ${upperTail} 天放量收長上影線（邊拉邊出的痕跡）`);
  const pull = [];
  for (let i = n - 5; i < n; i++) if (bars[i].close < bars[i - 1].close) pull.push(bars[i]);
  if (pull.length) {
    const pv = pull.reduce((x, b) => x + b.volume, 0) / pull.length;
    const depth = (Math.min(...pull.map(b => b.low)) / hi60 - 1) * 100;
    if (pv < avgV * 0.8 && depth > -8 && trendUp) W('vol', 2, `回檔縮量：近 5 日回檔日均量僅均量 ${(pv / avgV * 100).toFixed(0)}%（洗盤特徵，籌碼安定）`);
    else if (pv >= avgV * 1.3) T('pullvol', 1, `回檔放量：回檔日量為均量 ${(pv / avgV * 100).toFixed(0)}%，跌時有人急著出`);
  }

  // ③ 假突破：盤中站上前高、收盤站不穩
  if (a.falseBreak?.type === 'upthrust') T('fake', 2.5, `假突破（Upthrust）：${a.falseBreak.txt}`);
  else {
    let fake = false;
    // 站不穩＝盤中越過前高、收盤既跌回前高之下又收黑；健康上漲股天天創高但收盤略低於前高不算
    for (let i = n - 3; i < n; i++) { const hiPrev = Math.max(...bars.slice(Math.max(0, i - 60), i).map(b => b.high)); if (bars[i].high > hiPrev && bars[i].close < hiPrev && bars[i].close <= bars[i].open) fake = true; }
    if (fake) T('fake', 2, '盤中突破前高但收盤站不穩 — 第二天容易走弱');
  }

  // ④ 情緒過熱：連漲後再大漲／利多滿天飛＋融資追價
  let streak = 0;
  for (let i = n - 1; i > 0 && bars[i].close > bars[i - 1].close; i--) streak++;
  const lastRet = (last.close - bars[n - 2].close) / bars[n - 2].close * 100;
  if (streak >= 4 && lastRet >= 3) T('heat', 1.5, `連漲 ${streak} 天後再大漲 ${lastRet.toFixed(1)}% — 情緒過熱，先別急著追`);
  const buzz = (_newsSignals?.stocks?.[s.id]?.score ?? 0) + (s.sector ? (_newsSignals?.sectors?.[s.sector]?.score ?? 0) : 0);
  const dFin = s._oi?.dFin, volZ = last.volume / 1000;
  if (buzz >= 2 && dFin > 0 && volZ > 0 && dFin >= volZ * 0.05) T('heat2', 1.5, `利多滿天飛＋融資大增 ${dFin.toLocaleString()} 張 — 跟風盤多，主力更容易借機派發`);

  // ⑤ 籌碼：邊拉邊賣（價漲但外資賣／大戶減）vs 法人續抱
  const c5 = bars[n - 6]?.close;
  const r5 = c5 ? (last.close - c5) / c5 * 100 : 0;
  const tdDown = s._tdccTrend?.dir < 0 && Math.abs(s._tdccTrend.dBig ?? 0) >= 0.2;
  if (r5 >= 3 && ((s.foreign ?? 0) < 0 || tdDown))
    T('sell', 2, `邊拉邊賣：5 日漲 ${r5.toFixed(1)}% 但${(s.foreign ?? 0) < 0 ? `外資賣超 ${Math.abs(s.foreign).toLocaleString()} 張` : ''}${(s.foreign ?? 0) < 0 && tdDown ? '、' : ''}${tdDown ? '千張大戶減持' : ''}`);
  // 洗盤回檔本來就是負報酬 —— 判「法人續抱」不看 5 日報酬，只看回檔中法人與大戶是否仍在買
  else if ((s.foreign ?? 0) > 0 && s._tdccTrend?.dir > 0) W('hold', 1.5, '回檔中外資與大戶仍同步持有／增持，非派發');

  // ⑥ 後續：回踩守住 EMA20／訂單塊（洗盤）
  const low5 = Math.min(...bars.slice(-5).map(b => b.low));
  const sup = Math.max(a.ema20 || 0, a.ob?.support?.top || 0);
  if (trendUp && sup > 0 && low5 >= sup * 0.99) W('support', 1.5, `回踩守住 ${a.ob?.support?.top && a.ob.support.top >= (a.ema20 || 0) ? '多方訂單塊' : 'EMA20'} ${sup.toFixed(2)}（企穩後仍可能續漲）`);

  const trapScore = +trap.reduce((x, y) => x + y.w, 0).toFixed(1);
  const washScore = +wash.reduce((x, y) => x + y.w, 0).toFixed(1);
  const verdict = trapScore >= 5 && trapScore > washScore * 1.3 ? 'trap'
    : washScore >= 3 && washScore > trapScore ? 'washout'
    : trapScore >= 3 ? 'caution' : 'none';
  const txt = { trap: `🪤 誘多疑慮（${trapScore} 分）— 高點放量卻不漲動，看起來要突破、實際可能在出貨`,
                caution: `⚠ 誘多警訊（${trapScore} 分）— 尚未確認，等能否站穩關鍵位再考慮`,
                washout: `🧹 洗盤特徵（${washScore} 分）— 上升途中縮量回檔、支撐守住，較像清理浮籌`,
                none: '無明顯誘多／洗盤特徵' }[verdict];
  return { trapScore, washScore, verdict, trap, wash, txt };
}

// 證據家族上限：任何單一家族最多貢獻這麼多方向分，避免同質證據堆疊
const FAMILY_CAP = { trend: 3.0, momentum: 2.5, volume: 2.5, chips: 3.0, fund: 2.5, context: 2.0, news: 0.8, risk: 3.0 };
const FAMILY_NAME = { trend: '技術：趨勢', momentum: '技術：動能', volume: '量能', chips: '籌碼', fund: '基本面', context: '環境', news: '新聞', risk: '風險' };

// ── 證據家族的「看錯學習」──────────────────────────────────────────────────
// 每筆系統發出的交易在建檔時存下各家族的貢獻方向；結算後比對結果，
// 就知道「這次是技術面看錯、還是籌碼面看錯」。累積後長期看錯的家族自動降權。
function famSnapshot(m) {
  const o = {};
  for (const [f, v] of Object.entries(m?.fams || {})) if (Math.abs(v.contrib) >= 0.5) o[f] = +v.contrib.toFixed(2);
  return Object.keys(o).length ? o : null;
}
// outcomeSign：多單獲利 +1／虧損 -1；空單獲利 -1（空方證據對）／虧損 +1
function famHits(snap, outcomeSign) {
  if (!snap || !outcomeSign) return null;
  const h = {};
  for (const [f, c] of Object.entries(snap)) h[f] = Math.sign(c) === outcomeSign;
  return h;
}
// 全部系統交易（波段＋當沖＋長期剔除）最近 60 筆的家族命中率
function familyAccuracy() {
  const rows = [];
  for (const t of getAiSignals()) if (t.status !== 'open' && t.famHits) rows.push(t.famHits);
  for (const t of getDayTrades()) if (['win', 'loss'].includes(t.status) && t.famHits) rows.push(t.famHits);
  try { for (const r of JSON.parse(localStorage.getItem('lt-removals') || '[]')) if (r.famHits) rows.push(r.famHits); } catch {}
  const win = rows.slice(-60);
  const acc = {};
  for (const h of win) for (const [f, ok] of Object.entries(h)) { const o = acc[f] = acc[f] || { n: 0, hit: 0 }; o.n++; if (ok) o.hit++; }
  for (const f of Object.keys(acc)) acc[f].pct = Math.round(acc[f].hit / acc[f].n * 100);
  return acc;
}
// ── 證據家族日評：每天對「全部掃描股」記錄各家族的方向，5 個交易日後對答案 ──────
// 只靠成交的紙上交易學家族準不準太慢（一週才幾筆）；全池每天一百多檔，一週就有幾百個樣本。
// 命中定義：家族貢獻方向 × 5 日報酬方向一致（|報酬| <0.5% 視為平盤不計）。
// 同時記最近支撐／壓力，5 日後看「被測試時有沒有守住」，得到支撐壓力命中率。
const FAM_DAILY_KEY = 'fam-daily', FAM_DAILY_RES = 'fam-daily-res';
function famDailyLog() { try { return JSON.parse(localStorage.getItem(FAM_DAILY_KEY) || '[]'); } catch { return []; } }
function famDailyRes() { try { return JSON.parse(localStorage.getItem(FAM_DAILY_RES) || '[]'); } catch { return []; } }
function famDailyTrack() {
  const today = twClock().date;
  const log = famDailyLog();
  // 1) 今日快照（每日一次）
  if (!log.some(d => d.date === today)) {
    try { computeEntrySignals({ includeWatch: true }); } catch {}   // 確保每檔都有「卡在哪道門檻」
    const rows = {};
    for (const s of allStocks) {
      if (!s.analysis?.price || !s.ohlcv?.length || s.ohlcv[s.ohlcv.length - 1].time < today) continue;   // 只記有今日 K 的
      let m = null; try { m = buildManagerAnalysis(s); } catch {}
      const f = famSnapshot(m);
      if (!f && !s._gate) continue;
      let sr = null; try { sr = calcSR(s.ohlcv); } catch {}
      rows[s.id] = { f: f || {}, px: +s.analysis.price.toFixed(2), sup: sr?.supports?.[0] != null ? +sr.supports[0].toFixed(2) : null, res: sr?.resistances?.[0] != null ? +sr.resistances[0].toFixed(2) : null,
                     g: s._gate || null, q: s._qScore ?? null };
    }
    if (Object.keys(rows).length >= 5) log.push({ date: today, rows });
  }
  // 2) 對答案：記錄日之後有 ≥5 根日 K 的條目
  const res = famDailyRes();
  const gateRes = gateResAll();
  let resolvedAny = false;
  for (const d of log) {
    if (d.resolved) continue;
    let done = 0, total = 0;
    for (const [id, r] of Object.entries(d.rows)) {
      total++;
      if (r.done) { done++; continue; }
      const s = allStocks.find(x => x.id === id); const bars = s?.ohlcv;
      // 這檔已不在掃描清單（例如成交熱門換人）且已過 8 個交易日 → 放棄這筆，不讓紀錄永遠掛著占空間
      if (!bars) { if (tradingDaysBetween(d.date, today) > 8) { r.done = true; done++; } continue; }
      const i0 = bars.findIndex(b => b.time > d.date);
      if (i0 < 0 || i0 + 4 >= bars.length) continue;
      const win = bars.slice(i0, i0 + 5);
      const ret = (win[4].close - r.px) / r.px * 100;
      const sign = Math.abs(ret) < 0.5 ? 0 : Math.sign(ret);
      const out = { f: {}, s: null, r: null };
      // 門檻實證另存 [日期, 門檻, 5 日報酬, 品質分]：同一天的股票才能互相比較（扣掉當天大盤漲跌）
      if (r.g) gateRes.push([peDnum(d.date), r.g, +ret.toFixed(2), r.q ?? null]);
      for (const [fam, c] of Object.entries(r.f)) if (sign !== 0) out.f[fam] = Math.sign(c) === sign ? 1 : 0;
      if (r.sup > 0) { const tested = win.some(b => b.low <= r.sup * 1.015); if (tested) out.s = win.some(b => b.close < r.sup * 0.99) ? 0 : 1; }
      if (r.res > 0) { const tested = win.some(b => b.high >= r.res * 0.985); if (tested) out.r = win.some(b => b.close > r.res * 1.01) ? 0 : 1; }
      // 只有家族或支撐壓力有內容才進日評紀錄：純門檻列會把家族命中率的取樣窗口擠掉
      if (Object.keys(out.f).length || out.s != null || out.r != null) res.push(out);
      r.done = true; done++; resolvedAny = true;
    }
    if (total && done === total) d.resolved = true;
  }
  const trimmed = log.filter(d => !d.resolved || tradingDaysBetween(d.date, today) <= 10).slice(-30);
  try { localStorage.setItem(FAM_DAILY_KEY, JSON.stringify(trimmed)); } catch {}
  if (resolvedAny) {
    try { localStorage.setItem(FAM_DAILY_RES, JSON.stringify(res.slice(-1500))); } catch {}
    try { localStorage.setItem(GATE_RES_KEY, JSON.stringify(gateRes.slice(-6000))); } catch {}   // 約 30 個交易日
  }
  return { days: trimmed.length, resolved: res.length };
}
// 日評家族命中率（最近 600 個股日）
function familyAccuracyDaily() {
  const rows = famDailyRes().slice(-600);
  const acc = {};
  for (const r of rows) for (const [f, ok] of Object.entries(r.f || {})) { const o = acc[f] = acc[f] || { n: 0, hit: 0 }; o.n++; if (ok) o.hit++; }
  for (const f of Object.keys(acc)) acc[f].pct = Math.round(acc[f].hit / acc[f].n * 100);
  return acc;
}
// ── 推薦門檻實證：被每道門檻擋掉的股票，5 個交易日後表現如何 ───────────────
// 門檻是依道理加上去的，從沒被驗證過。這裡用「日評」同一批股日資料回答：
// 擋掉的股票之後真的比較差嗎？比較對象是「通過全部門檻」的股票（A＋B 級）。
// 規則依序檢查，一檔只算在它第一個沒過的門檻上。只報告、不自動放寬（放寬標準由人決定）。
const GATE_MIN_N = 40;
const GATE_RES_KEY = 'gate-res';
function gateResAll() { try { return JSON.parse(localStorage.getItem(GATE_RES_KEY) || '[]'); } catch { return []; } }
// 全池層級的門檻（組合風險已滿、回撤斷路器、無經驗證優勢、資料過期）會在某些天擋掉「每一檔」，
// 拿來和通過者比沒有意義 —— 列出但不判定
const GATE_SYSTEM = new Set(['heat', 'breaker', 'noedge', 'stale']);
function gateEffectiveness() {
  const rows = gateResAll().map(x => ({ d: x[0], g: x[1], ret: x[2], q: x[3] })).filter(r => r.g && r.ret != null);
  // 超額報酬＝個股 5 日報酬 − 同一天全部記錄股票的平均：大盤漲跌不再混進比較
  const byDay = {};
  for (const r of rows) { const o = byDay[r.d] = byDay[r.d] || { s: 0, n: 0 }; o.s += r.ret; o.n++; }
  for (const r of rows) r.ex = r.ret - byDay[r.d].s / byDay[r.d].n;
  const cost = (() => { try { return tradeCostPct('long'); } catch { return 0.6; } })();
  const agg = arr => arr.length ? {
    n: arr.length, days: new Set(arr.map(r => r.d)).size,
    avg: +(arr.reduce((a, r) => a + r.ret, 0) / arr.length).toFixed(2),
    ex: +(arr.reduce((a, r) => a + r.ex, 0) / arr.length).toFixed(2),
    win: Math.round(arr.filter(r => r.ret > cost).length / arr.length * 100),
    beat: Math.round(arr.filter(r => r.ex > 0).length / arr.length * 100),
  } : { n: 0, days: 0, avg: null, ex: null, win: null, beat: null };
  const passed = agg(rows.filter(r => r.g === 'A' || r.g === 'B'));
  const a = agg(rows.filter(r => r.g === 'A')), b = agg(rows.filter(r => r.g === 'B'));
  const gates = [];
  for (const k of Object.keys(FUNNEL_LABELS)) {
    const g = agg(rows.filter(r => r.g === k));
    if (!g.n) continue;
    let verdict = 'acc', txt = `樣本 ${g.n}／${GATE_MIN_N}，累積中`;
    if (GATE_SYSTEM.has(k)) { verdict = 'sys'; txt = '全池層級的門檻（會擋掉當天每一檔），不用個股表現判定'; }
    else if (g.n >= GATE_MIN_N && passed.n >= GATE_MIN_N && g.days >= 5) {
      const dEx = +(g.ex - passed.ex).toFixed(2), dBeat = g.beat - passed.beat;
      if (dEx <= -0.5 || dBeat <= -5) { verdict = 'good'; txt = `有效：擋掉的股票比通過的少賺 ${Math.abs(dEx)}pp（扣除當天大盤），跑贏當日平均的比例低 ${Math.abs(dBeat)}pp`; }
      else if (dEx >= 0 && dBeat >= 0) { verdict = 'loose'; txt = `可能多餘：擋掉的股票扣除大盤後不比通過的差（${dEx >= 0 ? '+' : ''}${dEx}pp）— 這道門檻可能只是在減少交易數`; }
      else { verdict = 'flat'; txt = `效果不明顯：超額報酬差 ${dEx}pp、跑贏比例差 ${dBeat}pp`; }
    } else if (g.n >= GATE_MIN_N && g.days < 5) txt = `樣本集中在 ${g.days} 天，需跨 5 個交易日以上才判定`;
    gates.push({ k, name: FUNNEL_LABELS[k], ...g, verdict, txt });
  }
  gates.sort((x, y) => y.n - x.n);
  return { rows: rows.length, cost, passed, a, b, gates };
}
function gateEffectHTML() {
  const G = gateEffectiveness();
  if (!G.rows) return '<div style="font-size:0.72rem;color:var(--text3)">🚦 門檻實證：每天收盤後記錄每檔卡在哪道門檻，5 個交易日後對答案（樣本累積中）</div>';
  const col = { good: 'var(--bull)', loose: 'var(--yellow)', flat: 'var(--text2)', acc: 'var(--text3)', sys: 'var(--text3)' };
  const lbl = { good: '✓ 有效', loose: '⚠ 可能多餘', flat: '— 不明顯', acc: '… 累積中', sys: '· 全池層級' };
  const fmt = o => o.n ? `5 日 ${o.avg >= 0 ? '+' : ''}${o.avg}%・扣大盤 ${o.ex >= 0 ? '+' : ''}${o.ex}pp・跑贏當日平均 ${o.beat}%（n=${o.n}）` : '—';
  return `<div style="padding:8px 10px;border-radius:8px;background:rgba(255,255,255,0.02);margin-bottom:8px">
    <div style="font-size:0.72rem;font-weight:700;color:var(--text1)">🚦 推薦門檻實證 <span style="font-size:0.64rem;color:var(--text3);font-weight:400">被每道門檻擋掉的股票 5 個交易日後的表現，扣掉同一天大盤平均後對照通過全部門檻者；只報告，不自動放寬</span></div>
    <div style="font-size:0.7rem;color:var(--text2);margin:4px 0">通過全部門檻：${fmt(G.passed)}｜其中 A 級：${fmt(G.a)}｜B 級：${fmt(G.b)}</div>
    ${G.gates.map(g => `<div style="display:flex;gap:8px;font-size:0.68rem;line-height:1.5;padding:3px 0;border-top:1px solid rgba(255,255,255,0.04)"><span style="flex:none;width:72px;color:${col[g.verdict]};font-weight:700">${lbl[g.verdict]}</span><span style="flex:none;width:96px;color:var(--text1)">${g.name}</span><span style="color:var(--text3)">${g.verdict === 'acc' || g.verdict === 'sys' ? g.txt : `${fmt(g)}｜${g.txt.split('：')[0]}`}</span></div>`).join('')}
  </div>`;
}

// ── 停利到達率 ───────────────────────────────────────────────────────────
// 停損已用「贏單最大回檔」收緊；停利卻只看壓力位，沒問「過去的單有幾成跑得到這麼遠」。
// 用全部已結算的模擬單（A 實單＋B 對照組，同一套規則）的最大有利波動（以 R 計）回答。
let _reachMemo = null;
function reachStats() {
  // 進場計畫每檔都會呼叫：紀錄沒變就沿用（避免每檔重新解析全部模擬單）
  let key = ''; try { key = `${(localStorage.getItem('ai-signals') || '').length}:${(localStorage.getItem('ai-signals-b') || '').length}`; } catch {}
  if (_reachMemo && _reachMemo.key === key) return _reachMemo.val;
  const val = reachStatsRaw();
  _reachMemo = { key, val };
  return val;
}
function reachStatsRaw() {
  const all = [...getAiSignals(), ...getAiSignalsB()].filter(t => ['win', 'loss'].includes(t.status) && t.mfePct != null && t.entry > 0 && t.stop > 0 && t.entry > t.stop);
  const mfeR = all.map(t => t.mfePct / ((t.entry - t.stop) / t.entry * 100)).filter(v => isFinite(v)).sort((a, b) => a - b);
  return {
    n: mfeR.length,
    prob: R => mfeR.length ? mfeR.filter(v => v >= R).length / mfeR.length : null,
    q: p => mfeR.length ? mfeR[Math.min(mfeR.length - 1, Math.max(0, Math.floor(mfeR.length * p)))] : null,
  };
}

// 支撐／壓力命中率：被測試時守住的比例
function srStats() {
  const rows = famDailyRes().slice(-600);
  const st = { supN: 0, supHeld: 0, resN: 0, resHeld: 0 };
  for (const r of rows) { if (r.s != null) { st.supN++; if (r.s) st.supHeld++; } if (r.r != null) { st.resN++; if (r.r) st.resHeld++; } }
  st.supPct = st.supN ? Math.round(st.supHeld / st.supN * 100) : null;
  st.resPct = st.resN ? Math.round(st.resHeld / st.resN * 100) : null;
  return st;
}
// 家族上限校正倍數（0.6~1.25，50% 命中＝×1.0）：實倉樣本 ≥15 或日評樣本 ≥60 才調；兩者都有時實倉權重 ×3 合併
function familyCapAdj() {
  const acc = familyAccuracy();
  const daily = (() => { try { return familyAccuracyDaily(); } catch { return {}; } })();
  const adj = {};
  const fams = new Set([...Object.keys(acc), ...Object.keys(daily)]);
  for (const f of fams) {
    const a = acc[f], d = daily[f];
    let pct = null;
    if (a?.n >= 15 && d?.n >= 60) pct = (a.pct * a.n * 3 + d.pct * d.n) / (a.n * 3 + d.n);
    else if (a?.n >= 15) pct = a.pct;
    else if (d?.n >= 60) pct = d.pct;
    if (pct == null) continue;
    // 50% 命中＝沒有資訊 → ×1.0；60% → ×1.25；40% → ×0.75；≤34% → ×0.6
    //（舊公式 0.6+pct×1.3 在 50% 就給 ×1.25，等於獎勵擲硬幣）
    adj[f] = +Math.max(0.6, Math.min(1.25, 1 + (pct - 50) / 100 * 2.5)).toFixed(2);
  }
  // 倍數明顯變動時記入學習日誌（每家族每日最多一次）
  try {
    const last = JSON.parse(localStorage.getItem('fam-adj-last') || '{}');
    let changed = false;
    for (const [f, v] of Object.entries(adj)) {
      if (last[f] == null || Math.abs(last[f] - v) >= 0.1) { changed = true; learnLog('rule', `家族校正：${FAMILY_NAME[f] || f} 貢獻上限 ×${v}（命中率 ${acc[f]?.n >= 15 ? `實倉 ${acc[f].pct}%／${acc[f].n} 筆` : ''}${acc[f]?.n >= 15 && daily[f]?.n >= 60 ? '、' : ''}${daily[f]?.n >= 60 ? `日評 ${daily[f].pct}%／${daily[f].n} 股日` : ''}）`); }
    }
    if (changed) localStorage.setItem('fam-adj-last', JSON.stringify(adj));
  } catch {}
  return adj;
}
function evidenceFamily(e) {
  if (e.kind === 'chip') return 'chips';
  if (e.kind === 'fund') return 'fund';
  if (e.kind === 'risk') return 'risk';
  if (e.kind === 'news') return 'news';
  if (e.kind === 'ctx') return 'context';
  const t = e.txt || '';
  if (/趨勢|均線|排列|EMA|年線|季線|MACD|結構|道氏|斜率|跑贏大盤|落後大盤|領先大盤|與大盤同步|同步偏多|同步偏空|週線/.test(t)) return 'trend';
  if (/量|突破|出貨|吸籌|訂單塊|價值區|缺口|VAH|VAL|POC|委買|委賣|爆量|籌碼/.test(t)) return 'volume';
  if (/RSI|動能|背離|型態|K 棒|K棒|假跌破|假突破|Spring|Upthrust|力道|晨星|夜星|吞噬|錘|十字|三兵|三烏鴉/.test(t)) return 'momentum';
  return 'context';   // 位階、乖離、族群、事件、期貨、大盤環境…
}

// 布林帶寬（(上軌−下軌)/中線）在近 120 日的位階；收斂＝最低 20%；收斂後帶寬放大 ≥25% 且收盤站上／跌破中線＝擴張
function bollSqueeze(ohlcv) {
  const closes = (ohlcv || []).map(b => b.close);
  if (closes.length < 60) return null;
  const bw = [];
  for (let i = 19; i < closes.length; i++) { const b = calcBollinger(closes.slice(0, i + 1)); if (b && b.middle > 0) bw.push((b.upper - b.lower) / b.middle); }
  if (bw.length < 30) return null;
  const win = bw.slice(-120);
  const rank = v => Math.round(win.filter(x => x <= v).length / win.length * 100);
  const cur = bw[bw.length - 1], prev = bw[bw.length - 2], prev5 = Math.min(...bw.slice(-7, -2));
  const pct = rank(cur), prevPct = rank(prev5);
  const last = calcBollinger(closes);
  const c = closes[closes.length - 1];
  if (prevPct <= 20 && cur >= prev5 * 1.25) return { state: c > last.middle ? 'expand-up' : 'expand-down', pct, prevPct };
  if (pct <= 20) return { state: 'squeeze', pct, prevPct };
  return { state: 'none', pct, prevPct };
}

function buildManagerAnalysis(s) {
  const a = s.analysis;
  if (!a || !s.ohlcv?.length) return null;
  const ohlcv = s.ohlcv;
  const price = a.price;
  const closes = ohlcv.map(d => d.close);
  const highs = ohlcv.map(d => d.high);
  const lows = ohlcv.map(d => d.low);
  const volR = a.volMA ? a.lastVol / a.volMA : 1;
  const atr = (() => {
    if (ohlcv.length < 15) return price * 0.02;
    let sum = 0;
    for (let i = ohlcv.length - 14; i < ohlcv.length; i++)
      sum += Math.max(highs[i]-lows[i], Math.abs(highs[i]-closes[i-1]), Math.abs(lows[i]-closes[i-1]));
    return sum / 14;
  })();
  const atrPct = atr / price * 100;
  const ret5 = closes.length >= 6 ? (price - closes[closes.length-6]) / closes[closes.length-6] * 100 : 0;
  const ret20 = closes.length >= 21 ? (price - closes[closes.length-21]) / closes[closes.length-21] * 100 : 0;
  const hi20 = Math.max(...highs.slice(-20));
  const lo20 = Math.min(...lows.slice(-20));
  const sr = calcSR(ohlcv);
  const sup = sr.supports[0] ?? lo20;
  const res = sr.resistances[0] ?? hi20;
  const macdBull = a.macd?.macd > a.macd?.signal;
  const mtf = s._mtf, oi = s._oi, foreign = s.foreign;

  // ── 證據加權評估 ──
  // 每項證據記錄權重與方向，最後才彙總。這樣可以同時得到：
  //   dir  = 淨方向（多空相抵後的傾向）
  //   agr  = 一致性（證據是否彼此矛盾）→ 用於信心度，避免「+3 分」
  //          在「三項全多」與「六項互抵」兩種情況被當成同一回事
  const ev = [];            // { w, d, txt, kind }
  const notes = [];
  const add = (w, d, txt, kind = 'tech') => ev.push({ w, d, txt, kind });

  // ⓪ 趨勢判定引擎（多因子：均線斜率/持續性/ADX 方向/Choppiness/ZigZag 段數）
  if (a.trend) {
    const t = a.trend;
    if (t.phase === 'strong-up') add(2.2, 1, `趨勢判定：${t.phaseTxt}`);
    else if (t.phase === 'up') add(1.2, 1, `趨勢判定：${t.phaseTxt}`);
    else if (t.phase === 'strong-down') add(2.2, -1, `趨勢判定：${t.phaseTxt}`);
    else if (t.phase === 'down') add(1.2, -1, `趨勢判定：${t.phaseTxt}`);
    else notes.push(`趨勢判定：${t.phaseTxt}`);
    // 成熟度：末升段的多方證據要打折 — 追價風險最高的階段
    if (t.maturity === 'late' && (t.phase === 'up' || t.phase === 'strong-up'))
      add(0.8, -1, t.maturityTxt);
    else if (t.maturityTxt) notes.push(t.maturityTxt);
  }

  // ① 均線結構（完整排列／位置／糾結，多空對稱）
  if (a.maStruct) {
    const ms = a.maStruct;
    if (ms.bullStack) add(ms.tangled ? 1 : 2.4, 1, `${ms.reason}｜${ms.posReason}`);
    else if (ms.bearStack) add(ms.tangled ? 1 : 2.4, -1, `${ms.reason}｜${ms.posReason}`);
    else if (Math.abs(ms.above) >= 2) add(1.2, ms.above > 0 ? 1 : -1, `${ms.reason}｜${ms.posReason}`);
    else notes.push(`${ms.reason}｜${ms.posReason}`);
    if (ms.tangled) notes.push(`均線糾結（三線間距僅 ${ms.spread}%）— 方向未明，突破前不宜重倉`);
    else if (Math.abs(ms.slope) >= 1)
      add(0.6, ms.slope > 0 ? 1 : -1, `EMA20 斜率 ${ms.slope > 0 ? '+' : ''}${ms.slope}%／10日（均線${ms.slope > 0 ? '上揚' : '下彎'}）`);
  } else if (a.ema20 > a.ema50 && price > a.ema20) add(2, 1, '均線多頭排列且站穩 EMA20');
  else if (price < a.ema20) add(1.5, -1, '跌破 EMA20 短均');

  // ①-b 突破與量能確認（帶量突破 vs 無量假突破 vs 高檔出貨）
  if (a.brk) {
    const w = { 'breakout-vol': 2.2, 'breakdown-vol': 2.2, 'distribution': 2, 'failed-break': 1.6,
                'accumulation': 1.4, 'breakout-novol': 1.2, 'breakdown': 1.2, 'breakout-weak': 0.8, 'churn': 0.5 }[a.brk.type] ?? 1;
    if (a.brk.dir !== 0) add(w, a.brk.dir, a.brk.txt);
    else notes.push(a.brk.txt);
  }
  if (a.ema200 && price > a.ema200) add(1, 1, '股價在年線 EMA200 之上（長多結構）');
  else if (a.ema200 && price < a.ema200) add(1, -1, '股價在年線之下（長空結構）');

  // ② 動能指標
  if (macdBull && a.macd?.hist > 0) add(1, 1, 'MACD 金叉且動能柱擴張');
  else if (!macdBull) add(1, -1, 'MACD 死叉');
  if (a.rsi >= 50 && a.rsi < 68) add(0.5, 1, `RSI ${a.rsi.toFixed(0)} 健康多方`);
  else if (a.rsi >= 72) add(0.5, -1, `RSI ${a.rsi.toFixed(0)} 過熱，追高風險`);
  else if (a.rsi < 32) notes.push(`RSI ${a.rsi.toFixed(0)} 超賣，可能技術反彈`);

  // ③ 波動率調整後的中期動能
  // 同樣漲 10%，低波動股代表穩健趨勢、高波動股可能只是雜訊 → 以 ATR 標準化
  const ret20Z = atrPct > 0 ? ret20 / (atrPct * Math.sqrt(20)) : 0;
  if (ret20Z > 1.2) add(1, 1, `20日動能 +${ret20.toFixed(1)}%（波動調整後仍顯著）`);
  else if (ret20Z > 0.5) add(0.5, 1, `20日動能 +${ret20.toFixed(1)}%`);
  else if (ret20Z < -1.2) add(1, -1, `20日下跌 ${ret20.toFixed(1)}%（波動調整後顯著轉弱）`);
  else if (ret20 !== 0) notes.push(`20日${ret20 >= 0 ? '漲' : '跌'} ${Math.abs(ret20).toFixed(1)}%，未超出正常波動範圍`);

  // ④ 量能與量價確認
  if (volR >= 1.3 && volR <= 3 && ret5 > 0) add(0.5, 1, `量增價漲（量比 ${volR.toFixed(1)}）`);
  else if (volR > 3.5) add(0.3, -1, '爆量，慎防出貨');
  else if (volR < 0.6) notes.push('量能萎縮，追價意願低');
  if (a.diverg?.type === 'bear') add(1.5, -1, a.diverg.txt);
  else if (a.diverg?.type === 'bull') add(1, 1, a.diverg.txt);
  else if (a.diverg?.type === 'confirm') add(0.5, 1, a.diverg.txt);

  // ⑤ 法人籌碼 —— 以「佔該股日均量的比例」衡量，而非絕對張數
  // 2,000 張對小型股是巨量、對台積電只是雜訊，用絕對值會嚴重誤判
  const flowPct = (foreign != null && a.volMA > 0) ? (foreign * 1000) / a.volMA * 100 : null;
  if (flowPct != null) {
    const mag = Math.abs(flowPct);
    const lbl = `外資${flowPct > 0 ? '買' : '賣'}超 ${Math.abs(foreign).toLocaleString()} 張（${mag.toFixed(0)}% 日均量）`;
    if (mag >= 15) add(1.2, flowPct > 0 ? 1 : -1, lbl, 'chip');
    else if (mag >= 5) add(0.6, flowPct > 0 ? 1 : -1, lbl, 'chip');
    else notes.push(`外資買賣超僅 ${mag.toFixed(1)}% 日均量，影響有限`);
  } else if (foreign != null && Math.abs(foreign) > 1000) {
    add(0.6, foreign > 0 ? 1 : -1, `外資${foreign > 0 ? '買' : '賣'}超 ${Math.abs(foreign).toLocaleString()} 張`, 'chip');
  }

  // 投信（台股特性：投信認養常伴隨波段行情，權重次於外資）
  const inv = s.investment;
  if (inv != null && Math.abs(inv) >= 1000) {
    add(1, inv > 0 ? 1 : -1, `投信${inv > 0 ? '買' : '賣'}超 ${Math.abs(inv).toLocaleString()} 張${inv > 0 ? '（投信認養）' : ''}`, 'chip');
  } else if (inv != null && Math.abs(inv) >= 300) {
    add(0.5, inv > 0 ? 1 : -1, `投信${inv > 0 ? '買' : '賣'}超 ${Math.abs(inv).toLocaleString()} 張`, 'chip');
  }
  // 自營商（短線資金，權重最低，僅大額才列）
  const dl = s.dealer;
  if (dl != null && Math.abs(dl) >= 1500) {
    add(0.4, dl > 0 ? 1 : -1, `自營商${dl > 0 ? '買' : '賣'}超 ${Math.abs(dl).toLocaleString()} 張（短線資金）`, 'chip');
  }
  // 外資 + 投信同步同向 → 雙引擎，額外佐證
  if (foreign != null && inv != null && foreign > 500 && inv > 300) {
    add(0.8, 1, '外資與投信同步買超（雙引擎籌碼）', 'chip');
  } else if (foreign != null && inv != null && foreign < -500 && inv < -300) {
    add(0.8, -1, '外資與投信同步賣超（法人一致撤退）', 'chip');
  }

  // 漲跌停距離（MIS 即時欄位）：貼近漲停代表追價空間已極小，貼近跌停則有停損風險
  const ld0 = limitDistance(s);
  if (ld0?.toUp != null && ld0.toUp <= 1) notes.push(`已逼近漲停（距 ${ld0.toUp}%，漲停價 ${ld0.up}）— 追價幾無空間，且隔日開高走低風險高`);
  else if (ld0?.toDown != null && ld0.toDown <= 1) notes.push(`已逼近跌停（距 ${ld0.toDown}%，跌停價 ${ld0.down}）— 流動性可能瞬間消失`);

  // 額外官方資料集：只有 OAPI_SIGNALS 明列的欄位才進評分，
  // 其餘一律只顯示不計分（欄位含義未經驗證，強行加權會產生假精確）
  if (s._oapi) {
    for (const [path, row] of Object.entries(s._oapi)) {
      for (const [k, v] of Object.entries(row)) {
        const sig = oapiFieldSignal(path, k, v, s);
        if (sig && sig.w > 0 && sig.dir !== 0) add(sig.w, sig.dir, sig.txt, 'chip');
      }
    }
  }

  // 外資持股比率（存量）：水位變化比單日買賣超更能反映外資態度
  const fg = s._fgnTrend;
  if (fg && Math.abs(fg.delta) >= 0.3) {
    add(Math.abs(fg.delta) >= 1 ? 1.2 : 0.7, fg.delta > 0 ? 1 : -1,
      `外資持股比率${fg.delta > 0 ? '上升' : '下降'} ${Math.abs(fg.delta)} 個百分點`
      + `（現 ${fg.pct}%、近 ${fg.days} 個交易日）`, 'chip');
  } else if (s._fgn && !fg) {
    notes.push(`外資持股比率 ${s._fgn.pct}% — 尚未累積前期資料，無法比較增減`);
  }

  // 集保千張大戶持股變化（週更、官方完整快照 — 比單日法人買賣超穩定）
  const td = s._tdccTrend;
  if (td && Math.abs(td.dBig) >= 0.1) {
    const w = Math.abs(td.dBig) >= 0.5 ? 1.5 : 0.8;
    add(w, td.dir, `千張大戶持股 ${td.dBig > 0 ? '增加' : '減少'} ${Math.abs(td.dBig)} 個百分點` +
      `（現 ${td.big}%${td.streak >= 2 ? `、連 ${td.streak} 週${td.dir > 0 ? '增' : '減'}` : ''}）`, 'chip');
  } else if (s._tdcc && !td) {
    notes.push(`千張大戶持股 ${s._tdcc.big}%（集保週報 ${s._tdcc.d}）— 尚未累積前週資料，無法比較增減`);
  }
  if (td?.dHolders != null && Math.abs(td.dHolders) >= 1) {
    // 股東人數減少 = 籌碼集中（大戶收集）；增加 = 籌碼分散（散戶接手）
    add(0.6, td.dHolders < 0 ? 1 : -1,
      `股東人數週${td.dHolders < 0 ? '減' : '增'} ${Math.abs(td.dHolders)}% — 籌碼${td.dHolders < 0 ? '趨於集中' : '轉為分散'}`, 'chip');
  }

  // 布林通道四情境之①「整理後起漲」：通道收斂（帶寬在近 120 日最低兩成）後轉為擴張且收盤站上中線／上軌。
  // 單純變寬不算方向；收斂本身也只是「開始觀察」，不給分只記註
  try {
    const sq = bollSqueeze(ohlcv);
    if (sq?.state === 'expand-up') add(0.9, 1, `布林通道收斂後向上擴張（帶寬由 ${sq.prevPct}% 位階轉為擴張、收在中線上）— 整理後起漲型態`, 'tech');
    else if (sq?.state === 'expand-down') add(0.9, -1, `布林通道收斂後向下擴張（收在中線下）— 整理後下跌型態`, 'tech');
    else if (sq?.state === 'squeeze') notes.push(`布林通道極度收斂（帶寬近 120 日 ${sq.pct}% 位階）— 蓄勢中，等方向表態，極窄不代表下一根就突破`);
  } catch {}

  const streak = instStreak(s.id);
  if (streak && streak.days >= 3) {
    // 佔股本越大分量越重：同樣 3,000 張，對大型股是零頭、對小型股是好幾天的成交量
    const capW = streak.pctCap == null ? 1 : Math.abs(streak.pctCap) >= 1 ? 1.4 : Math.abs(streak.pctCap) >= 0.3 ? 1.15 : Math.abs(streak.pctCap) < 0.05 ? 0.6 : 1;
    add(capW, streak.dir > 0 ? 1 : -1,
        `外資＋投信連續 ${streak.days} 日${streak.dir > 0 ? '買' : '賣'}超（累計 ${Math.abs(streak.total).toLocaleString()} 張${streak.pctCap != null ? `，佔股本 ${Math.abs(streak.pctCap).toFixed(2)}%` : ''}）`, 'chip');
    // 籌碼與價格的背離：法人連買但價不漲＝有人趁買盤出貨；連賣但價不跌＝賣壓被吸收。
    // 這比「買超幾張」更能看出籌碼承接力 —— 法人買不動的股票，追進去就是接最後一棒
    if (streak.dir > 0 && ret5 <= -1) add(0.8, -1, `法人連買 ${streak.days} 日但 5 日股價 ${ret5.toFixed(1)}% — 買盤被出貨消化，籌碼承接力弱`, 'chip');
    else if (streak.dir < 0 && ret5 >= 1) add(0.6, 1, `法人連賣 ${streak.days} 日但 5 日股價 +${ret5.toFixed(1)}% — 賣壓被吸收，有人在接`, 'chip');
  }

  // 投信連買（投信認養）：中小型股最有延續性的籌碼訊號；以佔股本 % 判斷份量，沒有股本資料時用張數保守判斷
  {
    const tr = instStreak(s.id, { who: 'i' });
    if (tr && tr.days >= 3) {
      const big = tr.pctCap != null ? Math.abs(tr.pctCap) >= 0.2 : Math.abs(tr.total) >= 3000;
      if (big) add(tr.dir > 0 ? 1.1 : 0.9, tr.dir, `投信連續 ${tr.days} 日${tr.dir > 0 ? '買' : '賣'}超（累計 ${Math.abs(tr.total).toLocaleString()} 張${tr.pctCap != null ? `，佔股本 ${Math.abs(tr.pctCap).toFixed(2)}%` : ''}）${tr.dir > 0 ? '— 投信認養，常有延續性' : '— 投信調節中'}`, 'chip');
      else notes.push(`投信連 ${tr.days} 日${tr.dir > 0 ? '買' : '賣'}超，但份量小（${tr.pctCap != null ? `佔股本 ${Math.abs(tr.pctCap).toFixed(2)}%` : `${Math.abs(tr.total).toLocaleString()} 張`}）`);
    }
    if (streak?.gapStop && streak.days >= 1) notes.push('法人連買賣天數只算到資料缺漏日為止（網站未開的日子補齊後會更新）');
  }

  if (oi) {
    if (oi.dFin > 0 && flowPct != null && flowPct < -3) add(0.5, -1, '散戶融資加碼但外資站賣方（籌碼對作）', 'chip');
    // 軋空三條件同時成立才計分：券資比高（空單多）＋融券還在增（空方沒跑）＋
    // 股價站上 EMA20（多方結構）— 空單被迫回補會變成額外買盤
    if (oi.shortFinRatio >= 30 && oi.dShort > 0 && a.ema20 && price > a.ema20)
      add(0.8, 1, `軋空條件成形：券資比 ${oi.shortFinRatio.toFixed(0)}%＋融券增溫＋股價站上 EMA20（空單回補將成追價買盤）`, 'chip');
    else {
      if (oi.shortFinRatio >= 30) notes.push(`券資比 ${oi.shortFinRatio.toFixed(0)}%，具軋空題材`);
      if (oi.dShort > 0) notes.push('融券增溫，若持續走強有軋空助攻');
    }
  }

  // 盤中五檔掛單失衡（MIS 即時資料；掛單可撤、可能是假單 → 只給低權重，並限 3 分鐘內的新鮮資料）
  const bk = s._book;
  if (bk && Date.now() - bk.at <= 3 * 60 * 1000 && inNotifyWindow() && bk.bid + bk.ask >= 200) {
    if (bk.ratio >= 2) add(0.5, 1, `盤中五檔委買 ${bk.bid.toLocaleString()} 張為委賣 ${bk.ratio.toFixed(1)} 倍（掛單可撤，低權重參考）`, 'chip');
    else if (bk.ratio != null && bk.ratio <= 0.5) add(0.5, -1, `盤中五檔委賣 ${bk.ask.toLocaleString()} 張為委買 ${(1 / bk.ratio).toFixed(1)} 倍（上方賣壓掛單沉重）`, 'chip');
    else notes.push(`盤中五檔 委買 ${bk.bid.toLocaleString()}／委賣 ${bk.ask.toLocaleString()} 張，掛單均衡`);
  }
  // 盤中 order flow（主動買賣量＋CVD＋大單，由即時報價逐筆推算）：估算值，低權重
  try {
    const of = inNotifyWindow() ? orderFlowSummary(s) : null;
    if (of) {
      if (of.dir > 0) add(of.strong ? 0.8 : 0.5, 1, `盤中 order flow 偏買：${of.txt}`, 'chip');
      else if (of.dir < 0) add(of.strong ? 0.8 : 0.5, -1, `盤中 order flow 偏賣：${of.txt}`, 'chip');
      else notes.push(`盤中 order flow 均衡：${of.txt}`);
    }
  } catch {}
  // 量化多因子橫斷面排名（與同一批掃描股比）：只在明顯領先／落後時給分
  try {
    const qf = quantFactors(s);
    if (qf) {
      if (qf.composite >= 80) add(0.6, 1, qf.txt, 'ctx');
      else if (qf.composite <= 20) add(0.6, -1, qf.txt.replace('贏過', '僅贏過'), 'ctx');
      else notes.push(qf.txt);
    }
  } catch {}

  // 重大事件環境註記（2 天內）：
  // - 數據型（FOMC/結算/央行/CPI）：波動放大提醒，不計方向分
  // - 資金面季節型（繳稅/農曆年前/連假/外資長假…）：依歷史資金方向給語氣，
  //   同樣不計分 — 季節性是「環境」，個股證據才是「理由」
  try {
    for (const e of imminentEvents(2)) {
      const when = e.days === 0 ? '今日' : `${e.days} 天後`;
      if (/FOMC|結算|央行|CPI/.test(e.name))
        notes.push(`⚡ ${when}${e.name} — 事件前後波動放大，新倉宜縮、停損宜緊`);
      else if (e.dir === 'out')
        notes.push(`💸 ${when}起${e.name} — 資金面季節性逆風（${e.desc || '歷史上此時段資金偏流出'}），做多順位降低`);
      else if (e.dir === 'in')
        notes.push(`💰 ${when}${e.name} — 資金面季節性順風（${e.desc || '歷史上此時段資金偏流入'}）`);
      else if (e.dir === 'mix')
        notes.push(`🔀 ${when}${e.name} — ${e.desc || '雙向波動時段，倉位保守'}`);
    }
  } catch {}

  // 期貨籌碼（市場環境證據）：外資期貨部位是現貨買賣超看不到的方向表態
  const dv = derivsSummary();
  if (dv) {
    if (dv.dir <= -1) add(0.4, -1, `期貨籌碼偏空：${dv.parts[0]}`, 'chip');
    else if (dv.dir >= 1) add(0.4, 1, `期貨籌碼偏多：${dv.parts[0]}`, 'chip');
    else if (dv.parts.length) notes.push(`期貨籌碼：${dv.parts[0]}`);
  }

  // 相對大盤強弱：波段選股的核心是「贏過大盤」— 資金只會集中在相對強勢股
  const mret = marketRet20();
  if (mret != null && closes.length >= 21) {
    const rsGap = ret20 - mret;
    if (rsGap >= 8) add(0.7, 1, `20 日跑贏大盤 ${rsGap.toFixed(1)} 個百分點（相對強勢股，資金聚焦）`);
    else if (rsGap >= 4) add(0.4, 1, `20 日領先大盤 ${rsGap.toFixed(1)} 個百分點`);
    else if (rsGap <= -8) add(0.7, -1, `20 日落後大盤 ${Math.abs(rsGap).toFixed(1)} 個百分點（相對弱勢，資金迴避）`);
    else if (rsGap <= -4) add(0.4, -1, `20 日落後大盤 ${Math.abs(rsGap).toFixed(1)} 個百分點`);
  }

  // ⑥ 基本面
  const rev = s.rev, fin = s._fin;
  if (s._revNew) notes.push(`📢 ${s._revNew} 月營收剛公布 — 數字已納入下方評分，公布日常有跳空與放量，短線追價需謹慎`);
  {
    const pv = s._pePct || peValuation(s.id, s._fd?.pe);
    if (pv && !pv.insufficient) {
      if (pv.zone === 'high') add(0.6, -1, pv.txt, 'fund');
      else if (pv.zone === 'low') add(0.6, 1, pv.txt, 'fund');
      else notes.push(pv.txt);
    } else if (pv) notes.push(pv.txt);
  }
  if (rev?.yoy != null) {
    if (rev.yoy >= 30) add(1.5, 1, `月營收年增 +${rev.yoy.toFixed(1)}%（高成長）`, 'fund');
    else if (rev.yoy >= 10) add(0.8, 1, `月營收年增 +${rev.yoy.toFixed(1)}%`, 'fund');
    else if (rev.yoy <= -20) add(1.5, -1, `月營收年減 ${rev.yoy.toFixed(1)}%（衰退）`, 'fund');
    else if (rev.yoy <= -5) add(0.8, -1, `月營收年減 ${rev.yoy.toFixed(1)}%`, 'fund');
    if (rev.cumYoy != null && rev.yoy > 0 && rev.cumYoy < 0)
      notes.push('單月轉正但累計仍負 — 復甦初期，續航待觀察');
  }
  if (fin) {
    if (fin.netMargin != null && fin.netMargin < 0) add(1, -1, `本業虧損（淨利率 ${fin.netMargin.toFixed(1)}%）`, 'fund');
    else if (fin.grossMargin >= 35 && fin.netMargin > 8) add(0.8, 1, `高獲利品質（毛利率 ${fin.grossMargin.toFixed(0)}%、淨利率 ${fin.netMargin.toFixed(0)}%）`, 'fund');
    else if (fin.grossMargin != null && fin.grossMargin < 10) notes.push(`毛利率僅 ${fin.grossMargin.toFixed(1)}%，缺乏定價能力`);
    if (fin.roe >= 15) add(0.5, 1, `ROE ${fin.roe.toFixed(0)}%（年化，資本運用效率佳）`, 'fund');
    else if (fin.roe != null && fin.roe < 0) add(0.5, -1, `ROE ${fin.roe.toFixed(0)}%（年化，本期虧損）`, 'fund');
    if (fin.debtRatio >= 70) add(0.5, -1, `負債比 ${fin.debtRatio.toFixed(0)}% 偏高`, 'fund');
  }
  // 財報趨勢：今年這一期 vs 去年同期（EPS 成長、轉虧為盈、毛利率變化）
  {
    const ft = s._finTrend || (() => { try { return finTrend(s.id); } catch { return null; } })();
    if (ft && !ft.pending) {
      if (ft.turnaround) add(1.0, 1, `${ft.txt} — 獲利轉折`, 'fund');
      else if (ft.turnLoss) add(1.2, -1, `${ft.txt} — 獲利轉折向下`, 'fund');
      else if (ft.epsYoY != null) {
        if (ft.epsYoY >= 30) add(1.0, 1, `${ft.txt}（高成長）`, 'fund');
        else if (ft.epsYoY >= 10) add(0.6, 1, ft.txt, 'fund');
        else if (ft.epsYoY <= -30) add(1.0, -1, `${ft.txt}（獲利衰退）`, 'fund');
        else if (ft.epsYoY <= -10) add(0.6, -1, ft.txt, 'fund');
        else notes.push(ft.txt);
      }
      if (ft.gmDelta != null && ft.gmDelta >= 2) add(0.5, 1, `毛利率較去年同期 +${ft.gmDelta.toFixed(1)}pp — 產品組合或定價改善`, 'fund');
      else if (ft.gmDelta != null && ft.gmDelta <= -3) add(0.5, -1, `毛利率較去年同期 ${ft.gmDelta.toFixed(1)}pp — 獲利能力下滑`, 'fund');
    } else if (ft?.pending) notes.push(`財報趨勢累積中（已記錄 ${ft.n} 季，需去年同期才能比較${finmindToken() ? '；FinMind 補齊中' : '；設定 FinMind token 可立即補齊'}）`);
  }

  // ⑦ 趨勢結構、型態與動能背離（專業分析的核心判斷）
  if (a.structure) {
    if (a.structure.type === 'uptrend') add(1.8, 1, a.structure.txt);
    else if (a.structure.type === 'downtrend') add(1.8, -1, a.structure.txt);
    else notes.push(a.structure.txt);
    if (a.structure.broken) add(1.2, a.structure.type === 'uptrend' ? -1 : 1, a.structure.brokenTxt);
  }
  if (a.rsiDiv?.type === 'bear') add(1.5, -1, a.rsiDiv.txt);
  else if (a.rsiDiv?.type === 'bull') add(1.2, 1, a.rsiDiv.txt);
  if (a.pattern) {
    if (a.pattern.dir === 1) add(1, 1, a.pattern.txt);
    else if (a.pattern.dir === -1) add(1, -1, a.pattern.txt);
    else notes.push(a.pattern.txt);
  }
  const cSum = (a.candles || []).reduce((n, c) => n + c.dir, 0);
  // K 棒型態依「位置語境」加權：支撐位的多方型態／壓力位的空方型態可信度加倍，
  // 半空中的型態多為雜訊 → 權重砍半（正統裸 K：型態只在關鍵位置才有意義）
  const paW = (dir) => {
    const at = a.paCtx?.at;
    if (dir > 0) return at === 'support' ? 1.2 : at === 'resistance' ? 0.25 : 0.4;
    return at === 'resistance' ? 1.2 : at === 'support' ? 0.25 : 0.4;
  };
  const paLoc = (dir) => {
    const at = a.paCtx?.at;
    if (dir > 0 && at === 'support') return `（出現在支撐 ${a.paCtx.level} — 位置關鍵，可信度高）`;
    if (dir < 0 && at === 'resistance') return `（出現在壓力 ${a.paCtx.level} — 位置關鍵，可信度高）`;
    if (at === 'mid') return '（出現在半空中，僅供參考）';
    return '';
  };
  if (cSum > 0) { const c = a.candles.find(x => x.dir > 0); add(paW(1), 1, `${c.name}：${c.txt}${paLoc(1)}`); }
  else if (cSum < 0) { const c = a.candles.find(x => x.dir < 0); add(paW(-1), -1, `${c.name}：${c.txt}${paLoc(-1)}`); }

  // 假突破（Spring/Upthrust）— 勝率最高的裸 K 訊號，權重高
  if (a.falseBreak) add(1.5, a.falseBreak.type === 'spring' ? 1 : -1, a.falseBreak.txt);

  // 未回補跳空缺口 = 最乾淨的支撐/壓力
  if (a.gaps?.supportGap && price > 0 && (price - a.gaps.supportGap.top) / price <= 0.05)
    add(0.6, 1, `下方 ${a.gaps.supportGap.bottom}~${a.gaps.supportGap.top} 有未回補上跳缺口（缺口支撐）`);
  if (a.gaps?.resistGap && price > 0 && (a.gaps.resistGap.bottom - price) / price <= 0.05)
    add(0.6, -1, `上方 ${a.gaps.resistGap.bottom}~${a.gaps.resistGap.top} 有未回補下跳缺口（缺口壓力）`);
  if (a.gaps?.recent) {
    if (a.gaps.recent.type === 'up' && volR >= 1.5) add(0.8, 1, `帶量向上跳空缺口（${a.gaps.recent.bottom}~${a.gaps.recent.top}）未回補 — 突破缺口特徵`);
    else if (a.gaps.recent.type === 'down' && volR >= 1.5) add(0.8, -1, `帶量向下跳空缺口未回補 — 逃逸缺口特徵，趨勢轉弱`);
  }
  // 主力誘多／洗盤：看起來要突破實際在出貨 → 強空方證據；上升途中縮量回檔 → 溫和多方
  const tp = trapAnalysis(s);
  if (tp) {
    if (tp.verdict === 'trap') add(2.2, -1, `${tp.txt}：${tp.trap.slice(0, 2).map(x => x.txt.split('：')[0]).join('、')}`);
    else if (tp.verdict === 'caution') add(0.9, -1, `${tp.txt}：${tp.trap.slice(0, 2).map(x => x.txt.split('：')[0]).join('、')}`);
    else if (tp.verdict === 'washout') add(0.6, 1, `${tp.txt}`);
  }

  // Order Block：未被回補的大單建倉痕跡，比均線更貼近「哪個價位真的有掛單」
  // 只有貼近現價（5% 內）才計權重 — 太遠的 OB 這筆交易碰不到
  if (a.ob) {
    const obS = a.ob.support, obR = a.ob.resist;
    if (obS && price > 0) {
      const d = (price - obS.top) / price * 100;
      if (d <= 5) add(d <= 2 ? 1.2 : 0.7, 1,
        `下方 ${obS.bottom}~${obS.top} 為未回補多方訂單塊（距現價 ${d.toFixed(1)}%${obS.volRatio >= 1.5 ? `，成交量 ${obS.volRatio} 倍` : ''}）`);
      else notes.push(`多方訂單塊在 ${obS.bottom}~${obS.top}（距現價 ${d.toFixed(1)}%，暫時無關）`);
    }
    if (obR && price > 0) {
      const d = (obR.bottom - price) / price * 100;
      if (d <= 5) add(d <= 2 ? 1.2 : 0.7, -1,
        `上方 ${obR.bottom}~${obR.top} 為未回補空方訂單塊（距現價 ${d.toFixed(1)}%，反壓區）`);
      else notes.push(`空方訂單塊在 ${obR.bottom}~${obR.top}（距現價 ${d.toFixed(1)}%，暫時無關）`);
    }
    if (a.ob.fresh)
      notes.push(`近 10 日新生成${a.ob.fresh.type === 'bull' ? '多' : '空'}方訂單塊 ${a.ob.fresh.bottom}~${a.ob.fresh.top} — 尚未測試`);
  }

  // 成交量分佈：價值區之上／之下是換手結構的多空分界，POC 具磁吸效果
  if (a.vp) {
    if (a.vp.position === 'above')
      add(0.9, 1, `價格站上 60 日價值區上緣 ${a.vp.vah}（換手結構偏多，VAL ${a.vp.val}）`);
    else if (a.vp.position === 'below')
      add(0.9, -1, `價格跌破 60 日價值區下緣 ${a.vp.val}（換手結構偏空，VAH ${a.vp.vah}）`);
    else
      notes.push(`價格位於價值區 ${a.vp.val}~${a.vp.vah} 內（區間震盪，等突破再表態）`);
    if (Math.abs(a.vp.pocDist) <= 1.5)
      notes.push(`貼近最大量價位 POC ${a.vp.poc} — 多空成本密集區，易來回洗盤`);
    // 量價分佈型態（形態／POC 遷移／裸 POC／平頂平底／尾部）
    const pf = a.prof;
    if (pf) {
      if (pf.shape === 'P') { if (price >= pf.poc) add(0.6, 1, `量價 P 形且站在 POC ${pf.poc} 之上 — 買方在高檔被接受`); else add(0.6, -1, `量價 P 形但跌回 POC ${pf.poc} 之下 — 高檔密集區轉為壓力`); }
      else if (pf.shape === 'b') { if (price <= pf.poc) add(0.6, -1, `量價 b 形且在 POC ${pf.poc} 之下 — 多頭撤退、成交集中在低檔`); else if (pf.position === 'above') add(0.5, 1, `量價 b 形但已站回價值區上緣 ${pf.vah} — 低檔換手完成後轉強`); }
      else if (pf.shape === 'double' && pf.sepLvn) { if (price > pf.sepLvn) add(0.5, 1, `量價雙重分布，價格在上方分布（斷層 ${pf.sepLvn} 之上）— 新的價值區已在高處建立`); else add(0.5, -1, `量價雙重分布，價格落在下方分布（斷層 ${pf.sepLvn} 之下）`); }
      else if (pf.shape === 'D') notes.push(`量價 D 形平衡：價值區 ${pf.val}~${pf.vah}，區間內高出低進，離開價值區且站穩才算表態`);
      else if (pf.shape === 'thin') notes.push('量價細長分布：單邊趨勢中，回檔常停在低量斷層（LVN）而不是密集區');
      if (pf.pocMig?.dir > 0) add(0.7, 1, `POC 由 ${pf.pocMig.from} 上移到 ${pf.pocMig.to}（+${pf.pocMig.pct}%）— 價值區往上搬，買方主導`);
      else if (pf.pocMig?.dir < 0) add(0.7, -1, `POC 由 ${pf.pocMig.from} 下移到 ${pf.pocMig.to}（${pf.pocMig.pct}%）— 價值區往下搬，賣方主導`);
      if (pf.tail?.type === 'buy') add(0.6, 1, `低點 ${pf.tail.price} 留下長下影尾部（${String(pf.tail.time).slice(5)}）— 買方拒絕更低價`);
      else if (pf.tail?.type === 'sell') add(0.6, -1, `高點 ${pf.tail.price} 留下長上影尾部（${String(pf.tail.time).slice(5)}）— 賣方拒絕更高價`);
      if (pf.nakedAbove && pf.nakedAbove.price <= price * 1.08) notes.push(`上方有未回測的週 POC ${pf.nakedAbove.price}（${pf.nakedAbove.week} 週）— 常被拉回測試，是潛在目標`);
      if (pf.nakedBelow && pf.nakedBelow.price >= price * 0.95) notes.push(`下方有未回測的週 POC ${pf.nakedBelow.price}（${pf.nakedBelow.week} 週）— 回檔時的磁吸位`);
      if (pf.poorHigh && pf.poorHigh.price <= price * 1.06) notes.push(`前高 ${pf.poorHigh.price} 是平頂（${pf.poorHigh.n} 根同價、無上影）— 拍賣未完成，常被再測甚至突破，不當強壓力`);
      if (pf.poorLow && pf.poorLow.price >= price * 0.94) notes.push(`前低 ${pf.poorLow.price} 是平底（${pf.poorLow.n} 根同價、無下影）— 常被回測，停損別放在它正上方`);
    }
    else
      notes.push(`最大量價位 POC ${a.vp.poc}（現價${a.vp.pocDist > 0 ? '高於' : '低於'} ${Math.abs(a.vp.pocDist)}%），回測時具磁吸力`);
  }

  if (a.vpRegime) {
    if (a.vpRegime.dir === 1) add(0.5, 1, `${a.vpRegime.k}：${a.vpRegime.txt}`);
    else if (a.vpRegime.dir === -1) add(0.5, -1, `${a.vpRegime.k}：${a.vpRegime.txt}`);
    else notes.push(`${a.vpRegime.k}：${a.vpRegime.txt}`);
  }
  if (a.risk?.mdd <= -30) notes.push(`近半年最大回撤 ${a.risk.mdd}%，屬高波動標的`);
  if (a.vForce?.dir === 1) add(0.8, 1, a.vForce.txt);
  else if (a.vForce?.dir === -1) add(0.8, -1, a.vForce.txt);
  if (a.pctile?.zone === 'high') add(0.6, -1, a.pctile.txt);
  else if (a.pctile?.zone === 'low') add(0.5, 1, a.pctile.txt);
  else if (a.pctile) notes.push(a.pctile.txt);

  // 同業比較：領先族群才是真強勢，落後族群代表資金不青睞
  const sec = sectorComparison(s.id);
  if (sec) {
    if (sec.rank === 1 && sec.total >= 3) add(1, 1, `${sec.sector}族群評分第一，為領頭羊`);
    else if (sec.rank <= Math.ceil(sec.total / 3)) add(0.6, 1, `${sec.sector}族群前段班（第 ${sec.rank}／${sec.total}）`);
    else if (sec.rank > sec.total * 0.66) add(0.8, -1, `${sec.sector}族群落後（第 ${sec.rank}／${sec.total}）`);
    if (sec.excess > 5) add(0.6, 1, `20日報酬超越同業平均 ${sec.excess.toFixed(1)}%`);
    else if (sec.excess < -5) add(0.6, -1, `20日報酬落後同業平均 ${Math.abs(sec.excess).toFixed(1)}%`);
    if (sec.sectorTrend === 'weak') notes.push(`${sec.sector}族群整體走弱（平均 ${sec.avgRet}%），逆勢做多較吃力`);
    else if (sec.sectorTrend === 'strong') notes.push(`${sec.sector}族群整體走強（平均 +${sec.avgRet}%），資金聚焦此類股`);
  }

  // 市場警示：處置股分盤交易，流動性風險凌駕一切技術訊號
  if (s._alert) {
    if (s._alert.level === 'punish') add(2.5, -1, s._alert.txt, 'risk');
    else add(1, -1, s._alert.txt, 'risk');
  }

  // 法人成本：現價相對法人平均成本的位置
  const icost = institutionalCost(s.id);
  if (icost) {
    if (icost.dir === 1) add(0.7, 1, icost.txt);
    else if (icost.dir === -1) add(0.9, -1, icost.txt);
    else notes.push(icost.txt);
  }

  // 營收動能加速度
  const rmom = revenueMomentum(s.id);
  if (rmom) {
    if (rmom.dir === 1) add(1, 1, rmom.txt);
    else if (rmom.dir === -1) add(1, -1, rmom.txt);
    else notes.push(rmom.txt);
  }

  // ⑦ 多週期一致性
  let mtfAligned = null;
  if (mtf?.length) {
    const dirs = mtf.map(m => m.score == null ? 0 : m.score > 55 ? 1 : m.score < 45 ? -1 : 0);
    const bn = dirs.filter(d => d === 1).length, sn = dirs.filter(d => d === -1).length;
    if (bn === 3) { mtfAligned = 'bull'; add(1, 1, '日線／週線／月線同步偏多'); }
    else if (sn === 3) { mtfAligned = 'bear'; add(1, -1, '三週期同步偏空'); }
    else if (bn >= 2) notes.push('多數週期偏多，短週期待確認');
    else if (sn >= 2) notes.push('多數週期偏空');
    else notes.push('各週期分歧，方向未明');
  }

  // ── 彙總：淨方向、一致性、信心度 ──
  // ⑧ 新聞面（保守小權重）：本週新聞明確點名此股或其產業才注入，
  // 關鍵字判讀非語意理解 — 權重刻意壓低，只作佐證不作主導
  // 新聞情緒是全站最弱的資料（關鍵字判多空，「跌深反彈」同時含跌與反彈）。
  // 降權：個股被 ≥2 則同向新聞點名才計小分（0.6）；單則與族群新聞只作註記。
  if (_newsSignals) {
    const st = _newsSignals.stocks[s.id];
    if (st && st.score !== 0) {
      const strong = Math.abs(st.score) >= 2 && st.items.length >= 2;
      const txt = `新聞面${st.score > 0 ? '利多' : '利空'}：「${st.items[0]}」${st.items.length > 1 ? `等 ${st.items.length} 則` : ''}`;
      if (strong) add(0.6, st.score > 0 ? 1 : -1, txt, 'news');
      else notes.push(`${txt}（單則／訊號弱，僅供參考）`);
    } else if (s.sector && _newsSignals.sectors[s.sector] && Math.abs(_newsSignals.sectors[s.sector].score) >= 2) {
      const sec = _newsSignals.sectors[s.sector];
      notes.push(`${s.sector}族群本週新聞面${sec.score > 0 ? '偏多' : '偏空'}（${sec.n} 則相關，僅供參考）`);
    }
  }

  // ⑨ 隔夜訊號（僅台積電與半導體族群，小權重）：ADR 於美股時段已先反映
  // 國際評價，對半導體開盤方向有直接領先性；其他族群不注入以免稀釋個股訊號
  const ovn = outlookData.overnight;
  if (ovn?.adr && (s.id === '2330' || ['半導體', 'IC設計', '記憶體', '封測', '砷化鎵', '半導體檢測'].includes(s.sector))) {
    const c = ovn.adr.chg1;
    if (Math.abs(c) >= 1.5)
      add(s.id === '2330' ? 0.8 : 0.5, c > 0 ? 1 : -1,
        `隔夜台積電 ADR ${c > 0 ? '+' : ''}${c}%${ovn.premium != null ? `（溢價 ${ovn.premium > 0 ? '+' : ''}${ovn.premium}%）` : ''}`, 'macro');
    if (s.id === '2330' && ovn.premium != null && Math.abs(ovn.premium) >= 4)
      notes.push(ovn.premium > 0
        ? `ADR 溢價 +${ovn.premium}% — 外資評價高於台股現價，開盤具補漲拉力`
        : `ADR 折價 ${ovn.premium}% — 外資評價低於台股現價，開盤有補跌壓力`);
  }

  // ── 證據家族化彙總 ──
  // 趨勢引擎、均線結構、年線、MACD、道氏結構、RS… 量的是同一件事（價格在漲）。
  // 逐項相加會讓一個訊號被數七次，「一致性 90%」很多時候只是一票灌成七票。
  // 改為：每項證據歸入家族，家族貢獻設上限；方向＝家族貢獻相加；
  // 一致性改在「家族之間」算 —— 七項趨勢證據同向只算一票。
  const fams = {};
  const famAdj = (() => { try { return familyCapAdj(); } catch { return {}; } })();
  for (const e of ev) {
    const f = evidenceFamily(e); e.fam = f;
    const o = fams[f] = fams[f] || { raw: 0, w: 0, n: 0 };
    o.raw += e.w * e.d; o.w += e.w; o.n++;
  }
  let dir = 0, absSum = 0;
  for (const [f, o] of Object.entries(fams)) {
    const cap = (FAMILY_CAP[f] ?? 2.0) * (famAdj[f] ?? 1);
    o.contrib = +Math.max(-cap, Math.min(cap, o.raw)).toFixed(2);
    dir += o.contrib; absSum += Math.abs(o.contrib);
  }
  const totalW = ev.reduce((acc, e) => acc + e.w, 0);
  const agr = absSum > 0 ? Math.abs(dir) / absSum : 0;   // 家族層級一致性：0=家族互相矛盾, 1=全部同向

  // ADX 於最後才放大方向：它衡量「趨勢強度」而非方向，
  // 必須在所有證據彙總後才知道要放大哪一邊（先前寫在中段會依程式碼順序誤判）
  if (a.adx >= 30 && Math.abs(dir) > 0.5) {
    const amp = Math.sign(dir) * (agr >= 0.5 ? 1 : 0.5);   // 證據矛盾時不宜全力放大
    dir += amp;
    notes.push(`ADX ${a.adx.toFixed(0)} 趨勢強勁，強化既有方向`);
  } else if (a.adx != null && a.adx < 20) {
    dir *= 0.8;    // 無趨勢盤整期，任何方向的訊號都應打折
    notes.push(`ADX ${a.adx.toFixed(0)} 無明確趨勢（盤整），訊號可信度降低`);
  }
  // 趨勢引擎判定為盤整市 → 整體再打折（Choppiness 高時趨勢類證據多為假訊號）
  if (a.trend?.phase === 'range' && Math.abs(dir) > 0.5) {
    dir *= 0.7;
    notes.push('趨勢引擎判定盤整市 — 淨方向已按盤整折價，突破確立前勿重倉');
  }

  // ⑧ 大盤環境：作為調節係數而非單純加減分
  // 空頭market做多本質上勝率較低，應整體壓抑而非扣固定分數
  const mktNorm = outlookData.norm ?? 0;
  if (mktNorm >= 15) { if (dir > 0) dir *= 1.15; notes.push(`大盤偏多（${Math.round(mktNorm)}），順風`); }
  else if (mktNorm <= -15) {
    if (dir > 0) dir *= 0.7;      // 逆風時多方訊號打折
    else dir *= 1.1;              // 空方訊號則被強化
    notes.push(`大盤偏空（${Math.round(mktNorm)}），做多逆風、訊號打折`);
  }

  // 信心度：一致性 × 證據充分度 —— 充分度看「有幾個家族發聲」，不看證據件數
  //（同一家族堆 20 件證據不等於充分，五個家族各一件才是）
  for (const [f, mult] of Object.entries(famAdj)) if (mult < 0.9 && fams[f]) notes.push(`🎓 家族校正：${FAMILY_NAME[f] || f}近 60 筆命中率偏低，貢獻上限 ×${mult}`);
  const famCount = Object.keys(fams).filter(f => f !== 'risk').length;
  const coverage = Math.min(1, famCount / 5);
  const conf = Math.round(agr * coverage * 100);

  const bull = ev.filter(e => e.d > 0).sort((x, y) => y.w - x.w).map(e => e.txt);
  const bear = ev.filter(e => e.d < 0).sort((x, y) => y.w - x.w).map(e => e.txt);

  // ── 綜合裁決 ──
  const nearHigh = price >= hi20 * 0.985;
  const nearSup = price <= sup * 1.03;
  // 立場需同時看方向與一致性：證據互相矛盾時（agr 低）不給極端結論
  let stance, stanceColor;
  if (dir >= 4 && agr >= 0.5) { stance = '強勢偏多'; stanceColor = 'var(--bull)'; }
  else if (dir >= 2) { stance = agr >= 0.35 ? '偏多' : '偏多（訊號分歧）'; stanceColor = 'var(--bull)'; }
  else if (dir <= -3 && agr >= 0.5) { stance = '明顯偏空'; stanceColor = 'var(--bear)'; }
  else if (dir <= -1) { stance = agr >= 0.35 ? '轉弱' : '轉弱（訊號分歧）'; stanceColor = 'var(--yellow)'; }
  else { stance = '中性觀望'; stanceColor = 'var(--text2)'; }

  // ── 建議持有期 ──
  let horizon, horizonDays;
  if (a.adx >= 30 && a.ema50 && a.ema200 && a.ema50 > a.ema200 && dir >= 2) { horizon = '中長期上升結構'; horizonDays = '均線多頭排列且趨勢強度足夠，結構通常延續數週至數月'; }
  else if (dir >= 2) { horizon = '短期偏多結構'; horizonDays = '動能偏正但趨勢尚未確立，關注是否站穩 EMA20'; }
  else if (dir <= -1) { horizon = '下降結構'; horizonDays = '均線與動能皆偏空，尚無止穩訊號'; }
  else { horizon = '區間震盪'; horizonDays = '方向未明，等待突破或跌破區間表態'; }


  return {
    dir, conf, agr, evidence: ev, fams, stance, stanceColor, bull, bear, notes,
    horizon, horizonDays, atr, atrPct, ret20Z, flowPct,
    sup: +sup.toFixed(2), res: +res.toFixed(2), hi20: +hi20.toFixed(2), lo20: +lo20.toFixed(2),
    ret5, ret20, mtfAligned, oi, price,
  };
}

// 綜合研判卡（純分析：多空傾向、關鍵價位、證據，不含交易指令）
function renderManagerVerdict(s) {
  const el = document.getElementById('setup-body');
  if (!el) return;
  const m = buildManagerAnalysis(s);
  if (!m) { el.innerHTML = '<p style="color:var(--text3);font-size:0.85rem">數據不足，無法生成研判</p>'; return; }

  // 研判強度轉換為 0~100 的信心刻度，比原始加權分數直觀
  const conf = Math.max(0, Math.min(100, Math.round(50 + m.dir * 8)));
  const dist = v => ((v - m.price) / m.price * 100);

  el.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px">
      <span style="font-size:1.05rem;font-weight:800;color:${m.stanceColor}">${m.stance}</span>
      <span style="font-size:0.7rem;color:var(--text3)">多空傾向 ${conf}/100</span>
      <span style="font-size:0.7rem;color:${m.agr >= 0.6 ? 'var(--bull)' : m.agr >= 0.4 ? 'var(--yellow)' : 'var(--bear)'}">
        訊號一致性 ${(m.agr * 100).toFixed(0)}%${m.agr < 0.4 ? '（證據分歧）' : ''}</span>
    </div>
    <div style="height:8px;border-radius:4px;background:linear-gradient(90deg,var(--bear),var(--yellow),var(--bull));position:relative;margin-bottom:14px">
      <div style="position:absolute;top:-3px;left:${conf}%;width:4px;height:14px;background:var(--text1);border-radius:2px;transform:translateX(-50%)"></div>
    </div>

    <div class="setup-grid">
      <div class="setup-item"><div class="setup-lbl">近期壓力</div><div class="setup-val" style="color:var(--bear)">${m.res}</div><div class="setup-note">距現價 +${dist(m.res).toFixed(1)}%</div></div>
      <div class="setup-item"><div class="setup-lbl">近期支撐</div><div class="setup-val" style="color:var(--bull)">${m.sup}</div><div class="setup-note">距現價 ${dist(m.sup).toFixed(1)}%</div></div>
      <div class="setup-item"><div class="setup-lbl">20 日區間</div><div class="setup-val" style="font-size:0.95rem">${m.lo20} ~ ${m.hi20}</div><div class="setup-note">目前位於 ${(((m.price - m.lo20) / (m.hi20 - m.lo20 || 1)) * 100).toFixed(0)}% 位置</div></div>
      <div class="setup-item"><div class="setup-lbl">日均波動 ATR</div><div class="setup-val">${m.atrPct.toFixed(1)}%</div><div class="setup-note">${m.atrPct >= 3 ? '高波動股' : m.atrPct >= 1.5 ? '波動適中' : '低波動股'}</div></div>
    </div>

    <div style="margin-top:12px;padding:10px 12px;background:rgba(255,255,255,0.02);border-radius:8px">
      <div style="font-size:0.72rem;color:var(--text3);margin-bottom:3px">📅 趨勢時間結構</div>
      <div style="font-size:0.85rem;font-weight:600;color:var(--text1)">${m.horizon}</div>
      <div style="font-size:0.74rem;color:var(--text3);margin-top:2px">${m.horizonDays}</div>
    </div>

    ${(m.bull.length || m.bear.length) ? `<div style="margin-top:12px">
      <div style="font-size:0.72rem;color:var(--text3);margin-bottom:6px">研判依據</div>
      <div style="display:flex;flex-direction:column;gap:5px">
      ${m.bull.map(t => `<div style="font-size:0.78rem;color:var(--bull)">＋ ${t}</div>`).join('')}
      ${m.bear.map(t => `<div style="font-size:0.78rem;color:var(--bear)">－ ${t}</div>`).join('')}
      ${m.notes.map(t => `<div style="font-size:0.76rem;color:var(--text3)">· ${t}</div>`).join('')}
      </div>
    </div>` : ''}
    ${entryPlanHtml(s, m)}
    <p style="font-size:0.75rem;color:var(--text3);margin-top:12px">⚠ 以上為技術面與籌碼面的規則化分析，僅供研究參考，非投資建議。</p>`;
  try { renderTraderView(s); } catch (e) { console.warn('交易員視角渲染失敗:', e); }
}

// ── AI 進場建議（做多）───────────────────────────────────────────────────────
// 在所有分析（技術／基本面／籌碼／量價／多週期）完成後才生成，
// 條件不足時明確說明「不建議進場」而非硬給一組數字。
// ── 續漲動力鏈與「已反映」檢查 ──────────────────────────────────────────────
// 股票要漲通常是：利多發酵 → 公司賺更多 → 市場上修 → 股價漲。
// 進場前要能說出這條鏈的哪一環正在發生；說不出來，買的只是氣氛。
// 另外：你剛知道 ≠ 市場剛知道 —— 人人都知道的利多大概率已 price in。
function catalystChain(s, m) {
  const a = s.analysis;
  const links = [];
  const rm = revenueMomentum(s.id);
  if (rm?.dir === 1) links.push({ k: 'earn', txt: `公司賺更多：${rm.txt}` });
  else if (s.rev?.yoy >= 15) links.push({ k: 'earn', txt: `公司賺更多：月營收年增 +${s.rev.yoy.toFixed(0)}%（持續）` });
  const ns = _newsSignals?.stocks?.[s.id];
  const secNs = s.sector ? _newsSignals?.sectors?.[s.sector] : null;
  if (ns?.score > 0) links.push({ k: 'news', txt: `利多發酵：新聞點名偏多「${ns.items?.[0] || ''}」` });
  else if (secNs?.score >= 2) links.push({ k: 'news', txt: `利多發酵：${s.sector}族群近 7 日新聞偏多${secNs.items?.[0]?.h ? `「${secNs.items[0].h}」` : ''}` });
  const st = instStreak(s.id);
  if (st?.dir > 0 && st.days >= 3) links.push({ k: 'upgrade', txt: `市場上修：法人連 ${st.days} 日買超（累計 ${st.total.toLocaleString()} 張）` });
  else if (s._fgnTrend?.delta > 0) links.push({ k: 'upgrade', txt: `市場上修：外資持股比率上升中（+${s._fgnTrend.delta}pp）` });
  let rot = null;
  try { rot = sectorStatsCached().find(g => g.sector === s.sector)?.rotation; } catch {}
  if (rot?.state === 'in') links.push({ k: 'flow', txt: `資金流入：${s.sector}族群輪動加速中（5 日 +${rot.r5}%）` });
  const ev = (() => { try { return imminentEvents(10).filter(e => /營收|財報|法說/.test(e.name)).slice(0, 1); } catch { return []; } })();
  if (ev.length) links.push({ k: 'event', txt: `即將驗證：${ev[0].days === 0 ? '今日' : `${ev[0].days} 天後`}${ev[0].name} — 論點會被數字檢驗` });

  // 已反映程度：漲很多 ≠ 貴，但「漲很多＋高位階＋人人都在講」= 利多大概率已反映
  const closes = s.ohlcv?.map(b => b.close) || [];
  const r20 = closes.length >= 21 ? (a.price - closes[closes.length - 21]) / closes[closes.length - 21] * 100 : 0;
  const buzz = (ns?.score ?? 0) + (secNs?.score ?? 0);
  const pricedIn = r20 >= 15 && a.pctile?.zone === 'high' && buzz >= 2;
  const pricedInTxt = pricedIn
    ? `⚠ 利多可能已反映：20 日已漲 ${r20.toFixed(0)}%、位於長期高位階、新聞討論度高 — 你剛知道，不代表市場剛知道`
    : (r20 >= 15 ? `20 日已漲 ${r20.toFixed(0)}% — 漲多≠貴，但要確認接下來靠什麼續漲` : null);

  return {
    links, n: links.length, pricedIn, pricedInTxt,
    verdict: links.length >= 2 ? `續漲動力明確（${links.length} 環）` : links.length === 1 ? '續漲動力單薄（僅 1 環）— 若這環消失就沒有理由續抱' : '❌ 說不出續漲動力 — 買的可能只是氣氛，錢會變成別人的養分',
    weak: links.length < 1,
  };
}

function buildEntryPlan(s, m, opts = {}) {
  const a = s.analysis;
  if (!a || !m) return null;
  const price = m.price;
  const atr = m.atr || price * 0.02;
  const lows = s.ohlcv.map(d => d.low);
  const mode = opts.mode || 'breakout';

  // 只在偏多結構才給進場建議（先以做多為主）；均值回歸例外：價在 EMA50 上即可
  if (m.dir < 1.5 && !(mode === 'meanrev' && a.ema50 && price > a.ema50 && m.dir >= 0.5)) {
    return { ok: false, why: m.dir <= -1
      ? '目前為偏空/轉弱結構，不建議做多進場。待站回均線且動能轉正後再評估。'
      : '多空拉鋸、方向未明，勝率不足。建議等待突破區間或回測支撐止穩後再評估。' };
  }
  // 處置股採分盤撮合，進出困難且波動極端 — 不論技術面多強都不給進場建議
  if (s._alert?.level === 'punish') {
    return { ok: false, why: '此股目前為「處置股」，採分盤撮合交易，流動性受限且波動劇烈，不建議進場。待處置期滿恢復正常交易後再評估。' };
  }

  // 證據互相矛盾時，方向分數再高也不宜進場（避免「多空各半但淨值偏多」的假訊號）
  if (m.agr < 0.3) {
    return { ok: false, why: `多空證據高度分歧（一致性僅 ${(m.agr * 100).toFixed(0)}%），` +
      `雖然淨方向偏多，但看多與看空理由勢均力敵，此時進場等同賭方向。建議等訊號收斂後再評估。` };
  }

  // 進場區間：理想為回踩支撐/EMA20，上緣不追過現價太多
  const pullback = Math.max(
    a.ema20 && a.ema20 < price ? a.ema20 : 0,
    m.sup,
    price - atr * 1.2
  );
  const lo = +Math.min(pullback, price).toFixed(2);
  const hi = +Math.min(price * 1.01, Math.max(lo * 1.015, price)).toFixed(2);

  // ── 進場依據：大戶籌碼 / 基本面 / 技術面三個面向的支撐 ──
  const support = { chips: [], fund: [], tech: [] };
  // 大戶偵測結果（已通過陷阱檢查者）直接寫進進場理由 — 不再獨立推播
  const wh = whaleFor(s.id);
  if (wh) support.chips.push(`🐋 大戶動向：${wh.sig.slice(0, 2).join('；')}（已通過誘多/出貨陷阱檢查）`);
  // 官方額外資料集（借券／董監質押／庫藏股／營益分析／減資…）：
  // 多方訊號進「依據」、空方訊號進「資料面警示」—— 進場前兩邊都要看得到
  const dataWarns = [];
  if (s._oapi) {
    for (const [path, row] of Object.entries(s._oapi)) {
      for (const [k, v] of Object.entries(row)) {
        const sig = oapiFieldSignal(path, k, v, s);
        if (!sig || sig.w <= 0 || sig.dir === 0) continue;
        if (sig.dir > 0) (/營業利益率|純益率/.test(sig.label) ? support.fund : support.chips).push(`📚 ${sig.txt}`);
        else dataWarns.push(sig.txt);
      }
    }
  }
  // 大戶籌碼
  const streak = instStreak(s.id);
  if (s.foreign > 1000) support.chips.push(`外資買超 ${s.foreign.toLocaleString()} 張`);
  else if (s.foreign > 200) support.chips.push(`外資小幅買超 ${s.foreign.toLocaleString()} 張`);
  if (streak?.dir > 0 && streak.days >= 2) support.chips.push(`外資＋投信連 ${streak.days} 日買超（累計 ${streak.total.toLocaleString()} 張${streak.pctCap != null ? `，佔股本 ${streak.pctCap.toFixed(2)}%` : ''}）`);
  { const tr = instStreak(s.id, { who: 'i' }); if (tr?.dir > 0 && tr.days >= 3) support.chips.push(`投信連 ${tr.days} 日買超${tr.pctCap != null ? `（佔股本 ${tr.pctCap.toFixed(2)}%）` : ''}`); }
  if (s._finTrend && !s._finTrend.pending && (s._finTrend.turnaround || s._finTrend.epsYoY >= 10)) support.fund.push(s._finTrend.txt);
  if (s.investment > 500) support.chips.push(`投信買超 ${s.investment.toLocaleString()} 張`);
  if (m.oi?.shortFinRatio >= 30) support.chips.push(`券資比 ${m.oi.shortFinRatio.toFixed(0)}%，具軋空動能`);
  if (m.oi?.dFin < 0 && s.foreign > 0) support.chips.push('融資減少但外資買進，籌碼由散戶轉入法人');
  // 基本面
  const rev = s.rev, fin = s._fin, fd = s._fd;
  if (rev?.yoy >= 10) support.fund.push(`月營收年增 +${rev.yoy.toFixed(1)}%`);
  if (rev?.cumYoy >= 10) support.fund.push(`累計營收年增 +${rev.cumYoy.toFixed(1)}%`);
  if (fin?.grossMargin >= 30) support.fund.push(`毛利率 ${fin.grossMargin.toFixed(1)}%`);
  if (fin?.netMargin >= 8) support.fund.push(`淨利率 ${fin.netMargin.toFixed(1)}%`);
  if (fd?.pe > 0 && fd.pe < 20) support.fund.push(`本益比 ${fd.pe.toFixed(1)}x 合理`);
  if (fd?.divYield >= 0.04) support.fund.push(`殖利率 ${(fd.divYield * 100).toFixed(1)}%`);
  // 技術面
  if (a.ema20 && lo <= a.ema20 * 1.02 && lo >= a.ema20 * 0.98) support.tech.push(`進場區貼合 EMA20（${a.ema20.toFixed(2)}）`);
  if (m.sup && lo <= m.sup * 1.03) support.tech.push(`進場區位於支撐 ${m.sup} 之上`);
  if (a.ema50 && price > a.ema50) support.tech.push(`站穩季線 EMA50（${a.ema50.toFixed(2)}）`);
  if (a.ema200 && price > a.ema200) support.tech.push('位於年線之上，長期結構偏多');
  if (a.macd?.macd > a.macd?.signal) support.tech.push('MACD 金叉');
  if (a.adx >= 25) support.tech.push(`ADX ${a.adx.toFixed(0)} 趨勢確立`);
  if (a.diverg?.type === 'confirm') support.tech.push('量價同步，漲勢有量能支撐');
  if (m.mtfAligned === 'bull') support.tech.push('日線／週線／月線同步偏多');

  // ── 離場（停損）：取結構低點與 ATR 緩衝的較低者，並說明依據 ──
  const low5 = Math.min(...lows.slice(-5));
  const struct = Math.min(m.sup, low5);
  // 支撐命中率（日評）：近期支撐常被跌破 → 停損多留 1% 緩衝，少被掃
  const srS = (() => { try { return srStats(); } catch { return null; } })();
  const supBuf = srS && srS.supN >= 30 && srS.supPct < 50 ? 0.98 : 0.99;
  let stop = +Math.min(struct * supBuf, lo - atr).toFixed(2);
  if (stop >= lo) stop = +(lo - atr).toFixed(2);
  // 上限保護：突破創新高時結構支撐可能離得很遠，
  // 停損距離超過 8% 或 3×ATR 就改用較近者，避免單筆風險過大
  const tuned = opts.tuned || null;
  const maxRisk = Math.min(lo * 0.08, atr * (tuned?.stopATR ?? 3));
  let stopCapped = false;
  if (lo - stop > maxRisk) { stop = +(lo - maxRisk).toFixed(2); stopCapped = true; }
  // 實證停損收緊：贏單 MAE90×1.3（＋至少 1.2×ATR 底線）明顯窄於結構停損時，
  // 改用實證距離 — 同樣的資金風險可以放大部位，且被掃出的機率有數據背書
  let stopAdaptive = false;
  const _est = (() => { try { return expectancyStats(); } catch { return null; } })();
  if (_est?.mae90 != null && _est.maeN >= 8) {
    const empDist = Math.max(_est.mae90 * 1.3, atr / lo * 100 * 1.2);   // % 距離
    if (empDist < (lo - stop) / lo * 100 * 0.8) {
      stop = +(lo * (1 - empDist / 100)).toFixed(2);
      stopAdaptive = true; stopCapped = false;
    }
  }
  const riskPct = (lo - stop) / lo * 100;
  const stopBasis = [];
  if (stopAdaptive) {
    stopBasis.push(`依實績收緊：九成贏單最大回撤 ≤${_est.mae90}%（樣本 ${_est.maeN}），停損設 ${riskPct.toFixed(1)}%（MAE90×1.3，含 ATR 底線）— 結構停損偏寬會白扛風險`);
  } else if (stopCapped) {
    stopBasis.push(`結構支撐距離過遠，改以風險上限 ${riskPct.toFixed(1)}%（${(maxRisk / atr).toFixed(1)}×ATR）設定`);
  } else {
    if (m.sup && stop < m.sup) stopBasis.push(`低於支撐位 ${m.sup}（跌破代表支撐失守${srS?.supN >= 30 ? `；近期支撐被測試時守住率 ${srS.supPct}%${supBuf === 0.98 ? '，偏低故多留 1% 緩衝' : ''}` : ''}）`);
    if (stop < low5) stopBasis.push(`低於近 5 日最低 ${low5.toFixed(2)}`);
    stopBasis.push(`保留 ${((lo - stop) / atr).toFixed(1)}×ATR 緩衝，避免日常波動誤觸`);
  }
  if (a.ema50 && stop < a.ema50) stopBasis.push('位於季線之下，跌破即中期轉弱');
  // 跳空頻繁的股票：停損常以更差的開盤價成交，事前講清楚，部位也該比計畫再小一點
  try { const gf = setupProfile(s).gapFreq; if (gf != null && gf >= 0.08) stopBasis.push(`⚠ 此股近 120 日有 ${(gf * 100).toFixed(0)}% 交易日開盤跳空 ≥3%，停損可能被跳過、以開盤價成交 — 實際虧損可能大於 ${riskPct.toFixed(1)}%`); } catch {}
  // 訂單塊支撐：停損若已在多方 OB 之下，代表「大單建倉區被吃掉」才認賠，邏輯更乾淨
  // 量價位置：停損在價值區下緣／尾部低點之下較乾淨；落在 POC 密集區內容易被來回洗掉
  if (a.prof) {
    const pf = a.prof;
    if (pf.tail?.type === 'buy' && stop < pf.tail.price) stopBasis.push(`低於長下影尾部 ${pf.tail.price}（買方拒絕的價位被跌破才停損）`);
    else if (pf.val && stop < pf.val && pf.val < lo) stopBasis.push(`低於價值區下緣 VAL ${pf.val}（跌出價值區＝換手結構轉弱）`);
    if (Math.abs(stop - pf.poc) / pf.poc <= 0.01) stopBasis.push(`⚠ 停損貼近 POC ${pf.poc}（成交最密集處），易被來回洗掉 — 可考慮放到 ${pf.lvnBelow && pf.lvnBelow < stop ? `低量斷層 ${pf.lvnBelow}` : '密集區下方'} 之下並縮小部位`);
    if (pf.poorLow && stop > pf.poorLow.price && stop - pf.poorLow.price <= (lo - stop)) stopBasis.push(`⚠ 下方平底 ${pf.poorLow.price} 常被回測，停損在它上方容易被掃到`);
  }
  if (a.ob?.support) stopBasis.push(stop < a.ob.support.bottom
    ? `低於多方訂單塊 ${a.ob.support.bottom}~${a.ob.support.top}（該區大單被吃光才停損）`
    : `⚠ 停損落在多方訂單塊 ${a.ob.support.bottom}~${a.ob.support.top} 之內，易被該區震盪掃出`);

  // ── 止盈：先找上方是否存在真實壓力，沒有就續抱 ──
  const r = lo - stop;
  // 壓力必須是「先前」形成的價位 —— 排除最近 3 根 K，
  // 否則今天自己的最高價會被當成壓力，突破創新高的股票將永遠判不出「無壓力」
  const highs = s.ohlcv.map(d => d.high);
  const prior = highs.slice(0, -3);
  const priorHi20 = prior.length >= 20 ? Math.max(...prior.slice(-20)) : null;
  const priorHi60 = prior.length >= 60 ? Math.max(...prior.slice(-60)) : null;
  // 直接取真實偵測到的壓力位（m.res 在無壓力時會退回 hi20，含今日高點，不可用）
  const realRes = calcSR(s.ohlcv).resistances || [];
  const resList = [];
  // 門檻設 1.5%：今日自身高點通常僅高於收盤 1% 內，藉此濾掉「假壓力」
  for (const v of realRes) if (v > price * 1.015) resList.push({ v: +v.toFixed(2), why: '前波壓力區' });
  if (priorHi20 > price * 1.015) resList.push({ v: +priorHi20.toFixed(2), why: '前 20 日高點' });
  if (priorHi60 > price * 1.015) resList.push({ v: +priorHi60.toFixed(2), why: '前 3 個月高點' });
  if (a.boll?.upper > price * 1.015) resList.push({ v: +a.boll.upper.toFixed(2), why: '布林上軌' });
  // 訂單塊與成交量分佈：真實有掛單／有換手的價位，比純圖形壓力更貼近實際賣壓
  if (a.ob?.resist && a.ob.resist.bottom > price * 1.015) resList.push({ v: +a.ob.resist.bottom.toFixed(2), why: '空方訂單塊下緣' });
  if (a.vp?.vah > price * 1.015) resList.push({ v: +a.vp.vah.toFixed(2), why: '價值區上緣 VAH' });
  if (a.vp?.poc > price * 1.015) resList.push({ v: +a.vp.poc.toFixed(2), why: '最大量價位 POC' });
  // 量價痕跡：未回測的週 POC 有磁吸力、平頂前高是未完成的拍賣 —— 都是價格常回去的地方，適合當目標
  if (a.prof?.nakedAbove?.price > price * 1.015) resList.push({ v: a.prof.nakedAbove.price, why: '未回測週 POC（磁吸目標）' });
  if (a.prof?.poorHigh?.price > price * 1.015) resList.push({ v: a.prof.poorHigh.price, why: '平頂前高（拍賣未完成，常被再測）' });
  resList.sort((x, y) => x.v - y.v);
  // 合併過近的壓力（相差 <1% 視為同一區，避免目標一與目標二顯示同價位）
  const merged = [];
  for (const r0 of resList) {
    const prev = merged[merged.length - 1];
    if (prev && (r0.v - prev.v) / prev.v < 0.01) { prev.why += `／${r0.why}`; continue; }
    merged.push({ ...r0 });
  }
  resList.length = 0; resList.push(...merged);

  const nearHigh = priorHi60 ? price >= priorHi60 * 0.995 : false; // 已站上前 3 個月高點
  const hasResistance = resList.length > 0;

  let t1 = null, t2 = null, targetNote = '', holdOn = false;
  if (hasResistance) {
    t1 = +resList[0].v.toFixed(2);
    // 目標二必須高於目標一：只有單一壓力時，用 3R 與「突破後延伸 4%」取較高者，
    // 否則遠壓力（如 +16%）搭配較小的 3R 會算出比目標一還低的目標二
    t2 = resList[1] ? +resList[1].v.toFixed(2) : +Math.max(lo + r * 3, t1 * 1.04).toFixed(2);
    if (t2 <= t1) t2 = +(t1 * 1.04).toFixed(2);
    targetNote = resList[1]
      ? `第一目標為${resList[0].why} ${t1}，其上為${resList[1].why} ${t2}`
      : `第一目標為${resList[0].why} ${t1}；上方已無其他壓力，突破後延伸看 ${t2}`;
  } else {
    holdOn = true;
    targetNote = nearHigh
      ? '股價已突破近 3 個月高點，上方無套牢賣壓與明顯壓力區 → 不設固定停利，持續持倉'
      : '上方無明顯壓力區 → 不設固定停利，持續持倉';
  }
  // 停利到達率校準：原目標過去只有不到 35% 的單跑得到 → 第一目標拉近到約 45% 跑得到的距離（至少 1R），
  // 原目標留作第二目標。樣本 ≥15 筆才啟用；模擬單用同一個目標，所以紀錄與建議一致。
  let reach = null;
  try {
    const RS = reachStats();
    if (!holdOn && t1 && r > 0 && RS.n >= 15) {
      const R1 = (t1 - lo) / r, p1 = RS.prob(R1);
      reach = { n: RS.n, prob: Math.round(p1 * 100), adjusted: false };
      if (p1 < 0.35) {
        const Rs = Math.max(1, Math.min(R1, RS.q(0.55)));
        if (Rs < R1 - 0.05) {
          const orig = t1;
          t2 = orig; t1 = +(lo + Rs * r).toFixed(2);
          reach = { n: RS.n, prob: Math.round(RS.prob(Rs) * 100), adjusted: true, origProb: Math.round(p1 * 100), orig };
          targetNote += `；依實績調整：原目標 ${orig} 過去約 ${reach.origProb}% 的單跑得到，第一目標拉近到 ${t1}（約 ${reach.prob}% 到得了），${orig} 改為第二目標`;
        }
      }
    }
  } catch {}
  // 續抱時的移動停利基準（隨股價墊高，鎖住獲利）
  const trail = +Math.max(price - atr * 2, a.ema20 || 0).toFixed(2);

  // ── 三情境估算（樂觀／中性／悲觀）：買之前先知道「看對賺多少、看錯賠多少」──
  // 不求精準（也不可能），但不對稱的單（樂觀 +8%、悲觀 -15%）在這裡就會被攔下。
  const scen = (() => {
    const neutral = t1 ? (t1 - lo) / lo * 100 : atr * Math.sqrt(5) / lo * 100;
    // 樂觀：有第二壓力用第二壓力；續抱型（上方無壓力）用趨勢延續估計
    // （近 20 日漲幅與 20 日 ATR 擴散取大者），且永遠 ≥ 中性 ×1.3
    let optimistic = t2 ? (t2 - lo) / lo * 100 : null;
    const trendExt = Math.max(m.ret20 > 0 ? m.ret20 : 0, atr * Math.sqrt(20) / lo * 100);
    if (optimistic == null || holdOn) optimistic = Math.max(optimistic ?? 0, trendExt);
    optimistic = Math.max(optimistic, neutral * 1.3);
    // 悲觀：結構支撐失守後的下一層（VAL／多方 OB 下緣／季線／近半年回撤）取最深者，不只是停損
    const deeper = [];
    if (a.vp?.val > 0 && a.vp.val < lo) deeper.push((a.vp.val - lo) / lo * 100);
    if (a.ob?.support?.bottom > 0 && a.ob.support.bottom < lo) deeper.push((a.ob.support.bottom - lo) / lo * 100);
    if (a.ema50 > 0 && a.ema50 < lo) deeper.push((a.ema50 - lo) / lo * 100);
    if (a.risk?.mdd != null) deeper.push(Math.max(a.risk.mdd, -60) * 0.6);   // 歷史最大回撤的六成
    // 悲觀＝停損失守後跌到「下一層」結構位（候選由淺到深取第二層），
    // 不取最深者 —— 一律取最深會把每筆單都判成不對稱，等於永遠不能買
    const sortedD = [...deeper].sort((x, y) => y - x);            // 由淺（接近 0）到深
    const pick = sortedD.length >= 2 ? sortedD[1] : sortedD[0];
    const pessimistic = pick != null ? Math.min(pick, -riskPct) : -Math.max(riskPct * 2, 8);
    // 不對稱：悲觀虧損逼近甚至超過樂觀獲利（續抱型無固定上限，門檻放寬為 1.0）
    const asym = Math.abs(pessimistic) > optimistic * (holdOn ? 1.0 : 0.8);
    return { optimistic: +optimistic.toFixed(1), neutral: +neutral.toFixed(1), pessimistic: +pessimistic.toFixed(1), asym,
             txt: asym ? `⚠ 不對稱：樂觀約 +${optimistic.toFixed(0)}% 但悲觀約 ${pessimistic.toFixed(0)}% — 好公司買在錯的價格一樣是壞投資，寧可等` 
                       : `樂觀 +${optimistic.toFixed(0)}%／中性 +${neutral.toFixed(0)}%／悲觀 ${pessimistic.toFixed(0)}% — 賠率合理` };
  })();

  // ── 續漲動力：接下來靠什麼漲？說不出來就是買氣氛 ──
  const cat = catalystChain(s, m);
  const trap = trapAnalysis(s);

  // 部位規模：預設單筆風險 2%；有 ≥30 筆實績時改用半凱利（上限 2%、下限 0.5%）
  // — 凱利對參數誤差極敏感，永遠只用半凱利且封頂，這不是保守是常識
  const capital = parseFloat(localStorage.getItem('capital') || '1000000');
  const riskPerShare = lo - stop;
  const est = (() => { try { return expectancyStats(); } catch { return null; } })();
  let riskFrac = est?.kelly != null ? est.kelly / 100 : 0.02;
  if (outlookData.regime?.vol?.level === 'high') riskFrac *= 0.75;   // 高波動位階：部位縮至 3/4
  const cdown = (() => { try { return systemCooldown(); } catch { return { on: false, factor: 1 }; } })();
  riskFrac *= cdown.factor;                                          // 系統冷卻：連虧／期望值轉負 → 減半
  // 高 Beta 縮部位：β≥1.5 的股票一樣的停損距離實際波動更大，風險預算等比縮小（最低 ×0.6）
  const beta = (() => { try { return stockBeta(s); } catch { return null; } })();
  const betaAdj = beta != null && beta >= 1.5 ? Math.max(0.6, 1.3 / beta) : 1;
  riskFrac *= betaAdj;
  const maxLossAmt = capital * riskFrac;
  const stopShares = riskPerShare > 0 ? Math.floor(maxLossAmt / riskPerShare / 1000) : 0;
  // 災難情境法：部位上限 = 最多能接受賠的錢 ÷ 最慘可能跌幅。
  // 「有 1000 萬最多賠 100 萬、這隻最慘跌 50% → 上限 200 萬」— 不管多看好都不歐印。
  const maxAcceptPct = parseFloat(localStorage.getItem('max-accept-loss') || '10');   // 佔資金 %
  const worstDrop = Math.max(Math.abs(scen.pessimistic), riskPct, 5) / 100;
  const disasterCap = capital * (maxAcceptPct / 100) / worstDrop;                  // 元
  const disasterShares = Math.floor(disasterCap / lo / 1000);
  let shares = Math.max(0, Math.min(stopShares, disasterShares));
  let sizingBasis = shares === disasterShares && disasterShares < stopShares ? 'disaster' : 'stop';
  // 流動性上限：部位不得超過日均成交金額 5% —— 出場那天不能自己把價格砸下去
  const avgTo = avgTurnover20(s);
  const liqShares = avgTo != null ? Math.floor(avgTo * SWING_MAX_PART / lo / 1000) : null;
  if (liqShares != null && liqShares < shares) { shares = liqShares; sizingBasis = 'liquidity'; }
  // 不足一張：改算零股（股），高價股不是不能買，是要用對單位
  const rawShares = Math.min(riskPerShare > 0 ? maxLossAmt / riskPerShare : 0, disasterCap / lo, liqShares != null ? avgTo * SWING_MAX_PART / lo : Infinity);
  const oddLot = shares === 0 && rawShares >= 100 ? Math.floor(rawShares / 100) * 100 : null;
  const posValue = shares * 1000 * lo;
  const sizing = shares > 0 || oddLot ? {
    shares, capital, posValue,
    posPct: +(posValue / capital * 100).toFixed(1),
    maxLoss: Math.round((shares > 0 ? shares * 1000 : oddLot) * riskPerShare),
    riskPctUsed: +(riskFrac * 100).toFixed(1),
    kellyBased: est?.kelly != null,
    stopShares, disasterShares, sizingBasis, maxAcceptPct, worstDropPct: +(worstDrop * 100).toFixed(1),
    liqShares, avgTurnover: avgTo, oddLot, cooldown: cdown.on ? cdown.txt : null,
    beta, betaAdj: +betaAdj.toFixed(2),
  } : null;

  // ── 嚴謹檢查：流動性／週線級別／事件視窗 —— 推薦之前先問「進得去出得來嗎、大級別同意嗎、有沒有地雷日」
  const liq = { avgTurnover: avgTo, ok: avgTo == null ? null : avgTo >= SWING_MIN_TURNOVER,
                txt: avgTo == null ? '成交金額資料不足' : `日均成交 ${(avgTo / 1e8).toFixed(2)} 億${avgTo >= SWING_MIN_TURNOVER ? '' : '（低於 3,000 萬門檻，進出滑價風險高）'}` };
  const wk = (() => { try { return weeklyBias(s); } catch { return { dir: 0, txt: '週線資料不足' }; } })();
  const evt = [];
  try {
    const xd = upcomingExDiv(s.id, 5);
    if (xd) evt.push({ k: 'exdiv', days: xd.days, txt: `${xd.days} 天後除息（${xd.date}）— 除息缺口會扭曲停損位置，填不填息是另一場賭局` });
    const ed = earningsDeadline(5);
    if (ed) evt.push({ k: 'earn', days: ed.days, txt: `${ed.label}截止日 ${ed.d}（${ed.days} 天內）— 截止前壓底線公布，暴雷跳空常見` });
    // 月營收公布期限：每月 10 日前。7~10 日之間進場，等於在營收開牌前押注
    const dNum = +twClock().date.slice(8, 10);
    if (dNum >= 7 && dNum <= 10) evt.push({ k: 'rev', days: 10 - dNum, txt: `月營收公布期限${10 - dNum === 0 ? '今日' : ` ${10 - dNum} 天內`}（每月 10 日前）— 營收若不如預期常見開盤跳空` });
  } catch {}

  // 教訓學習回饋：過去重複虧損的進場情境再次出現 → 明確警告
  const lessonWarns = [];
  try {
    for (const pat of journalInsights()) {
      const hit =
        (pat.label === 'RSI 過熱時進場' && a.rsi >= 70) ||
        (pat.label === '訊號分歧仍進場' && m.agr < 0.4) ||
        (pat.label === '高檔位階追價' && a.pctile?.zone === 'high') ||
        (pat.label === '大盤逆風做多' && (outlookData.norm ?? 0) <= -15) ||
        (pat.label.includes('族群連續虧損') && pat.label.startsWith(getStockList().find(x => x.id === s.id)?.sector ?? '∅'));
      if (hit) lessonWarns.push(pat.grade === 'firm'
        ? `過去在「${pat.label}」情境已虧損 ${pat.n} 筆 — ${pat.advice}`
        : `「${pat.label}」情境已虧損 ${pat.n} 筆（樣本少，參考性低）— ${pat.advice}`);
    }
  } catch {}

  // 分批進出場：突破當下半倉、回測不破補半倉；出場 T1 減半（回測驗證的規則）、
  // T2 清倉、剩餘移動停利。單點進出把「試錯成本」全押在一個價位上，分批把它攤開。
  const addLv = Math.max(m.sup || 0, a.ob?.support?.top || 0, a.ema20 || 0);
  const scale = {
    e1: `於進場區 ${lo}~${hi} 先進半倉（試探部位）`,
    e2: addLv > 0 && addLv < lo
      ? `回測 ${+addLv.toFixed(2)}（${addLv === a.ob?.support?.top ? '多方訂單塊上緣' : addLv === m.sup ? '支撐位' : 'EMA20'}）不破、止穩再補半倉`
      : '突破進場區上緣且量增時補半倉（順勢加碼，不向下攤平）',
    x1: t1 ? `觸及目標一 ${t1} 先減半（落袋一半，剩餘零成本追趨勢）` : null,
    x2: t2 ? `觸及目標二 ${t2} 清倉` : (holdOn ? `無壓力區 → 剩餘部位以移動停利 ${trailPre()} 追蹤` : null),
  };
  function trailPre() { return +Math.max(price - atr * 2, a.ema20 || 0).toFixed(2); }

  // 交易成本：牌告來回稅費。獲利要先扣掉它，風報比也是
  const costPct = tradeCostPct('long');

  const rrVal = r > 0 && t1 ? (t1 - lo) / r : null;
  // 風報比低於 1.5 的交易長期期望值差，明確標示而非默默給建議
  const rrWarn = (!holdOn && rrVal != null && rrVal < 1.5)
    ? `風險報酬比僅 1:${rrVal.toFixed(1)}，距離第一壓力太近，勝算需超過 ${(100 / (1 + rrVal)).toFixed(0)}% 才划算 — 建議等回檔擴大空間`
    : null;

  // ── 策略覆寫：均值回歸／動能續抱的出場邏輯與突破追蹤不同，計畫要跟著策略走 ──
  let plan = {
    ok: true, lo, hi, stop, t1, t2, riskPct, holdOn, targetNote, trail, rrWarn, sizing, lessonWarns,
    scale, costPct, scen, cat, dataWarns, trap, liq, wk, evt, atr, mode,
    netReward1: t1 ? +((t1 - lo) / lo * 100 - costPct).toFixed(2) : null,
    conf: m.conf, agr: m.agr,
    rewardPct1: t1 ? (t1 - lo) / lo * 100 : null, reach,
    rewardPct2: t2 ? (t2 - lo) / lo * 100 : null,
    rr: r > 0 && t1 ? (t1 - lo) / r : null,
    horizon: m.horizon, support, stopBasis,
    note: price > hi
      ? '現價已高於理想進場區，建議等回踩，不追高'
      : price < lo
        ? '現價已低於進場區下緣，留意支撐是否失守'
        : '現價位於進場區內，可分批布局',
  };
  if (tuned?.targetR != null && mode !== 'meanrev' && mode !== 'trail') {
    // 調參採用的固定 R 目標：驗證段證明「拿到就走」比等壓力區更划算時才會出現
    const tg = +(lo + r * tuned.targetR).toFixed(2);
    plan = { ...plan, reach: null, t1: tg, t2: +(tg * 1.03).toFixed(2), holdOn: false, rr: tuned.targetR, rewardPct1: (tg - lo) / lo * 100, rewardPct2: (tg * 1.03 - lo) / lo * 100, rrWarn: null,
      targetNote: `調參目標：固定 ${tuned.targetR}R（${tg}）— 實驗室驗證段顯示在此池「拿到就走」的期望值優於等壓力區`,
      scale: { ...scale, x1: `觸及 ${tg}（${tuned.targetR}R）全出`, x2: null }, netReward1: +((tg - lo) / lo * 100 - costPct).toFixed(2) };
  }
  if (mode === 'meanrev') {
    const low2 = Math.min(...lows.slice(-2));
    let st2 = +(low2 * 0.98).toFixed(2);
    const cap2 = Math.min(price * 0.06, atr * 2.5);
    if (price - st2 > cap2) st2 = +(price - cap2).toFixed(2);
    const lo2 = +Math.min(price, Math.max(st2 + atr * 0.3, price - atr * 0.5)).toFixed(2), hi2 = +(price * 1.005).toFixed(2);
    const r2 = lo2 - st2;
    const tgt = a.ema20 && a.ema20 >= lo2 + r2 * 0.8 ? +a.ema20.toFixed(2) : +(lo2 + r2 * 1.5).toFixed(2);
    plan = { ...plan, reach: null, lo: lo2, hi: hi2, stop: st2, riskPct: r2 / lo2 * 100, t1: tgt, t2: +(tgt * 1.03).toFixed(2), holdOn: false,
      rr: r2 > 0 ? (tgt - lo2) / r2 : null, rewardPct1: (tgt - lo2) / lo2 * 100, rewardPct2: (tgt * 1.03 - lo2) / lo2 * 100,
      targetNote: `均值回歸：目標為回到 EMA20 ${tgt}（短線超賣的均值），到了就走；10 個交易日沒回去就時間停損`,
      stopBasis: [`近 2 日低點 ${low2.toFixed(2)} 再下 2%（止穩失敗即認錯）`, `上限 ${(cap2 / atr).toFixed(1)}×ATR`], rrWarn: null,
      scale: { e1: `於 ${lo2}~${hi2} 一次進場（均值回歸不分批加碼）`, e2: '跌破止穩低點不補', x1: `回到 EMA20 ${tgt} 全出`, x2: null } };
  } else if (mode === 'trail') {
    const tr3 = +Math.max(price - atr * 3, a.ema20 || 0).toFixed(2);
    plan = { ...plan, reach: null, holdOn: true, t1: null, t2: null, rr: null, rewardPct1: null, rewardPct2: null, trail: tr3, rrWarn: null,
      targetNote: `動能續抱：不設固定目標，吊燈停損（最高收盤 −3×ATR，目前 ${tr3}）只升不降，讓行情自己決定何時結束`,
      scale: { ...scale, x1: null, x2: `吊燈停損 ${tr3} 跟到底（+1R 後上移至成本以上）` } };
  }
  return plan;
}

// 個股頁：推薦門檻體檢 —— 每道門檻 ✓/✗，沒被推薦的理由和被推薦的理由一樣清楚
function entryGateHtml(s) {
  let R = null;
  try { R = entryGateReport(s); } catch (e) { return ''; }
  if (!R) return '';
  const verdict = R.die
    ? { t: `未列入推薦 — 卡在「${FUNNEL_LABELS[R.die] || R.die}」`, c: 'var(--yellow)' }
    : R.pick.q.grade === 'A'
      ? { t: `通過全部門檻 — 品質 A 級（${R.pick.q.score}）${R.secNow >= R.secCap ? '，但族群曝險已滿（' + R.secNow + '／' + R.secCap + '），本輪不推' : '，列入進場訊號'}`, c: 'var(--bull)' }
      : { t: `通過硬門檻 — 品質 ${R.pick.q.grade} 級（${R.pick.q.score}），列入觀察名單；距 A 級差 ${R.pick.q.gapToA} 分`, c: 'var(--yellow)' };
  const rows = R.checks.map(c => `<div style="display:flex;gap:6px;align-items:flex-start;padding:2px 0"><span style="color:${c.ok ? 'var(--bull)' : 'var(--bear)'};flex:none">${c.ok ? '✓' : '✗'}</span><span style="color:var(--text3);flex:none;min-width:5.5em">${FUNNEL_LABELS[c.k] || c.k}</span><span style="color:${c.ok ? 'var(--text2)' : 'var(--bear)'}">${c.txt}</span></div>`).join('');
  return `<div style="margin-top:9px;padding:8px 11px;background:rgba(255,255,255,0.02);border-radius:7px;font-size:0.73rem;line-height:1.6">
      <div style="font-weight:700;color:${verdict.c};margin-bottom:4px">🧾 推薦門檻體檢：${verdict.t}</div>
      ${rows}
      <div style="color:var(--text3);font-size:0.68rem;margin-top:4px">族群曝險 ${R.secNow}／${R.secCap}（含持倉與追蹤中訊號）${R.env.strict ? '｜嚴格模式（A 級 ≥80、風報比 ≥2）' : ''}${R.env.cooldown?.on ? '｜系統冷卻中（部位減半）' : ''}｜體檢在卡關那一道就停止，之後的門檻未評估</div>
    </div>`;
}

// 進場七步檢查（背景→方向→位置→觸發→失效→出場→檢討）：把計畫用交易員的流程順序唸一遍，每步給證據
function sevenStepHTML(s, m, p) {
  const a = s.analysis;
  const ext = a.ema20 ? (a.price / a.ema20 - 1) * 100 : null;
  const ss = (() => { try { return structureSettled(s); } catch { return null; } })();
  const brk = a.brk?.type;
  const trig = brk === 'breakout-vol' ? '帶量突破 20 日高且收在高檔' : brk === 'accumulation' ? '爆量收高檔紅 K（承接）' : ss?.ok ? '站穩 EMA20（近 5 日 ≥3 日收在上方）' : brk === 'breakout-novol' || brk === 'breakout-weak' ? '突破但量能未確認 — 等收盤站穩或回測守住' : '尚無明確觸發，等預設條件出現';
  const regime = outlookData.regime?.kind;
  const rows = [
    ['背景', `持倉週期 ${p.horizon || '數日～數週'}｜觀察週期：週線 ${p.wk?.txt?.split('（')[0] || '—'}；執行週期：日線｜盤性 ${{ trend: '趨勢盤', range: '盤整盤', transition: '轉換中' }[regime] || '不明'}${regime === 'range' ? '（邊界被穿越不代表區間結束）' : ''}`],
    ['方向', `研判「${m.stance}」強度 ${m.dir >= 0 ? '+' : ''}${m.dir.toFixed(1)}、一致性 ${(m.agr * 100).toFixed(0)}%（均線與動能同源，已以家族上限去重）`],
    ['位置', `乖離 EMA20 ${ext != null ? (ext >= 0 ? '+' : '') + ext.toFixed(1) + '%' : '--'}${ext != null && ext > 4 ? '（離均線太遠，容易回歸）' : ''}｜掛買區 ${p.lo}~${p.hi}${a.ob?.support ? `｜多方訂單塊 ${a.ob.support.bottom}~${a.ob.support.top}（只是觀察區，不證明機構持倉）` : ''}`],
    ['觸發', trig],
    ['失效', `停損 ${p.stop}（−${p.riskPct.toFixed(1)}%）＝${(p.stopBasis || [])[0] || '交易理由失效的位置'}；部位依停損距離決定${p.sizing ? `（${p.sizing.shares > 0 ? p.sizing.shares + ' 張' : '零股 ' + p.sizing.oddLot + ' 股'}）` : ''}`],
    ['出場', p.holdOn ? `續抱型：移動停利 ${p.trail}（+1R 先減半保本）` : `目標一 ${p.t1} 減半、目標二 ${p.t2} 清倉；+1R ${(p.lo * 2 - p.stop).toFixed(2)} 停損上移成本`],
    ['檢討', '此計畫發出即建紙上交易，結算後自動歸因；復盤時只看進場當時的情境快照，不用後續行情改條件'],
  ];
  return `<div style="margin-top:9px;padding:8px 11px;background:rgba(255,255,255,0.02);border-radius:7px;font-size:0.73rem;color:var(--text2);line-height:1.7">
      <div style="font-weight:700;color:var(--text1);margin-bottom:2px">🧾 進場七步檢查</div>
      ${rows.map(([k, v], i) => `<div><span style="display:inline-block;min-width:3.2em;color:var(--blue);font-weight:700">${i + 1}. ${k}</span>${v}</div>`).join('')}
    </div>`;
}

function entryPlanHtml(s, m) {
  let modeNow = 'breakout', tunedNow = null; try { const cs = currentSwingStrategy(); modeNow = cs.k || 'breakout'; tunedNow = cs.tuned || null; } catch {}
  const p = buildEntryPlan(s, m, { mode: modeNow, tuned: tunedNow });
  if (!p) return '';
  if (!p.ok) {
    return `<div style="margin-top:14px;padding:12px 14px;border-radius:10px;background:rgba(148,163,184,0.06);border:1px solid var(--border)">
      <div style="font-size:0.82rem;font-weight:700;color:var(--text2);margin-bottom:4px">🎯 AI 進場建議（做多）</div>
      <div style="font-size:0.8rem;color:var(--yellow)">目前不建議進場</div>
      <div style="font-size:0.76rem;color:var(--text3);margin-top:4px;line-height:1.6">${p.why}</div>
      ${entryGateHtml(s)}
    </div>`;
  }
  const rrColor = p.rr >= 2 ? 'var(--bull)' : p.rr >= 1.5 ? 'var(--yellow)' : 'var(--bear)';
  return `
    <div style="margin-top:14px;padding:12px 14px;border-radius:10px;background:rgba(0,212,255,0.05);border:1px solid rgba(0,212,255,0.18)">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
        <span style="font-size:0.82rem;font-weight:700;color:var(--blue)">🎯 AI 進場建議（做多）</span>
        <span class="sig-tag" style="color:var(--bull)">策略：${SWING_STRATEGIES.find(x => x.k === p.mode)?.name || '突破追蹤'}</span>
        <span style="font-size:0.68rem;color:var(--text3)">綜合技術・基本面・籌碼・量價分析後生成</span>
      </div>
      <div class="sig-levels">
        <div class="sig-lv stop"><div class="l">停損（跌破就走）</div><div class="v">${p.stop}</div><div class="p">−${p.riskPct.toFixed(1)}%</div></div>
        <div class="sig-lv entry"><div class="l">掛買區（不追價）</div><div class="v">${p.lo}~${p.hi}</div><div class="p" style="color:var(--text3)">${p.note.includes('回踩') ? '現價偏高，等回踩' : p.note.includes('低於') ? '現價在區下緣' : '現價在區內'}</div></div>
        <div class="sig-lv tgt"><div class="l">${p.holdOn ? '目標（上方無壓力）' : '目標一 / 目標二'}</div><div class="v">${p.holdOn ? '續抱' : `${p.t1} / ${p.t2}`}</div><div class="p">${p.holdOn ? `移動停利 ${p.trail}` : `+${p.rewardPct1.toFixed(1)}% / +${p.rewardPct2.toFixed(1)}%`}</div></div>
      </div>
      ${ladderHTML(p.stop, p.lo, p.hi, p.holdOn ? null : p.t1, p.holdOn)}
      <div style="margin-top:6px;font-size:0.74rem;color:var(--blue)">紀律：+1R（${(p.lo * 2 - p.stop).toFixed(2)}）先減半、停損上移至成本；${p.holdOn ? '其後以移動停利追蹤' : `觸及 ${p.t1} 再減碼，剩餘看 ${p.t2}`}</div>
      <div style="margin-top:9px;display:flex;gap:14px;flex-wrap:wrap;font-size:0.75rem;color:var(--text3)">
        ${p.rr ? `<span>風險報酬比 <strong style="color:${rrColor}">1 : ${p.rr.toFixed(1)}</strong></span>` : ''}
        <span>訊號一致性 <strong style="color:${p.agr >= 0.6 ? 'var(--bull)' : p.agr >= 0.4 ? 'var(--yellow)' : 'var(--bear)'}">${(p.agr * 100).toFixed(0)}%</strong></span>
        <span>參考持有 ${p.horizon}</span>
        ${p.netReward1 != null ? `<span>目標一稅費後淨利 <strong style="color:${p.netReward1 > 0 ? 'var(--bull)' : 'var(--bear)'}">${p.netReward1 >= 0 ? '+' : ''}${p.netReward1}%</strong> <span style="font-size:0.68rem">（來回成本 ${p.costPct}%）</span></span>` : ''}
      </div>
      ${p.cat ? `<div style="margin-top:9px;padding:8px 11px;background:${p.cat.weak ? 'rgba(239,68,68,0.07)' : 'rgba(255,255,255,0.02)'};border-radius:7px;font-size:0.75rem;color:var(--text2);line-height:1.8">
        🔗 <strong>接下來靠什麼漲</strong>：<span style="color:${p.cat.weak ? 'var(--bear)' : p.cat.n >= 2 ? 'var(--bull)' : 'var(--yellow)'}">${p.cat.verdict}</span>
        ${p.cat.links.map(l => `<br>・${l.txt}`).join('')}
        ${p.cat.pricedInTxt ? `<br><span style="color:${p.cat.pricedIn ? 'var(--bear)' : 'var(--text3)'}">${p.cat.pricedInTxt}</span>` : ''}
      </div>` : ''}
      ${p.scen ? `<div style="margin-top:9px;padding:8px 11px;background:${p.scen.asym ? 'rgba(239,68,68,0.07)' : 'rgba(255,255,255,0.02)'};border-radius:7px;font-size:0.75rem;color:var(--text2);line-height:1.8">
        ⚖️ <strong>看對賺多少、看錯賠多少</strong><br>
        <span style="font-family:var(--mono)">樂觀 <span style="color:var(--bull)">+${p.scen.optimistic}%</span>　中性 <span style="color:var(--bull)">+${p.scen.neutral}%</span>　悲觀 <span style="color:var(--bear)">${p.scen.pessimistic}%</span></span><br>
        <span style="color:${p.scen.asym ? 'var(--bear)' : 'var(--text3)'}">${p.scen.txt}</span>
      </div>` : ''}
      ${p.scale ? `<div style="margin-top:9px;padding:8px 11px;background:rgba(255,255,255,0.02);border-radius:7px;font-size:0.75rem;color:var(--text2);line-height:1.8">
        🪜 <strong>分批計畫</strong><br>
        進場：① ${p.scale.e1}<br>　　　② ${p.scale.e2}<br>
        出場：${[p.scale.x1, p.scale.x2].filter(Boolean).map((x, i) => `${i ? '<br>　　　' : ''}${['①', '②'][i]} ${x}`).join('')}
        <span style="display:block;margin-top:3px;font-size:0.7rem;color:var(--text3)">單點進出把試錯成本全押一個價位；分批讓假突破只傷半倉、趨勢走出來時又有完整部位</span>
      </div>` : ''}
      ${(() => { const hw = heatWarning(); return hw ? `<div style="margin-top:8px;padding:7px 11px;background:rgba(239,68,68,0.07);border-left:3px solid var(--bear);border-radius:0 6px 6px 0;font-size:0.75rem;color:var(--bear)">${hw}</div>` : ''; })()}
      ${p.rrWarn ? `<div style="margin-top:8px;padding:7px 11px;background:rgba(245,158,11,0.08);border-left:3px solid var(--yellow);border-radius:0 6px 6px 0;font-size:0.75rem;color:var(--yellow)">⚠ ${p.rrWarn}</div>` : ''}
      ${(p.lessonWarns || []).map(w => `<div style="margin-top:8px;padding:7px 11px;background:rgba(239,68,68,0.07);border-left:3px solid var(--bear);border-radius:0 6px 6px 0;font-size:0.75rem;color:var(--bear)">🧠 教訓提醒：${w}</div>`).join('')}
      ${(p.dataWarns || []).map(w => `<div style="margin-top:8px;padding:7px 11px;background:rgba(245,158,11,0.08);border-left:3px solid var(--yellow);border-radius:0 6px 6px 0;font-size:0.75rem;color:var(--yellow)">📚 官方資料警示：${w}</div>`).join('')}
      <div style="margin-top:9px;padding:8px 11px;background:rgba(255,255,255,0.02);border-radius:7px;font-size:0.74rem;color:var(--text2);line-height:1.8">
        🔍 <strong>進場前三問</strong><br>
        ・進得去出得來？<span style="color:${p.liq?.ok === false ? 'var(--bear)' : p.liq?.ok ? 'var(--bull)' : 'var(--text3)'}">${p.liq?.txt || '—'}</span><br>
        ・大級別同意嗎？<span style="color:${p.wk?.dir > 0 ? 'var(--bull)' : p.wk?.dir < 0 ? 'var(--bear)' : 'var(--yellow)'}">${p.wk?.txt || '—'}</span>${p.wk?.dir < 0 ? '<span style="color:var(--bear)"> → 週線逆勢，系統不列入推薦</span>' : ''}<br>
        ・有沒有地雷日？${p.evt?.length ? p.evt.map(e => `<span style="color:var(--yellow)">${e.txt}</span>`).join('；') : '<span style="color:var(--bull)">5 天內無除息／財報截止</span>'}
      </div>
      ${sevenStepHTML(s, m, p)}
      ${p.trap && p.trap.verdict !== 'none' ? `<div style="margin-top:8px;padding:7px 11px;background:${p.trap.verdict === 'washout' ? 'rgba(34,197,94,0.07)' : 'rgba(239,68,68,0.07)'};border-left:3px solid ${p.trap.verdict === 'washout' ? 'var(--bull)' : 'var(--bear)'};border-radius:0 6px 6px 0;font-size:0.75rem;color:${p.trap.verdict === 'washout' ? 'var(--bull)' : 'var(--bear)'};line-height:1.7">${p.trap.txt}${(p.trap.verdict === 'washout' ? p.trap.wash : p.trap.trap).slice(0, 3).map(x => `<br>・${x.txt}`).join('')}${p.trap.verdict !== 'washout' ? '<br><span style="font-size:0.7rem">應對：先別急著追；看能否真正站穩關鍵位，而不是盤中一時衝高；提前設好止盈止損與倉位</span>' : ''}</div>` : ''}
      ${p.sizing ? `<div style="margin-top:9px;padding:8px 11px;background:rgba(255,255,255,0.02);border-radius:7px;font-size:0.76rem;color:var(--text2);line-height:1.7">
        📦 <strong>部位規模建議</strong>：以資金 ${(p.sizing.capital/10000).toFixed(0)} 萬、單筆風險 ${p.sizing.riskPctUsed}%${p.sizing.kellyBased ? '（依 ≥30 筆實績的半凱利，非固定值）' : '（固定上限，累積 30 筆實績後改依半凱利）'} 計算，
        ${p.sizing.shares > 0 ? `可買 <strong style="color:var(--blue)">${p.sizing.shares} 張</strong>（約 ${(p.sizing.posValue/10000).toFixed(1)} 萬，佔 ${p.sizing.posPct}% 資金）` : `不足一張 → 改買零股 <strong style="color:var(--blue)">${p.sizing.oddLot} 股</strong>（約 ${(p.sizing.oddLot * p.lo / 10000).toFixed(1)} 萬）`}；
        若觸及停損，最大虧損約 <strong style="color:var(--bear)">${p.sizing.maxLoss.toLocaleString()} 元</strong>。<br>
        🛡 <strong>災難情境法</strong>：最多能接受賠資金 ${p.sizing.maxAcceptPct}%、此股最慘約跌 ${p.sizing.worstDropPct}% → 部位上限 ${p.sizing.disasterShares} 張${p.sizing.sizingBasis === 'disaster' ? '<span style="color:var(--yellow)">（比停損法更嚴，以此為準 — 就算看對也不保證股價不跌，不歐印）</span>' : p.sizing.sizingBasis === 'liquidity' ? '' : '（停損法較嚴，以停損法為準）'}
        ${p.sizing.liqShares != null ? `<br>💧 <strong>流動性上限</strong>：日均成交 ${(p.sizing.avgTurnover / 1e8).toFixed(2)} 億 × 5% → 最多 ${p.sizing.liqShares} 張${p.sizing.sizingBasis === 'liquidity' ? '<span style="color:var(--yellow)">（三種算法中最嚴，以此為準 — 部位大到一天出不掉，停損就不是停損）</span>' : ''}` : ''}
        ${p.sizing.cooldown ? `<br><span style="color:var(--yellow)">${p.sizing.cooldown}</span>` : ''}
        ${p.sizing.beta != null && p.sizing.betaAdj < 1 ? `<br>📉 高 Beta（${p.sizing.beta}）：風險預算 ×${p.sizing.betaAdj} — 同樣停損距離，實際波動更大` : ''}
        <span style="color:var(--text3);font-size:0.72rem">（資金規模與可接受虧損 % 可於設定頁調整）</span>
      </div>` : ''}

      <div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border)">
        <div style="font-size:0.72rem;color:var(--text3);margin-bottom:6px">📊 進場依據</div>
        ${[['🏦 大戶籌碼', p.support.chips, 'var(--blue)'],
           ['📈 基本面', p.support.fund, 'var(--bull)'],
           ['📐 技術面', p.support.tech, 'var(--text2)']]
          .filter(([, arr]) => arr.length)
          .map(([lbl, arr, c]) => `<div style="font-size:0.75rem;color:var(--text3);margin-bottom:4px;line-height:1.6">
            <span style="color:${c};font-weight:600">${lbl}</span>：${arr.join('・')}</div>`).join('')
          || '<div style="font-size:0.75rem;color:var(--text3)">目前僅技術面條件成立，籌碼與基本面數據不足</div>'}
      </div>

      <div style="margin-top:8px">
        <div style="font-size:0.72rem;color:var(--text3);margin-bottom:4px">🛑 停損依據</div>
        <div style="font-size:0.75rem;color:var(--text3);line-height:1.6">${p.stopBasis.join('；')}</div>
      </div>

      <div style="margin-top:8px">
        <div style="font-size:0.72rem;color:var(--text3);margin-bottom:4px">🎯 停利依據</div>
        <div style="font-size:0.75rem;color:var(--text3);line-height:1.6">${p.targetNote}</div>
      </div>

      <div style="margin-top:10px;font-size:0.76rem;color:var(--text2);line-height:1.6">📌 ${p.note}。跌破 <strong style="color:var(--bear)">${p.stop}</strong> 代表研判失效，應離場；${p.holdOn
        ? `上方無壓力，續抱並以移動停利 <strong style="color:var(--yellow)">${p.trail}</strong> 保護獲利。`
        : `觸及 <strong style="color:var(--bull)">${p.t1}</strong> 可先減碼，剩餘續抱看 ${p.t2}。`}</div>

      ${entryGateHtml(s)}

      <div style="margin-top:12px">
        <button class="btn-primary" style="padding:7px 16px;font-size:0.8rem" onclick="addHolding('${s.id}')">📌 記錄我的持倉（每日檢查出場訊號）</button>
      </div>
    </div>`;
}


// ── Stock Detail ───────────────────────────────────────────────────────────

async function openStock(stockId) {
  currentStockId = stockId;
  navigateTo('stock');
  document.getElementById('nav-stock-link').style.display = 'flex';

  // Find in cache or create placeholder
  const meta = getStockList().find(s => s.id === stockId) || { id: stockId, name: stockId, sector: '--' };

  document.getElementById('stock-avatar').textContent = stockId.slice(-2);
  document.getElementById('stock-name').textContent = `${meta.name} (${stockId})`;
  document.getElementById('stock-sector-chip').textContent = meta.sector;
  document.getElementById('stock-price').textContent = '--';
  document.getElementById('stock-change').textContent = 'TWD';

  // Reset sections
  ['inst-body','setup-body','mtf-body','fund-body','chip-body','oi-body','pattern-body','peer-body','sr-body','mkt-body','ind-body','ai-anal-body','situation-body','of-body','vp-body'].forEach(id => {
    const e = document.getElementById(id); if (e) e.innerHTML = '<div class="adv-loading">載入中...</div>';
  });
  const frb = document.getElementById('full-risk-body'); if (frb) frb.innerHTML = '';

  // Load TV chart
  initTVChart(stockId);
  renderAlertList();

  // Load data
  let s = allStocks.find(s => s.id === stockId);
  if (!s || !s.ohlcv?.length) {
    const ohlcv = await fetchStockOHLCV(stockId, '1d', '6mo');
    if (!s) { s = { ...meta, ohlcv }; allStocks.push(s); }
    else s.ohlcv = ohlcv;
    if (ohlcv.length >= 20) {
      s.analysis = calculateScore(ohlcv);
      s.reversal = detectReversal(ohlcv, s.analysis);
    }
  }

  if (!s.analysis) {
    // 歷史 K 線抓不到 → 用官方當日行情至少把價格顯示出來
    let q = s.official;
    if (!q) { try { q = (await fetchTWDayAll())?.[stockId]; } catch {} }
    if (q?.close) {
      document.getElementById('stock-price').textContent = q.close.toFixed(2);
      const chgEl = document.getElementById('stock-change');
      if (q.chg != null) {
        const chgPct = q.close - q.chg > 0 ? (q.chg / (q.close - q.chg) * 100) : 0;
        chgEl.style.color = q.chg >= 0 ? 'var(--bull)' : 'var(--bear)';
        chgEl.textContent = `${q.chg >= 0 ? '+' : ''}${q.chg.toFixed(2)} (${chgPct >= 0 ? '+' : ''}${chgPct.toFixed(2)}%)`;
      }
    } else {
      document.getElementById('stock-price').textContent = '無法載入';
    }
    const aab = document.getElementById('ai-anal-body');
    const failWhy = (typeof ohlcvFailReason !== 'undefined' && ohlcvFailReason[stockId]) || null;
    if (aab) aab.innerHTML = `<div class="adv-loading">${q?.close
      ? '價格為官方當日行情（TWSE/TPEx）。歷史 K 線暫時無法取得，技術分析與圖表稍後重試。'
      : '個股資料載入失敗（資料來源逾時，或代號不存在/已下市）'}${failWhy ? `<br><span style="color:var(--yellow);font-size:0.78rem">診斷：${failWhy}</span>` : ''}<br>
      <button class="btn-ghost" style="margin-top:10px;padding:6px 16px" onclick="openStock('${stockId}')">🔄 重新載入</button></div>`;
    return;
  }

  // 資料過期 → 進頁面就自動重抓（每檔 10 分鐘內只自動試一次），不必等使用者按「重抓」
  if (isStaleData(s) && !(s._autoRetryAt && Date.now() - s._autoRetryAt < 10 * 60 * 1000)) {
    try { await retryStock(stockId, { silent: true }); } catch {}
    if (currentStockId !== stockId) return;
  }

  s._mtf = null; s._oi = null;
  renderStockDetail(s);
  renderPatterns(s);
  renderPeers(s);
  renderAnalysisPanels(s, null);
  renderSituation(s, null);
  renderOrderFlow(s);
  renderVolumeProfile(s);
  renderFullRisk(s, null);
  renderManagerVerdict(s); // 資深經理人綜合研判（技術面先出，法人/OI/MTF 到齊後自動升級）

  // Async: institutional + MTF + 融資融券 O.I
  fetchInstitutional(stockId).then(inst => {
    if (currentStockId !== stockId) return;
    s._inst = inst;
    if (inst && s.foreign == null) s.foreign = inst.foreign; // 供研判引擎使用真實外資數據
    renderInstitutional(inst);
    renderAnalysisPanels(s, inst);
    renderSituation(s, inst);
    renderFullRisk(s, inst);
    renderManagerVerdict(s);
  });
  fetchMTFSignals(stockId, s.ohlcv).then(mtf => {
    if (currentStockId !== stockId) return;
    s._mtf = mtf;
    renderMTF(mtf);
    renderManagerVerdict(s);
  });
  fetchMargin(stockId).then(oi => {
    if (currentStockId !== stockId) return;
    s._oi = oi;
    renderOI(s, oi);
    renderManagerVerdict(s);
  }).catch(() => renderOI(s, null));
  Promise.all([
    fetchRevenue(stockId).catch(() => null),
    fetchFullFinancials(stockId).catch(() => null),
  ]).then(([rev, fin]) => {
    if (currentStockId !== stockId || (!rev && !fin)) return;
    if (rev) s.rev = rev;
    if (fin) s._fin = fin;
    renderManagerVerdict(s);
    renderAnalysisPanels(s, s._inst || null);
    try { renderExtraData(s); } catch {}
  }).catch(() => {});
}

// ── 未平倉部位 O.I（融資融券餘額）───────────────────────────────────────────
// ── 交易員視角：綜合所有數據的專業判讀（圖表下方方框）───────────────────────
function renderTraderView(s) {
  const el = document.getElementById('trader-view-body');
  if (!el || currentStockId !== s.id) return;
  const a = s.analysis;
  const v = a ? getVerdict(s) : null;      // 與市場排名同一個結論來源
  const m = v?.m ?? null;
  if (!m) { el.innerHTML = '<p style="color:var(--text3);font-size:0.85rem">資料不足，無法生成判讀</p>'; return; }
  const p = buildEntryPlan(s, m);
  const sec = sectorComparison(s.id);
  const bias = v.signal;
  const biasColor = v.signal.includes('多') ? 'var(--bull)' : v.signal.includes('空') ? 'var(--bear)' : 'var(--yellow)';

  // 該注意的事項（風險優先排序）
  const watch = [];
  if (s._alert) watch.push(s._alert.txt);
  if (a.structure?.broken) watch.push(a.structure.brokenTxt);
  if (a.rsiDiv?.type === 'bear') watch.push(a.rsiDiv.txt);
  if (a.diverg?.type === 'bear') watch.push(a.diverg.txt);
  if (a.pctile?.zone === 'high') watch.push(a.pctile.txt);
  if (s._oi?.dFin > 0 && (s.foreign ?? 0) < -500) watch.push('散戶融資加碼但外資賣超，籌碼對作中');
  if (a.risk?.mdd <= -30) watch.push(`此股波動大（近半年最大回撤 ${a.risk.mdd}%），部位應比一般標的更保守`);
  if (sec?.sectorTrend === 'weak') watch.push(`${sec.sector}族群整體走弱，個股逆勢上攻的成功率偏低`);
  if ((outlookData.norm ?? 0) <= -15) watch.push('大盤環境偏空，任何多方訊號都應打折看待');
  if (m.agr < 0.4) watch.push(`多空證據高度分歧（一致性 ${(m.agr * 100).toFixed(0)}%），此時最忌重倉押方向`);
  (p?.lessonWarns || []).forEach(w => watch.push(w));

  // 為什麼看多/看空（取權重最高的證據）
  const why = (m.dir >= 0 ? m.bull : m.bear).slice(0, 4);
  const counter = (m.dir >= 0 ? m.bear : m.bull).slice(0, 2);

  // 操作模式建議
  let mode;
  if (s._alert?.level === 'punish') {
    mode = `此股為處置股（分盤撮合），流動性風險凌駕一切技術判斷 — 唯一合理的操作是「不參與」，待處置期滿再評估。`;
  } else if (m.dir >= 2 && p?.ok) {
    mode = p.holdOn
      ? `順勢操作：於 ${p.lo}～${p.hi} 分批布局，停損 ${p.stop}（-${p.riskPct.toFixed(1)}%）。上方無明顯壓力，採移動停利（目前 ${p.trail}）續抱吃趨勢，不預設出場價。${p.sizing ? `部位控制在 ${p.sizing.shares} 張以內（風險 2% 上限）。` : ''}`
      : `回踩布局：於 ${p.lo}～${p.hi} 等回踩分批進場，停損 ${p.stop}。第一目標 ${p.t1}（${p.targetNote.split('，')[0]}），到達先減碼一半，剩餘看 ${p.t2}。不追高於 ${p.hi} 之上的價位。`;
  } else if (m.dir >= 2) {
    mode = `方向偏多但${p?.why?.includes('一致性') ? '訊號過於分歧' : '進場條件不佳'} — 列入觀察名單，等${m.sup ? `回測支撐 ${m.sup} 止穩` : '訊號收斂'}再進場，現在出手是搶跑。`;
  } else if (m.dir <= -1) {
    mode = `空方結構：持有者於反彈至 ${m.res} 附近減碼離場；空手者不接刀，待${a.structure?.type === 'downtrend' ? '出現更高的低點（結構轉強）' : '止穩訊號'}再評估。做多的失效條件已成立，不要與趨勢作對。`;
  } else {
    mode = `區間思維：${m.sup}～${m.res} 間高拋低吸或乾脆觀望，突破 ${m.res} 站穩再追多、跌破 ${m.sup} 則迴避。方向未明時，最好的部位是小部位或空手。`;
  }

  el.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">
      <span style="font-size:1rem;font-weight:800;color:${biasColor}">${bias}｜${m.stance}</span>
      <span style="font-size:0.72rem;color:var(--text3)">研判強度 ${m.dir > 0 ? '+' : ''}${m.dir.toFixed(1)}・一致性 ${(m.agr * 100).toFixed(0)}%</span>
    </div>

    ${watch.length ? `<div style="margin-bottom:10px">
      <div style="font-size:0.74rem;font-weight:700;color:var(--yellow);margin-bottom:5px">⚠ 目前該注意</div>
      ${watch.slice(0, 5).map(w => `<div style="font-size:0.78rem;color:var(--text2);line-height:1.65;padding-left:10px;border-left:2px solid rgba(245,158,11,0.4);margin-bottom:4px">${w}</div>`).join('')}
    </div>` : ''}

    <div style="margin-bottom:10px">
      <div style="font-size:0.74rem;font-weight:700;color:${biasColor};margin-bottom:5px">${m.dir >= 0 ? '📈 看多的理由' : '📉 看空的理由'}</div>
      ${why.map(w => `<div style="font-size:0.78rem;color:var(--text2);line-height:1.65;padding-left:10px;border-left:2px solid ${biasColor}66;margin-bottom:4px">${w}</div>`).join('') || '<div style="font-size:0.78rem;color:var(--text3)">目前缺乏有力證據</div>'}
      ${counter.length ? `<div style="font-size:0.72rem;color:var(--text3);margin-top:5px">反方觀點：${counter.join('；')}</div>` : ''}
    </div>

    <div style="padding:10px 13px;border-radius:9px;background:rgba(0,212,255,0.06);border:1px solid rgba(0,212,255,0.15)">
      <div style="font-size:0.74rem;font-weight:700;color:var(--blue);margin-bottom:4px">🎯 操作模式</div>
      <div style="font-size:0.8rem;color:var(--text1);line-height:1.75">${mode}</div>
    </div>
    <p style="font-size:0.7rem;color:var(--text3);margin-top:9px">⚠ 以上為規則化數據判讀，僅供研究參考，非投資建議。</p>`;
}

// ── 同業比較面板 ───────────────────────────────────────────────────────────
function renderPeers(s) {
  const el = document.getElementById('peer-body');
  if (!el) return;
  const c = sectorComparison(s.id);
  if (!c) { el.innerHTML = '<p style="color:var(--text3);font-size:0.85rem">同產業可比較個股不足（需股票池中至少 2 檔同業）</p>'; return; }

  const trendTxt = { strong: { t: '族群走強', c: 'var(--bull)' }, weak: { t: '族群走弱', c: 'var(--bear)' }, flat: { t: '族群持平', c: 'var(--yellow)' } }[c.sectorTrend];
  const rankColor = c.rank === 1 ? 'var(--bull)' : c.rank <= Math.ceil(c.total / 3) ? 'var(--blue)' : c.rank > c.total * 0.66 ? 'var(--bear)' : 'var(--text2)';

  el.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">
      <strong style="font-size:0.9rem">${c.sector}</strong>
      <span style="font-size:0.8rem;color:${rankColor};font-weight:700">族群排名 ${c.rank} / ${c.total}</span>
      <span style="font-size:0.72rem;padding:2px 9px;border-radius:10px;background:${trendTxt.c}22;color:${trendTxt.c}">${trendTxt.t} ${c.avgRet >= 0 ? '+' : ''}${c.avgRet}%</span>
    </div>
    <div style="font-size:0.8rem;color:var(--text2);margin-bottom:10px;line-height:1.6">${c.txt}。
      本股 20 日報酬 <strong style="color:${c.myRet >= 0 ? 'var(--bull)' : 'var(--bear)'}">${c.myRet >= 0 ? '+' : ''}${c.myRet}%</strong>，
      ${c.excess >= 0 ? '超越' : '落後'}同業平均 <strong style="color:${c.excess >= 0 ? 'var(--bull)' : 'var(--bear)'}">${Math.abs(c.excess)}%</strong>。</div>
    <div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:0.76rem">
      <thead><tr style="color:var(--text3);font-size:0.68rem;text-align:left">
        <th style="padding:3px 6px">同業</th><th style="padding:3px 6px;text-align:right">評分</th>
        <th style="padding:3px 6px;text-align:right">20日報酬</th><th style="padding:3px 6px;text-align:right">外資</th>
      </tr></thead>
      <tbody>${c.rows.map(r => `<tr style="${r.id === s.id ? 'background:rgba(0,212,255,0.07)' : ''};cursor:pointer" onclick="openStock('${r.id}')">
        <td style="padding:4px 6px">${r.id === s.id ? '▶ ' : ''}${r.name} <span style="color:var(--text3);font-size:0.7rem">${r.id}</span></td>
        <td style="padding:4px 6px;text-align:right;font-weight:700;color:${scoreToColor(r.score)}">${r.score}</td>
        <td style="padding:4px 6px;text-align:right;font-family:var(--mono);color:${r.ret >= 0 ? 'var(--bull)' : 'var(--bear)'}">${r.ret >= 0 ? '+' : ''}${r.ret.toFixed(1)}%</td>
        <td style="padding:4px 6px;text-align:right;font-family:var(--mono);color:${(r.foreign ?? 0) >= 0 ? 'var(--bull)' : 'var(--bear)'}">${r.foreign != null ? (r.foreign >= 0 ? '+' : '') + r.foreign.toLocaleString() : '--'}</td>
      </tr>`).join('')}</tbody>
    </table></div>`;
}

// ── 技術型態與結構面板 ─────────────────────────────────────────────────────
function renderPatterns(s) {
  const el = document.getElementById('pattern-body');
  if (!el) return;
  const a = s.analysis;
  if (!a) { el.innerHTML = '<p style="color:var(--text3);font-size:0.85rem">資料不足</p>'; return; }

  const card = (title, body, tone = 'var(--text2)') => `
    <div style="padding:10px 12px;border-radius:8px;background:${tone}0d;border-left:3px solid ${tone};margin-bottom:8px">
      <div style="font-size:0.72rem;color:var(--text3);margin-bottom:3px">${title}</div>
      <div style="font-size:0.82rem;color:var(--text1);line-height:1.6">${body}</div>
    </div>`;
  const tone = d => d > 0 ? 'var(--bull)' : d < 0 ? 'var(--bear)' : 'var(--yellow)';
  const parts = [];

  if (a.trend) parts.push(card('🧭 趨勢判定引擎',
    `<strong>${a.trend.phaseTxt}</strong>` +
    (a.trend.maturityTxt ? `<br>${a.trend.maturityTxt}` : '') +
    `<br><span style="font-size:0.74rem;color:var(--text3)">EMA20 斜率 ${a.trend.s20 > 0 ? '+' : ''}${a.trend.s20}%/10日｜持續性 ${a.trend.persist}%（近20日收在EMA20上方比例）｜ADX ${a.trend.adx ?? '--'}${a.trend.adxRising ? '↑' : ''}｜Choppiness ${a.trend.chop}｜波段第 ${a.trend.legs || '--'} 段${a.trend.ext200 != null ? `｜乖離年線 ${a.trend.ext200 > 0 ? '+' : ''}${a.trend.ext200}%` : ''}</span>`,
    a.trend.phase.includes('up') ? tone(1) : a.trend.phase.includes('down') ? tone(-1) : tone(0)));

  if (a.structure) parts.push(card('📐 趨勢結構（道氏理論）',
    `${a.structure.txt}<br><span style="font-size:0.75rem;color:var(--text3)">前波高點 ${a.structure.lastSwingHigh}｜前波低點 ${a.structure.lastSwingLow}</span>` +
    (a.structure.brokenTxt ? `<br><span style="color:var(--bear);font-size:0.78rem">⚠ ${a.structure.brokenTxt}</span>` : ''),
    tone(a.structure.dir)));

  if (a.pattern) parts.push(card(`📊 圖表型態：${a.pattern.name}`, a.pattern.txt, tone(a.pattern.dir)));
  if (a.rsiDiv) parts.push(card('🔀 動能背離', a.rsiDiv.txt, tone(a.rsiDiv.type === 'bull' ? 1 : -1)));
  if (a.diverg) parts.push(card('📉 量價背離', a.diverg.txt,
    tone(a.diverg.type === 'bear' ? -1 : a.diverg.type === 'bull' ? 1 : 0)));
  if (a.candles?.length) parts.push(card('🕯 K 棒訊號' + (a.paCtx ? `（位置：${a.paCtx.at === 'support' ? `支撐 ${a.paCtx.level} 附近` : a.paCtx.at === 'resistance' ? `壓力 ${a.paCtx.level} 附近` : '區間中段'}）` : ''),
    a.candles.map(c => `<strong style="color:${tone(c.dir)}">${c.name}</strong> — ${c.txt}`).join('<br>') +
    (a.paCtx?.at === 'mid' ? '<br><span style="font-size:0.72rem;color:var(--text3)">位於半空中的型態雜訊居多，研判已自動降低其權重</span>'
      : a.paCtx ? '<br><span style="font-size:0.72rem;color:var(--bull)">出現在關鍵價位附近 — 研判已提高其權重</span>' : ''),
    tone(a.candles.reduce((n, c) => n + c.dir, 0))));
  if (a.falseBreak) parts.push(card(a.falseBreak.type === 'spring' ? '🪤 假跌破反轉（Spring）' : '🪤 假突破回落（Upthrust）',
    a.falseBreak.txt, tone(a.falseBreak.type === 'spring' ? 1 : -1)));
  if (a.gaps?.list?.length) parts.push(card('🕳 未回補跳空缺口',
    a.gaps.list.slice(-3).map(g => `${g.type === 'up' ? '⬆ 上跳' : '⬇ 下跳'} ${g.bottom} ~ ${g.top}<span style="font-size:0.72rem;color:var(--text3)">（${g.time}${g.type === 'up' ? '，回測此區有支撐' : '，反彈至此區有壓力'}）</span>`).join('<br>'),
    'var(--blue)'));
  // 波動區間預測：以 ATR 推明日/5 日約 68% 機率的價格區間 —
  // 給「目標價合不合理」與「停損距離夠不夠」一個統計基準（√t 縮放）
  if (a.price > 0 && s.ohlcv.length >= 15) {
    const highs2 = s.ohlcv.map(d => d.high), lows2 = s.ohlcv.map(d => d.low), closes2 = s.ohlcv.map(d => d.close);
    let atrSum = 0;
    for (let i = s.ohlcv.length - 14; i < s.ohlcv.length; i++)
      atrSum += Math.max(highs2[i] - lows2[i], Math.abs(highs2[i] - closes2[i - 1]), Math.abs(lows2[i] - closes2[i - 1]));
    const atr14 = atrSum / 14;
    const d1 = { lo: +(a.price - atr14).toFixed(2), hi: +(a.price + atr14).toFixed(2) };
    const d5 = { lo: +(a.price - atr14 * Math.sqrt(5)).toFixed(2), hi: +(a.price + atr14 * Math.sqrt(5)).toFixed(2) };
    parts.push(card('🎲 波動區間預測（ATR 統計）',
      `明日約 68% 機率落在 <span style="font-family:var(--mono)">${d1.lo} ~ ${d1.hi}</span><br>` +
      `5 日約 68% 機率落在 <span style="font-family:var(--mono)">${d5.lo} ~ ${d5.hi}</span>` +
      `<br><span style="font-size:0.72rem;color:var(--text3)">依 14 日 ATR ${atr14.toFixed(2)}（${(atr14 / a.price * 100).toFixed(1)}%）√t 縮放 — 目標價超出 5 日區間代表需要超額行情才到得了；停損窄於 1 日區間易被日常波動掃出</span>`,
      'var(--blue)'));
  }

  // 主力誘多／洗盤判別（核心卡，不進進階）
  const tpP = trapAnalysis(s);
  if (tpP && (tpP.verdict !== 'none' || tpP.trap.length || tpP.wash.length)) {
    const c = tpP.verdict === 'trap' ? 'var(--bear)' : tpP.verdict === 'caution' ? 'var(--yellow)' : tpP.verdict === 'washout' ? 'var(--bull)' : 'var(--text2)';
    parts.push(card('🪤 主力誘多／洗盤判別',
      `<strong style="color:${c}">${tpP.txt}</strong>` +
      (tpP.trap.length ? `<br><span style="color:var(--bear)">誘多訊號（${tpP.trapScore}）</span>：${tpP.trap.map(x => x.txt).join('；')}` : '') +
      (tpP.wash.length ? `<br><span style="color:var(--bull)">洗盤訊號（${tpP.washScore}）</span>：${tpP.wash.map(x => x.txt).join('；')}` : '') +
      `<br><span style="font-size:0.72rem;color:var(--text3)">快速判斷：先看位置 → 再看量價 → 觀察能否站穩 → 再做判斷。高點放量卻不漲動更像誘多；上升途中縮量回檔更像洗盤</span>`,
      c));
  }

  // 盤中限定：開盤區間突破（ORB）— 有今日分鐘 K 才顯示
  const orb = orbStatus(s);
  if (orb) parts.push(card('📐 開盤區間（ORB）', orb.txt +
    `<br><span style="font-size:0.74rem;color:var(--text3);font-family:var(--mono)">區間 ${orb.lo} ~ ${orb.hi}（幅 ${orb.rangePct}%）</span>`,
    tone(orb.state === 'break-up' ? 1 : orb.state === 'break-down' ? -1 : 0)));

  if (a.ob?.list?.length) {
    const pr = a.price;
    const row = o => {
      const d = pr > 0 ? (o.type === 'bull' ? (pr - o.top) / pr * 100 : (o.bottom - pr) / pr * 100) : null;
      return `<strong style="color:${tone(o.type === 'bull' ? 1 : -1)}">${o.type === 'bull' ? '多方 OB' : '空方 OB'}</strong> ` +
        `<span style="font-family:var(--mono)">${o.bottom} ~ ${o.top}</span>` +
        `<span style="font-size:0.72rem;color:var(--text3)">（${o.time}${o.volRatio ? `，量 ${o.volRatio} 倍` : ''}` +
        `${d != null && d >= 0 ? `，距現價 ${d.toFixed(1)}%` : '，現價已在區內'}）</span>`;
    };
    const key = [a.ob.support, a.ob.resist].filter(Boolean);
    const rest = a.ob.list.filter(o => !key.includes(o)).slice(-3);
    parts.push(card('🧱 訂單塊（Order Block）',
      [...key, ...rest].map(row).join('<br>') +
      '<br><span style="font-size:0.72rem;color:var(--text3)">急拉／急殺前最後一根反向 K，是大單建倉痕跡；僅列出尚未被回補的區間，回測到此常有反應</span>',
      a.ob.support && !a.ob.resist ? tone(1) : a.ob.resist && !a.ob.support ? tone(-1) : tone(0)));
  }
  if (a.vp) parts.push(card('🧮 成交量分佈（Volume Profile）',
    `<strong>${a.vp.position === 'above' ? '價格在價值區之上（換手結構偏多）' : a.vp.position === 'below' ? '價格在價值區之下（換手結構偏空）' : '價格在價值區內（區間震盪）'}</strong>` +
    `<br><span style="font-family:var(--mono);font-size:0.78rem">VAH ${a.vp.vah}｜POC ${a.vp.poc}｜VAL ${a.vp.val}</span>` +
    `<br><span style="font-size:0.72rem;color:var(--text3)">近 60 日按「價格」而非「時間」統計成交量：POC 為換手最多的價位，具磁吸效果（現價${a.vp.pocDist > 0 ? '高於' : '低於'} ${Math.abs(a.vp.pocDist)}%）；價值區涵蓋 ${a.vp.coverage}% 成交量</span>`,
    tone(a.vp.position === 'above' ? 1 : a.vp.position === 'below' ? -1 : 0)));
  if (a.vpRegime) parts.push(card('📶 量價關係', `<strong>${a.vpRegime.k}</strong> — ${a.vpRegime.txt}`, tone(a.vpRegime.dir)));
  if (a.vForce) parts.push(card('⚔️ 多空力道', a.vForce.txt +
    `<br><span style="font-size:0.75rem;color:var(--text3)">上漲 ${a.vForce.upDays} 日 / 下跌 ${a.vForce.dnDays} 日${a.vForce.ratio ? `｜漲日均量為跌日的 ${a.vForce.ratio} 倍` : ''}</span>`,
    tone(a.vForce.dir)));
  if (a.pctile) parts.push(card('📍 價格位階', a.pctile.txt +
    `<br><span style="font-size:0.75rem;color:var(--text3);font-family:var(--mono)">區間 ${a.pctile.lo} ~ ${a.pctile.hi}</span>`,
    a.pctile.zone === 'high' ? 'var(--bear)' : a.pctile.zone === 'low' ? 'var(--bull)' : 'var(--text2)'));
  const _ic = institutionalCost(s.id);
  if (_ic) parts.push(card('🏦 法人成本估算', _ic.txt +
    `<br><span style="font-size:0.75rem;color:var(--text3)">依 ${_ic.days} 日累積買超加權計算</span>`, tone(_ic.dir)));
  const _rm = revenueMomentum(s.id);
  if (_rm) parts.push(card('🚀 營收動能', _rm.txt, tone(_rm.dir)));
  if (a.squeeze) parts.push(card('🎚 波動狀態', a.squeeze.txt, 'var(--blue)'));

  if (a.fib) {
    const lv = a.fib.levels.map(x =>
      `<span style="display:inline-block;margin:2px 5px 0 0;padding:2px 8px;border-radius:8px;font-size:0.72rem;font-family:var(--mono);${x.v === a.fib.near.v ? 'background:rgba(0,212,255,0.18);color:var(--blue);font-weight:700' : 'background:rgba(255,255,255,0.04);color:var(--text3)'}">${(x.r*100).toFixed(1)}% ${x.v}</span>`).join('');
    parts.push(card('🔢 費波那契回撤', `${a.fib.txt}<div style="margin-top:5px">${lv}</div>`, 'var(--text2)'));
  }

  if (a.risk) {
    const r = a.risk;
    const sharpeTone = r.sharpe >= 1 ? 'var(--bull)' : r.sharpe >= 0 ? 'var(--yellow)' : 'var(--bear)';
    parts.push(`
      <div style="padding:10px 12px;border-radius:8px;background:rgba(255,255,255,0.02)">
        <div style="font-size:0.72rem;color:var(--text3);margin-bottom:6px">⚖️ 風險指標（近半年）</div>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;font-size:0.78rem">
          <div><span style="color:var(--text3)">最大回撤</span> <strong style="color:${r.mdd <= -25 ? 'var(--bear)' : 'var(--text1)'};font-family:var(--mono)">${r.mdd}%</strong></div>
          <div><span style="color:var(--text3)">年化波動</span> <strong style="font-family:var(--mono)">${r.annVol}%</strong></div>
          <div><span style="color:var(--text3)">年化報酬</span> <strong style="color:${r.annRet >= 0 ? 'var(--bull)' : 'var(--bear)'};font-family:var(--mono)">${r.annRet >= 0 ? '+' : ''}${r.annRet}%</strong></div>
          <div><span style="color:var(--text3)">報酬波動比</span> <strong style="color:${sharpeTone};font-family:var(--mono)">${r.sharpe ?? '--'}</strong></div>
        </div>
        <div style="font-size:0.72rem;color:var(--text3);margin-top:6px">報酬波動比 ≥1 代表每承擔 1 單位波動可換得 1 單位以上報酬；下檔波動 ${r.downVol}%</div>
      </div>`);
  }

  // 技術數據總表：完整指標值一覽
  const closes = s.ohlcv.map(d => d.close);
  const retN = n => closes.length > n ? ((closes[closes.length-1] - closes[closes.length-1-n]) / closes[closes.length-1-n] * 100) : null;
  const bollB = a.boll && a.boll.upper !== a.boll.lower ? (a.price - a.boll.lower) / (a.boll.upper - a.boll.lower) * 100 : null;
  const volR = a.volMA ? a.lastVol / a.volMA : null;
  const fmtR = v => v == null ? '--' : `<span style="color:${v >= 0 ? 'var(--bull)' : 'var(--bear)'}">${v >= 0 ? '+' : ''}${v.toFixed(1)}%</span>`;
  parts.push(`
    <div style="padding:10px 12px;border-radius:8px;background:rgba(255,255,255,0.02);margin-top:2px">
      <div style="font-size:0.72rem;color:var(--text3);margin-bottom:6px">📋 技術數據總表</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px;font-size:0.75rem">
        <div><span style="color:var(--text3)">RSI(14)</span> <strong>${a.rsi?.toFixed(1) ?? '--'}</strong></div>
        <div><span style="color:var(--text3)">KD %K</span> <strong>${a.stoch?.toFixed(1) ?? '--'}</strong></div>
        <div><span style="color:var(--text3)">ADX</span> <strong>${a.adx?.toFixed(1) ?? '--'}</strong></div>
        <div><span style="color:var(--text3)">MACD柱</span> <strong style="color:${(a.macd?.hist ?? 0) >= 0 ? 'var(--bull)' : 'var(--bear)'}">${a.macd?.hist?.toFixed(2) ?? '--'}</strong></div>
        <div><span style="color:var(--text3)">布林 %b</span> <strong>${bollB != null ? bollB.toFixed(0) + '%' : '--'}</strong></div>
        <div><span style="color:var(--text3)">量比</span> <strong>${volR?.toFixed(2) ?? '--'}</strong></div>
        <div><span style="color:var(--text3)">5日</span> ${fmtR(retN(5))}</div>
        <div><span style="color:var(--text3)">20日</span> ${fmtR(retN(20))}</div>
        <div><span style="color:var(--text3)">60日</span> ${fmtR(retN(60))}</div>
      </div>
    </div>`);

  // 進階面板摺疊：費波那契、多空力道等參考用指標會稀釋真正重要的東西，收進「進階」
  const ADV_RE = /費波那契|多空力道|量價關係|價格位階|風險指標|法人成本估算|營收動能|波動狀態|波動區間預測/;
  const coreParts = parts.filter(h => !ADV_RE.test(h)), advParts = parts.filter(h => ADV_RE.test(h));
  el.innerHTML = (coreParts.length ? coreParts.join('') : '<p style="color:var(--text3);font-size:0.85rem">目前無明顯型態訊號</p>')
    + (advParts.length ? `<details style="margin-top:8px"><summary style="cursor:pointer;font-size:0.76rem;color:var(--text3)">進階指標（${advParts.length}）— 參考用，不影響研判主結論</summary><div style="margin-top:8px">${advParts.join('')}</div></details>` : '');
}

// ── 未平倉部位 O.I（融資融券）───────────────────────────────────────────────
function renderOI(s, oi) {
  const el = document.getElementById('oi-body');
  if (!el) return;
  if (!oi) {
    el.innerHTML = '<p style="color:var(--text3);font-size:0.85rem">融資融券資料暫時無法取得（此代號可能為 ETF / 非交易日 / 不可信用交易）</p>';
    return;
  }
  const a = s.analysis || {};
  const fmtLot = v => `${v > 0 ? '+' : ''}${v.toLocaleString()} 張`;
  const finC = oi.dFin >= 0 ? 'var(--bull)' : 'var(--bear)';
  const shC = oi.dShort >= 0 ? 'var(--bear)' : 'var(--bull)'; // 融券增=偏空壓力

  // 研判：融資增(散戶追多)＋股價漲 = 追價/易套牢；融券增 = 空方進場或潛在軋空；券資比高 = 軋空題材
  const insights = [];
  if (oi.dFin > 0 && oi.dShort < 0) insights.push({ t: '融資增、融券減 — 散戶偏多且空方回補，短線偏多但留意追高', c: 'var(--yellow)' });
  else if (oi.dFin < 0 && oi.dShort > 0) insights.push({ t: '融資減、融券增 — 籌碼轉空，偏弱', c: 'var(--bear)' });
  else if (oi.dFin > 0) insights.push({ t: '融資增加 — 散戶槓桿加碼，若股價不漲易形成套牢賣壓', c: 'var(--text2)' });
  else if (oi.dShort > 0) insights.push({ t: '融券增加 — 空方部位增溫，若基本面轉強有軋空潛力', c: 'var(--text2)' });
  if (oi.shortFinRatio >= 30) insights.push({ t: `券資比 ${oi.shortFinRatio.toFixed(1)}% 偏高 — 軋空行情題材`, c: 'var(--bull)' });
  const foreign = s.foreign;
  if (oi.dFin > 0 && foreign != null && foreign < -500) insights.push({ t: '散戶融資加碼 vs 外資賣超 — 籌碼對作，方向偏空', c: 'var(--bear)' });
  if (!insights.length) insights.push({ t: '融資融券變動平穩，籌碼結構中性', c: 'var(--text3)' });

  el.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      <div class="inst-card"><div class="inst-card-lbl">融資餘額（槓桿多單）</div>
        <div class="inst-card-val">${oi.finBal.toLocaleString()} 張</div>
        <div style="font-size:0.72rem;color:${finC};margin-top:2px">今日 ${fmtLot(oi.dFin)}</div></div>
      <div class="inst-card"><div class="inst-card-lbl">融券餘額（空單未平倉）</div>
        <div class="inst-card-val">${oi.shortBal.toLocaleString()} 張</div>
        <div style="font-size:0.72rem;color:${shC};margin-top:2px">今日 ${fmtLot(oi.dShort)}</div></div>
    </div>
    <div style="margin-top:10px;display:flex;align-items:center;gap:10px;font-size:0.8rem">
      <span style="color:var(--text3)">券資比</span>
      <strong style="font-family:var(--mono);color:${oi.shortFinRatio >= 30 ? 'var(--bull)' : 'var(--text2)'}">${oi.shortFinRatio.toFixed(1)}%</strong>
      <span style="color:var(--text3);font-size:0.72rem">（融券÷融資，越高軋空題材越強）</span>
    </div>
    <div style="margin-top:10px;display:flex;flex-direction:column;gap:6px">
      ${insights.map(i => `<div style="font-size:0.8rem;color:${i.c};background:${i.c}11;border-left:3px solid ${i.c};padding:6px 10px;border-radius:0 6px 6px 0">${i.t}</div>`).join('')}
    </div>`;
}


// 價格時間戳：即時報價 / 當日收盤 / 前一交易日收盤，一律標明，避免舊價被當現價
function quoteStampHTML(s) {
  const today = twClock().date;
  const barDate = s?.ohlcv?.length ? String(s.ohlcv[s.ohlcv.length - 1].time).slice(0, 10) : null;
  if (s?._quoteTime) return `<span style="color:var(--bull)">● 即時 ${s._quoteTime}</span>`;
  if (barDate === today) return `● 今日 ${isMarketOpenTW() ? '盤中' : '收盤'}價${s?._quoteTime && !isMarketOpenTW() ? `（MIS 盤後 ${s._quoteTime.slice(0, 5)}）` : ''}`;
  if (barDate) {
    const md = barDate.slice(5).replace('-', '/');
    const age = dataAgeDays(s);
    if (age >= STALE_LIMIT) {
      const diag = (typeof ohlcvFailReason !== 'undefined' && ohlcvFailReason[s.id]) || null;
      return `<span style="color:var(--bear);font-weight:700">⚠ 資料停留在 ${md}（落後 ${age} 個交易日）— 已停止提供評分與建議</span>`
        + ` <button class="btn-ghost" style="padding:0 6px;font-size:0.6rem" onclick="retryStock('${s.id}')">重抓</button>`
        + `<br><span style="color:var(--text3);font-size:0.62rem">系統每 10 分鐘自動重抓${diag ? `｜來源狀態：${diag}` : ''}</span>`
        + (_liveFail ? `<br><span style="color:var(--text3);font-size:0.62rem">${_liveFail}</span>` : '');
    }
    const why = _liveFail ? `<br><span style="color:var(--text3);font-size:0.62rem">${_liveFail}</span>` : '';
    const btn = isMarketOpenTW()
      ? ` <button class="btn-ghost" style="padding:0 6px;font-size:0.6rem" onclick="retryLiveQuotes()">重試</button>` : '';
    return `<span style="color:var(--yellow)">⚠ ${md} 收盤價（未取得今日報價）</span>${btn}${why}`;
  }
  return '';
}

// ── 個股頁研究摘要：一張卡回答「該不該買、買在哪、為什麼、現在有沒有持有」 ──
function renderResearchSummary(s) {
  const el = document.getElementById('research-body'); if (!el) return;
  const a = s.analysis; if (!a) { el.innerHTML = ''; return; }
  const m = buildManagerAnalysis(s), v = getVerdict(s);
  let R = null; try { R = entryGateReport(s); } catch {}
  const pk = R?.pick, p = pk?.p;
  const col = v?.stanceColor || 'var(--text2)';
  const verdictTxt = R?.die ? `⏳ 未列入推薦 — 卡在「${FUNNEL_LABELS[R.die] || R.die}」` : pk ? (pk.q.grade === 'A' ? `✅ 可進場 A 級 ${pk.q.score} 分` : `⏳ 先觀察 ${pk.q.grade} 級 ${pk.q.score} 分（距 A 差 ${pk.q.gapToA}）`) : '—';
  const verdictC = R?.die ? 'var(--text3)' : pk?.q.grade === 'A' ? 'var(--bull)' : 'var(--yellow)';
  const lastCheck = R?.die ? R.checks[R.checks.length - 1]?.txt : null;
  let plan = p;
  if (!plan && m) { try { const cs = currentSwingStrategy(); plan = buildEntryPlan(s, m, { mode: cs.k || 'breakout', tuned: cs.tuned || null }); } catch {} }
  const h = getHoldings().find(x => x.id === s.id);
  let hold = null; if (h) { try { hold = checkHoldingExit(h); } catch {} }
  const reason = pk ? plainReason(pk) : (m?.bull?.slice(0, 2).map(x => x.split('（')[0]).join('・') || '—');
  el.innerHTML = `
    <div class="sig-card" style="margin-bottom:0">
      <div class="sig-head">
        <div class="sig-grade" style="color:${col};border-color:${col};background:${col}1f"><b>${v?.score ?? '--'}</b><small>研判</small></div>
        <div>
          <div style="font-size:0.95rem;font-weight:800;color:${col}">${v?.signal || '--'}　<span style="font-size:0.74rem;font-weight:600;color:var(--text2)">${m?.stance || ''}</span></div>
          <div style="font-size:0.7rem;color:var(--text3);margin-top:2px">一致性 ${m ? (m.agr * 100).toFixed(0) : '--'}%・信心 ${m ? Math.round(m.conf) : '--'}%・${s.sector || '—'}</div>
        </div>
        <div class="sig-act" style="color:${verdictC}">${verdictTxt}</div>
      </div>
      <div class="sig-reason">${reason}</div>
      ${lastCheck ? `<div style="font-size:0.72rem;color:var(--text3);margin-top:3px">${lastCheck}</div>` : ''}
      ${plan?.ok ? `<div class="sig-levels">
        <div class="sig-lv stop"><div class="l">停損</div><div class="v">${plan.stop}</div><div class="p">−${plan.riskPct.toFixed(1)}%</div></div>
        <div class="sig-lv entry"><div class="l">掛買區</div><div class="v">${plan.lo}~${plan.hi}</div><div class="p" style="color:var(--text3)">${SWING_STRATEGIES.find(x => x.k === plan.mode)?.name || '突破追蹤'}</div></div>
        <div class="sig-lv tgt"><div class="l">${plan.holdOn ? '目標（續抱）' : '目標'}</div><div class="v">${plan.holdOn ? '續抱' : plan.t1}</div><div class="p">${plan.holdOn ? `移動停利 ${plan.trail}` : `+${plan.rewardPct1.toFixed(1)}%${plan.rr ? `・賠率 1:${plan.rr.toFixed(1)}` : ''}`}</div></div>
      </div>${ladderHTML(plan.stop, plan.lo, plan.hi, plan.holdOn ? null : plan.t1, plan.holdOn)}` : `<div style="font-size:0.74rem;color:var(--text3);margin-top:6px">目前不給進場計畫：${plan?.why || '結構偏空或資料不足'}</div>`}
      <div style="font-size:0.7rem;color:var(--text2);margin-top:7px">📈 ${dataLine(s)}</div>
      ${(() => { try { const qf = quantFactors(s); return qf ? `<div style="font-size:0.7rem;color:var(--text2);margin-top:4px">🧮 量化因子（與本次掃描 ${qf.n} 檔相比）：${qf.factors.map(f => `${f.name} <b style="color:${f.pct >= 70 ? 'var(--bull)' : f.pct <= 30 ? 'var(--bear)' : 'var(--text2)'}">${f.pct}%</b>`).join('・')}　→ 綜合 <b>${qf.composite}%</b></div>` : ''; } catch { return ''; } })()}
      ${hold ? `<div class="hold-next ${hold.level}" style="margin-top:8px">📌 持有中：成本 ${h.entry}｜${hold.retPct >= 0 ? '+' : ''}${hold.retPct.toFixed(2)}%｜${{ exit: '🔴 建議出場', watch: '🟡 留意', hold: '🟢 續抱' }[hold.level]} — ${hold.reasons[0]}</div>` : ''}
      <div style="font-size:0.66rem;color:var(--text3);margin-top:6px">下方各區塊是這張摘要的依據：研判證據、進場計畫與門檻體檢、型態、籌碼、基本面、風險</div>
    </div>`;
}

function renderStockDetail(s) {
  const a = s.analysis;
  const price = a.price?.toFixed(2) ?? '--';
  const prev  = a.prevClose;
  const chg   = prev ? a.price - prev : null;
  const chgPct = prev ? ((chg / prev) * 100) : null;
  const isUp  = chg >= 0;

  document.getElementById('stock-price').textContent = price;
  document.getElementById('stock-change').style.color = isUp ? 'var(--bull)' : 'var(--bear)';
  document.getElementById('stock-change').textContent = chgPct !== null
    ? `${isUp ? '+' : ''}${chg.toFixed(2)} (${chgPct.toFixed(2)}%)`
    : 'TWD';
  // 價格必須標明是「什麼時候的價格」—— 取不到即時報價時會顯示前一日收盤，
  // 沒有標示就會被誤認成現價（實際發生過：顯示昨收 50.00，當下實際 49.00）
  const qEl = document.getElementById('stock-quote-src');
  if (qEl) qEl.innerHTML = quoteStampHTML(s);
  try { renderResearchSummary(s); } catch (e) { console.warn('研究摘要', e); }

  // Trend chip
  const chip = document.getElementById('stock-trend-chip');
  chip.textContent = a.signal;
  chip.className = `coin-trend-chip trend-badge trend-${signalClass(a.signal)}`;

  // Metrics
  document.getElementById('m-score').textContent = a.score;
  const sf = document.getElementById('score-fill');
  sf.style.width = `${a.score}%`;
  sf.style.background = scoreToColor(a.score);

  document.getElementById('m-rsi').textContent = a.rsi?.toFixed(1) ?? '--';
  const rsiTag = document.getElementById('rsi-tag');
  if (a.rsi !== null) {
    if (a.rsi >= 70) { rsiTag.textContent = '超買'; rsiTag.style.cssText = 'background:rgba(239,68,68,0.15);color:var(--bear)'; }
    else if (a.rsi >= 50) { rsiTag.textContent = '多頭'; rsiTag.style.cssText = 'background:rgba(34,197,94,0.15);color:var(--bull)'; }
    else if (a.rsi <= 30) { rsiTag.textContent = '超賣'; rsiTag.style.cssText = 'background:rgba(245,158,11,0.15);color:var(--yellow)'; }
    else { rsiTag.textContent = '空頭'; rsiTag.style.cssText = 'background:rgba(148,163,184,0.1);color:var(--neutral)'; }
  }

  document.getElementById('m-adx').textContent = a.adx?.toFixed(1) ?? '--';
  const adxTag = document.getElementById('adx-tag');
  if (a.adx !== null) {
    if (a.adx > 40) { adxTag.textContent = '強勢'; adxTag.style.cssText = 'background:rgba(0,212,255,0.15);color:var(--blue)'; }
    else if (a.adx > 25) { adxTag.textContent = '趨勢'; adxTag.style.cssText = 'background:rgba(0,212,255,0.08);color:var(--blue)'; }
    else { adxTag.textContent = '震盪'; adxTag.style.cssText = 'background:rgba(148,163,184,0.1);color:var(--neutral)'; }
  }

  document.getElementById('m-vol').textContent = fmtVol(a.lastVol);
  const volTag = document.getElementById('vol-tag');
  if (a.volMA && a.lastVol) {
    const r = a.lastVol / a.volMA;
    if (r > 1.5) { volTag.textContent = '爆量'; volTag.style.cssText = 'background:rgba(34,197,94,0.15);color:var(--bull)'; }
    else if (r > 1.2) { volTag.textContent = '放量'; volTag.style.cssText = 'background:rgba(0,212,255,0.1);color:var(--blue)'; }
    else if (r < 0.6) { volTag.textContent = '縮量'; volTag.style.cssText = 'background:rgba(148,163,184,0.1);color:var(--neutral)'; }
    else { volTag.textContent = '正常'; volTag.style.cssText = 'background:rgba(148,163,184,0.08);color:var(--neutral)'; }
  }

  // EMA
  const fmt2 = v => v?.toFixed(2) ?? '--';
  document.getElementById('ema20').textContent = fmt2(a.ema20);
  document.getElementById('ema50').textContent = fmt2(a.ema50);
  document.getElementById('ema200').textContent = fmt2(a.ema200);
  function emaSig(el, val) {
    if (!val) return;
    const above = a.price > val;
    el.textContent = above ? '多頭上方' : '空頭下方';
    el.style.color = above ? 'var(--bull)' : 'var(--bear)';
  }
  emaSig(document.getElementById('ema20-sig'), a.ema20);
  emaSig(document.getElementById('ema50-sig'), a.ema50);
  emaSig(document.getElementById('ema200-sig'), a.ema200);

  // Quick analysis grid
  const setQA = (id, txt, color) => {
    const el = document.getElementById(id);
    if (el) { el.textContent = txt; el.style.color = color; }
  };
  setQA('qa-trend', a.signal, signalColor(a.signal));
  setQA('qa-rsi', a.rsi?.toFixed(1) ?? '--', a.rsi > 60 ? 'var(--bull)' : a.rsi < 40 ? 'var(--bear)' : 'var(--text2)');
  setQA('qa-adx', a.adx?.toFixed(1) ?? '--', a.adx > 25 ? 'var(--blue)' : 'var(--text3)');
  setQA('qa-ema', a.ema20 && a.ema50 && a.ema20 > a.ema50 ? '多頭排列' : '空頭排列', a.ema20 && a.ema50 && a.ema20 > a.ema50 ? 'var(--bull)' : 'var(--bear)');
  setQA('qa-mom', a.price > (a.ema20 || 0) ? '強' : '弱', a.price > (a.ema20 || 0) ? 'var(--bull)' : 'var(--bear)');
  setQA('qa-macd', a.macd?.macd > a.macd?.signal ? '金叉' : '死叉', a.macd?.macd > a.macd?.signal ? 'var(--bull)' : 'var(--bear)');
  setQA('qa-vol', a.lastVol > (a.volMA || 0) * 1.2 ? '放量' : '縮量', a.lastVol > (a.volMA || 0) * 1.2 ? 'var(--bull)' : 'var(--text3)');
  setQA('qa-score', a.score, scoreToColor(a.score));

  // Trading setup 由 renderManagerVerdict 統一渲染（資深經理人研判）

  // Risk
  let riskLevel, riskColor, riskClass, riskWidth, riskDesc;
  if (a.score >= 70) {
    riskLevel = '低風險'; riskClass = 'risk-low'; riskWidth = 30; riskColor = 'var(--bull)';
    riskDesc = `趨勢評分 ${a.score}/100，多項技術指標支撐，順勢做多風險相對較低。`;
  } else if (a.score >= 50) {
    riskLevel = '中風險'; riskClass = 'risk-med'; riskWidth = 55; riskColor = 'var(--yellow)';
    riskDesc = `趨勢評分 ${a.score}/100，多空訊號中性，方向尚未明確。`;
  } else {
    riskLevel = '高風險'; riskClass = 'risk-high'; riskWidth = 80; riskColor = 'var(--bear)';
    riskDesc = `趨勢評分 ${a.score}/100，空頭訊號偏強，建議避免逆勢操作。`;
  }
  document.getElementById('risk-badge').textContent = riskLevel;
  document.getElementById('risk-badge').className = `risk-badge ${riskClass}`;
  document.getElementById('risk-bar').style.cssText = `width:${riskWidth}%;background:${riskColor}`;
  document.getElementById('risk-desc').textContent = riskDesc;
}

function renderInstitutional(inst) {
  const el = document.getElementById('inst-body');
  if (!inst) {
    el.innerHTML = '<p style="color:var(--text3);font-size:0.85rem">今日三大法人資料暫時無法取得（TWSE API 可能未更新）</p>';
    return;
  }
  const fmtInst = v => {
    const cls = v > 0 ? 'inst-bull' : v < 0 ? 'inst-bear' : 'inst-neutral';
    return `<span class="${cls}">${v > 0 ? '+' : ''}${v?.toLocaleString()} 張</span>`;
  };
  el.innerHTML = `
    <div class="inst-grid">
      <div class="inst-card">
        <div class="inst-card-lbl">外資</div>
        <div class="inst-card-val">${fmtInst(inst.foreign)}</div>
      </div>
      <div class="inst-card">
        <div class="inst-card-lbl">投信</div>
        <div class="inst-card-val">${fmtInst(inst.investment)}</div>
      </div>
      <div class="inst-card">
        <div class="inst-card-lbl">自營商</div>
        <div class="inst-card-val">${fmtInst(inst.dealer)}</div>
      </div>
    </div>
    <div style="padding-top:8px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center">
      <span style="font-size:0.78rem;color:var(--text3)">三大法人合計</span>
      <span style="font-family:var(--mono);font-weight:700;${inst.total >= 0 ? 'color:var(--bull)' : 'color:var(--bear)'}">${inst.total > 0 ? '+' : ''}${inst.total?.toLocaleString()} 張</span>
    </div>`;
}

function renderMTF(mtf) {
  const el = document.getElementById('mtf-body');
  if (!mtf?.length) { el.innerHTML = '<div class="adv-loading">無法載入多週期數據</div>'; return; }

  // 訊號品質：60分 / 日線 / 週線 三時框同向才是高品質訊號
  const dirs = mtf.map(m => m.score === null ? 0 : m.score > 55 ? 1 : m.score < 45 ? -1 : 0);
  const bullN = dirs.filter(d => d === 1).length;
  const bearN = dirs.filter(d => d === -1).length;
  let quality;
  if (bullN === 3)      quality = { txt: '🟢 高品質做多訊號 — 三時框同步偏多', c: 'var(--bull)', bg: 'rgba(34,197,94,0.08)' };
  else if (bearN === 3) quality = { txt: '🔴 高品質做空訊號 — 三時框同步偏空', c: 'var(--bear)', bg: 'rgba(239,68,68,0.08)' };
  else if (bullN === 2) quality = { txt: '🟡 中等品質 — 2/3 時框偏多，等待第三時框確認', c: 'var(--yellow)', bg: 'rgba(245,158,11,0.07)' };
  else if (bearN === 2) quality = { txt: '🟡 中等品質 — 2/3 時框偏空，等待第三時框確認', c: 'var(--yellow)', bg: 'rgba(245,158,11,0.07)' };
  else                  quality = { txt: '⚪ 低一致性 — 各時間週期方向分歧', c: 'var(--neutral)', bg: 'rgba(148,163,184,0.06)' };

  el.innerHTML = `
    <div class="mtf-grid">${mtf.map(m => `
      <div class="mtf-item">
        <div class="mtf-tf">${m.label}</div>
        <div class="mtf-sig trend-badge trend-${signalClass(m.signal)}" style="display:inline-flex">${m.signal}</div>
        <div class="mtf-score">${m.score !== null ? `評分 ${m.score}` : '--'}</div>
      </div>`).join('')}</div>
    <div style="margin-top:12px;padding:12px 14px;border-radius:8px;background:${quality.bg};border:1px solid ${quality.c}33;font-size:0.84rem;font-weight:600;color:${quality.c}">
      ${quality.txt}
    </div>`;
}

// ── Comprehensive Analysis Panels ────────────────────────────────────────

function calcSR(ohlcv, lookback = 60) {
  const data = ohlcv.slice(-Math.min(lookback, ohlcv.length));
  const h = data.map(d => d.high), l = data.map(d => d.low);
  const price = data[data.length - 1].close;
  const supports = [], resistances = [];
  for (let i = 3; i < data.length - 3; i++) {
    if (l.slice(i-3,i).every(v=>v>l[i]) && l.slice(i+1,i+4).every(v=>v>l[i])) supports.push(l[i]);
    if (h.slice(i-3,i).every(v=>v<h[i]) && h.slice(i+1,i+4).every(v=>v<h[i])) resistances.push(h[i]);
  }
  function cluster(arr, thr = 0.015) {
    const sorted = [...arr].sort((a,b) => b-a), out = [];
    for (const v of sorted) { if (!out.some(u => Math.abs(u-v)/u < thr)) out.push(v); }
    return out;
  }
  return {
    supports: cluster(supports.filter(v => v < price)).sort((a,b) => b-a).slice(0,3),
    resistances: cluster(resistances.filter(v => v > price)).sort((a,b) => a-b).slice(0,3),
  };
}

async function renderAnalysisPanels(s, inst) {
  const a = s.analysis;
  const ohlcv = s.ohlcv;
  const meta = getStockList().find(m => m.id === s.id) || { sector: '其他' };
  const sector = meta.sector || '其他';

  // 基本面：一律使用官方數據（TWSE BWIBBU_ALL / TPEx）。
  // 抓不到就誠實顯示「無資料」— 交易工具不該用亂數捏造財務數字。
  const fundP = (async () => {
  let fd = s._fd;
  if (fd === undefined) {
    fd = await fetchTWFundamentals(s.id).catch(() => null);
    s._fd = fd || null;
    fd = s._fd;
  }
  const isRealFd = !!(fd && (fd.pe != null || fd.pb != null || fd.divYield != null));

  const pe = fd?.pe ?? null;
  const pb = fd?.pb ?? null;
  const divYield = fd?.divYield ?? null;

  // 由官方 P/E、P/B 回推每股數據（官方只給比率，價格已知 → 可還原絕對值）
  const epsTTM   = pe > 0 ? a.price / pe : null; // 近四季 EPS
  const bookVal  = pb > 0 ? a.price / pb : null; // 每股淨值
  const divPerSh = divYield != null ? a.price * divYield : null; // 每股年股利

  // 獲利體質評等：只在有官方數據時計算，否則不顯示
  const moatScore = isRealFd
    ? Math.min(5, Math.max(1, (divYield > 0 ? 2 : 1) + (pb >= 1.5 ? 1 : 0) + (pe != null && pe > 0 && pe < 25 ? 1 : 0) + (divYield > 0.04 ? 1 : 0)))
    : null;
  const yieldPct = divYield != null ? (divYield * 100).toFixed(2) : null;
  const annualIncome = divYield != null ? Math.round(100000 * divYield) : null;
  const peN = pe, pbN = pb;
  const na = '<span style="color:var(--text3)">無資料</span>';
  const peColor  = peN == null ? 'var(--text3)' : peN<12 ? 'var(--bull)' : peN<22 ? 'var(--blue)' : 'var(--bear)';
  const pbColor  = pbN == null ? 'var(--text3)' : pbN<1.5 ? 'var(--bull)' : pbN<3 ? 'var(--blue)' : 'var(--bear)';
  const yldColor = divYield == null ? 'var(--text3)' : divYield>0.05 ? 'var(--bull)' : divYield>0.03 ? 'var(--blue)' : 'var(--text2)';
  const moatDescs = ['護城河薄弱','競爭優勢有限','具一定品牌優勢','強健技術/品牌壁壘','行業主導者'];
  const fdBadge = isRealFd
    ? '<span style="font-size:0.62rem;padding:1px 7px;border-radius:10px;background:rgba(34,197,94,0.15);color:var(--bull)">● 官方數據 TWSE/TPEx</span>'
    : '<span style="font-size:0.62rem;padding:1px 7px;border-radius:10px;background:rgba(148,163,184,0.12);color:var(--text3)">此代號無官方估值資料（ETF／新上市／暫停交易）</span>';

  // 近半年價格位置（用已抓到的真實 K 線計算）
  let rangeHtml = '';
  const hi6 = ohlcv.length ? Math.max(...ohlcv.map(b => b.high)) : null;
  const lo6 = ohlcv.length ? Math.min(...ohlcv.map(b => b.low)) : null;
  if (hi6 != null && lo6 != null && hi6 > lo6) {
    const pos6 = Math.max(0, Math.min(100, (a.price - lo6) / (hi6 - lo6) * 100));
    rangeHtml = `
      <div class="fund-block" style="margin-top:10px">
        <div class="fund-block-ttl">近半年價格區間</div>
        <div style="display:flex;justify-content:space-between;font-size:0.72rem;font-family:var(--mono);margin:6px 0 4px"><span style="color:var(--bull)">${lo6.toFixed(2)}</span><span style="color:var(--text2)">現價 ${a.price.toFixed(2)}（${pos6.toFixed(0)}%）</span><span style="color:var(--bear)">${hi6.toFixed(2)}</span></div>
        <div style="height:6px;border-radius:3px;background:linear-gradient(90deg,var(--bull),var(--yellow),var(--bear));position:relative">
          <div style="position:absolute;top:-3px;left:${pos6}%;width:3px;height:12px;background:var(--text1);border-radius:2px;transform:translateX(-50%)"></div>
        </div>
      </div>`;
  }

  // 月營收（台股最重要的即時基本面指標）
  const rv = s.rev;
  const revHtml = rv?.yoy != null ? (() => {
    const c = rv.yoy >= 20 ? 'var(--bull)' : rv.yoy >= 0 ? 'var(--blue)' : rv.yoy > -15 ? 'var(--yellow)' : 'var(--bear)';
    const ymTxt = rv.ym && rv.ym.length >= 5 ? `${+rv.ym.slice(0, 3) + 1911} 年 ${+rv.ym.slice(3)} 月` : '最新月份';
    return `
      <div class="fund-block" style="margin-top:10px">
        <div class="fund-block-ttl">月營收（${ymTxt}）<span style="font-size:0.62rem;padding:1px 7px;border-radius:10px;background:rgba(34,197,94,0.15);color:var(--bull)">● 官方</span></div>
        <table class="qt-table"><tbody>
          <tr><td style="color:var(--text3)">當月營收</td><td>${rv.rev != null ? (rv.rev >= 1e6 ? (rv.rev/1e6).toFixed(2) + ' 兆' : rv.rev >= 1e3 ? (rv.rev/1e3).toFixed(1) + ' 億' : rv.rev.toFixed(0) + ' 萬') : '--'}</td></tr>
          <tr><td style="color:var(--text3)">年增率 YoY</td><td style="color:${c};font-weight:700">${rv.yoy >= 0 ? '+' : ''}${rv.yoy.toFixed(1)}%</td></tr>
          ${rv.mom != null ? `<tr><td style="color:var(--text3)">月增率 MoM</td><td style="color:${rv.mom >= 0 ? 'var(--bull)' : 'var(--bear)'}">${rv.mom >= 0 ? '+' : ''}${rv.mom.toFixed(1)}%</td></tr>` : ''}
          ${rv.cumYoy != null ? `<tr><td style="color:var(--text3)">累計年增率</td><td style="color:${rv.cumYoy >= 0 ? 'var(--bull)' : 'var(--bear)'}">${rv.cumYoy >= 0 ? '+' : ''}${rv.cumYoy.toFixed(1)}%</td></tr>` : ''}
        </tbody></table>
      </div>`;
  })() : '';

  // 公司發布的季度財報：損益表 + 資產負債表 + 逐季歷史比較
  if (s._fin === undefined) { s._fin = await fetchFullFinancials(s.id).catch(() => null); }
  const fin = s._fin;
  const finHtml = fin ? (() => {
    const pct = (v, good, bad) => v == null ? '<span style="color:var(--text3)">--</span>'
      : `<span style="color:${v >= good ? 'var(--bull)' : v <= bad ? 'var(--bear)' : 'var(--text2)'};font-weight:600">${v.toFixed(1)}%</span>`;
    const q = fin.year && fin.quarter ? `${+fin.year + 1911 || fin.year} 年 Q${fin.quarter}` : '最新季度';
    const money = v => v == null ? '--' : Math.abs(v) >= 1e8 ? (v/1e8).toFixed(2) + ' 兆' : Math.abs(v) >= 1e4 ? (v/1e4).toFixed(1) + ' 億' : (v/1e3).toFixed(1) + ' 百萬';

    // 與前一季／去年同季比較（需已累積歷史）
    const h = fin.history || [];
    const cur = h[h.length - 1];
    const prevQ = h.length >= 2 ? h[h.length - 2] : null;
    const yoyQ = cur ? h.find(x => x.period === `${+cur.period.slice(0, -2) - 1}${cur.period.slice(-2)}`) : null;
    const cmp = (now, before, label) => {
      if (now == null || before == null || before === 0) return '';
      const d = (now - before) / Math.abs(before) * 100;
      return `<span style="font-size:0.68rem;color:${d >= 0 ? 'var(--bull)' : 'var(--bear)'};margin-left:6px">${label} ${d >= 0 ? '+' : ''}${d.toFixed(1)}%</span>`;
    };

    return `
      <div class="fund-block" style="margin-top:10px">
        <div class="fund-block-ttl">公司財報（${q}）<span style="font-size:0.62rem;padding:1px 7px;border-radius:10px;background:rgba(34,197,94,0.15);color:var(--bull)">● 官方公告</span></div>
        <table class="qt-table"><tbody>
          <tr><td style="color:var(--text3)">營業收入</td><td>${money(fin.revenue)}
            ${prevQ ? cmp(cur?.revenue, prevQ.revenue, 'QoQ') : ''}${yoyQ ? cmp(cur?.revenue, yoyQ.revenue, 'YoY') : ''}</td></tr>
          <tr><td style="color:var(--text3)">毛利率</td><td>${pct(fin.grossMargin, 30, 10)}</td></tr>
          <tr><td style="color:var(--text3)">營益率</td><td>${pct(fin.opMargin, 15, 0)}</td></tr>
          <tr><td style="color:var(--text3)">淨利率</td><td>${pct(fin.netMargin, 10, 0)}</td></tr>
          <tr><td style="color:var(--text3)">稅後淨利</td><td>${money(fin.netInc)}
            ${prevQ ? cmp(cur?.netInc, prevQ.netInc, 'QoQ') : ''}</td></tr>
          <tr><td style="color:var(--text3)">單季 EPS</td><td class="${fin.eps > 0 ? 'qt-pos' : fin.eps < 0 ? 'qt-neg' : ''}">${fin.eps != null ? fin.eps.toFixed(2) + ' 元' : '--'}
            ${prevQ ? cmp(cur?.eps, prevQ.eps, 'QoQ') : ''}</td></tr>
        </tbody></table>
      </div>
      ${(fin.roe != null || fin.debtRatio != null || fin.bps != null) ? `
      <div class="fund-block" style="margin-top:10px">
        <div class="fund-block-ttl">財務體質</div>
        <table class="qt-table"><tbody>
          ${fin.roe != null ? `<tr><td style="color:var(--text3)">ROE（年化）<div style="font-size:0.62rem">${(() => { try { return finBasisTxt(JSON.parse(localStorage.getItem('fin-basis') || 'null')); } catch { return ''; } })()}</div></td><td>${pct(fin.roe, 15, 5)}</td></tr>` : ''}
          ${fin.debtRatio != null ? `<tr><td style="color:var(--text3)">負債比率</td><td><span style="color:${fin.debtRatio <= 40 ? 'var(--bull)' : fin.debtRatio >= 70 ? 'var(--bear)' : 'var(--text2)'};font-weight:600">${fin.debtRatio.toFixed(1)}%</span></td></tr>` : ''}
          ${fin.bps != null ? `<tr><td style="color:var(--text3)">每股淨值</td><td>${fin.bps.toFixed(2)} 元</td></tr>` : ''}
          ${fin.equity != null ? `<tr><td style="color:var(--text3)">股東權益</td><td>${money(fin.equity)}</td></tr>` : ''}
        </tbody></table>
      </div>` : ''}
      ${h.length >= 2 ? `
      <div class="fund-block" style="margin-top:10px">
        <div class="fund-block-ttl">逐季趨勢（本站自動累積 ${h.length} 季）</div>
        <div style="overflow-x:auto"><table class="qt-table" style="min-width:100%">
          <thead><tr><th>季別</th><th>EPS</th><th>毛利率</th><th>淨利率</th></tr></thead>
          <tbody>${h.slice(-6).map(x => `<tr>
            <td style="color:var(--text3)">${x.period}</td>
            <td class="${x.eps > 0 ? 'qt-pos' : x.eps < 0 ? 'qt-neg' : ''}">${x.eps != null ? x.eps.toFixed(2) : '--'}</td>
            <td>${x.grossMargin != null ? x.grossMargin.toFixed(1) + '%' : '--'}</td>
            <td>${x.netMargin != null ? x.netMargin.toFixed(1) + '%' : '--'}</td>
          </tr>`).join('')}</tbody>
        </table></div>
      </div>` : ''}`;
  })() : '';

  const keyStatsHtml = `
      <div class="fund-block">
        ${isRealFd ? `
        <div class="fund-block-ttl">關鍵財務數據（由官方比率回推）</div>
        <table class="qt-table">
          <tbody>
            <tr><td style="color:var(--text3)">近四季 EPS</td><td class="${epsTTM > 0 ? 'qt-pos' : ''}">${epsTTM != null ? epsTTM.toFixed(2) + ' 元' : '--（虧損或無盈餘資料）'}</td></tr>
            <tr><td style="color:var(--text3)">每股淨值</td><td>${bookVal != null ? bookVal.toFixed(2) + ' 元' : '--'}</td></tr>
            <tr><td style="color:var(--text3)">每股年股利</td><td class="${divPerSh > 0 ? 'qt-pos' : ''}">${divPerSh != null ? divPerSh.toFixed(2) + ' 元' : '--'}</td></tr>
          </tbody>
        </table>` : ''}
        ${revHtml}
        ${(() => {
          // 近 3 月營收趨勢（逐月累積後才有）
          let rh = [];
          try { rh = (JSON.parse(localStorage.getItem('rev-hist') || '{}')[s.id] || []).slice(-3); } catch {}
          if (rh.length < 2) return '';
          return `<div class="fund-block" style="margin-top:10px">
            <div class="fund-block-ttl">近 ${rh.length} 月營收年增趨勢</div>
            <div style="display:flex;gap:8px;margin-top:6px">${rh.map(x => `
              <div style="flex:1;text-align:center;padding:7px 4px;border-radius:7px;background:rgba(255,255,255,0.02)">
                <div style="font-size:0.64rem;color:var(--text3)">${String(x.ym).slice(-2)}月</div>
                <div style="font-family:var(--mono);font-weight:700;font-size:0.82rem;color:${x.yoy >= 0 ? 'var(--bull)' : 'var(--bear)'}">${x.yoy >= 0 ? '+' : ''}${x.yoy?.toFixed(1) ?? '--'}%</div>
              </div>`).join('')}</div>
          </div>`;
        })()}
        ${(() => {
          // 估值 vs 同業：本益比高低要跟同業比才有意義
          const sc = sectorComparison(s.id);
          if (!sc || peN == null) return '';
          const peers = sc.rows.map(r => allStocks.find(x => x.id === r.id)?._fd?.pe).filter(v => v > 0);
          if (peers.length < 2) return '';
          const avgPE = peers.reduce((a, b) => a + b, 0) / peers.length;
          const diff = (peN - avgPE) / avgPE * 100;
          return `<div class="fund-block" style="margin-top:10px">
            <div class="fund-block-ttl">估值 vs 同業</div>
            <div style="font-size:0.79rem;color:var(--text2);margin-top:5px;line-height:1.6">
              本股 P/E <strong style="font-family:var(--mono)">${peN.toFixed(1)}x</strong>，${sc.sector}同業平均 <strong style="font-family:var(--mono)">${avgPE.toFixed(1)}x</strong>
              → <strong style="color:${diff <= -15 ? 'var(--bull)' : diff >= 20 ? 'var(--bear)' : 'var(--text2)'}">${diff <= -15 ? `折價 ${Math.abs(diff).toFixed(0)}%（相對便宜）` : diff >= 20 ? `溢價 ${diff.toFixed(0)}%（估值偏貴，需高成長支撐）` : '與同業相當'}</strong>
            </div>
          </div>`;
        })()}
        ${finHtml}
        ${rangeHtml}
      </div>`;

  if (currentStockId !== s.id) return { peN, divYield, yieldPct }; // 已切換個股，別蓋掉新頁面
  document.getElementById('fund-body').innerHTML = `
    <div style="margin-bottom:8px">${fdBadge}</div>
    <div class="fund-cols">
      ${keyStatsHtml}
      <div>
        <div class="fund-block" style="margin-bottom:10px">
          <div class="fund-block-ttl">估值指標</div>
          <div class="val-grid">
            <div class="val-item"><div class="val-lbl">本益比 P/E</div><div class="val-num" style="color:${peColor}">${peN != null ? peN.toFixed(1) + 'x' : na}</div></div>
            <div class="val-item"><div class="val-lbl">股價淨值 P/B</div><div class="val-num" style="color:${pbColor}">${pbN != null ? pbN.toFixed(2) + 'x' : na}</div></div>
            <div class="val-item"><div class="val-lbl">殖利率</div><div class="val-num" style="color:${yldColor}">${yieldPct != null ? yieldPct + '%' : na}</div></div>
          </div>
        </div>
        ${moatScore != null ? `<div class="moat-grid">
          <div class="moat-item"><div class="moat-lbl">獲利體質評等</div><div class="moat-stars">${'★'.repeat(moatScore)+'☆'.repeat(5-moatScore)}</div><div class="moat-desc">${moatDescs[moatScore-1]}</div></div>
        </div>` : ''}
      </div>
    </div>
    ${divYield != null && divYield > 0 ? `<div style="margin-top:12px">
      <div class="fund-block-ttl">配息試算（投入 10 萬元，依官方年化殖利率）</div>
      <div class="div-calc">
        <div class="div-calc-row"><span>年殖利率</span><span style="font-family:var(--mono);color:${yldColor}">${yieldPct}%</span></div>
        <div class="div-calc-row"><span>預估年配息</span><div><span class="div-calc-big">+${annualIncome.toLocaleString()}</span><span style="font-size:0.78rem;color:var(--text3)"> 元</span></div></div>
        <div class="div-calc-row" style="margin-bottom:0"><span style="color:var(--text3)">每季估計</span><span style="font-family:var(--mono);color:var(--text3)">+${Math.round(annualIncome/4).toLocaleString()} 元</span></div>
      </div>
    </div>` : ''}`;
  return { peN, divYield, yieldPct };
  })();

  // ── Render 籌碼面 ──────────────────────────────────────────────
  // 只顯示真實累積的法人歷史（inst-hist），沒有的日子就不顯示 — 不再用亂數補假資料
  let instHist = [];
  try { instHist = (JSON.parse(localStorage.getItem('inst-hist') || '{}')[s.id] || []).slice(-5); } catch {}
  const realDays = instHist.length;
  const inst5 = instHist.map(r => ({ label: r.d.slice(5), foreign: r.f, invest: r.i, dealer: r.dl }));
  // 今日資料若尚未進入歷史，先補上（仍是真實數據）
  if (inst && !inst5.some(x => x.foreign === inst.foreign && x.invest === inst.investment)) {
    inst5.push({ label: '今日', foreign: inst.foreign, invest: inst.investment, dealer: inst.dealer });
  }
  const chipBadge = inst5.length >= 5
    ? '<span style="font-size:0.62rem;padding:1px 7px;border-radius:10px;background:rgba(34,197,94,0.15);color:var(--bull)">● 真實數據 TWSE</span>'
    : `<span style="font-size:0.62rem;padding:1px 7px;border-radius:10px;background:rgba(0,212,255,0.1);color:var(--blue)">真實數據 ${inst5.length}/5 日（每日掃描自動累積）</span>`;

  const maxFlow = Math.max(...inst5.flatMap(d => [Math.abs(d.foreign),Math.abs(d.invest),Math.abs(d.dealer)]), 1);
  function chipBarHtml(val) {
    const pct = Math.min(Math.abs(val)/maxFlow*46, 46);
    const pos = val >= 0;
    return `<div class="chip-bar-track"><div class="chip-bar-fill ${pos?'chip-bar-pos':'chip-bar-neg'}" style="${pos?'right:50%':'left:50%'};width:${pct}%"></div></div><span class="chip-bar-val" style="color:${pos?'var(--bull)':'var(--bear)'}">${pos?'+':''}${(val/1000).toFixed(1)}K</span>`;
  }
  const t5 = { f:inst5.reduce((s,d)=>s+d.foreign,0), i:inst5.reduce((s,d)=>s+d.invest,0), d:inst5.reduce((s,d)=>s+d.dealer,0) };
  const gTotal = t5.f+t5.i+t5.d;

  document.getElementById('chip-body').innerHTML = !inst5.length ? `
    <p style="color:var(--text3);font-size:0.85rem">三大法人資料暫時無法取得（非交易日或資料源未更新）</p>` : `
    <div>
      <div class="fund-block-ttl">三大法人買賣超趨勢 ${chipBadge}</div>
      <div style="display:grid;grid-template-columns:44px 1fr 1fr 1fr;gap:5px;align-items:center;margin-top:8px">
        <div></div>
        <div style="text-align:center;font-size:0.68rem;color:var(--text3)">外資</div>
        <div style="text-align:center;font-size:0.68rem;color:var(--text3)">投信</div>
        <div style="text-align:center;font-size:0.68rem;color:var(--text3)">自營商</div>
        ${inst5.map(d=>`
          <div style="font-size:0.68rem;color:var(--text3);text-align:right">${d.label}</div>
          <div style="display:flex;align-items:center;gap:4px">${chipBarHtml(d.foreign)}</div>
          <div style="display:flex;align-items:center;gap:4px">${chipBarHtml(d.invest)}</div>
          <div style="display:flex;align-items:center;gap:4px">${chipBarHtml(d.dealer)}</div>`).join('')}
      </div>
    </div>
    ${(() => {
      const bits = [];
      const st = instStreak(s.id);
      if (st?.days >= 2) bits.push(`法人連續 <strong style="color:${st.dir > 0 ? 'var(--bull)' : 'var(--bear)'}">${st.days} 日${st.dir > 0 ? '買' : '賣'}超</strong>（累計 ${Math.abs(st.total).toLocaleString()} 張）`);
      if (s.foreign != null && a.volMA > 0) {
        const fp = Math.abs(s.foreign * 1000 / a.volMA * 100);
        bits.push(`今日外資買賣超約佔日均量 <strong>${fp.toFixed(1)}%</strong>${fp >= 15 ? '（力道顯著）' : fp < 3 ? '（影響有限）' : ''}`);
      }
      const ic = institutionalCost(s.id);
      if (ic) bits.push(ic.txt);
      return bits.length ? `<div style="margin-top:10px;padding:9px 12px;border-radius:8px;background:rgba(255,255,255,0.02);font-size:0.78rem;color:var(--text2);line-height:1.7">🧭 籌碼解讀：${bits.join('；')}</div>` : '';
    })()}
    ${(() => {
      const td = s._tdccTrend, tc = s._tdcc;
      if (!tc) return '';
      const c = td ? (td.dir > 0 ? 'var(--bull)' : td.dir < 0 ? 'var(--bear)' : 'var(--text2)') : 'var(--text2)';
      return `<div style="padding-top:12px;border-top:1px solid var(--border);margin-top:12px">
        <div class="fund-block-ttl">🐋 集保股權分散（週報 ${tc.d}）</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px">
          <div class="inst-card"><div class="inst-card-lbl">千張大戶持股</div>
            <div class="inst-card-val" style="color:${c}">${tc.big}%${td ? `<span style="font-size:0.7rem"> ${td.dBig > 0 ? '▲' : td.dBig < 0 ? '▼' : ''}${Math.abs(td.dBig)}</span>` : ''}</div></div>
          <div class="inst-card"><div class="inst-card-lbl">400張以上</div>
            <div class="inst-card-val">${tc.mid != null ? tc.mid + '%' : '--'}</div></div>
          <div class="inst-card"><div class="inst-card-lbl">散戶(5張以下)</div>
            <div class="inst-card-val">${tc.retail}%</div></div>
        </div>
        <div style="font-size:0.74rem;color:var(--text2);margin-top:7px;line-height:1.7">
          ${td
            ? `${td.dir > 0 ? '大戶增持中' : td.dir < 0 ? '大戶減碼中' : '大戶持股持平'}${td.streak >= 2 ? `，已連 ${td.streak} 週` : ''}${td.dHolders != null ? `；股東人數週${td.dHolders < 0 ? '減' : '增'} ${Math.abs(td.dHolders)}%（籌碼${td.dHolders < 0 ? '集中' : '分散'}）` : ''}<span style="color:var(--text3)">（已累積 ${td.weeks} 週）</span>`
            : '<span style="color:var(--text3)">尚未累積前週資料，下週再開即可比較增減（集保為週更資料）</span>'}
        </div>
      </div>`;
    })()}
    <div style="padding-top:12px;border-top:1px solid var(--border);margin-top:12px">
      <div class="fund-block-ttl">${inst5.length} 日累計買賣超</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:8px">
        ${[{l:'外資',v:t5.f},{l:'投信',v:t5.i},{l:'自營商',v:t5.d},{l:'合計',v:gTotal}].map(r=>`
          <div class="inst-card"><div class="inst-card-lbl">${r.l}</div>
          <div class="inst-card-val" style="${r.v>=0?'color:var(--bull)':'color:var(--bear)'}">${r.v>0?'+':''}${r.v.toLocaleString()} 張</div></div>`).join('')}
      </div>
    </div>`;

  // ── Render 支撐壓力位 ──────────────────────────────────────────
  const price = a.price;
  const sr = calcSR(ohlcv);
  const allLvls = [
    ...sr.resistances.map(v=>({v,t:'res'})),
    {v:price,t:'price'},
    ...sr.supports.map(v=>({v,t:'sup'})),
  ].sort((a,b)=>b.v-a.v);

  if (allLvls.length > 1) {
    const minV = allLvls[allLvls.length-1].v * 0.975;
    const maxV = allLvls[0].v * 1.025;
    const rng2 = maxV - minV || 1;
    const topPct  = v => ((maxV - v) / rng2 * 100).toFixed(1);
    const distPct = v => ((v - price) / price * 100).toFixed(1);

    const lvlsHtml = allLvls.map(l => {
      const top = topPct(l.v);
      if (l.t === 'price') return `
        <div class="sr-price-line" style="top:${top}%"></div>
        <div class="sr-price-label" style="top:${top}%">現價 ${price.toFixed(2)}</div>`;
      const d = distPct(l.v);
      const col = l.t==='res' ? 'var(--bear)' : 'var(--bull)';
      return `
        <div class="sr-level sr-level-${l.t}" style="top:${top}%"></div>
        <div style="position:absolute;top:${top}%;right:8px;transform:translateY(-50%);font-size:0.68rem;font-family:var(--mono);color:${col};background:var(--bg);padding:0 4px;z-index:1">${l.v.toFixed(2)}</div>
        <div style="position:absolute;top:${top}%;left:8px;transform:translateY(-50%);font-size:0.65rem;color:var(--text3);z-index:1">${d>0?'+':''}${d}%</div>`;
    }).join('');

    document.getElementById('sr-body').innerHTML = `
      <div class="sr-visual">${lvlsHtml}</div>
      <div style="margin-top:10px;display:flex;flex-direction:column;gap:7px">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span style="font-size:0.72rem;color:var(--bear);width:44px;flex-shrink:0">壓力位</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap">${sr.resistances.length
            ? sr.resistances.map(v=>`<span class="sr-chip bear">${v.toFixed(2)} (${+distPct(v)>0?'+':''}${distPct(v)}%)</span>`).join('')
            : '<span style="color:var(--text3);font-size:0.78rem">近期無明顯壓力位</span>'}</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span style="font-size:0.72rem;color:var(--bull);width:44px;flex-shrink:0">支撐位</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap">${sr.supports.length
            ? sr.supports.map(v=>`<span class="sr-chip bull">${v.toFixed(2)} (${distPct(v)}%)</span>`).join('')
            : '<span style="color:var(--text3);font-size:0.78rem">近期無明顯支撐位</span>'}</div>
        </div>
      </div>`;
  } else {
    document.getElementById('sr-body').innerHTML = '<p style="color:var(--text3);font-size:0.85rem">數據不足，無法計算支撐壓力位</p>';
  }

  // ── Render 市場面 ──────────────────────────────────────────────
  const closes = ohlcv.map(d => d.close);
  const ret20 = ohlcv.length>=21 ? ((closes[closes.length-1]-closes[closes.length-21])/closes[closes.length-21]*100).toFixed(1) : '0.0';

  // 真實 Beta / 相關性 / 大盤報酬：與加權指數近 60 日日報酬計算（TWII 有快取，成本低）
  // 非同步 IIFE：與基本面並行抓取，互不等待，也不擋住產業/AI 面板
  const mktP = (async () => {
  let beta = null, corr = null, mktRet20 = null;
  try {
    // 官方加權指數日線優先（Yahoo 對雲端 IP 常限流 → 過去這裡永遠是「無資料」）
    let twiiBars = await fetchTWIIOHLC(5).catch(() => []);
    if (!twiiBars?.length) twiiBars = await fetchTWIIHistory(5).catch(() => []);
    if (!twiiBars?.length) twiiBars = await fetchYahooOHLCV('^TWII', '1d', '6mo');
    if (twiiBars?.length >= 30 && ohlcv.length >= 30) {
      const idxMap = new Map(twiiBars.map(b => [b.time, b.close]));
      const pairs = [];
      for (let i = 1; i < ohlcv.length; i++) {
        const m0 = idxMap.get(ohlcv[i-1].time), m1 = idxMap.get(ohlcv[i].time);
        if (m0 && m1) pairs.push([ohlcv[i].close / ohlcv[i-1].close - 1, m1 / m0 - 1]);
      }
      const p = pairs.slice(-60);
      if (p.length >= 20) {
        const mean = arr => arr.reduce((x, y) => x + y, 0) / arr.length;
        const sm = mean(p.map(x => x[0])), mm = mean(p.map(x => x[1]));
        let cov = 0, vs = 0, vm = 0;
        for (const [rStk, rMkt] of p) { cov += (rStk-sm)*(rMkt-mm); vs += (rStk-sm)**2; vm += (rMkt-mm)**2; }
        if (vm > 0) beta = +(cov / vm).toFixed(2);
        if (vs > 0 && vm > 0) corr = +(cov / Math.sqrt(vs * vm)).toFixed(2);
      }
      const tc = twiiBars.map(b => b.close);
      if (tc.length >= 21) mktRet20 = +((tc[tc.length-1] - tc[tc.length-21]) / tc[tc.length-21] * 100).toFixed(1);
    }
  } catch {}
  // 抓不到大盤資料就顯示「無資料」，不再用亂數捏造 Beta / 相關性
  const isRealMkt = beta != null && mktRet20 != null;
  const mktRet = mktRet20;
  const rs = isRealMkt ? (+ret20 - +mktRet).toFixed(1) : null;
  const rsN = rs != null ? +rs : 0;
  const rsColor = rs == null ? 'var(--text3)' : rsN>3 ? 'var(--bull)' : rsN<-3 ? 'var(--bear)' : 'var(--text2)';
  const rsLabel = rs == null ? '待大盤資料' : rsN>5?'顯著強於大盤':rsN>1?'優於大盤':rsN<-5?'顯著弱於大盤':rsN<-1?'弱於大盤':'與大盤持平';
  const naM = '<span style="color:var(--text3);font-size:0.9rem">無資料</span>';

  if (currentStockId !== s.id) return { rs, rsN }; // 已切換個股，別蓋掉新頁面
  document.getElementById('mkt-body').innerHTML = `
    <div style="margin-bottom:8px">${isRealMkt
      ? '<span style="font-size:0.62rem;padding:1px 7px;border-radius:10px;background:rgba(34,197,94,0.15);color:var(--bull)">● 實測（近60日 vs 加權指數）</span>'
      : '<span style="font-size:0.62rem;padding:1px 7px;border-radius:10px;background:rgba(148,163,184,0.12);color:var(--text3)">大盤資料暫時無法取得，稍後自動重試</span>'}</div>
    <div class="mkt-grid">
      <div class="mkt-item">
        <div class="mkt-lbl">20日相對強弱</div>
        <div class="mkt-val" style="color:${rsColor}">${rs != null ? (rsN>0?'+':'') + rs + '%' : naM}</div>
        <div class="mkt-note">${rsLabel}</div>
      </div>
      <div class="mkt-item">
        <div class="mkt-lbl">Beta 值</div>
        <div class="mkt-val">${beta != null ? beta : naM}</div>
        <div class="mkt-note">${beta == null ? '' : beta>1.2?'高Beta高波動':beta<0.8?'低Beta防禦型':'與市場同步'}</div>
      </div>
      <div class="mkt-item">
        <div class="mkt-lbl">與大盤相關性</div>
        <div class="mkt-val">${corr != null ? corr : naM}</div>
        <div class="mkt-note">${corr == null ? '' : corr>0.7?'高相關':corr>0.4?'中度相關':'低相關'}</div>
      </div>
    </div>
    <div style="margin-top:12px;padding:10px 12px;background:rgba(255,255,255,0.02);border-radius:8px;font-size:0.82rem;color:var(--text3);line-height:1.6">
      20日股票漲跌 <span style="font-family:var(--mono);color:${+ret20>=0?'var(--bull)':'var(--bear)'}">${+ret20>=0?'+':''}${ret20}%</span>${isRealMkt ? `，
      超額報酬 <span style="font-family:var(--mono);color:${rsColor}">${rsN>0?'+':''}${rs}%</span>。
      Beta ${beta}，${corr>0.6?'與指數連動性高，受大盤情緒影響明顯':'與指數連動性低，走勢相對獨立'}` : '（大盤比較數據載入中）'}。
    </div>`;
  return { rs, rsN };
  })();

  // ── Render 產業面 ──────────────────────────────────────────────
  const sectorTrend = a.score>=60 ? {l:'上升趨勢',c:'ind-bull'} : a.score>=45 ? {l:'盤整觀望',c:'ind-neutral'} : {l:'下行壓力',c:'ind-bear'};
  const renderIndBody = (news, isLive) => {
    const box = document.getElementById('ind-body');
    if (!box) return;
    box.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
      <span style="font-size:0.82rem;color:var(--text3)">所屬產業：</span>
      <strong style="color:var(--text1)">${sector}</strong>
      <span class="ind-trend-badge ${sectorTrend.c}">${sectorTrend.l}</span>
      ${news?.length ? '<span style="font-size:0.62rem;padding:1px 7px;border-radius:10px;background:rgba(34,197,94,0.15);color:var(--bull)">● 即時新聞</span>' : ''}
    </div>
    <div class="fund-block-ttl">最新產業動態</div>
    ${news == null
      ? '<div class="adv-loading">載入相關新聞...</div>'
      : news.length
        ? `<div class="news-list">${news.map(n=>`
      <div class="news-item" ${n.link ? `style="cursor:pointer" onclick="window.open('${n.link}','_blank')"` : ''}>
        <div class="news-date">${n.date}${n.source ? ' · ' + n.source : ''}</div>
        <div class="news-headline">${n.headline}</div>
        <span class="news-tag ${n.tagClass}">${n.tag}</span>
      </div>`).join('')}</div>`
        : '<p style="font-size:0.8rem;color:var(--text3)">近期查無此檔相關新聞</p>'}`;
  };
  // 只顯示真實新聞（Google News RSS）；抓不到就誠實說明，不再用內建假新聞頂替
  renderIndBody(null, false);
  fetchNewsRSS(`${s.name} ${sector === '其他' ? '台股' : sector}`, 3).then(live => {
    if (currentStockId === s.id) renderIndBody(live?.length ? live : [], true);
  }).catch(() => { if (currentStockId === s.id) renderIndBody([], true); });

  // ── Render AI 綜合分析（等基本面與市場面就緒；其一失敗用中性預設值，不讓面板卡死）──
  const [fundRes, mktRes] = await Promise.all([fundP.catch(() => null), mktP.catch(() => null)]);
  const { peN = null, divYield = null, yieldPct = null } = fundRes || {};   // 拿不到就是無資料，不用假值頂替
  const { rs = '0.0', rsN = 0 } = mktRes || {};
  if (currentStockId !== s.id) return; // 使用者已切換到別檔，不要蓋掉新頁面
  const macdBull = a.macd?.macd > a.macd?.signal;
  const factors = [
    { txt:`RSI ${a.rsi?.toFixed(1)} ${a.rsi>60?'多頭':a.rsi<40?'弱勢':'中性'}`, cls: a.rsi>60?'bull':a.rsi<40?'bear':'neutral' },
    { txt:`MACD ${macdBull?'金叉':'死叉'}`, cls: macdBull?'bull':'bear' },
    { txt:`ADX ${a.adx?.toFixed(0)} ${a.adx>25?'趨勢確立':'震盪'}`, cls: a.adx>25?'bull':'neutral' },
    { txt:`評分 ${a.score}/100`, cls: a.score>=65?'bull':a.score<=40?'bear':'neutral' },
    peN != null ? { txt:`P/E ${peN.toFixed(1)}x ${peN<15?'低估值':peN>25?'偏貴':'合理'}`, cls: peN<15?'bull':peN>25?'bear':'neutral' } : { txt:'P/E 無資料（虧損或來源未取得）', cls:'neutral' },
    yieldPct != null ? { txt:`殖利率 ${yieldPct}%`, cls: divYield>0.05?'bull':'neutral' } : { txt:'殖利率 無資料', cls:'neutral' },
    (() => {
      // 只用真實法人數據判多空：有累積歷史用累積、否則用今日、都沒有標中性
      const realFlow = realDays ? instHist.reduce((sum, r) => sum + r.f + r.i + r.dl, 0) : (inst ? inst.total : null);
      if (realFlow == null) return { txt: '法人動向 資料累積中', cls: 'neutral' };
      return { txt: `法人${realDays > 1 ? realDays + '日' : '今日'} ${realFlow >= 0 ? '淨買超' : '淨賣超'}`, cls: realFlow >= 0 ? 'bull' : 'bear' };
    })(),
    { txt:`相對強弱 ${rsN>0?'+':''}${rs}%`, cls: rsN>2?'bull':rsN<-2?'bear':'neutral' },
  ];
  // 月營收因子
  if (s.rev?.yoy != null) {
    factors.push({ txt: `月營收 YoY ${s.rev.yoy >= 0 ? '+' : ''}${s.rev.yoy.toFixed(0)}%`,
                   cls: s.rev.yoy >= 10 ? 'bull' : s.rev.yoy <= -10 ? 'bear' : 'neutral' });
  }
  // 融資融券 O.I 因子（若已抓到）
  if (s._oi) {
    const oi = s._oi;
    if (oi.shortFinRatio >= 30) factors.push({ txt:`券資比 ${oi.shortFinRatio.toFixed(0)}% 軋空題材`, cls:'bull' });
    if (oi.dFin > 0 && s.foreign != null && s.foreign < -500) factors.push({ txt:'融資增 vs 外資賣（對作）', cls:'bear' });
    else if (oi.dShort > 0) factors.push({ txt:'融券增溫', cls:'neutral' });
  }

  // 以資深經理人研判為核心，AI 綜合分析用敘事方式完整說明
  const m = buildManagerAnalysis(s);
  const s1 = sr.supports[0], r1 = sr.resistances[0];
  const recCls = m.dir >= 2 ? 'bull' : m.dir <= -1 ? 'bear' : 'neutral';
  const verdict = m.stance;

  // 敘事：像經理人口述完整思路
  const parts = [];
  parts.push(`${s.id} ${s.name||''} 目前研判為「${m.stance}」。`);
  parts.push(`技術面評分 ${a.score}/100，RSI ${a.rsi?.toFixed(1)}、MACD ${macdBull?'金叉':'死叉'}、ADX ${a.adx?.toFixed(0)}（${a.adx>=30?'趨勢強':a.adx<20?'盤整':'趨勢成形'}），20 日${m.ret20>=0?'上漲':'下跌'} ${Math.abs(m.ret20).toFixed(1)}%。`);
  if (m.oi) parts.push(`籌碼：融資餘額${m.oi.dFin>=0?'增':'減'} ${Math.abs(m.oi.dFin).toLocaleString()} 張、融券${m.oi.dShort>=0?'增':'減'} ${Math.abs(m.oi.dShort).toLocaleString()} 張，券資比 ${m.oi.shortFinRatio.toFixed(0)}%。`);
  parts.push(`估值 ${peN != null ? `P/E ${peN.toFixed(1)}x` : 'P/E 無資料'}、${yieldPct != null ? `殖利率 ${yieldPct}%` : '殖利率 無資料'}，相對大盤${rsN>=0?'強 +':'弱 '}${rs}%。`);
  if (s.rev?.yoy != null) parts.push(`基本面月營收年增 ${s.rev.yoy >= 0 ? '+' : ''}${s.rev.yoy.toFixed(1)}%${s._fin?.netMargin != null ? `、淨利率 ${s._fin.netMargin.toFixed(1)}%` : ''}。`);
  parts.push(`關鍵價位：壓力 ${m.res}、支撐 ${m.sup}，20 日區間 ${m.lo20}~${m.hi20}，日均波動 ${m.atrPct.toFixed(1)}%。`);
  parts.push(`趨勢結構為「${m.horizon}」（${m.horizonDays}）。`);
  const bodyTxt = parts.join('');

  const recTxt = m.dir >= 4 ? '📈 強勢偏多 — 技術、籌碼、基本面多面向共振'
    : m.dir >= 2 ? '📈 偏多 — 多方條件占優，留意能否站穩支撐'
    : m.dir <= -3 ? '📉 明顯偏空 — 多項指標同步轉弱'
    : m.dir <= -1 ? '⚠ 轉弱 — 動能減退，尚未出現止穩訊號'
    : '⚖️ 中性 — 多空拉鋸，方向待突破區間後表態';

  document.getElementById('ai-anal-body').innerHTML = `
    <div class="ai-anal-box">
      <div class="ai-anal-verdict" style="color:${recCls==='bull'?'var(--bull)':recCls==='bear'?'var(--bear)':'var(--text2)'}">${verdict}<span style="font-size:0.7rem;font-weight:400;color:var(--text3);margin-left:8px">研判強度 ${m.dir>0?'+':''}${m.dir.toFixed(1)}</span></div>
      <div class="ai-anal-text">${bodyTxt}</div>
      <div class="ai-anal-factors">${factors.map(f=>`<span class="ai-anal-tag ${f.cls}">${f.txt}</span>`).join('')}</div>
      <div class="ai-rec ${recCls}">${recTxt}</div>
    </div>`;
}

// ── K 線圖表 ───────────────────────────────────────────────────────────────

// 全部週期皆為自繪 Canvas，資料來源：
//   日/週/月 → 掃描已抓好的日線（週月由日線聚合），零額外請求
//   5分/15分 → Yahoo 分鐘資料，取不到時改以證交所即時報價自行累積
// 不使用 TradingView 嵌入：其免費版不含台股，會跳出
// 「此商品僅在 TradingView 上可用」的錯誤對話框。
const CHART_TF = {
  'D': { tf: '1d',  range: '6mo', label: '日線' },
  'W': { tf: '1wk', range: '2y',  label: '週線' },
  'M': { tf: '1mo', range: '5y',  label: '月線' },
  // 分鐘級：Yahoo 優先（有歷史），否則以證交所即時報價盤中累積
  '5':  { mins: 5,  label: '5分',  intraday: true },
  '15': { mins: 15, label: '15分', intraday: true },
};
let _chartToken = 0;
let _intraTimer = null;


// 由 TradingView 在瀏覽器端載入自家資料，完全繞過我方代理與 Yahoo 封鎖。
// 注意：舊版失敗是因為 <script> 被直接塞進容器，缺少官方要求的
// tradingview-widget-container / __widget 巢狀結構，小工具找不到掛載點
// 便以預設商品（AAPL）初始化 —— 此處依官方格式正確建構。

async function initTVChart(stockId, interval = 'D') {
  const container = document.getElementById('tv-chart-container');
  if (!container) return;
  const token = ++_chartToken;
  const cfg = CHART_TF[interval] || CHART_TF.D;
  container.innerHTML = '<div class="adv-loading" style="padding-top:200px;text-align:center">載入 K 線資料...</div>';



  // 日線用掃描已抓好的資料；週/月由日線聚合 → 三者皆零額外請求
  const daily = allStocks.find(x => x.id === stockId)?.ohlcv;
  let bars = null, intraSource = null;
  if (cfg.intraday) {
    const r = await fetchIntradayBars(stockId, cfg.mins);
    bars = r.bars; intraSource = r.source;
  }
  else if (cfg.tf === '1d')       bars = daily?.length ? daily : await fetchStockOHLCV(stockId, '1d', '6mo');
  else if (cfg.tf === '1wk') bars = aggregateWeekly(daily?.length ? daily : await fetchStockOHLCV(stockId, '1d', '6mo'));
  else if (cfg.tf === '1mo') bars = aggregateMonthly(daily?.length ? daily : await fetchStockOHLCV(stockId, '1d', '6mo'));
  else                       bars = await fetchStockOHLCV(stockId, cfg.tf, cfg.range);
  if (token !== _chartToken || currentStockId !== stockId) return; // 已切換股票/週期

  if (!bars?.length || (cfg.intraday && bars.length < 2)) {
    container.innerHTML = `<div class="adv-loading" style="padding-top:170px;text-align:center;line-height:1.9">
      ${cfg.intraday ? `尚未累積足夠的 ${cfg.label} K 棒<br>
        <span style="font-size:0.76rem">台灣官方不提供免費歷史分鐘資料，本站於盤中（09:00–13:30）<br>
        以證交所即時報價逐步累積，開盤後會持續增加</span>`
        : 'K 線資料載入失敗（資料源逾時）'}<br>
      <button class="btn-ghost" style="margin-top:10px;padding:5px 16px" onclick="initTVChart('${stockId}','${interval}')">🔄 重試</button>
      ${cfg.intraday ? `<button class="btn-ghost" style="margin-top:10px;margin-left:6px;padding:5px 16px" onclick="initTVChart('${stockId}','D')">改看日線</button>` : ''}
    </div>`;
    return;
  }
  drawCandleChart(container, bars, cfg.label + (intraSource === 'local' ? '（即時累積）' : ''), stockId);

  // 分鐘圖開啟期間，盤中每 30 秒補抓一次即時報價並重繪
  clearInterval(_intraTimer);
  if (cfg.intraday && intraSource === 'local' && isMarketOpen()) {
    _intraTimer = setInterval(async () => {
      if (token !== _chartToken || currentStockId !== stockId || !isMarketOpen()) { clearInterval(_intraTimer); return; }
      try {
        const q = await fetchRealtimeQuote(stockId);
        if (!q) return;
        const nb = pushIntradayQuote(stockId, cfg.mins, q);
        if (nb.length >= 2 && token === _chartToken) drawCandleChart(container, nb, cfg.label + '（即時累積）', stockId);
      } catch {}
    }, 30000);
  }
}

function drawCandleChart(container, allBars, tfLabel, stockId) {
  const bars = allBars.slice(-120);
  const off = allBars.length - bars.length;
  const closesAll = allBars.map(b => b.close);
  const ema20All = calcEMA(closesAll, 20);
  const ema50All = calcEMA(closesAll, 50);

  container.innerHTML = '';
  container.style.position = 'relative';
  const W = container.clientWidth || 800;
  const H = container.clientHeight || 450;
  const dpr = window.devicePixelRatio || 1;
  const canvas = document.createElement('canvas');
  canvas.width = W * dpr; canvas.height = H * dpr;
  canvas.style.cssText = `width:${W}px;height:${H}px;display:block`;
  container.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const BULL = '#22c55e', BEAR = '#ef4444', BLUE = '#00d4ff', YELLOW = '#f59e0b',
        GRID = 'rgba(255,255,255,0.05)', TXT = '#64748b';
  const padL = 8, padR = 58, padT = 26, padB = 20;
  const plotH = H - padT - padB;
  const priceH = plotH * 0.72, volH = plotH * 0.19, volTop = padT + priceH + plotH * 0.09 - volH * 0.35;

  const hi = Math.max(...bars.map(b => b.high));
  const lo = Math.min(...bars.map(b => b.low));
  const range = (hi - lo) || 1;
  const y = v => padT + (hi - v) / range * priceH;
  const n = bars.length;
  const slotW = (W - padL - padR) / n;
  const bw = Math.max(1, Math.min(slotW * 0.66, 13));
  const x = i => padL + i * slotW + slotW / 2;
  const maxVol = Math.max(...bars.map(b => b.volume || 0), 1);

  // 水平網格 + 價格刻度
  ctx.font = '10px monospace';
  for (let g = 0; g <= 4; g++) {
    const v = hi - range * g / 4;
    const gy = y(v);
    ctx.strokeStyle = GRID; ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(W - padR, gy); ctx.stroke();
    ctx.fillStyle = TXT; ctx.textAlign = 'left';
    ctx.fillText(v >= 1000 ? v.toFixed(0) : v.toFixed(2), W - padR + 6, gy + 3);
  }
  // 日期刻度（約 6 個）
  const step = Math.max(1, Math.floor(n / 6));
  ctx.textAlign = 'center';
  for (let i = 0; i < n; i += step) {
    const t = bars[i].time || '';
    ctx.fillStyle = TXT;
    // 分鐘 K 顯示時間（"2026-08-05 09:05" → "09:05"），日線以上顯示月日
    ctx.fillText(t.includes(' ') ? t.split(' ')[1] : t.slice(5), x(i), H - 6);
  }

  // 成交量
  for (let i = 0; i < n; i++) {
    const b = bars[i];
    ctx.fillStyle = (b.close >= b.open ? BULL : BEAR) + '55';
    const vh = (b.volume || 0) / maxVol * volH;
    ctx.fillRect(x(i) - bw / 2, volTop + volH - vh, bw, vh);
  }

  // K 棒
  for (let i = 0; i < n; i++) {
    const b = bars[i];
    const c = b.close >= b.open ? BULL : BEAR;
    ctx.strokeStyle = c; ctx.fillStyle = c;
    ctx.beginPath(); ctx.moveTo(x(i), y(b.high)); ctx.lineTo(x(i), y(b.low)); ctx.stroke();
    const top = y(Math.max(b.open, b.close));
    const hgt = Math.max(1, Math.abs(y(b.open) - y(b.close)));
    ctx.fillRect(x(i) - bw / 2, top, bw, hgt);
  }

  // EMA20 / EMA50
  const drawEMA = (arr, color) => {
    ctx.strokeStyle = color; ctx.lineWidth = 1.4; ctx.beginPath();
    let started = false;
    for (let i = 0; i < n; i++) {
      const v = arr[off + i];
      if (v == null) continue;
      if (!started) { ctx.moveTo(x(i), y(v)); started = true; } else ctx.lineTo(x(i), y(v));
    }
    ctx.stroke(); ctx.lineWidth = 1;
  };
  drawEMA(ema20All, BLUE);
  drawEMA(ema50All, YELLOW);

  // 最新收盤虛線 + 標籤
  const last = bars[n - 1];
  const lc = last.close, lcy = y(lc);
  ctx.strokeStyle = last.close >= last.open ? BULL : BEAR;
  ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(padL, lcy); ctx.lineTo(W - padR, lcy); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = last.close >= last.open ? BULL : BEAR;
  ctx.fillRect(W - padR + 2, lcy - 8, padR - 4, 16);
  ctx.fillStyle = '#04070d'; ctx.textAlign = 'left'; ctx.font = 'bold 10px monospace';
  ctx.fillText(lc >= 1000 ? lc.toFixed(0) : lc.toFixed(2), W - padR + 6, lcy + 3.5);

  // 圖例
  ctx.font = '10px sans-serif'; ctx.textAlign = 'left';
  ctx.fillStyle = TXT; ctx.fillText(`${stockId} · ${tfLabel} · ${n} 根`, padL + 2, 14);
  ctx.fillStyle = BLUE; ctx.fillText('— EMA20', padL + 150, 14);
  ctx.fillStyle = YELLOW; ctx.fillText('— EMA50', padL + 210, 14);

  // 十字游標 + OHLC 提示框（DOM 覆蓋層，不重繪 canvas）
  const cross = document.createElement('div');
  cross.style.cssText = `position:absolute;top:${padT}px;width:1px;height:${priceH}px;background:rgba(255,255,255,0.25);pointer-events:none;display:none`;
  const tip = document.createElement('div');
  tip.style.cssText = 'position:absolute;top:24px;padding:6px 10px;background:rgba(10,15,26,0.94);border:1px solid rgba(255,255,255,0.12);border-radius:6px;font-size:11px;font-family:monospace;color:#cbd5e1;pointer-events:none;display:none;z-index:5;line-height:1.6;white-space:nowrap';
  container.appendChild(cross); container.appendChild(tip);

  const onMove = clientX => {
    const rect = canvas.getBoundingClientRect();
    const px = clientX - rect.left;
    const i = Math.round((px - padL - slotW / 2) / slotW);
    if (i < 0 || i >= n) { cross.style.display = tip.style.display = 'none'; return; }
    const b = bars[i];
    const chg = i > 0 ? ((b.close - bars[i - 1].close) / bars[i - 1].close * 100) : 0;
    cross.style.left = x(i) + 'px'; cross.style.display = 'block';
    tip.innerHTML = `<strong style="color:#e2e8f0">${b.time}</strong>　<span style="color:${chg >= 0 ? BULL : BEAR}">${chg >= 0 ? '+' : ''}${chg.toFixed(2)}%</span><br>` +
      `開 ${b.open}　高 <span style="color:${BULL}">${b.high}</span>　低 <span style="color:${BEAR}">${b.low}</span>　收 <strong>${b.close}</strong><br>量 ${fmtVol(b.volume)}`;
    tip.style.display = 'block';
    tip.style.left = Math.min(Math.max(4, x(i) + 12), W - 250) + 'px';
  };
  canvas.addEventListener('mousemove', e => onMove(e.clientX));
  canvas.addEventListener('mouseleave', () => { cross.style.display = tip.style.display = 'none'; });
  canvas.addEventListener('touchmove', e => { if (e.touches[0]) onMove(e.touches[0].clientX); }, { passive: true });
  canvas.addEventListener('touchend', () => { cross.style.display = tip.style.display = 'none'; });
}

// ── Navigation ─────────────────────────────────────────────────────────────

function navigateTo(page, opts = {}) {
  currentPage = page;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.page === page);
  });
  const pageEl = document.getElementById(`page-${page}`);
  if (pageEl) pageEl.classList.add('active');

  if (page === 'ranking') renderRanking();
  if (page === 'dashboard') renderDashboard();
  if (page === 'holdings') renderHoldings();
  if (page === 'journal') { renderJournal(); renderAiSignals(); renderAiLossLearning(); renderPredAccuracy(); renderBacktest(); renderSwingLab(); }
  if (page === 'daytrade') renderDayTradePage();
  if (page === 'settings') { try { renderSetupCheck(); } catch {} }

  // Apply filter from opts
  if (opts.filter) {
    rankingFilter = opts.filter;
    document.querySelectorAll('#ranking-filter .chip').forEach(c => {
      c.classList.toggle('active', c.dataset.filter === opts.filter || (opts.filter === 'all' && c.dataset.filter === 'all'));
    });
  }

  window.scrollTo(0, 0);
}

// ── Event Listeners ────────────────────────────────────────────────────────

function initEventListeners() {
  // Ranking filter chips
  document.getElementById('ranking-filter')?.querySelectorAll('.chip').forEach(c => {
    c.addEventListener('click', () => {
      document.getElementById('ranking-filter').querySelectorAll('.chip').forEach(x => x.classList.remove('active'));
      c.classList.add('active');
      rankingFilter = c.dataset.filter;
      renderRanking();
    });
  });

  // Market filter chips（上市/上櫃/興櫃）
  document.getElementById('market-filter')?.querySelectorAll('.chip').forEach(c => {
    c.addEventListener('click', () => {
      document.getElementById('market-filter').querySelectorAll('.chip').forEach(x => x.classList.remove('active'));
      c.classList.add('active');
      rankingMarket = c.dataset.market;
      renderRanking();
    });
  });

  // Ranking search
  document.getElementById('dash-search')?.addEventListener('input', () => renderRanking());

  // Chart TF buttons
  document.getElementById('chart-tf-group')?.querySelectorAll('.tf-btn').forEach(b => {
    b.addEventListener('click', () => {
      document.getElementById('chart-tf-group').querySelectorAll('.tf-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      if (currentStockId) initTVChart(currentStockId, b.dataset.ctf);
    });
  });

  // Global TF buttons (nav)
  document.querySelectorAll('#nav-timeframes .tf-btn').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('#nav-timeframes .tf-btn, .mob-tf .tf-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      currentTF = b.dataset.tf;
      if (!scanning) startScan();
    });
  });

  // Table row clicks (delegated)
  ['bull-tbody','bear-tbody'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', e => {
      const row = e.target.closest('tr');
      if (row?.onclick) row.onclick();
    });
  });
}

// ── Search ─────────────────────────────────────────────────────────────────

// ── 全市場搜尋索引 ─────────────────────────────────────────────────────────
// 過去搜尋只涵蓋掃描清單（100 檔），清單外的台股一律「查無」。
// 這裡把官方全市場行情（含中文名）併入索引 —— 上市櫃任何一檔都搜得到，
// 不在掃描清單的標的可一鍵加入後立即分析。
function marketSearchIndex() {
  const out = [];
  const seen = new Set();
  for (const s of getStockList()) { out.push({ id: s.id, name: s.name, sector: s.sector || '自訂', inList: true }); seen.add(s.id); }
  for (const a of getAutoStocks()) if (!seen.has(a.id)) { out.push({ id: a.id, name: a.name || a.id, sector: '法人動向', inList: true }); seen.add(a.id); }
  const all = typeof _dayAllResolved !== 'undefined' ? _dayAllResolved : null;
  if (all) {
    for (const [id, q] of Object.entries(all)) {
      if (seen.has(id) || !q?.name) continue;
      if (typeof isRealStockId === 'function' && !isRealStockId(id)) continue;
      out.push({ id, name: q.name, sector: '未在掃描清單', inList: false, close: q.close });
    }
  }
  return out;
}

function searchStocks(query, limit = 10) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return [];
  const idx = marketSearchIndex();
  const hit = idx.filter(s => s.id.toLowerCase().includes(q) || s.name.toLowerCase().includes(q));
  // 已在掃描清單者優先，其次代號開頭吻合者
  hit.sort((a, b) => (b.inList - a.inList)
    || (b.id.toLowerCase().startsWith(q) - a.id.toLowerCase().startsWith(q))
    || a.id.localeCompare(b.id));
  return hit.slice(0, limit);
}

// 開啟任一檔股票：不在掃描清單者先加入自選，下輪掃描即有完整分析
function openStockAnywhere(id, name) {
  if (!getStockList().find(x => x.id === id) && !getAutoStocks().find(x => x.id === id)) {
    addWatchStock(id, name || id);
  }
  openStock(id);
}

function initNavSearch() {
  const input = document.getElementById('nav-search-input');
  const dd    = document.getElementById('search-dropdown');
  if (!input) return;

  input.addEventListener('input', () => {
    const q = input.value.trim();
    if (!q) { dd.innerHTML = ''; return; }
    const list = searchStocks(q, 8);
    dd.innerHTML = list.length ? list.map(s => `
      <div class="search-item" onclick="openStockAnywhere('${s.id}','${(s.name || '').replace(/'/g, "\\'")}');document.getElementById('nav-search-input').value='';document.getElementById('search-dropdown').innerHTML=''">
        <span class="search-item-id">${s.id}</span>
        <span class="search-item-name">${s.name}</span>
        <span class="search-item-sector">${s.inList ? s.sector : '＋加入掃描'}</span>
      </div>`).join('')
      : '<div class="search-item" style="color:var(--text3)">查無此股票 — 請確認代號或中文名稱（僅支援上市櫃）</div>';
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.nav-search-wrap')) dd.innerHTML = '';
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const q = input.value.trim();
      if (q) { openStock(q); input.value = ''; dd.innerHTML = ''; }
    }
  });
}

// ── Mobile Menu ─────────────────────────────────────────────────────────────

function toggleMobileMenu() {
  document.getElementById('mobile-drawer').classList.toggle('open');
  document.getElementById('drawer-overlay').classList.toggle('show');
}

// ── Refresh ─────────────────────────────────────────────────────────────────

function manualRefresh() {
  if (!scanning) startScan();
}

// ── 盤中即時報價：每 15 秒批次更新價格 ─────────────────────────────────────
// 完整掃描（含技術分析）成本高、間隔數分鐘；但價格本身只要更新數字即可。
// 這裡以 MIS 批次報價每 15 秒刷新價格與成交量，技術指標仍隨掃描更新。
let liveTimer = null;
let _liveBusy = false;
let _fmLastAt = 0;   // FinMind 備援上次呼叫時間（配額保護：5 分鐘冷卻）
let _yhLastAt = 0;   // Yahoo 備援上次呼叫時間（共用代理 IP 保護：2 分鐘冷卻）
let _lastQuoteTime = '';
let _liveStatus = '';          // 供導覽列顯示：報價時間或失敗原因
let _liveFail = '';            // 失敗的具體原因（顯示在價格旁，手機也看得到）
let _liveFailStreak = 0;       // 連續失敗次數，用於自動清熔斷器重連
const _liveQuotes = {};        // 最近一次成功的即時報價（掃描重建 allStocks 後用來復原）

// 把即時報價套進一檔股票（掃描重建物件後也會呼叫，避免價格倒退回快取值）
function applyLiveQuote(s, q, today) {
  if (!q?.price || !s?.analysis) return false;
  if (q.date && `${q.date.slice(0,4)}-${q.date.slice(4,6)}-${q.date.slice(6,8)}` !== today) return false;
  s.analysis.price = q.price;
  if (q.prevClose) s.analysis.prevClose = q.prevClose;
  if (q.cumVol) s.analysis.lastVol = q.cumVol * 1000;      // 張 → 股
  const bars = s.ohlcv;
  if (bars?.length) {
    const last = bars[bars.length - 1];
    const bar = { open: q.open ?? q.price, high: Math.max(q.high ?? q.price, q.price),
                  low: Math.min(q.low ?? q.price, q.price), close: q.price,
                  volume: q.cumVol ? q.cumVol * 1000 : last.volume };
    if (last.time === today) Object.assign(last, bar);
    else bars.push({ time: today, ...bar });
  }
  s._quoteTime = q.time;
  // 五檔掛單：先前抓回來就丟掉了 —— 存起來供研判（掛單失衡）與委託簿顯示使用
  if (q.bidV?.length || q.askV?.length) {
    const bid = (q.bidV || []).reduce((x, y) => x + (y || 0), 0);
    const ask = (q.askV || []).reduce((x, y) => x + (y || 0), 0);
    if (bid || ask) s._book = { bid, ask, ratio: ask > 0 ? bid / ask : null,
                                bidP: q.bidP, bidV: q.bidV, askP: q.askP, askV: q.askV, at: Date.now() };
  }
  // MIS 額外欄位：漲跌停價、當盤量、市場別、全名 —— 一併留下供分析與顯示使用
  if (q.limitUp != null || q.limitDown != null) s._limit = { up: q.limitUp, down: q.limitDown };
  if (q.tickVol != null) s._tickVol = q.tickVol;
  try { ofRecord(s, q, today); } catch {}
  if (q.fullName && !s.fullName) s.fullName = q.fullName;
  if (q.ex === 'tse' || q.ex === 'otc') {
    // 官方回報的市場別最準，用來校正先前靠試探記住的判斷
    const mkt = q.ex === 'otc' ? 'tpex' : 'twse';
    if (s.mkt !== mkt) { s.mkt = mkt; try { localStorage.setItem(`mkt:${s.id}`, mkt); } catch {} }
  }
  return true;
}

// 距離漲停／跌停的百分比 —— 追價與當沖風險的關鍵，先前完全沒用到
function limitDistance(s) {
  const px = s?.analysis?.price, lim = s?._limit;
  if (!px || !lim) return null;
  return {
    toUp: lim.up ? +((lim.up - px) / px * 100).toFixed(2) : null,
    toDown: lim.down ? +((px - lim.down) / px * 100).toFixed(2) : null,
    up: lim.up, down: lim.down,
  };
}

// ── 量化 order flow（由每 15 秒即時報價逐筆推算）──────────────────────────
// 台股免費來源沒有逐筆主動買賣明細；但 MIS 每次報價都帶「累積成交量＋成交價＋五檔」，
// 兩次報價之間的成交量增量配合 tick rule（成交價高於前價＝主動買、低於＝主動賣、
// 平價則看成交在委賣或委買那一側）就能推算主動買賣量、CVD（累積買賣差）、
// 真實 VWAP 與大單。這是估算不是逐筆，所以只做「低權重證據」與「當沖方向確認」。
const _ofState = {};
const OF_MAX_IDS = 150;
const OF_HIST_MAX = 240;      // 15 秒 × 240 ≈ 一小時走勢
function ofRecord(s, q, today) {
  if (!s?.id || !(q?.price > 0) || !q.time) return;
  const id = s.id;
  let st = _ofState[id];
  if (!st || st.date !== today) {
    st = null;
    try { const o = JSON.parse(localStorage.getItem(`of:${id}`) || 'null'); if (o && o.date === today) st = o; } catch {}
    if (!st) st = { date: today, lastPx: null, lastCum: null, lastTime: '', lastSide: 0, buy: 0, sell: 0, pv: 0, vv: 0, ticks: 0, prints: [], bookHist: [], big: { buy: 0, sell: 0 }, hist: [] };
    const keys = Object.keys(_ofState);
    if (keys.length >= OF_MAX_IDS) delete _ofState[keys[0]];
    _ofState[id] = st;
  }
  if (q.time === st.lastTime) return;                       // 同一筆報價（無新成交）
  const cum = q.cumVol ?? null;
  if (st.lastPx != null && cum != null && st.lastCum != null) {
    const dv = cum - st.lastCum;                             // 張
    if (dv > 0) {
      let side = q.price > st.lastPx ? 1 : q.price < st.lastPx ? -1 : 0;
      if (side === 0) {
        const a1 = q.askP?.[0], b1 = q.bidP?.[0];
        side = (a1 && q.price >= a1) ? 1 : (b1 && q.price <= b1) ? -1 : st.lastSide;
      }
      if (side > 0) st.buy += dv; else if (side < 0) st.sell += dv;
      st.pv += q.price * dv; st.vv += dv;
      st.lastSide = side;
      const avgTick = st.ticks >= 5 ? st.vv / st.ticks : null;
      const thr = Math.max(50, avgTick ? avgTick * 5 : 0);  // 大單：≥50 張且 ≥ 平均增量 5 倍
      if (side !== 0 && dv >= thr) {
        st.big[side > 0 ? 'buy' : 'sell'] += 1;
        st.prints.push({ t: q.time.slice(0, 5), px: q.price, v: dv, side });
        if (st.prints.length > 30) st.prints.shift();
      }
      st.ticks++;
      st.hist.push({ t: q.time.slice(0, 5), cvd: st.buy - st.sell, px: q.price });
      if (st.hist.length > OF_HIST_MAX) st.hist.shift();
    }
  }
  if (cum != null) st.lastCum = cum;
  st.lastPx = q.price; st.lastTime = q.time;
  const bidT = (q.bidV || []).reduce((x, y) => x + (y || 0), 0), askT = (q.askV || []).reduce((x, y) => x + (y || 0), 0);
  if (bidT + askT > 0) {
    st.bookHist.push({ t: q.time.slice(0, 5), r: +((bidT - askT) / (bidT + askT)).toFixed(3) });
    if (st.bookHist.length > OF_HIST_MAX) st.bookHist.shift();
  }
}
// 只為「正在看／持倉／當沖候選」保存到 localStorage（重新整理後不歸零）；隔日自動失效
function ofPersist(ids) {
  for (const id of ids || []) {
    const st = _ofState[id]; if (!st) continue;
    try { localStorage.setItem(`of:${id}`, JSON.stringify(st)); } catch {}
  }
}
function ofClearOld(today) {
  try {
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const k = localStorage.key(i);
      if (!k || !k.startsWith('of:')) continue;
      let d = null; try { d = JSON.parse(localStorage.getItem(k) || 'null')?.date; } catch {}
      if (d !== today) localStorage.removeItem(k);
    }
  } catch {}
}
function orderFlowSummary(s) {
  const st = _ofState[s?.id];
  if (!st || st.ticks < 8 || st.vv < 100) return null;      // 樣本不足不判
  const total = st.buy + st.sell;
  if (total <= 0) return null;
  const buyPct = Math.round(st.buy / total * 100);
  const cvd = st.buy - st.sell;
  const vwap = st.vv > 0 ? +(st.pv / st.vv).toFixed(2) : null;
  const px = s.analysis?.price ?? st.lastPx;
  const aboveVwap = vwap != null && px != null ? px >= vwap : null;
  const bigNet = st.big.buy - st.big.sell;
  // 委託簿失衡趨勢：最近 10 筆 vs 之前 10 筆
  let bookNow = null, bookTrend = 0;
  if (st.bookHist.length >= 4) {
    const h = st.bookHist, k = Math.min(10, Math.floor(h.length / 2));
    const avg = a => a.reduce((x, y) => x + y.r, 0) / a.length;
    bookNow = avg(h.slice(-k)); const prev = avg(h.slice(-2 * k, -k));
    bookTrend = bookNow - prev;
  }
  // 價格與 CVD 的背離／吸收：前三分之一 vs 後三分之一
  let pattern = null;
  if (st.hist.length >= 24) {
    const h = st.hist, k = Math.floor(h.length / 3);
    const px0 = h[k - 1].px, px1 = h[h.length - 1].px, cvd0 = h[k - 1].cvd, cvd1 = h[h.length - 1].cvd;
    const pxChg = (px1 - px0) / px0 * 100, cvdChg = cvd1 - cvd0, scale = Math.max(1, st.vv * 0.1);
    if (pxChg >= 0.5 && cvdChg <= 0) pattern = 'bear-div';             // 價漲但主動買盤沒跟上（拉抬無量）
    else if (pxChg <= -0.5 && cvdChg >= scale) pattern = 'bull-div';   // 價跌但主動買盤增加（低接吸籌）
    else if (Math.abs(pxChg) < 0.3 && cvdChg <= -scale) pattern = 'bull-absorb';   // 賣壓被吸收、價不跌
    else if (Math.abs(pxChg) < 0.3 && cvdChg >= scale) pattern = 'bear-absorb';    // 買盤被消化、價不漲
  }
  let score = Math.max(-1.5, Math.min(1.5, (buyPct - 50) / 10));
  if (bigNet >= 2) score += 0.5; else if (bigNet <= -2) score -= 0.5;
  if (aboveVwap === true) score += 0.4; else if (aboveVwap === false) score -= 0.4;
  if (bookNow != null) score += bookNow >= 0.3 ? 0.3 : bookNow <= -0.3 ? -0.3 : 0;
  if (pattern === 'bull-div' || pattern === 'bull-absorb') score += 0.6;
  if (pattern === 'bear-div' || pattern === 'bear-absorb') score -= 0.6;
  const dir = score >= 1 ? 1 : score <= -1 ? -1 : 0;
  const strong = Math.abs(score) >= 1.8;
  const PAT = { 'bear-div': '價漲量不跟（拉抬無主動買盤）', 'bull-div': '價跌主動買盤反增（低接吸籌）', 'bull-absorb': '賣壓被吸收、價不跌', 'bear-absorb': '買盤被消化、價不漲' };
  const txt = `主動買 ${buyPct}%／主動賣 ${100 - buyPct}%` +
    `${bigNet !== 0 ? `、大單買 ${st.big.buy} 筆／賣 ${st.big.sell} 筆` : ''}` +
    `${vwap != null ? `、${aboveVwap ? '站在' : '跌破'} VWAP ${vwap}` : ''}` +
    `${pattern ? `、${PAT[pattern]}` : ''}`;
  return { buy: st.buy, sell: st.sell, cvd, buyPct, vwap, aboveVwap, bigBuy: st.big.buy, bigSell: st.big.sell, bigNet,
           bookNow, bookTrend, pattern, patTxt: pattern ? PAT[pattern] : null, score: +score.toFixed(2), dir, strong,
           ticks: st.ticks, vol: st.vv, txt, hist: st.hist, prints: st.prints, bookHist: st.bookHist };
}

// ── 量化多因子（橫斷面百分位排名）──────────────────────────────────────────
// 把每檔的動能／波動／量能／籌碼／營收放在同一個母體（本次掃描的所有股票）比較，
// 得到「贏過幾 % 的同儕」。這跟研判證據（看單檔絕對狀態）互補：
// 同樣漲 5%，在全市場都漲 8% 的日子裡是落後，在普跌日裡是領先。
let _quantCache = null;
const QUANT_FACTORS = [
  { k: 'mom20', name: '20 日動能', f: s => ret(s, 20), hi: true },
  { k: 'mom60', name: '60 日動能', f: s => ret(s, 60), hi: true },
  { k: 'lowVol', name: '低波動', f: s => { const a = s.analysis; return a?.atr && a.price ? -(a.atr / a.price) : null; }, hi: true },
  { k: 'volR', name: '量能擴張', f: s => { const a = s.analysis; return a?.volMA && a.lastVol ? a.lastVol / a.volMA : null; }, hi: true },
  { k: 'chips', name: '法人買超佔量', f: s => { const a = s.analysis; const net = (s.foreign ?? 0) + (s.investment ?? 0) + (s.dealer ?? 0); return a?.lastVol ? net * 1000 / a.lastVol : null; }, hi: true },
  { k: 'rev', name: '營收成長', f: s => s.rev?.yoy ?? null, hi: true },
];
function ret(s, n) { const b = s.ohlcv; if (!b || b.length <= n) return null; const p0 = b[b.length - 1 - n].close; return p0 > 0 ? (b[b.length - 1].close / p0 - 1) * 100 : null; }
function quantUniverse() {
  const key = `${allStocks.length}:${allStocks.filter(x => x.analysis).length}:${allStocks[0]?.analysis?.price ?? ''}`;
  if (_quantCache && _quantCache.key === key && Date.now() - _quantCache.at < 60000) return _quantCache;
  const cols = {};
  for (const f of QUANT_FACTORS) {
    const vals = [];
    for (const s of allStocks) { if (!s.analysis) continue; let v = null; try { v = f.f(s); } catch {} if (typeof v === 'number' && isFinite(v)) vals.push(v); }
    cols[f.k] = vals.sort((a, b) => a - b);
  }
  _quantCache = { key, at: Date.now(), cols };
  return _quantCache;
}
function quantFactors(s) {
  if (!s?.analysis) return null;
  const U = quantUniverse();
  const out = [];
  for (const f of QUANT_FACTORS) {
    const col = U.cols[f.k]; if (!col || col.length < 8) continue;
    let v = null; try { v = f.f(s); } catch {}
    if (typeof v !== 'number' || !isFinite(v)) continue;
    let lo = 0, hi = col.length;                              // 二分：有幾個 ≤ v
    while (lo < hi) { const mid = (lo + hi) >> 1; if (col[mid] <= v) lo = mid + 1; else hi = mid; }
    const pct = Math.round(lo / col.length * 100);
    out.push({ k: f.k, name: f.name, v, pct, n: col.length });
  }
  if (out.length < 3) return null;
  const composite = Math.round(out.reduce((a, b) => a + b.pct, 0) / out.length);
  const sorted = [...out].sort((a, b) => b.pct - a.pct);
  const txt = `量化綜合排名贏過 ${composite}% 同儕（${sorted[0].name} ${sorted[0].pct}%、${sorted[sorted.length - 1].name} ${sorted[sorted.length - 1].pct}%）`;
  return { factors: out, composite, n: out[0].n, best: sorted[0], worst: sorted[sorted.length - 1], txt };
}

// 掃描完成後復原即時價 —— runScan 會重建 allStocks，
// 若不復原，價格會倒退回日 K 快取（最舊可達 10 分鐘前）直到下一次 tick
function reapplyLiveQuotes() {
  try { ofClearOld(twClock().date); } catch {}
  if (!liveWindowTW()) return;
  const today = twClock().date;
  for (const s of allStocks) applyLiveQuote(s, _liveQuotes[s.id], today);
}

async function refreshLivePrices() {
  // 過去掃描期間完全封鎖即時報價 —— 100 檔掃描可耗時 1 分鐘以上，
  // 開站後要等第一輪掃描結束才會有即時價（使用者感受到的「很久才連上」）。
  // 改為只擋自身重入：已完成分析的股票即可即時更新，掃描結束再統一復原一次。
  if (_liveBusy) return 0;
  const win = liveWindowTW();
  if (!win) { _liveStatus = ''; return 0; }
  // 盤後只每 5 分鐘抓一次「今日最後成交價」，補齊今日收盤；不浪費額度
  if (win === 'post') { if (Date.now() - _postLastAt < 5 * 60 * 1000) return 0; _postLastAt = Date.now(); }
  const ids = allStocks.filter(s => s.analysis).map(s => s.id);
  if (!ids.length) return 0;
  _liveBusy = true;
  try {
    let map = await fetchRealtimeBatch(ids);
    let src = localStorage.getItem('mis-direct') === 'yes' ? 'MIS 直連' : 'MIS';
    // ── 備援配額保護 ──
    // FinMind 免費額度約 300~600 次/小時、每檔 tick = 1 request；
    // 若跟著 15 秒 tick 打（12 檔 × 240 tick/hr = 2,880 req/hr）幾分鐘就燒光，
    // 之後一整天都不能用。備援必須「降頻＋縮量」：寧可價格慢 5 分鐘，
    // 不可額度歸零全天沒價格。Yahoo 走共用代理 IP，同理限 120 秒一輪。
    if (!Object.keys(map).length && finmindToken()) {
      if (Date.now() - _fmLastAt >= 5 * 60 * 1000) {
        _fmLastAt = Date.now();
        const prio = [currentStockId, ...getHoldings().map(h => h.id),
          ...[...allStocks].filter(x => x.analysis).sort((a, b) => verdictScore(b) - verdictScore(a)).map(x => x.id)];
        map = await fetchFinMindQuotes([...new Set(prio.filter(Boolean))], 6);   // 每 5 分鐘最多 6 檔 → ~72 req/hr
        src = 'FinMind（備援降頻中）';
      } else src = 'FinMind 冷卻中';
    }
    if (!Object.keys(map).length) {
      if (Date.now() - _yhLastAt >= 2 * 60 * 1000) {
        _yhLastAt = Date.now();
        // MIS 取不到 → Yahoo 分鐘線備援（每檔一請求，只取重點標的）
        const prio = [currentStockId, ...getHoldings().map(h => h.id),
          ...[...allStocks].filter(s2 => s2.analysis).sort((a, b) => verdictScore(b) - verdictScore(a)).map(s2 => s2.id)];
        const uniq = [...new Set(prio.filter(Boolean))];
        map = await fetchYahooQuotes(uniq, 10);   // 每 2 分鐘最多 10 檔 → ≤300 req/hr
        src = 'Yahoo 備援（降頻中）';
      } else {
        _liveStatus = '備援冷卻中（保護免費額度，最多 2 分鐘後重試）';
        renderLiveTick();
        return 0;
      }
    }
    if (!Object.keys(map).length) {               // 靜默失敗是先前查不出問題的原因，改為明示
      _liveFail = `${lastQuoteFail || 'MIS 無回應'}`
        + `${finmindToken() ? '；FinMind 亦無資料' : '；未設定 FinMind token'}`
        + `；Yahoo 分鐘線亦無資料${srcDead('yahoo') ? '（Yahoo 限流中）' : ''}`;
      _liveStatus = '即時報價無回應';
      // 自動恢復：連續失敗到一定次數就自行清熔斷器重試一次，
      // 不必等使用者手動按「重試」（先前必須手動介入才會恢復）
      if (++_liveFailStreak % 4 === 0) {
        try { localStorage.removeItem('src-dead'); localStorage.removeItem('proxy-fail'); } catch {}
        _liveStatus = '即時報價重連中...';
      }
      renderLiveTick();
      return 0;
    }
    const today = twClock().date;
    let n = 0, latest = '';
    const touched = [];
    for (const s of allStocks) {
      const q = map[s.id];
      if (!q) continue;
      if (applyLiveQuote(s, q, today)) {
        _liveQuotes[s.id] = q;
        if (q.time > latest) latest = q.time;
        touched.push(s);
        n++;
      }
    }
    // 即時大盤指數（MIS 同一支端點）—— 盤中大盤原本只有日線收盤值
    try {
      const idx = await fetchRealtimeIndex();
      const t00 = idx?.t00;
      if (t00?.price) {
        const f = outlookData.factors?.find(x => x.sym === '^TWII');
        if (f) { f.price = t00.price; f.chg1 = t00.chgPct ?? f.chg1; }
        outlookData.twiiLive = t00;
      }
    } catch {}

    if (n) {
      _lastQuoteTime = latest; _liveFail = ''; _liveFailStreak = 0;
      _liveStatus = `${win === 'post' ? '今日收盤' : '報價'} ${latest}${src === 'MIS' ? '' : `（${src}）`}`;
      // 關鍵：讓即時價真正進入指標與研判，而不只是換掉畫面上的數字
      for (const s of pickRecomputeTargets(touched, isLowPowerDevice() ? 12 : 40)) recomputeAnalysis(s);
      // 5 分 K 累積：先前只在「使用者正在看分鐘圖」時才累積 —— 當沖候選股
      // 因此沒有日內 K，ORB/VWAP 全部算不出來。改為每輪把即時報價寫進
      // 持倉與當沖候選的 5 分桶，日內決策才有資料可用。
      try {
        const need = new Set([currentStockId, ...getHoldings().map(h => h.id)].filter(Boolean));
        for (const d of (_dayCandIds || [])) need.add(d);
        for (const id of need) { const q = map[id]; if (q) pushIntradayQuote(id, 5, q); }
        ofPersist(need);
      } catch {}
      checkStopProximity();      // 持倉逼近/跌破停損 → 盤中即時警報（每檔每日一次）
      try { checkTargetHits(); } catch {}     // 持倉到停利 → 賣一半、停損移到成本
      try { checkEntryZoneHits(); } catch {}  // A 級標的進入掛買區 → 現在可以買
      try { notifyDayTradeTriggers(); } catch {}   // 當沖 ORB 觸發 → 立即可掛單的價格
      try { settleDayTrades(); } catch {}          // 當沖紙上交易即時結算（止盈/止損）
      if (currentPage === 'daytrade') { try { renderDayOpen(); } catch {} }
    }
    else _liveStatus = '報價非今日（休市或收盤）';
    // 平倉提醒是「時間驅動」的紀律事項 —— 報價失敗時更該提醒，
    // 因此放在成功分支之外（先前放在 if(n) 內是缺口）
    try { notifyDayCloseout(); } catch {}
    renderLiveTick();
    return n;
  } catch (e) {
    console.warn('即時報價更新失敗:', e);
    _liveFail = `更新過程發生錯誤：${e?.message || e}`;   // 例外訊息也要留下，否則又是一次靜默失敗
    _liveStatus = '即時報價連線失敗';
    renderLiveTick();
    return 0;
  } finally { _liveBusy = false; }
}

// 只重繪價格相關區塊（不重跑技術分析，故成本低）
let _liveRenderAt = 0;
function renderLiveTick() {
  try {
    // 手機上每 15 秒重畫整頁表格太重 → 降為每 45 秒一次（報價文字仍每次更新）
    const el0 = document.getElementById('quote-time');
    if (el0) { el0.textContent = _liveStatus; el0.style.color = _liveStatus.includes('無回應') || _liveStatus.includes('失敗') ? 'var(--bear)' : 'var(--text3)'; }
    if (isLowPowerDevice() && Date.now() - _liveRenderAt < 45 * 1000) return;
    _liveRenderAt = Date.now();
    const el = document.getElementById('quote-time');
    if (el) {
      el.textContent = _liveStatus;
      el.style.color = _liveStatus.includes('無回應') || _liveStatus.includes('失敗')
        ? 'var(--bear)' : 'var(--text3)';
    }
    if (currentPage === 'ranking') renderRanking();
    else if (currentPage === 'dashboard') renderDashboard();
    else if (currentPage === 'stock' && currentStockId) {
      const s = allStocks.find(x => x.id === currentStockId);
      // 決策相關面板（交易員視角、AI 研判與進場計畫、型態）也要跟著即時價更新，
      // 否則價格跳動但「該怎麼做」還停在掃描當下。圖表不重繪以免打斷檢視。
      if (s?.analysis) {
        try { renderTraderView(s); } catch {}
        try { renderPatterns(s); } catch {}
        try { renderAnalysisPanels(s, s._inst || null); } catch {}
        try { renderOrderFlow(s); } catch {}   // 五檔委託簿隨即時 tick 更新
      }
      const pe = document.getElementById('stock-price');
      if (s?.analysis && pe) {
        pe.textContent = s.analysis.price.toFixed(2);
        const ce = document.getElementById('stock-change');
        if (ce && s.analysis.prevClose) {
          const d = s.analysis.price - s.analysis.prevClose;
          ce.style.color = d >= 0 ? 'var(--bull)' : 'var(--bear)';
          ce.textContent = `${d >= 0 ? '+' : ''}${d.toFixed(2)} (${(d / s.analysis.prevClose * 100).toFixed(2)}%)`;
        }
        const qe = document.getElementById('stock-quote-src');
        if (qe) qe.innerHTML = quoteStampHTML(s);
      }
    }
    if (currentPage === 'holdings') renderHoldings();
  } catch (e) { console.warn('即時重繪失敗:', e); }
}

// 單檔重抓歷史資料（資料過期時使用；opts.silent＝背景自動重抓，不彈提示）
async function retryStock(id, opts = {}) {
  const s = allStocks.find(x => x.id === id);
  if (!s) return false;
  if (!opts.silent) showToast(`重新抓取 ${s.name} 的歷史資料...`, 'info');
  s._autoRetryAt = Date.now();
  try {
    const last = s.ohlcv?.length ? s.ohlcv[s.ohlcv.length - 1].time : null;
    clearCacheSince(id, last);
    if (!opts.silent) { try { localStorage.removeItem('src-dead'); localStorage.removeItem('proxy-fail'); } catch {} }
    const ohlcv = await fetchStockOHLCV(id, currentTF, currentTF === '1d' ? '6mo' : '2y');
    if (ohlcv.length >= 20) {
      s.ohlcv = ohlcv;
      s.analysis = calculateScore(ohlcv);
      s.reversal = detectReversal(ohlcv, s.analysis);
      delete s._verdict;
      const age = dataAgeDays(s);
      const fresh = !(age >= STALE_LIMIT);
      if (fresh) delete s._staleDays; else s._staleDays = age;
      if (!opts.silent) {
        if (fresh) showToast(`已更新至 ${String(ohlcv[ohlcv.length-1].time).slice(5)}`, 'success');
        else {
          const why = ohlcvFailReason[id] ? `。${ohlcvFailReason[id]}` : '';
          showToast(`仍只取得到 ${String(ohlcv[ohlcv.length-1].time).slice(5)} 的資料（落後 ${age} 個交易日）${why}`, 'error');
        }
      }
      if (currentStockId === id) renderStockDetail(s);
      return fresh;
    }
    if (!opts.silent) showToast(`仍無法取得歷史資料${ohlcvFailReason[id] ? `：${ohlcvFailReason[id]}` : ''}，系統會持續自動重試`, 'error');
  } catch (e) { if (!opts.silent) showToast(`重抓失敗：${e?.message || e}`, 'error'); }
  return false;
}

// ── 過期資料自動重抓 ───────────────────────────────────────────────────────
// 使用者不該需要按「重抓」：掃描結束、開個股頁、以及每 10 分鐘背景各跑一次。
// 官方來源有節流佇列把關（見 api.js），這裡只管「該補的全部排進去」。
let _staleRefetchBusy = false;
async function refetchStaleStocks(opts = {}) {
  if (_staleRefetchBusy) return;
  const stale = allStocks.filter(s => s.ohlcv?.length && isStaleData(s));
  if (!stale.length) { allStocks.forEach(s => { delete s._staleDays; }); return; }
  _staleRefetchBusy = true;
  try {
    // 節流暫停中：先等它結束再開火，否則整批都是白打
    const th = (() => { try { return histThrottleStatus(); } catch { return { paused: false }; } })();
    if (th.paused && opts.progress) setScanProgress(99, `官方來源限流中，${th.secondsLeft}s 後重抓 ${stale.length} 檔過期資料...`);
    let done = 0, fixed = 0;
    const q = [...stale];
    const worker = async () => {
      while (q.length) {
        const s = q.shift();
        try { if (await retryStock(s.id, { silent: true })) fixed++; } catch {}
        done++;
        if (opts.progress) setScanProgress(99, `重抓過期資料 ${done}/${stale.length}（已補齊 ${fixed}）...`);
      }
    };
    await Promise.all(Array.from({ length: 3 }, worker));
    const stillStale = allStocks.filter(s => s.ohlcv?.length && isStaleData(s));
    stillStale.forEach(s => { s._staleDays = dataAgeDays(s); });
    allStocks.filter(s => !isStaleData(s)).forEach(s => { delete s._staleDays; });
    if (fixed) { try { renderDashboard(); renderFocusStocks(); if (currentPage === 'ranking') renderRanking(); } catch {} }
    if (stillStale.length && !opts.silent) {
      const why = ohlcvFailReason[stillStale[0].id];
      showToast(`⚠ ${stillStale.length} 檔資料仍停留在 ${String(stillStale[0].ohlcv[stillStale[0].ohlcv.length-1].time).slice(5)} 前後`
        + `（${stillStale.slice(0, 4).map(x => x.name).join('、')}${stillStale.length > 4 ? '…' : ''}）—— 已停止評分與建議，每 10 分鐘自動重試${why ? `。${why}` : ''}`, 'error');
    } else if (fixed && !opts.silent) {
      showToast(`已自動補齊 ${fixed} 檔過期資料`, 'success');
    }
  } finally { _staleRefetchBusy = false; }
}

// 手動重試即時報價：清掉熔斷器與報價快取後強制重抓，並把結果直接顯示出來
let _retryBusy = false;
async function retryLiveQuotes() {
  if (_retryBusy) return;                       // 連按不重複觸發（原本會疊出一整排提示）
  _retryBusy = true;
  try { await _retryLiveQuotesInner(); } finally { _retryBusy = false; }
}
async function _retryLiveQuotesInner() {
  try { localStorage.removeItem('src-dead'); localStorage.removeItem('proxy-fail'); localStorage.removeItem('mis-direct'); localStorage.removeItem('mis-direct-at'); } catch {}
  Object.keys(localStorage).filter(k => k.startsWith('cache:ohlcv:')).forEach(k => localStorage.removeItem(k));
  _postLastAt = 0;
  showToast('重新取得即時報價中...', 'info');
  const n = await refreshLivePrices();
  showToast(n ? `已更新 ${n} 檔即時報價（${_liveStatus}）` : `仍無法取得：${_liveFail || '未知原因'}`, n ? 'success' : 'error');
  const s2 = allStocks.find(x => x.id === currentStockId);
  if (s2) renderStockDetail(s2);
}

function startLiveQuotes() {
  clearInterval(liveTimer);
  liveTimer = setInterval(() => {
    if (document.hidden) return;              // 背景分頁不打 API
    refreshLivePrices();
  }, 15000);
  refreshLivePrices();
  startNewsCycle();
}

// ── 官方收盤合併補跑（14:00 後）：把全市場收盤行情合併進每檔最後一根 K，有變動就重算 ──
async function mergeOfficialCloses() {
  if (twClock().hour < 14) return 0;
  const all = await fetchTWDayAll().catch(() => null);
  if (!all) return 0;
  let n = 0;
  for (const s of allStocks) {
    const q = all[s.id];
    if (!q || !s.ohlcv?.length) continue;
    const before = s.ohlcv[s.ohlcv.length - 1];
    const sig = `${before.time}|${before.close}|${before.volume}`;
    try { mergeOfficialBar(s.ohlcv, q); } catch { continue; }
    const after0 = s.ohlcv[s.ohlcv.length - 1];
    if (`${after0.time}|${after0.close}|${after0.volume}` !== sig) { recomputeAnalysis(s); n++; }
  }
  if (n) { try { renderDashboard(); renderFocusStocks(); if (currentPage === 'ranking') renderRanking(); if (currentPage === 'stock' && currentStockId) { const s = allStocks.find(x => x.id === currentStockId); if (s) renderStockDetail(s); } } catch {} }
  return n;
}

// ── 盤中新聞即時分析：每 10 分鐘重抓重判，追蹤標的的新新聞記入流水帳 ──────
// 新聞不是盤後才看的東西 — 盤中一則「調降財測」足以讓技術面全部失效。
let _newsTimer = null;
let _newsSeen = new Set();
function startNewsCycle() {
  clearInterval(_newsTimer);
  _newsTimer = setInterval(() => {
    if (document.hidden || !isMarketOpenTW()) return;
    refreshNewsIntraday();
    refreshCandidateNews().catch(() => {});
  }, 10 * 60 * 1000);
}

async function refreshNewsIntraday() {
  try {
    const news = (await fetchNewsRSS('台股 股市', 12).catch(() => null) || [])
      .map(n => ({ impact: n.source || '台股', ...n }));
    if (!news.length) return;
    _newsRaw = news;
    buildNewsSignals(news);          // 讓 buildManagerAnalysis 的新聞證據即刻更新
    // 追蹤標的（持倉/長期名單/AI 訊號）被新新聞點名 → 記入流水帳
    const tracked = new Map();
    for (const h of getHoldings()) tracked.set(h.name, h.id);
    for (const it of getLongTermList()) tracked.set(it.name, it.id);
    for (const t of getAiSignals().filter(x => x.status === 'open' || x.status === 'pending')) tracked.set(t.name, t.id);
    const cutoff = Date.now() - 45 * 60 * 1000;
    for (const n of news) {
      if (!n.ts || n.ts < cutoff || _newsSeen.has(n.headline)) continue;
      for (const [name, id] of tracked) {
        if (name.length >= 2 && n.headline.includes(name)) {
          _newsSeen.add(n.headline);
          logSignal('alert', `新聞點名 ${name}（${id}）${n.dir && n.dir !== '中性' ? `・${n.dir}` : ''}`,
            n.headline, { id, dir: n.dir === '偏多' ? 1 : n.dir === '偏空' ? -1 : 0, dedupKey: `news-${id}-${n.headline.slice(0, 12)}` });
          break;
        }
      }
    }
    if (_newsSeen.size > 200) _newsSeen = new Set([..._newsSeen].slice(-100));
  } catch (e) { console.warn('盤中新聞更新失敗:', e); }
}

function startRefreshCycle() {
  const sec = parseInt(localStorage.getItem('refresh-interval') || '300');
  if (sec === 0) return;
  refreshSec = sec;
  let remaining = refreshSec;
  clearInterval(refreshTimer);
  refreshTimer = setInterval(() => {
    remaining--;
    document.getElementById('refresh-countdown').textContent = remaining >= 60 ? `${Math.floor(remaining / 60)}分${remaining % 60}秒` : remaining + '秒';
    if (remaining <= 0) {
      remaining = refreshSec;
      // 分頁在背景時不重掃（省流量也避免無人看時把免費資料源的額度打光）
      if (!scanning && !document.hidden) startScan();
    }
  }, 1000);
}

// ── Settings ────────────────────────────────────────────────────────────────

function loadSettings() {
  const fm = document.getElementById('s-finmind');
  if (fm) {
    fm.value = localStorage.getItem('finmind-token') || '';
    fm.addEventListener('change', () => {
      const v = fm.value.trim();
      if (v) { localStorage.setItem('finmind-token', v); showToast('已儲存 FinMind token — 下次即時報價會優先使用', 'success'); }
      else { localStorage.removeItem('finmind-token'); showToast('已清除 FinMind token', 'info'); }
    });
  }
  const tf = localStorage.getItem('timeframe') || '1d';
  currentTF = tf;
  // 一次性遷移：舊版預設 60 秒全池重掃對免費資料源太頻繁（觸發限流 → 大量檢測失敗），下限改 5 分鐘
  let refreshVal = localStorage.getItem('refresh-interval') || '300';
  if (+refreshVal > 0 && +refreshVal < 300 && !localStorage.getItem('refresh-migrated')) {
    refreshVal = '300';
    localStorage.setItem('refresh-interval', '300');
    localStorage.setItem('refresh-migrated', '1');
  }
  const bull = localStorage.getItem('bull-threshold') || '60';
  const bear = localStorage.getItem('bear-threshold') || '40';

  const sCap = document.getElementById('s-capital');
  if (sCap) sCap.value = localStorage.getItem('capital') || '1000000';
  const sML = document.getElementById('s-max-loss');
  if (sML) sML.value = localStorage.getItem('max-accept-loss') || '10';
  const sEG = document.getElementById('s-edge-gate');
  if (sEG) sEG.checked = localStorage.getItem('edge-gate') !== 'false';
  const sHM = document.getElementById('s-host-mode');
  if (sHM) sHM.checked = hostModeOn();
  const sTI = document.getElementById('s-tg-inbound');
  if (sTI) sTI.checked = tgInboundOn();
  const sSV = document.getElementById('s-signal-volume');
  if (sSV) sSV.value = signalVolumeMode();
  const sOS = document.getElementById('s-ohlcv-src');
  if (sOS) sOS.value = localStorage.getItem('ohlcv-src') || 'auto';
  const sUM = document.getElementById('s-universe');
  if (sUM) sUM.value = localStorage.getItem('universe-mode') || 'auto';
  try { renderSourceAudit(); } catch {}
  try { renderSetupCheck(); } catch {}
  const sTF = document.getElementById('s-timeframe');
  if (sTF) sTF.value = tf;
  const sR  = document.getElementById('s-refresh');
  if (sR) sR.value = refreshVal;
  const sBull = document.getElementById('s-bull-threshold');
  if (sBull) { sBull.value = bull; document.getElementById('bull-thr-val').textContent = bull; }
  const sBear = document.getElementById('s-bear-threshold');
  if (sBear) { sBear.value = bear; document.getElementById('bear-thr-val').textContent = bear; }

  const tgToken  = localStorage.getItem('tg-token') || '';
  const tgChatId = localStorage.getItem('tg-chatid') || '';
  const tgToggle = localStorage.getItem('tg-enabled') === 'true';
  const sTGT = document.getElementById('s-tg-token');
  const sTGC = document.getElementById('s-tg-chatid');
  const sTGE = document.getElementById('s-tg-toggle');
  if (sTGT) sTGT.value = tgToken;
  if (sTGC) sTGC.value = tgChatId;
  if (sTGE) sTGE.checked = tgToggle;
  ['sig','event','focus'].forEach(k => {
    const cb = document.getElementById(`s-tg-${k}`);
    if (cb) cb.checked = localStorage.getItem(`tg-${k}`) !== 'false';
  });
  // 訊號主機（預設 true）
  const sMaster = document.getElementById('s-master-toggle');
  if (sMaster) sMaster.checked = localStorage.getItem('signal-master') !== 'false';
  // 通知門檻
  const nBull = localStorage.getItem('notif-bull-thr') || '70';
  const nBear = localStorage.getItem('notif-bear-thr') || '30';
  const sNB = document.getElementById('s-notif-bull-thr');
  if (sNB) { sNB.value = nBull; const v = document.getElementById('notif-bull-val'); if (v) v.textContent = nBull; }
  const sNBr = document.getElementById('s-notif-bear-thr');
  if (sNBr) { sNBr.value = nBear; const v = document.getElementById('notif-bear-val'); if (v) v.textContent = nBear; }
}

function saveAllSettings() {
  const tf   = document.getElementById('s-timeframe')?.value;
  const ref  = document.getElementById('s-refresh')?.value;
  const bull = document.getElementById('s-bull-threshold')?.value;
  const bear = document.getElementById('s-bear-threshold')?.value;
  const tgT  = document.getElementById('s-tg-token')?.value;
  const tgC  = document.getElementById('s-tg-chatid')?.value;
  const tgE  = document.getElementById('s-tg-toggle')?.checked;

  if (tf)   localStorage.setItem('timeframe', tf);
  if (ref)  localStorage.setItem('refresh-interval', ref);
  if (bull) localStorage.setItem('bull-threshold', bull);
  if (bear) localStorage.setItem('bear-threshold', bear);
  const capEl = document.getElementById('s-capital');
  if (capEl?.value) localStorage.setItem('capital', capEl.value);
  const mlEl = document.getElementById('s-max-loss');
  if (mlEl?.value) localStorage.setItem('max-accept-loss', mlEl.value);
  const egEl = document.getElementById('s-edge-gate');
  if (egEl) localStorage.setItem('edge-gate', egEl.checked ? 'true' : 'false');
  const hmEl = document.getElementById('s-host-mode');
  if (hmEl) { localStorage.setItem('host-mode', hmEl.checked ? 'true' : 'false'); if (hmEl.checked) requestWakeLock(); }
  const tiEl = document.getElementById('s-tg-inbound');
  if (tiEl) localStorage.setItem('tg-inbound', tiEl.checked ? 'true' : 'false');
  const svEl = document.getElementById('s-signal-volume');
  if (svEl) localStorage.setItem('signal-volume', svEl.value);
  const osEl = document.getElementById('s-ohlcv-src');
  if (osEl) localStorage.setItem('ohlcv-src', osEl.value);
  const umEl = document.getElementById('s-universe');
  if (umEl) localStorage.setItem('universe-mode', umEl.value);
  if (tgT)  localStorage.setItem('tg-token', tgT);
  if (tgC)  localStorage.setItem('tg-chatid', tgC);
  if (tgE !== undefined) localStorage.setItem('tg-enabled', tgE);
  ['sig','event','focus'].forEach(k => {
    const cb = document.getElementById(`s-tg-${k}`);
    if (cb) localStorage.setItem(`tg-${k}`, cb.checked);
  });
  const sMaster = document.getElementById('s-master-toggle');
  if (sMaster) localStorage.setItem('signal-master', sMaster.checked);
  const nBull = document.getElementById('s-notif-bull-thr')?.value;
  const nBear = document.getElementById('s-notif-bear-thr')?.value;
  if (nBull) localStorage.setItem('notif-bull-thr', nBull);
  if (nBear) localStorage.setItem('notif-bear-thr', nBear);

  showToast('設定已儲存', 'success');
  startRefreshCycle();
  startLiveQuotes();   // 盤中每 15 秒批次更新即時報價
}

function resetAllSettings() {
  ['timeframe','refresh-interval','bull-threshold','bear-threshold','tg-token','tg-chatid','tg-enabled',
   'tg-sig','tg-event','tg-focus','learn-market-gate','learn-rsi-cap','learn-adx-min','learn-max-risk',
   'signal-master','notif-bull-thr','notif-bear-thr']
    .forEach(k => localStorage.removeItem(k));
  loadSettings();
  showToast('已恢復預設設定', 'info');
}

function getThreshold(type) {
  return parseInt(localStorage.getItem(`${type}-threshold`) || (type === 'bull' ? '60' : '40'));
}

// ── 跨裝置同步：匯出／匯入設定與累積資料 ─────────────────────────────────────
// 同一個網址在手機與電腦都能開，但資料存在各自瀏覽器的 localStorage，
// 不會自動互通。這裡提供打包匯出／匯入，讓兩邊保持一致。
const SYNC_KEYS = [
  'my-holdings', 'price-alerts', 'custom-stocks', 'pred-log',
  'inst-hist', 'fin-hist', 'tdcc-hist',
  // 學習資料 —— 先前全部漏掉：清一次快取或換裝置，幾個月的學習就歸零
  'ai-signals', 'dt-trades', 'dt-strategy-rank', 'dt-strategy-tuned', 'learn-state',
  'lt-removals', 'pe-hist', 'longterm-list', 'signal-log', 'rev-hist', 'fgn-hist',
  'trade-journal', 'exdiv-hist', 'auto-stocks', 'backtest-result',
  'capital', 'max-accept-loss', 'finmind-token',
  'tg-token', 'tg-chatid', 'tg-enabled', 'tg-sig', 'tg-event', 'tg-focus',
  'bull-threshold', 'bear-threshold', 'refresh-interval', 'timeframe', 'ohlcv-src', 'universe-mode', 'scan-stats', 'inst-days', 'inst-nodata', 'fin-basis', 'pe-days', 'ai-signals-b', 'gate-res', 'fam-daily', 'fam-daily-res',
  'notif-bull-thr', 'notif-bear-thr', 'signal-master',
  // 近期新增的設定與學習鍵 —— 匯出／匯入與換裝置都要帶到
  'edge-gate', 'signal-volume', 'host-mode', 'tg-inbound',
  'swing-lab-result', 'swing-lab-adopt', 'swing-tuned-live', 'dd-breaker',
  'regime-kind-hist', 'regime-kind-eff', 'tg-update-offset', 'learn-log', 'cut-adj-last', 'picks-prev', 'mkt-hist-model', 'event-react',
];

const SECRET_KEYS = ['tg-token', 'tg-chatid', 'finmind-token'];
function exportSettings() {
  const data = {};
  // 金鑰（Telegram Bot Token／Chat ID、FinMind token）預設不放進備份：備份檔常被傳給別人或上傳雲端，
  // 拿到 Bot Token 的人就能用你的機器人發訊息、讀你的指令
  let withSecrets = false;
  try { withSecrets = SECRET_KEYS.some(k => localStorage.getItem(k)) && confirm('備份檔要包含 Telegram 與 FinMind 金鑰嗎？\n\n只在「自己的另一台裝置」還原時才選「確定」；要傳給別人或上傳雲端請選「取消」。'); } catch {}
  for (const k of SYNC_KEYS) {
    if (!withSecrets && SECRET_KEYS.includes(k)) continue;
    const v = localStorage.getItem(k);
    if (v != null) data[k] = v;
  }
  const payload = { app: '台股雷達', version: 1, exportedAt: new Date().toISOString(), data };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `taistock-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  showToast(`已匯出 ${Object.keys(data).length} 項設定與資料`, 'success');
}

function importSettings(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const payload = JSON.parse(e.target.result);
      const data = payload?.data;
      if (!data || typeof data !== 'object') throw new Error('格式不符');
      let n = 0;
      for (const [k, v0] of Object.entries(data)) {
        if (!SYNC_KEYS.includes(k)) continue;   // 只還原白名單，避免匯入異常鍵值
        if (typeof v0 !== 'string') continue;
        let v = v0;
        // 股票名稱會直接顯示在畫面上：別人給的備份檔可能夾帶網頁語法，匯入時就清掉
        if (['custom-stocks', 'auto-stocks', 'my-holdings', 'longterm-list'].includes(k)) {
          try {
            const arr = JSON.parse(v);
            if (!Array.isArray(arr)) continue;
            v = JSON.stringify(arr.filter(x => x && /^\d{4,6}[A-Z]?$/.test(String(x.id || ''))).map(x => ({ ...x, name: cleanText(x.name ?? x.id), sector: x.sector != null ? cleanText(x.sector) : x.sector })));
          } catch { continue; }
        }
        localStorage.setItem(k, v);
        n++;
      }
      showToast(`✅ 已匯入 ${n} 項設定，重新載入中...`, 'success');
      setTimeout(() => location.reload(), 1200);
    } catch (err) {
      showToast('匯入失敗：檔案格式不正確', 'error');
    }
  };
  reader.readAsText(file);
  event.target.value = '';   // 允許重複選同一個檔案
}

// ── 資料源診斷：逐一測試各來源，找出資料載入失敗的環節 ──────────────────────
// ── 資料來源健檢（每日自動＋可手動）────────────────────────────────────────
// 每一類資料列出全部來源（前三順位一律免費），逐一實測「現在有沒有資料」，
// 結果存 src-audit：日 K 來源順序據此自動切換，儀表板顯示每類目前由哪個來源供應。
// 不捏造：探測不到就寫「無資料」與原因，不用舊快取假裝正常。
// ── 儲存空間保護 ─────────────────────────────────────────────────────────
// 快取寫入已會在滿時自動淘汰；但紙上交易、預測紀錄、持倉、學習狀態的寫入只有 try/catch，
// 空間滿了就「靜靜地不存」—— 學習從此停擺而沒人知道。這裡在瀏覽器層加一道保險：
// 非快取鍵寫入失敗 → 淘汰快取釋放空間後重試一次；仍失敗才記成系統事件。
(function guardStorage() {
  try {
    if (typeof Storage === 'undefined' || !Storage.prototype || Storage.prototype.__guarded) return;
    const orig = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      try { return orig.call(this, k, v); }
      catch (e) {
        if (this !== window.localStorage || String(k).startsWith('cache:')) throw e;
        try { cacheIdxRebuild(); cacheEvict(String(v).length * 2 + 400 * 1024); return orig.call(this, k, v); }
        catch (e2) { try { logSysError(`儲存空間已滿，「${k}」寫入失敗（請到設定頁匯出備份後清除快取）`); } catch {} throw e2; }
      }
    };
    Storage.prototype.__guarded = true;
  } catch {}
})();
function storageUsage() {
  let total = 0, cache = 0;
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i); if (!k) continue;
      const n = (k.length + (localStorage.getItem(k) || '').length) * 2;   // UTF-16
      total += n; if (k.startsWith('cache:')) cache += n;
    }
  } catch {}
  return { totalMB: +(total / 1048576).toFixed(2), cacheMB: +(cache / 1048576).toFixed(2), dataMB: +((total - cache) / 1048576).toFixed(2) };
}

// ── 資料新鮮度：每類資料「現在是幾號／幾點的資料」一眼可見 ─────────────────
function modeOf(arr) { const c = {}; let best = null; for (const v of arr) { if (!v) continue; c[v] = (c[v] || 0) + 1; if (!best || c[v] > c[best]) best = v; } return best; }
function dataFreshness() {
  const ready = allStocks.filter(s => s.analysis);
  const today = twClock().date;
  const out = [];
  const barDates = ready.map(s => s.ohlcv?.[s.ohlcv.length - 1]?.time).filter(Boolean);
  const todayN = barDates.filter(d => d === today).length;
  out.push({ k: 'kline', name: '日 K', val: barDates.length ? `${modeOf(barDates)}（${todayN}/${barDates.length} 檔有今日 K）` : '無資料', ok: barDates.length ? (todayN / barDates.length >= 0.8 || twClock().hour < 14) : false, note: '14:00 後官方收盤合併；盤中最後一根 K 由即時報價更新' });
  out.push({ k: 'quote', name: '即時報價', val: _lastQuoteTime ? `${_lastQuoteTime}${_liveStatus ? `・${_liveStatus}` : ''}` : (liveWindowTW() ? (_liveStatus || '等待第一筆') : '非盤中'), ok: liveWindowTW() ? !!_lastQuoteTime : null, note: '盤中每 15 秒（MIS）；收盤後每 5 分鐘補今日收盤' });
  const t86 = localStorage.getItem('t86-last-date');
  out.push({ k: 'inst', name: '法人買賣超', val: t86 ? `資料日 ${t86}` : '無資料', ok: t86 ? tradingDaysBetween(t86, today) <= 1 : false, note: '盤後 16:00 後公布，盤中沒有即時法人資料；盤中籌碼看 Order Flow 主動買賣（估算）' });
  const ym = modeOf(ready.map(s => s.rev?.ym)); out.push({ k: 'rev', name: '月營收', val: ym ? `資料年月 ${ym}` : '無資料', ok: !!ym, note: '每月 10 日前後公布' });
  const fq = modeOf(ready.map(s => s._fin?.year && s._fin?.quarter ? `${s._fin.year} Q${s._fin.quarter}` : null)); out.push({ k: 'fin', name: '季報', val: fq || '無資料', ok: !!fq, note: '季度公布' });
  const td = modeOf(ready.map(s => s._tdcc?.d)); out.push({ k: 'tdcc', name: '集保大戶', val: td ? `週報 ${td}` : '無資料', ok: !!td, note: '每週更新' });
  const newsAt = _memoAt['news:台股 股市']; const candAt = _candNewsAt;
  out.push({ k: 'news', name: '新聞', val: newsAt ? `大盤 ${new Date(newsAt).toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit', hour12: false })}${candAt ? `・候選股 ${new Date(candAt).toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit', hour12: false })}（${_candNewsN} 檔）` : ''}` : '尚未抓取', ok: !!newsAt, note: '盤中每 10 分鐘；候選股／持倉另抓個股新聞' });
  try { const u = storageUsage(); out.push({ k: 'storage', name: '儲存空間', val: `${u.totalMB} MB（學習與設定 ${u.dataMB}、快取 ${u.cacheMB}）`, ok: u.totalMB < 8, note: '瀏覽器上限約 5~10 MB；滿了會先自動清快取，學習資料優先保留' }); } catch {}
  const a = getSourceAudit(); out.push({ k: 'audit', name: '來源健檢', val: a ? `${a.date}・${a.okCount}/${a.total} 正常` : '尚未健檢', ok: a ? !(a.bad?.length) : null, note: '每日一次' });
  return out;
}
function dataFreshnessHTML() {
  const rows = dataFreshness();
  const col = v => v === true ? 'var(--bull)' : v === false ? 'var(--yellow)' : 'var(--text3)';
  const u = _universeInfo;
  return `<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span style="font-size:0.84rem;font-weight:800">🕒 資料更新度</span><span style="font-size:0.68rem;color:var(--text3)">掃描母體 ${u.base + u.auto + u.leaders} 檔（內建 ${u.base}＋法人追蹤 ${u.auto}＋成交熱門 ${u.leaders}；${u.mode === 'wide' ? '擴大模式' : '基本模式'}）${u.durSec != null ? `・上輪 ${Math.floor(u.durSec / 60)} 分 ${u.durSec % 60} 秒${u.carried ? `・沿用舊資料 ${u.carried} 檔` : ''}${u.skipped ? `・略過 ${u.skipped} 檔（時間預算）` : ''}${u.failed ? `・抓不到 ${u.failed} 檔` : ''}` : ''}</span><button class="btn-ghost" style="margin-left:auto;padding:3px 10px;font-size:0.68rem" onclick="forceRefreshAll()">🔄 全部重抓</button></div>
    <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">${rows.map(r => `<span title="${r.note}" style="font-size:0.68rem;padding:3px 8px;border-radius:10px;border:1px solid ${col(r.ok)}55;color:${col(r.ok)};background:${col(r.ok)}12">${r.name}：<span style="color:var(--text2)">${r.val}</span></span>`).join('')}</div>`;
}
async function forceRefreshAll() {
  try { resetSourceState(); } catch {}
  try { localStorage.removeItem('src-dead'); localStorage.removeItem('proxy-fail'); localStorage.removeItem('cache:dayall'); } catch {}
  try { for (const s of allStocks) clearCurrentMonthCache(s.id); } catch {}
  try { Object.keys(_memoAt).filter(k => k.startsWith('news:')).forEach(k => delete _memoAt[k]); } catch {}
  showToast('已清除快取，重新抓取全部資料', 'info');
  try { await startScan(); } catch {}
}

// ── 候選股新聞即時化：持倉／推薦／當沖候選另抓個股新聞，不只靠大盤一則查詢 ──────
let _candNewsAt = 0, _candNewsN = 0, _candNewsBusy = false;
function candidateNewsIds(limit = 15) {
  const ids = [];
  const push = id => { if (id && !ids.includes(id)) ids.push(id); };
  push(currentStockId);
  for (const h of getHoldings()) push(h.id);
  try { for (const pk of computeEntrySignals({ includeWatch: true }).slice(0, 8)) push(pk.s.id); } catch {}
  try { for (const d of computeDayTradePicks().slice(0, 3)) push(d.s.id); } catch {}
  return ids.filter(id => allStocks.some(s => s.id === id)).slice(0, limit);
}
async function refreshCandidateNews(ids = null) {
  if (_candNewsBusy) return 0;
  _candNewsBusy = true;
  try {
    const list = ids || candidateNewsIds();
    if (!list.length) return 0;
    if (!_newsSignals) _newsSignals = { stocks: {}, sectors: {} };
    let n = 0;
    for (const id of list) {
      const s = allStocks.find(x => x.id === id); if (!s) continue;
      const items = await fetchNewsRSS(`${s.name} ${id}`, 4).catch(() => null);
      if (!items?.length) continue;
      const o = _newsSignals.stocks[id] = _newsSignals.stocks[id] || { name: s.name, score: 0, items: [] };
      let added = 0;
      for (const it of items) {
        const h = it.headline.slice(0, 32);
        if (o.items.includes(h)) continue;
        const d = it.cls === 'bull' ? 1 : it.cls === 'bear' ? -1 : 0;
        o.score = Math.max(-3, Math.min(3, o.score + d)); o.items.push(h); added++;
      }
      s._news = items; s._newsAt = Date.now();
      if (added) { delete s._verdict; n++; bumpDataVer(); }
    }
    _candNewsAt = Date.now(); _candNewsN = list.length;
    return n;
  } finally { _candNewsBusy = false; }
}

const SOURCE_CATALOG = [
  { key: 'hist', cat: '日 K 歷史', srcs: [
    { k: 'twse-hist', name: '證交所 STOCK_DAY（官方・免費）', probe: async () => { const b = await fetchTWSEHistory('2330', 2); return b?.length ? { ok: true, msg: `${b.length} 根，最新 ${b[b.length - 1].time}` } : { ok: false, msg: '無資料（限流或端點異常）' }; } },
    { k: 'tpex-hist', name: '櫃買中心 tradingStock（官方・免費）', probe: async () => { const b = await fetchTPExHistory('6488', 2); return b?.length ? { ok: true, msg: `${b.length} 根，最新 ${b[b.length - 1].time}` } : { ok: false, msg: '無資料' }; } },
    { k: 'yahoo', name: 'Yahoo Finance（免費）', probe: async () => { const b = await fetchYahooOHLCV('2330.TW', '1d', '1mo', { force: true }); return b?.length ? { ok: true, msg: `${b.length} 根，最新 ${b[b.length - 1].time}` } : { ok: false, msg: srcDead('yahoo') ? '限流中（雲端代理 IP 被 Yahoo 擋）' : '無回應' }; } },
    { k: 'finmind', name: 'FinMind TaiwanStockPrice（免費 token）', needsToken: true, probe: async () => { const d = new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10); const b = await fetchFinMindHistory('2330', d); return b?.length ? { ok: true, msg: `${b.length} 根，最新 ${b[b.length - 1].time}` } : { ok: false, msg: '無資料（token 無效或額度用盡）' }; } },
    { k: 'stooq', name: 'Stooq CSV（免費）', probe: async () => { const b = await fetchStooqHistory('2330'); return b?.length ? { ok: true, msg: `${b.length} 根，最新 ${b[b.length - 1].time}` } : { ok: false, msg: '無回應' }; } },
  ] },
  { key: 'dayall', cat: '當日收盤行情', srcs: [
    { k: 'dayall', name: '證交所／櫃買 全市場當日行情（官方・免費）', probe: async () => { const m = await fetchTWDayAll(); const n = m ? Object.keys(m).length : 0; return n ? { ok: true, msg: `${n} 檔` } : { ok: false, msg: '無資料（非交易日或端點異常）' }; } },
  ] },
  { key: 'quote', cat: '即時報價', srcs: [
    { k: 'mis', name: '證交所 MIS 即時（官方・免費）', probe: async () => { if (!isMarketOpenTW()) return { ok: null, msg: '非盤中，不測' }; const m = await fetchRealtimeBatch(['2330']); return m?.['2330']?.price ? { ok: true, msg: `2330 ${m['2330'].price} @${m['2330'].time}` } : { ok: false, msg: lastQuoteFail || '無報價' }; } },
    { k: 'finmind-rt', name: 'FinMind 逐筆（免費 token）', needsToken: true, probe: async () => { if (!isMarketOpenTW()) return { ok: null, msg: '非盤中，不測' }; const m = await fetchFinMindQuotes(['2330'], 1); return m?.['2330']?.price ? { ok: true, msg: `2330 ${m['2330'].price}` } : { ok: false, msg: '無資料' }; } },
    { k: 'yahoo-rt', name: 'Yahoo 分鐘線（免費）', probe: async () => { if (!isMarketOpenTW()) return { ok: null, msg: '非盤中，不測' }; const m = await fetchYahooQuotes(['2330'], 1); return m?.['2330']?.price ? { ok: true, msg: `2330 ${m['2330'].price}` } : { ok: false, msg: '無資料' }; } },
  ] },
  { key: 'inst', cat: '三大法人買賣超', srcs: [
    { k: 't86', name: '證交所 T86／櫃買 法人（官方・免費）', probe: async () => { const r = await fetchT86All(); return r?.length ? { ok: true, msg: `${r.length} 檔` } : { ok: false, msg: '無資料（非交易日或端點異常）' }; } },
  ] },
  { key: 'pe', cat: '本益比／估值', srcs: [
    { k: 'bwibbu', name: '證交所 BWIBBU_ALL／櫃買 估值（官方・免費）', probe: async () => { const m = await fetchTWFundAll(); const n = m ? Object.keys(m).length : 0; return n ? { ok: true, msg: `${n} 檔本益比／殖利率` } : { ok: false, msg: '無資料' }; } },
  ] },
  { key: 'rev', cat: '月營收', srcs: [
    { k: 'rev', name: '公開資訊 t187ap05（上市＋上櫃・免費）', probe: async () => { const m = await fetchRevenueAll(); const n = m ? Object.keys(m).length : 0; return n ? { ok: true, msg: `${n} 檔` } : { ok: false, msg: '無資料' }; } },
  ] },
  { key: 'fin', cat: '季度財報', srcs: [
    { k: 'fin', name: '綜合損益表 t187ap06（上市＋上櫃・免費）', probe: async () => { const m = await fetchFinancialsAll(); const n = m ? Object.keys(m).length : 0; return n ? { ok: true, msg: `${n} 檔` } : { ok: false, msg: '無資料（端點格式可能已變更）' }; } },
    { k: 'bs', name: '資產負債表 t187ap07（免費）', probe: async () => { const m = await fetchBalanceSheetAll(); const n = m ? Object.keys(m).length : 0; return n ? { ok: true, msg: `${n} 檔` } : { ok: false, msg: '無資料' }; } },
  ] },
  { key: 'margin', cat: '融資融券', srcs: [
    { k: 'margin', name: '證交所 MI_MARGN（官方・免費）', probe: async () => { const m = await fetchMarginAll(); const n = m ? Object.keys(m).length : 0; return n ? { ok: true, msg: `${n} 檔` } : { ok: false, msg: '無資料' }; } },
  ] },
  { key: 'tdcc', cat: '集保大戶持股', srcs: [
    { k: 'tdcc', name: '集保 TDCC 週報（官方・免費）', probe: async () => { const m = await fetchTDCCAll(new Set(['2330'])).catch(() => null); const n = m ? Object.keys(m).length : 0; return n ? { ok: true, msg: `${n} 檔，資料日 ${Object.values(m)[0]?.d || '--'}` } : { ok: false, msg: '無回應或格式變更' }; } },
  ] },
  { key: 'twii', cat: '加權指數', srcs: [
    { k: 'twii-official', name: '證交所 MI_5MINS_HIST（官方・免費）', probe: async () => { const b = await fetchTWIIOHLC(2); return b?.length ? { ok: true, msg: `${b.length} 根，最新 ${b[b.length - 1].close}` } : { ok: false, msg: '無資料' }; } },
    { k: 'twii-yahoo', name: 'Yahoo ^TWII（免費）', probe: async () => { const b = await fetchYahooOHLCV('^TWII', '1d', '1mo', { force: true }); return b?.length ? { ok: true, msg: `${b.length} 根` } : { ok: false, msg: '無回應' }; } },
  ] },
];
function getSourceAudit() { try { return JSON.parse(localStorage.getItem('src-audit') || 'null'); } catch { return null; } }
async function runSourceAudit(onProgress = null) {
  const cats = [];
  const bad = [];
  let okCount = 0, total = 0;
  for (const c of SOURCE_CATALOG) {
    const srcs = [];
    for (const src of c.srcs) {
      if (src.needsToken && !finmindToken()) { srcs.push({ k: src.k, name: src.name, ok: null, msg: '未設定 FinMind token（選填）', ms: 0 }); continue; }
      const t0 = Date.now(); let r;
      try { r = await Promise.race([src.probe(), new Promise(res => setTimeout(() => res({ ok: false, msg: '逾時 15 秒' }), 15000))]); } catch (e) { r = { ok: false, msg: `錯誤：${e?.message || e}` }; }
      const row = { k: src.k, name: src.name, ok: r?.ok ?? false, msg: r?.msg || '', ms: Date.now() - t0 };
      srcs.push(row);
      if (row.ok === true) okCount++;
      if (row.ok !== null) total++;
      if (row.ok === false) bad.push(src.k);
      if (onProgress) onProgress(c.cat, row);
      await new Promise(res => setTimeout(res, 0));
    }
    const serving = srcs.find(x => x.ok === true) || null;
    cats.push({ key: c.key, cat: c.cat, serving: serving?.name || null, servingK: serving?.k || null, srcs, state: serving ? 'ok' : srcs.every(x => x.ok === null) ? 'skip' : 'bad' });
  }
  const audit = { date: twClock().date, at: Date.now(), cats, bad, okCount, total };
  try { localStorage.setItem('src-audit', JSON.stringify(audit)); } catch {}
  try { if (bad.length) learnLog('rule', `資料來源健檢：${bad.length} 條來源無資料（${bad.join('、')}），已自動改用有資料的來源`); } catch {}
  return audit;
}
let _auditBusy = false;
// 每日一次自動健檢（掃描後背景執行，不擋畫面）；盤中不跑，避免占用報價頻寬
async function sourceAuditMaybe() {
  if (_auditBusy) return null;
  const a = getSourceAudit();
  if (a?.date === twClock().date && Date.now() - a.at < 12 * 60 * 60 * 1000) return a;
  if (isMarketOpenTW() && a) return a;
  _auditBusy = true;
  try { const r = await runSourceAudit(); try { renderSourceAudit(); } catch {} return r; } finally { _auditBusy = false; }
}
function sourceAuditHTML(detail = false) {
  const a = getSourceAudit();
  if (!a) return `<div style="font-size:0.76rem;color:var(--text3)">尚未健檢資料來源（掃描後會自動執行；或到設定頁按「開始診斷」）</div>`;
  const col = { ok: 'var(--bull)', bad: 'var(--bear)', skip: 'var(--text3)' };
  const icon = { ok: '✓', bad: '✗', skip: '–' };
  const badCats = a.cats.filter(c => c.state === 'bad');
  const head = `<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span style="font-size:0.84rem;font-weight:800">🩺 資料來源狀態</span><span style="font-size:0.7rem;color:${badCats.length ? 'var(--yellow)' : 'var(--bull)'}">${badCats.length ? `${badCats.length} 類無資料：${badCats.map(c => c.cat).join('、')}` : '全部類別皆有來源供應'}</span><span style="font-size:0.66rem;color:var(--text3);margin-left:auto">${a.date} 健檢・${a.okCount}/${a.total} 條來源正常・日 K 順序：${ohlcvSourceOrder().map(k => ({ yahoo: 'Yahoo', official: '官方', finmind: 'FinMind', stooq: 'Stooq' }[k])).join('→')}</span></div>`;
  const chips = `<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:7px">${a.cats.map(c => `<span title="${c.srcs.map(x => `${x.ok === true ? '✓' : x.ok === false ? '✗' : '–'} ${x.name}：${x.msg}`).join('\n')}" style="font-size:0.68rem;padding:3px 8px;border-radius:10px;border:1px solid ${col[c.state]}55;color:${col[c.state]};background:${col[c.state]}12">${icon[c.state]} ${c.cat}${c.serving ? `<span style="color:var(--text3)">・${c.serving.split('（')[0]}</span>` : ''}</span>`).join('')}</div>`;
  if (!detail) return head + chips;
  const rows = a.cats.map(c => `<div style="margin-top:8px"><div style="font-size:0.76rem;font-weight:700;color:${col[c.state]}">${icon[c.state]} ${c.cat}${c.serving ? `　<span style="font-weight:400;color:var(--text2)">目前由「${c.serving}」供應</span>` : c.state === 'bad' ? '　<span style="font-weight:400;color:var(--bear)">所有來源皆無資料</span>' : ''}</div>${c.srcs.map((x, i) => `<div style="font-size:0.7rem;color:var(--text3);padding-left:14px;line-height:1.7">${i + 1}. ${x.ok === true ? '<span style="color:var(--bull)">✓</span>' : x.ok === false ? '<span style="color:var(--bear)">✗</span>' : '–'} ${x.name}　${x.msg}${x.ms ? `（${x.ms} ms）` : ''}</div>`).join('')}</div>`).join('');
  return head + chips + rows;
}
function renderSourceAudit() {
  const el = document.getElementById('data-src-body');
  if (el) el.innerHTML = `${(() => { try { return dataFreshnessHTML(); } catch { return ''; } })()}<div style="height:8px"></div>${sourceAuditHTML(false)}`;
  const el2 = document.getElementById('src-audit-body');
  if (el2) el2.innerHTML = sourceAuditHTML(true);
}
async function runSourceAuditUI() {
  const el = document.getElementById('src-audit-body');
  if (el) el.innerHTML = '<div class="adv-loading">逐一實測各資料來源（約 30~60 秒）...</div>';
  const a = await runSourceAudit((cat, row) => { if (el) el.innerHTML = `<div class="adv-loading">測試中：${cat} → ${row.name}（${row.ok === true ? '✓' : row.ok === false ? '✗' : '–'}）</div>`; });
  renderSourceAudit();
  return a;
}

async function runDiagnostics() {
  const el = document.getElementById('diag-body');
  if (!el) return;
  const tests = [
    { name: '自家代理 (/api/proxy)', run: async () => {
        let res;
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 12000);
        try {
          // 以證交所網址測試代理本身是否健康；若用 Yahoo 會測到對方的限流而非代理狀態
          res = await fetch(`/api/proxy?url=${encodeURIComponent('https://www.twse.com.tw/rwd/zh/afterTrading/FMTQIK?date=' + new Date().toISOString().slice(0,7).replace('-','') + '01&response=json')}`,
            { signal: ctrl.signal });
        } catch { return { ok: false, msg: '連線失敗（本機 file:// 開啟時正常，須部署後測試）' }; }
        finally { clearTimeout(timer); }
        const txt = await res.text().catch(() => '');
        if (/^\s*<(!doctype|html)/i.test(txt))
          return { ok: false, msg: '回傳網頁而非資料 — vercel.json 的 rewrites 未排除 /api/' };
        if (!res.ok) return { ok: false, msg: `HTTP ${res.status}｜${txt.slice(0, 80)}` };
        try {
          const j = JSON.parse(txt);
          return j?.data?.length
            ? { ok: true, msg: `正常，代理可取得證交所資料（${j.data.length} 筆）` }
            : { ok: false, msg: `回應格式非預期：${txt.slice(0, 80)}` };
        } catch { return { ok: false, msg: `無法解析：${txt.slice(0, 80)}` }; }
      } },
    { name: '證交所當日行情 (STOCK_DAY_ALL)', run: async () => {
        const m = await fetchTWDayAll();
        return m && Object.keys(m).length ? { ok: true, msg: `${Object.keys(m).length} 檔當日行情` } : { ok: false, msg: '無資料（非交易日或來源異常）' };
      } },
    { name: '證交所估值 (BWIBBU_ALL)', run: async () => {
        const m = await fetchTWFundAll();
        return m && Object.keys(m).length ? { ok: true, msg: `${Object.keys(m).length} 檔本益比/殖利率` } : { ok: false, msg: '無資料' };
      } },
    { name: '三大法人 (T86)', run: async () => {
        const r = await fetchT86All();
        return r?.length ? { ok: true, msg: `${r.length} 檔法人買賣超` } : { ok: false, msg: '無資料（非交易日或來源異常）' };
      } },
    { name: '月營收 (t187ap05)', run: async () => {
        const m = await fetchRevenueAll();
        return m && Object.keys(m).length ? { ok: true, msg: `${Object.keys(m).length} 檔月營收` } : { ok: false, msg: '無資料' };
      } },
    { name: '季度財報 (t187ap06)', run: async () => {
        const m = await fetchFinancialsAll();
        return m && Object.keys(m).length ? { ok: true, msg: `${Object.keys(m).length} 檔綜合損益表` } : { ok: false, msg: '無資料（端點格式可能已變更）' };
      } },
    { name: '資產負債表 (t187ap07)', run: async () => {
        const m = await fetchBalanceSheetAll();
        return m && Object.keys(m).length ? { ok: true, msg: `${Object.keys(m).length} 檔財務體質` } : { ok: false, msg: '無資料' };
      } },
    { name: '大盤量能 (FMTQIK)', run: async () => {
        const r = await fetchMarketTurnover();
        const t = analyzeTurnover(r);
        return t ? { ok: true, msg: `${t.date} 成交 ${(t.amount/1e8).toFixed(0)} 億｜${t.verdict.split(' —')[0]}` } : { ok: false, msg: '無資料' };
      } },
    { name: '美股指數備援 Stooq（非必要）', run: async () => {
        const c = await fetchStooqCloses('^GSPC');
        return c?.length ? { ok: true, msg: `S&P500 ${c.length} 筆，最新 ${c[c.length-1]}` } : { ok: false, msg: '無回應（Yahoo 正常時不影響）' };
      } },
    { name: '注意/處置股警示 (announcement)', run: async () => {
        const m = await fetchMarketAlerts();
        if (m == null) return { ok: false, msg: '無回應' };
        const n = Object.keys(m).length;
        return { ok: true, msg: n ? `目前 ${n} 檔列警示` : '目前無處置/注意股（正常）' };
      } },
    { name: '融資融券 O.I (MI_MARGN)', run: async () => {
        const m = await fetchMarginAll();
        return m && Object.keys(m).length ? { ok: true, msg: `${Object.keys(m).length} 檔融資融券` } : { ok: false, msg: '無資料' };
      } },
    { name: 'Yahoo 個股 K 線（非必要）', run: async () => {
        const b = await fetchYahooOHLCV('2330.TW', '1d', '1mo');
        return b?.length ? { ok: true, msg: `${b.length} 根日 K，最新收盤 ${b[b.length-1].close}` }
                         : { ok: false, msg: 'Yahoo 無回應（將改用證交所備援）' };
      } },
    { name: '加權指數官方日線 (MI_5MINS_HIST)', run: async () => {
        const b = await fetchTWIIOHLC(2);
        return b?.length ? { ok: true, msg: `${b.length} 根，最新收盤 ${b[b.length-1].close}` } : { ok: false, msg: '無資料' };
      } },
    { name: '證交所日線備援 (STOCK_DAY)', run: async () => {
        const b = await fetchTWSEHistory('2330', 2);
        return b?.length ? { ok: true, msg: `${b.length} 根日 K，最新收盤 ${b[b.length-1].close}` }
                         : { ok: false, msg: '無資料' };
      } },
    { name: '集保股權分散 (TDCC 週報)', run: async () => {
        const m = await fetchTDCCAll(new Set(['2330', '2317', '2454'])).catch(() => null);
        if (!m || !Object.keys(m).length) return { ok: false, msg: '無回應或格式無法解析（端點/欄位可能已變更，大戶週度證據將略過）' };
        const t = m['2330'] || Object.values(m)[0];
        return { ok: true, msg: `${Object.keys(m).length} 檔｜資料日 ${t.d}｜千張大戶 ${t.big}%` +
          (t.mid != null ? `、400張以上 ${t.mid}%` : '（級距數非 15，400張級距略過）') +
          `｜級距 ${t.levels} 段` };
      } },
    { name: '除權除息計算結果 (TWT49U)', run: async () => {
        const list = await fetchExDividend();
        if (!list?.length) return { ok: false, msg: '無回應（除息還原將沿用缺口推算，仍可運作但精度較低）' };
        const last = list[list.length - 1];
        return { ok: true, msg: `累積 ${list.length} 筆除權息事件｜最近 ${last.date} ${last.id} 權息值 ${last.amt}` };
      } },
    { name: '外資持股比率 (MI_QFIIS)', run: async () => {
        const m = await fetchForeignHolding();
        if (!m) return { ok: false, msg: '無回應（籌碼分析將只有單日買賣超，無持股水位）' };
        const n = Object.keys(m).length;
        const t = m['2330'] || Object.values(m)[0];
        return { ok: true, msg: `${n} 檔｜範例持股比率 ${t.pct}%` };
      } },
    { name: '公司基本資料/產業別 (t187ap03_L)', run: async () => {
        const m = await fetchCompanyInfo();
        if (!m) return { ok: false, msg: '無回應（清單外標的將無產業別，族群排名僅涵蓋內建清單）' };
        const n = Object.keys(m).length;
        const withSec = Object.values(m).filter(x => x.sector).length;
        const sample = m['2330'] || Object.values(m)[0];
        return { ok: true, msg: `${n} 家公司｜${withSec} 家有產業別｜範例：${sample?.name || '--'} / ${sample?.sector || '--'}` };
      } },
    { name: '當日沖銷成交 (TWTB4U)', run: async () => {
        const m = await fetchDayTradeStats();
        if (!m) return { ok: false, msg: '無回應（當沖推薦將無官方成交佐證）' };
        const n = Object.keys(m).length;
        return { ok: true, msg: `${n} 檔有當沖成交紀錄${m['2330'] ? `｜台積電當沖 ${Math.round(m['2330'].vol / 1000).toLocaleString()} 張` : ''}` };
      } },
    { name: '三大法人備援 (OpenAPI T86)', run: async () => {
        const r = await fetchT86OpenAPI();
        if (!r?.length) return { ok: false, msg: '無回應（rwd 版失效時將無法人資料）' };
        const t = r.find(x => x.id === '2330') || r[0];
        return { ok: true, msg: `${r.length} 檔｜${t.name || t.id} 外資 ${t.foreign.toLocaleString()} 張` };
      } },
    { name: '除權息預告 (TWT48U)', run: async () => {
        const r = await fetchExDivCalendar();
        if (!Array.isArray(r)) return { ok: false, msg: '無回應' };
        return { ok: true, msg: r.length ? `${r.length} 檔未來除權息事件` : '目前無未來除權息預告（可能為淡季，正常）' };
      } },
    { name: '期交所 P/C 比 (PutCallRatio)', run: async () => {
        const r = await fetchTaifexPCR();
        return r?.ratio != null ? { ok: true, msg: `P/C ${r.ratio.toFixed(2)}（${r.date || '日期不明'}）` }
                                : { ok: false, msg: '無資料 — 期交所 OpenAPI 無回應或格式變更' };
      } },
    { name: '期交所外資台指期 (三大法人期貨)', run: async () => {
        const r = await fetchTaifexForeignTX();
        return r?.net != null ? { ok: true, msg: `外資淨${r.net >= 0 ? '多' : '空'} ${Math.abs(r.net).toLocaleString()} 口（${r.date || '日期不明'}）` }
                              : { ok: false, msg: '無資料 — 期交所 OpenAPI 無回應或格式變更' };
      } },
    { name: '財經新聞 (Google News RSS)', run: async () => {
        const r = await fetchNewsRSS('台股 股市', 5).catch(() => null);
        return r?.length ? { ok: true, msg: `${r.length} 則，最新：${r[0].headline.slice(0, 24)}…` } : { ok: false, msg: '無回應' };
      } },
    { name: 'Telegram 指令讀取狀態', run: async () => {
        const st = tgInboundStatus();
        if (!tgCreds().token || !tgCreds().chatId) return { ok: false, msg: '未填 Bot Token 或 Chat ID' };
        const n = await tgPollUpdates();
        return { ok: !st.error && !tgInboundStatus().error, msg: `${tgInboundStatusTxt()}（剛才立即讀取：${n} 則）` };
      } },
    { name: '即時報價來源總覽', run: async () => {
        const direct = localStorage.getItem('mis-direct');
        const at = +(localStorage.getItem('mis-direct-at') || 0);
        const parts = [`MIS 直連：${direct === 'yes' ? '可用（用你自己的 IP，不受共用限流）' : direct === 'no' ? `暫不可用（改走共用代理，${Math.max(0, Math.ceil((MIS_DIRECT_RETRY_MS - (Date.now() - at)) / 60000))} 分鐘後再試直連）` : '尚未偵測'}`];
        parts.push(`FinMind token：${finmindToken() ? '已設定' : '未設定'}`);
        parts.push(`Yahoo：${srcDead('yahoo') ? '限流中' : '可用'}`);
        return { ok: true, msg: parts.join('｜') };
      } },
    { name: 'FinMind 即時報價（需 token）', run: async () => {
        if (!finmindToken()) return { ok: false, msg: '未設定 token —— 這是唯一額度不與他人共用的來源，建議設定' };
        const m = await fetchFinMindQuotes(['2330'], 1);
        const q = m['2330'];
        return q ? { ok: true, msg: `台積電 ${q.price}｜${q.time || '--'}｜量 ${q.cumVol}` }
                 : { ok: false, msg: 'token 無效、額度用盡或今日尚無成交' };
      } },
    { name: 'MIS 原始回應（除錯用）', run: async () => {
        const url = 'https://mis.twse.com.tw/stock/api/getStockInfo.jsp'
          + `?ex_ch=${encodeURIComponent('tse_2330.tw')}&json=1&delay=0&_=${Date.now()}`;
        let via = '直連';
        let j = await misDirectFetch(url, 6000).catch(() => null);
        if (!j) { via = '代理'; j = await proxyFetch(url, 8000).catch(() => null); }
        if (!j) return { ok: false, msg: '直連與代理皆無回應 —— 代理本身或 MIS 端點不可達' };
        const n = j.msgArray?.length ?? 0;
        const m = j.msgArray?.[0];
        return { ok: n > 0, msg: `經${via}｜rtcode=${j.rtcode ?? '--'}｜rtmessage=${j.rtmessage ?? '--'}｜筆數 ${n}`
          + (m ? `｜成交 ${m.z ?? '-'} 開 ${m.o ?? '-'} 昨收 ${m.y ?? '-'} 漲停 ${m.u ?? '-'} 時間 ${m.t ?? '-'} 日期 ${m.d ?? '-'}`
               : '｜msgArray 為空（多半是 session 或來源限制）') };
      } },
    { name: '即時大盤指數 (MIS t00)', run: async () => {
        const idx = await fetchRealtimeIndex();
        const t = idx?.t00;
        return t?.price ? { ok: true, msg: `加權 ${t.price.toLocaleString()}（${t.chgPct >= 0 ? '+' : ''}${t.chgPct}%）｜${t.time || '--'}`
          + (idx.o00 ? `｜櫃買 ${idx.o00.price}` : '') }
          : { ok: false, msg: '無回應（大盤將沿用日線收盤值）' };
      } },
    { name: '即時報價 (MIS 批次)', run: async () => {
        const ids = allStocks.slice(0, 5).map(s => s.id);
        const m = await fetchRealtimeBatch(ids.length ? ids : ['2330', '2317']);
        const n = Object.keys(m).length;
        if (!n) return { ok: false, msg: '無回應 —— 盤中價格將退回日 K 快取（最舊可達 10 分鐘前）' };
        const one = Object.values(m)[0];
        const today = twClock().date;
        const qd = one.date ? `${one.date.slice(0,4)}-${one.date.slice(4,6)}-${one.date.slice(6,8)}` : '--';
        return { ok: true, msg: `${n} 檔｜${one.name || ''} ${one.price}｜報價時間 ${one.time || '--'}｜資料日 ${qd}` +
          (qd !== today ? '（非今日，休市或尚未開盤）' : '') };
      } },
    { name: '隔夜訊號 (台積電ADR/EWT)', run: async () => {
        const day = await fetchTWDayAll().catch(() => null);
        const o = await fetchOvernightSignals(day?.['2330']?.close ?? null);
        if (!o?.adr) return { ok: false, msg: 'ADR 無回應（Yahoo 與 Stooq 皆失敗，隔夜訊號將略過）' };
        return { ok: true, msg: `ADR ${o.adr.price}（${o.adr.chg1 >= 0 ? '+' : ''}${o.adr.chg1}%）` +
          (o.premium != null ? `｜溢價 ${o.premium >= 0 ? '+' : ''}${o.premium}%` : '｜溢價無法計算（缺匯率或 2330 收盤）') +
          (o.ewt ? `｜EWT ${o.ewt.chg1 >= 0 ? '+' : ''}${o.ewt.chg1}%` : '') };
      } },
    { name: '櫃買日線備援 (tradingStock)', run: async () => {
        // 5483 中美晶為上櫃指標股 — 此項失敗代表上櫃自選股在 Yahoo 限流時會掃不出來
        const b = await fetchTPExHistory('5483', 2);
        return b?.length ? { ok: true, msg: `${b.length} 根日 K，最新收盤 ${b[b.length-1].close}` }
                         : { ok: false, msg: '無資料（上櫃股將只剩 Yahoo 來源）' };
      } },
  ];
  // 先清除熔斷與記憶體快取，否則測到的是「先前失敗的紀錄」而非資料源真實狀態
  try {
    localStorage.removeItem('src-dead');
    localStorage.removeItem('proxy-fail');
    Object.keys(localStorage).filter(k => k.startsWith('cache:')).forEach(k => localStorage.removeItem(k));
  } catch {}
  resetSourceState();

  el.innerHTML = '<div style="margin:10px 0;padding:12px;background:rgba(255,255,255,0.02);border-radius:8px;font-size:0.82rem;color:var(--text3)">🩺 診斷中（已清除快取與熔斷狀態，測試真實連線）...</div>';
  const results = [];
  for (const t of tests) {
    let res;
    try { res = await t.run(); } catch (e) { res = { ok: false, msg: '例外：' + (e?.message || e) }; }
    results.push({ name: t.name, ...res });
    el.innerHTML = `<div style="margin:10px 0;padding:12px;background:rgba(255,255,255,0.02);border-radius:8px">
      ${results.map(r => `<div style="display:flex;align-items:center;gap:8px;padding:4px 0;font-size:0.82rem">
        <span>${r.ok ? '✅' : '❌'}</span>
        <span style="color:var(--text2);min-width:200px">${r.name}</span>
        <span style="color:${r.ok ? 'var(--bull)' : 'var(--bear)'}">${r.msg}</span>
      </div>`).join('')}
      ${results.length < tests.length ? '<div style="font-size:0.78rem;color:var(--text3);margin-top:6px">測試中...</div>' : ''}
    </div>`;
  }
  const okN = results.filter(r => r.ok).length;
  el.innerHTML += `<div style="font-size:0.82rem;color:${okN === tests.length ? 'var(--bull)' : okN >= 3 ? 'var(--yellow)' : 'var(--bear)'};padding:0 12px 12px">
    ${okN}/${tests.length} 項正常。${okN === tests.length ? '所有資料源運作正常。' : okN >= 3 ? '主要資料源正常，部分來源暫時異常（通常稍後自動恢復）。' : '多數資料源異常 — 請確認網路，或稍後再試（免費資料源偶有維護）。'}
  </div>`;
}


// ── 額外官方資料集：載入、顯示、（有限度地）代入分析 ──────────────────────
// 設計原則：全部抓進來並顯示，但只有意義明確的欄位進評分。
// 未列於 OAPI_SIGNALS 的欄位一律標為「僅供參考，未納入評分」——
// 對不確定含義的數字給權重，只會產生看似精密的錯誤結論。
const OAPI_SIGNALS = [
  { path: /TWT93U/, field: /借券賣出.*餘額|融券.*借券/, label: '借券賣出餘額',
    dir: (v, s) => { const vol = s.analysis?.volMA ? s.analysis.volMA / 1000 : 0;
      if (!vol) return 0; const r = v / 1000 / vol; return r >= 1 ? -1 : r <= 0.2 ? 0 : 0; },
    note: v => `借券賣出餘額 ${Math.round(v / 1000).toLocaleString()} 張（空方潛在賣壓）`, w: 0.6 },
  { path: /t187ap45_L/, field: /現金股利|股利.*合計/, label: '股利分派',
    dir: () => 0, note: v => `現金股利 ${v} 元（僅供參考，殖利率已由估值資料計入）`, w: 0 },
  // ── 自動納入資料集的規則（欄位含義明確者才計分，其餘註記）──
  { path: /./, field: /質押.*(比率|比例|成數|%)|設質.*(比率|比例)/, label: '董監質押比',
    dir: v => v >= 50 ? -1 : 0, w: 0.6,
    note: v => `董監質押比 ${v}%${v >= 50 ? ' — 大股東資金緊俏，股價下跌易引發斷頭賣壓' : '（可控範圍）'}` },
  { path: /./, field: /董監.*持股.*(比率|比例|%)|全體董監持股/, label: '董監持股比',
    dir: () => 0, w: 0, note: v => `董監持股比 ${v}%（僅供參考：高持股＝利益一致，低持股＝經營層與股東綁定弱）` },
  { path: /./, field: /已買回.*股數|買回股數|預定買回/, label: '庫藏股',
    dir: v => v > 0 ? 1 : 0, w: 0.4, note: v => `庫藏股執行中（已買回 ${Number(v).toLocaleString()} 股）— 公司認為價格偏低` },
  { path: /./, field: /^營業利益率|營業利益率\(%\)/, label: '營業利益率',
    dir: v => v < 0 ? -1 : v >= 15 ? 1 : 0, w: 0.5,
    note: v => `營業利益率 ${v}%${v < 0 ? '（本業虧損）' : v >= 15 ? '（本業獲利能力佳）' : ''}` },
  { path: /./, field: /^稅前純益率|稅前.*純益率/, label: '稅前純益率',
    dir: v => v < 0 ? -1 : 0, w: 0.4, note: v => `稅前純益率 ${v}%${v < 0 ? '（虧損）' : ''}` },
  { path: /./, field: /減資.*(比率|比例|%)|減資比/, label: '減資',
    dir: v => v > 0 ? -1 : 0, w: 0.5, note: v => `減資 ${v}% — 減資後籌碼縮減、每股淨值上升，但多屬彌補虧損，中期偏空看待` },
];

// ── 自動納入的證交所 OpenAPI 資料集（優先序）──────────────────────────────
// 使用者要「能加多少加多少」，但配額與穩定性有限，所以：
//   ・用目錄關鍵字自動找端點（端點名稱可能變動，靠 summary 比對最穩）
//   ・每日最多載入 OAPI_AUTO_BUDGET 個，逐一請求、間隔 400ms，不並發
//   ・失敗/404/空資料 → 標記 3 天不重試（不會反覆打壞掉的端點）
//   ・每個都有明確的評分或註記規則；含義不明的欄位只顯示不計分
const OAPI_AUTO = [
  { k: 'borrow',   why: '借券賣出餘額 — 空方潛在賣壓（籌碼）',        match: /借券.*餘額|借券賣出|TWT93U/ },
  { k: 'pledge',   why: '董監持股與質押 — 大股東資金與斷頭風險（籌碼）', match: /董監.*質押|質押.*董監|董監事.*持股/ },
  { k: 'treasury', why: '庫藏股買回 — 公司認為價格偏低（籌碼）',        match: /庫藏股/ },
  { k: 'margin',   why: '營益分析 — 本業獲利率變化（基本面）',          match: /營益分析|營業利益率/ },
  { k: 'top20',    why: '成交量前二十 — 市場焦點股（量能）',            match: /成交量前二十|成交量前20|前二十名/ },
  { k: 'capred',   why: '減資 — 籌碼縮減與虧損彌補（基本面）',          match: /減資/ },
  { k: 'dividend', why: '股利分派 — 殖利率背景（基本面，註記）',        match: /股利分派|t187ap45/ },
  { k: 'oddlot',   why: '盤後零股 — 散戶參與度（量能，註記）',           match: /零股/ },
];
const OAPI_AUTO_BUDGET = 8;
let _oapiAutoStatus = [];   // 供目錄頁顯示每項的實際狀態

function oapiAutoDead() { try { return JSON.parse(localStorage.getItem('oapi-auto-dead') || '{}'); } catch { return {}; } }
function oapiMarkDead(path) {
  const d = oapiAutoDead(); d[path] = twClock().date;
  try { localStorage.setItem('oapi-auto-dead', JSON.stringify(d)); } catch {}
}
function oapiIsDead(path) {
  const at = oapiAutoDead()[path]; if (!at) return false;
  const days = Math.round((new Date(twClock().date + 'T00:00:00Z') - new Date(at + 'T00:00:00Z')) / 86400000);
  return days < 3;
}
// 從目錄挑出每個優先項對應的端點（找不到就誠實標示）
function pickAutoDatasets(catalog) {
  const used = new Set();
  const out = [];
  for (const a of OAPI_AUTO) {
    const hit = (catalog || []).find(c => !used.has(c.path) &&
      (a.match.test(c.path || '') || a.match.test(c.summary || '')));
    if (hit) { used.add(hit.path); out.push({ ...a, path: hit.path, summary: hit.summary }); }
    else out.push({ ...a, path: null });
  }
  return out;
}
async function loadAutoDatasets() {
  let catalog = null;
  try { catalog = await fetchTWSESwagger(); } catch {}
  if (!catalog?.length) { _oapiAutoStatus = OAPI_AUTO.map(a => ({ ...a, path: null, status: '目錄未取得' })); return; }
  const picks = pickAutoDatasets(catalog);
  const enabled = new Set(getEnabledDatasets());
  let loaded = 0;
  const status = [];
  for (const a of picks) {
    if (!a.path) { status.push({ ...a, status: '目錄中找不到對應端點' }); continue; }
    if (enabled.has(a.path)) { status.push({ ...a, status: '已由使用者手動啟用' }); continue; }
    if (oapiIsDead(a.path)) { status.push({ ...a, status: '近 3 日無資料，暫停重試' }); continue; }
    if (loaded >= OAPI_AUTO_BUDGET) { status.push({ ...a, status: '超出每日預算，未載入' }); continue; }
    let d = null;
    try { d = await fetchOpenApiDataset(a.path); } catch {}
    loaded++;
    if (!d) { oapiMarkDead(a.path); status.push({ ...a, status: '無回應/無資料（3 日內不重試）' }); }
    else if (!d.perStock) status.push({ ...a, status: `非個股層級（${d.n} 筆，僅目錄顯示）` });
    else {
      let hit = 0;
      for (const s of allStocks) { const row = d.map[s.id]; if (row) { s._oapi = s._oapi || {}; s._oapi[a.path] = row; hit++; } }
      status.push({ ...a, status: `已納入分析（掃描池命中 ${hit} 檔）` });
    }
    await new Promise(r => setTimeout(r, 400));   // 不並發、不轟炸
  }
  _oapiAutoStatus = status;
}
function autoDatasetStatusHTML() {
  if (!_oapiAutoStatus.length) return '';
  return `<div style="margin-bottom:12px;padding:9px 12px;border-radius:8px;background:rgba(0,212,255,0.05);border-left:3px solid var(--blue)">
    <div style="font-size:0.76rem;font-weight:700;color:var(--blue)">🤖 自動納入（依重要性排序，每日最多 ${OAPI_AUTO_BUDGET} 個，失敗即跳過）</div>
    <div style="font-size:0.72rem;color:var(--text2);line-height:1.8;margin-top:4px">
      ${_oapiAutoStatus.map((a, i) => `${i + 1}. ${a.why}<br><span style="color:${/已納入/.test(a.status) ? 'var(--bull)' : 'var(--text3)'};font-size:0.68rem">　${a.path || '—'}｜${a.status}</span>`).join('<br>')}
    </div></div>`;
}

function oapiFieldSignal(path, key, val, s) {
  const num = parseFloat(String(val ?? '').replace(/,/g, ''));
  if (!isFinite(num)) return null;
  for (const sig of OAPI_SIGNALS) {
    if (!sig.path.test(path) || !sig.field.test(key)) continue;
    return { label: sig.label, dir: sig.dir(num, s), w: sig.w, txt: sig.note(num) };
  }
  return null;
}

// 掃描時載入所有已啟用的資料集，索引到個股上
async function loadEnabledDatasets() {
  const paths = getEnabledDatasets();
  if (!paths.length) return;
  const results = await Promise.all(paths.map(p =>
    fetchOpenApiDataset(p).then(d => ({ p, d })).catch(() => ({ p, d: null }))));
  for (const s of allStocks) s._oapi = s._oapi || {};   // 不整批清空：FinMind 與自動納入的資料共用此物件
  for (const { p, d } of results) {
    if (!d?.perStock || !d.map) continue;
    for (const s of allStocks) { const row = d.map[s.id]; if (row) s._oapi[p] = row; }
  }
}

// 個股頁：完整呈現所有額外官方資料（每個欄位都列出，不做取捨）
function renderExtraData(s) {
  const el = document.getElementById('extra-data-body');
  if (!el) return;
  const sets = s?._oapi ? Object.entries(s._oapi) : [];
  if (!sets.length) {
    el.innerHTML = '<p style="font-size:0.8rem;color:var(--text3)">此股尚無額外官方資料。系統每輪掃描會自動載入優先序清單（借券／董監質押／庫藏股／營益分析／成交量前二十／減資／股利／零股）中有此股資料的端點；也可到「設定 → 證交所 OpenAPI 目錄」手動加入其他端點。</p>';
    return;
  }
  el.innerHTML = sets.map(([path, row]) => {
    const rows = Object.entries(row)
      .filter(([k]) => !/公司代號|證券代號|股票代號|Code$/i.test(k))
      .map(([k, v]) => {
        const sig = oapiFieldSignal(path, k, v, s);
        const scored = sig && sig.w > 0 && sig.dir !== 0;
        return `<div style="display:flex;gap:8px;padding:3px 0;border-bottom:1px solid var(--border);font-size:0.75rem">
          <span style="color:var(--text3);min-width:44%">${k}</span>
          <span style="font-family:var(--mono);color:var(--text1)">${v ?? '--'}</span>
          ${scored ? `<span style="margin-left:auto;font-size:0.64rem;color:${sig.dir > 0 ? 'var(--bull)' : 'var(--bear)'}">已納入評分</span>`
                   : `<span style="margin-left:auto;font-size:0.64rem;color:var(--text3)">僅供參考</span>`}
        </div>`;
      }).join('');
    return `<div style="margin-bottom:12px">
      <div style="font-size:0.76rem;font-weight:700;color:var(--text2);margin-bottom:4px">${path}</div>
      ${rows || '<span style="font-size:0.75rem;color:var(--text3)">此資料集無其他欄位</span>'}
    </div>`;
  }).join('') +
  '<div style="font-size:0.66rem;color:var(--text3);margin-top:6px">標示「僅供參考」者未進評分 —— 欄位含義與合理區間未經驗證，強行加權只會產生看似精密的錯誤結論。</div>';
}

// 目錄頁的啟用/停用切換
function toggleDataset(path) {
  const list = getEnabledDatasets();
  const i = list.indexOf(path);
  if (i >= 0) { list.splice(i, 1); showToast(`已移除 ${path}`, 'info'); }
  else {
    if (list.length >= 12) { showToast('最多同時啟用 12 個資料集（避免請求量與儲存空間爆量）', 'error'); return; }
    list.push(path); showToast(`已加入 ${path} — 下輪掃描開始帶入`, 'success');
  }
  setEnabledDatasets(list);
  renderApiCatalog();
}

// ── FinMind 資料目錄：驗證 token、探測每個資料集、選擇納入 ──────────────────
async function renderFinmindCatalog() {
  const el = document.getElementById('finmind-catalog-body');
  if (!el) return;
  if (!finmindToken()) {
    el.innerHTML = '<div style="padding:10px 12px;font-size:0.8rem;color:var(--yellow)">尚未設定 token —— 請先在上方欄位貼上，再按此按鈕。</div>';
    return;
  }
  el.innerHTML = '<div class="adv-loading">檢查 token 與額度中...</div>';
  const info = await finmindUserInfo();
  if (!info.ok) {
    el.innerHTML = `<div style="padding:10px 12px;border-radius:8px;background:rgba(239,68,68,0.08);border-left:3px solid var(--bear);font-size:0.8rem">
      <b>token 檢查未通過：${info.reason}</b><br>
      <span style="color:var(--text3);font-size:0.74rem">常見原因：token 貼錯或含空白、尚未至 finmindtrade.com 完成註冊、或該網域被你的網路環境阻擋。</span></div>`;
    return;
  }

  el.innerHTML = `<div style="padding:10px 12px;border-radius:8px;background:rgba(34,197,94,0.08);border-left:3px solid var(--bull);font-size:0.8rem;margin-bottom:10px">
      ✅ token 有效${info.level != null ? `｜方案 ${info.level}` : ''}${info.limit != null ? `｜額度 ${info.used ?? '?'} / ${info.limit}` : ''}
    </div><div class="adv-loading">逐一探測資料集（共 ${FINMIND_DATASETS.length} 項）...</div>`;

  const enabled = new Set(getFinmindEnabled());
  const results = [];
  for (const d of FINMIND_DATASETS) {
    const r = await finmindProbe(d.id, d.perStock ? '2330' : '');
    results.push({ ...d, ...r });
    const prog = el.querySelector?.('.adv-loading');   // 使用者切換頁面時元素可能已不存在
    if (prog) prog.textContent = `逐一探測資料集... ${results.length}/${FINMIND_DATASETS.length}`;
  }
  const okN = results.filter(r => r.ok).length;

  el.innerHTML = `<div style="padding:10px 12px;border-radius:8px;background:rgba(34,197,94,0.08);border-left:3px solid var(--bull);font-size:0.8rem;margin-bottom:10px">
      ✅ token 有效${info.level != null ? `｜方案 ${info.level}` : ''}${info.limit != null ? `｜額度 ${info.used ?? '?'} / ${info.limit}` : ''}
      ｜可用資料集 <b>${okN}/${results.length}</b>
    </div>
    ${results.map(r => `
      <div style="padding:7px 10px;border-bottom:1px solid var(--border);display:flex;gap:8px;align-items:flex-start;font-size:0.76rem">
        <span>${r.ok ? '✅' : '❌'}</span>
        <div style="flex:1;min-width:0">
          <span style="font-weight:600">${r.label}</span>
          <span style="font-family:var(--mono);color:var(--text3);font-size:0.7rem"> ${r.id}</span>
          <br><span style="color:${r.ok ? 'var(--text3)' : 'var(--bear)'};font-size:0.72rem">${r.msg}</span>
          ${r.ok && r.fields ? `<br><span style="color:var(--text3);font-size:0.66rem">欄位：${r.fields.slice(0, 8).join('、')}${r.fields.length > 8 ? '…' : ''}</span>` : ''}
        </div>
        ${r.ok && r.perStock ? `<button class="btn-ghost" style="padding:2px 10px;font-size:0.66rem;white-space:nowrap;${enabled.has(r.id) ? 'color:var(--bull);border-color:var(--bull)' : ''}"
          onclick="toggleFinmindDataset('${r.id}')">${enabled.has(r.id) ? '✓ 已納入' : '＋ 納入'}</button>` : ''}
      </div>`).join('')}
    <div style="font-size:0.68rem;color:var(--text3);margin-top:8px">
      納入的資料集會在下輪掃描為重點標的抓取並顯示於個股頁「額外官方資料」。
      每個資料集每檔各一個請求，故最多同時啟用 8 個、每輪取前 10 檔。
    </div>`;
}

function toggleFinmindDataset(id) {
  const list = getFinmindEnabled();
  const i = list.indexOf(id);
  if (i >= 0) { list.splice(i, 1); showToast(`已移除 ${id}`, 'info'); }
  else {
    if (list.length >= 8) { showToast('最多同時啟用 8 個 FinMind 資料集（每檔各一請求，避免額度用盡）', 'error'); return; }
    list.push(id); showToast(`已加入 ${id} — 下輪掃描開始帶入`, 'success');
  }
  setFinmindEnabled(list);
  renderFinmindCatalog();
}

// ── 證交所 OpenAPI 目錄 ─────────────────────────────────────────────────────
// 讀官方 swagger.json：驗證我們用的端點是否還在（官方改版會靜默失效），
// 並列出所有可用但尚未接的資料，讓「還能拿什麼」變成可自助查詢，而非我猜。
async function renderApiCatalog() {
  const el = document.getElementById('api-catalog-body');
  if (!el) return;
  el.innerHTML = '<div class="adv-loading">讀取 openapi.twse.com.tw/v1/swagger.json ...</div>';
  const list = await fetchTWSESwagger().catch(() => null);
  if (!list?.length) {
    el.innerHTML = '<div style="padding:10px 12px;font-size:0.8rem;color:var(--bear)">無法讀取 swagger.json — '
      + '可能是代理無回應或官方端點異動。目前使用中的端點仍會照常運作（各自有備援與舊資料保護）。</div>';
    return;
  }
  const used = new Set(USED_OPENAPI);
  const enabled = new Set(getEnabledDatasets());
  const inSpec = new Set(list.map(x => x.path));
  const missing = USED_OPENAPI.filter(p => !inSpec.has(p));
  const unused = list.filter(x => !used.has(x.path));

  // 依 tag 分組（沒有 tag 就用路徑第二段）
  const groups = {};
  for (const x of unused) {
    const g = x.tags?.[0] || x.path.split('/')[2] || '其他';
    (groups[g] = groups[g] || []).push(x);
  }
  const order = Object.entries(groups).sort((a, b) => b[1].length - a[1].length);

  el.innerHTML = autoDatasetStatusHTML() + `
    <div style="padding:10px 12px;border-radius:8px;background:rgba(255,255,255,0.03);margin-bottom:10px;font-size:0.82rem">
      官方目錄共 <b>${list.length}</b> 個端點｜內建已使用 <b>${USED_OPENAPI.length}</b> 個｜額外啟用 <b>${enabled.size}</b> 個｜尚未使用 <b>${unused.length}</b> 個
      <br><span style="font-size:0.72rem;color:var(--text3)">按「＋ 納入」即會在下輪掃描抓取並顯示於個股頁；意義明確的欄位會進評分，其餘標為僅供參考</span>
    </div>
    ${missing.length
      ? `<div style="padding:10px 12px;border-radius:8px;background:rgba(239,68,68,0.08);border-left:3px solid var(--bear);margin-bottom:10px;font-size:0.8rem">
          ⚠ 使用中但目錄查無的端點（官方可能已改版，這些資料會靜默失效）：<br>
          <span style="font-family:var(--mono);font-size:0.74rem">${missing.join('<br>')}</span>
        </div>`
      : `<div style="padding:8px 12px;border-radius:8px;background:rgba(34,197,94,0.08);border-left:3px solid var(--bull);margin-bottom:10px;font-size:0.8rem">
          ✅ 使用中的 ${USED_OPENAPI.length} 個端點皆存在於官方目錄</div>`}
    <input type="text" id="api-catalog-filter" placeholder="篩選端點或說明關鍵字…"
      style="width:100%;padding:8px 12px;background:rgba(255,255,255,0.04);border:1px solid var(--border);border-radius:8px;color:var(--text1);font-size:0.82rem;margin-bottom:10px"
      oninput="filterApiCatalog(this.value)" />
    <div id="api-catalog-list">
      ${order.map(([g, items]) => `
        <div class="api-group" style="margin-bottom:10px">
          <div style="font-size:0.78rem;font-weight:700;color:var(--text2);margin-bottom:4px">${g}（${items.length}）</div>
          ${items.map(x => `
            <div class="api-item" data-k="${(x.path + ' ' + (x.summary || '')).toLowerCase()}"
                 style="padding:5px 10px;border-bottom:1px solid var(--border);font-size:0.76rem;display:flex;gap:8px;align-items:flex-start">
              <div style="flex:1;min-width:0">
                <span style="font-family:var(--mono);color:var(--blue)">${x.path}</span>
                ${x.summary ? `<br><span style="color:var(--text3)">${x.summary}</span>` : ''}
              </div>
              <button class="btn-ghost" style="padding:2px 10px;font-size:0.66rem;white-space:nowrap;${enabled.has(x.path) ? 'color:var(--bull);border-color:var(--bull)' : ''}"
                onclick="toggleDataset('${x.path}')">${enabled.has(x.path) ? '✓ 已納入' : '＋ 納入'}</button>
            </div>`).join('')}
        </div>`).join('')}
    </div>
    <div style="font-size:0.7rem;color:var(--text3);margin-top:8px">
      這份目錄全為盤後開放資料 —— 沒有即時報價與五檔掛單（那只有 MIS 有）。
      看到想接的資料，把端點路徑給我即可。
    </div>`;
}

function filterApiCatalog(q) {
  const k = String(q || '').trim().toLowerCase();
  document.querySelectorAll('#api-catalog-list .api-item').forEach(el => {
    el.style.display = !k || el.dataset.k.includes(k) ? '' : 'none';
  });
  document.querySelectorAll('#api-catalog-list .api-group').forEach(g => {
    const any = [...g.querySelectorAll('.api-item')].some(i => i.style.display !== 'none');
    g.style.display = any ? '' : 'none';
  });
}

// ── Custom Stock List ──────────────────────────────────────────────────────

function getStockList() {
  const saved = localStorage.getItem('custom-stocks');
  if (saved) {
    try { return JSON.parse(saved); } catch {}
  }
  return DEFAULT_STOCKS;
}

function addCustomStock() {
  const input = document.getElementById('add-stock-input');
  const id = input.value.trim().toUpperCase();
  if (!id) return;
  if (!/^\d{4,6}[A-Z]?$/.test(id)) { showToast('請輸入股票代號（4~6 位數字，例如 2330）', 'error'); return; }
  const list = getStockList();
  if (list.find(s => s.id === id)) { showToast('股票已在清單中', 'info'); input.value = ''; return; }
  list.push({ id, name: id, sector: '自訂' });
  localStorage.setItem('custom-stocks', JSON.stringify(list));
  renderCustomStocksList();
  input.value = '';
  showToast(`已新增 ${id}`, 'success');
}

function removeCustomStock(id) {
  const list = getStockList().filter(s => s.id !== id);
  localStorage.setItem('custom-stocks', JSON.stringify(list));
  renderCustomStocksList();
}

function resetCustomStocks() {
  localStorage.removeItem('custom-stocks');
  renderCustomStocksList();
  showToast('已重置為預設清單', 'success');
}

function clearAllStocks() {
  localStorage.setItem('custom-stocks', JSON.stringify([]));
  renderCustomStocksList();
}

function renderCustomStocksList() {
  const list = getStockList();
  const el = document.getElementById('custom-stocks-list');
  const cnt = document.getElementById('stocks-count');
  if (!el) return;
  el.innerHTML = list.map(s => `
    <div class="pair-tag">
      ${s.id} ${s.name !== s.id ? '·'+s.name : ''}
      <button onclick="removeCustomStock('${s.id}')" title="移除">×</button>
    </div>`).join('');
  if (cnt) cnt.textContent = `共 ${list.length} 檔`;
}

// ── AI 訊號自動紙上追蹤 ─────────────────────────────────────────────────────
// 每個推薦交易自動建檔追蹤到停損/停利，不用手動操作 —
// 讓系統累積「自己的訊號實際表現」與止損原因，回饋教訓學習。
// ── 當日訊號流水帳 ─────────────────────────────────────────────────────────
// 目的：系統每天到底叫了什麼、幾點叫的，事後要能一條一條對。
// 沒有這份紀錄，訊號散在 Telegram、推薦頁、大戶偵測各處，回頭檢討時無從還原。
const SIGLOG_KINDS = {
  entry:    { icon: '🎯', label: '進場訊號', color: 'var(--bull)' },
  exit:     { icon: '🚪', label: '出場訊號', color: 'var(--bear)' },
  whale:    { icon: '🐋', label: '大戶動向', color: 'var(--blue)' },
  flip:     { icon: '🔄', label: '研判翻轉', color: 'var(--yellow)' },
  brief:    { icon: '📰', label: '定時簡報', color: 'var(--text2)' },
  alert:    { icon: '⚠️', label: '風險警示', color: 'var(--bear)' },
  telegram: { icon: '✉️', label: 'Telegram', color: 'var(--text2)' },
};

function getSignalLog() {
  try { return JSON.parse(localStorage.getItem('signal-log') || '[]'); } catch { return []; }
}
function saveSignalLog(list) {
  try { localStorage.setItem('signal-log', JSON.stringify(list.slice(-400))); } catch {}
}

// dedupKey 相同者當天只記一次（避免每 15 秒即時刷新重覆寫入同一則訊號）
function logSignal(kind, title, detail = '', opts = {}) {
  const t = twClock();
  const time = `${String(t.hour).padStart(2, '0')}:${String(t.minute).padStart(2, '0')}`;
  const key = opts.dedupKey ? `${t.date}|${kind}|${opts.dedupKey}` : null;
  const list = getSignalLog();
  if (key && list.some(x => x.key === key)) return false;
  list.push({ date: t.date, time, kind, title, detail, key,
              id: opts.id || null, dir: opts.dir ?? 0 });
  saveSignalLog(list);
  if (document.getElementById('signal-log-body')) renderSignalLog();
  return true;
}

function todaySignalLog() {
  const d = twClock().date;
  return getSignalLog().filter(x => x.date === d);
}

function clearSignalLog() {
  const d = twClock().date;
  saveSignalLog(getSignalLog().filter(x => x.date !== d));
  renderSignalLog();
  showToast('已清空今日訊號流水帳', 'success');
}

function renderSignalLog() {
  const el = document.getElementById('signal-log-body');
  if (!el) return;
  const rows = todaySignalLog();
  if (!rows.length) {
    // 沒有紀錄要說清楚是「今天還沒發訊號」，不是「功能壞了」
    el.innerHTML = '<div style="font-size:0.78rem;color:var(--text3)">今日尚無訊號紀錄 — 系統只在偵測到符合條件的事件時才寫入，空白代表今天還沒有訊號。</div>';
    return;
  }
  const cnt = {};
  for (const r of rows) cnt[r.kind] = (cnt[r.kind] || 0) + 1;
  const chips = Object.entries(cnt).map(([k, n]) => {
    const m = SIGLOG_KINDS[k] || { icon: '•', label: k, color: 'var(--text2)' };
    return `<span style="display:inline-block;margin:0 6px 4px 0;padding:2px 9px;border-radius:9px;font-size:0.7rem;background:${m.color}1a;color:${m.color}">${m.icon} ${m.label} ${n}</span>`;
  }).join('');

  el.innerHTML = `
    <div style="margin-bottom:8px">${chips}</div>
    <div style="max-height:320px;overflow-y:auto">
      ${rows.slice().reverse().map(r => {
        const m = SIGLOG_KINDS[r.kind] || { icon: '•', color: 'var(--text2)' };
        const c = r.dir > 0 ? 'var(--bull)' : r.dir < 0 ? 'var(--bear)' : m.color;
        return `<div style="display:flex;gap:9px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,0.05)">
          <span style="font-family:var(--mono);font-size:0.72rem;color:var(--text3);flex:0 0 38px">${r.time}</span>
          <span style="flex:0 0 18px">${m.icon}</span>
          <div style="flex:1;min-width:0">
            <div style="font-size:0.79rem;color:${c};font-weight:600">${r.title}</div>
            ${r.detail ? `<div style="font-size:0.72rem;color:var(--text3);line-height:1.55">${r.detail}</div>` : ''}
          </div>
          ${r.id ? `<button class="btn-ghost" style="padding:1px 8px;font-size:0.68rem;align-self:center" onclick="openStock('${r.id}')">查看</button>` : ''}
        </div>`;
      }).join('')}
    </div>`;
}

function getSigList(key) { try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; } }
function saveSigList(key, list) { localStorage.setItem(key, JSON.stringify(list.slice(-300))); }
function getAiSignals() { return getSigList('ai-signals'); }
function saveAiSignals(list) { saveSigList('ai-signals', list); }
// B 級對照組（60~75 分）：用與 A 級完全相同的成交模擬，但另存 ai-signals-b，
// 不進勝率、KPI、斷路器、學習加嚴 —— 只用來回答「A 級門檻 75 分這條線畫得對不對」
function getAiSignalsB() { return getSigList('ai-signals-b'); }
function recordAiSignalsB() {
  let picks = []; try { picks = computeEntrySignals({ includeWatch: true }).filter(pk => pk.q?.grade === 'B'); } catch {}
  if (!picks.length) return 0;
  const list = getAiSignalsB(); const today = twClock().date;
  let added = 0;
  for (const { s, p, q } of picks) {
    if (!p?.ok) continue;
    if (list.some(x => x.id === s.id && (x.status === 'open' || x.status === 'pending' || x.date === today))) continue;
    list.push({ id: s.id, name: s.name, date: today, entry: p.lo, hi: p.hi, stop: p.stop, t1: p.t1, holdOn: !!p.holdOn,
                status: 'pending', simVer: 98, cohort: 'B',
                ctx: { qScore: q?.score ?? null, regime: outlookData.regime?.kind ?? null, strategy: p.mode || 'breakout',
                       atrPct: p.atr && p.lo ? +(p.atr / p.lo * 100).toFixed(2) : null } });
    added++;
  }
  if (added) saveSigList('ai-signals-b', list);
  return added;
}
// A 級門檻階梯：依品質分區間看實際成交結果（A 實單＋B 對照組）
function qualityLadder() {
  const done = [...getAiSignals(), ...getAiSignalsB()].filter(t => ['win', 'loss'].includes(t.status) && t.ctx?.qScore != null);
  const bands = [[60, 70], [70, 75], [75, 80], [80, 101]];
  return bands.map(([lo, hi]) => {
    const arr = done.filter(t => t.ctx.qScore >= lo && t.ctx.qScore < hi);
    const net = arr.map(t => t.netPct ?? t.retPct ?? 0);
    return { label: hi > 100 ? `${lo}+` : `${lo}~${hi}`, n: arr.length, win: arr.length ? Math.round(arr.filter(t => t.status === 'win').length / arr.length * 100) : null,
             avg: arr.length ? +(net.reduce((a, v) => a + v, 0) / arr.length).toFixed(2) : null };
  });
}

function recordAiSignals() {
  const picks = computeEntrySignals();
  if (!picks.length) return;
  const list = getAiSignals();
  const today = twClock().date;   // 台北交易日（UTC 日期在台北 00:00~08:00 會是前一天）
  let added = 0;
  for (const { s, m, p, q, pillars } of picks) {
    // 同檔已有追蹤中訊號、或今天已建檔 → 不重複
    if (list.some(x => x.id === s.id && (x.status === 'open' || x.status === 'pending' || x.date === today))) continue;
    list.push({
      id: s.id, name: s.name, date: today,
      entry: p.lo, hi: p.hi, stop: p.stop, t1: p.t1, holdOn: !!p.holdOn,
      // 真實成交模擬：訊號發出≠成交。先記「待成交」，價格實際進入進場區才成交；
      // 跳空開高買不到的單不能算贏 —— 否則所有學習都在灌水的記分板上進行
      status: 'pending', simVer: 98,
      ctx: {
        score: s.analysis.score, rsi: s.analysis.rsi != null ? +s.analysis.rsi.toFixed(1) : null,
        // v98 嚴謹化：週線方向／事件視窗／流動性（百萬）／ATR%（供移動停利模擬）／嚴格模式
        weekly: p.wk?.dir ?? null, evt: (p.evt || []).map(e => e.k),
        liqM: p.liq?.avgTurnover != null ? Math.round(p.liq.avgTurnover / 1e6) : null,
        atrPct: p.atr && p.lo ? +(p.atr / p.lo * 100).toFixed(2) : null,
        strict: !!_entryFunnel?.strict, qScore: q?.score ?? null,
        regime: outlookData.regime?.kind ?? null, strategy: p.mode || 'breakout',
        instDays: (() => { try { const st = instStreak(s.id); return st?.dir > 0 ? st.days : 0; } catch { return null; } })(),
        whale: !!whaleFor(s.id), buzz: !!(pillars || []).includes('buzz'), fundOk: !!(pillars || []).includes('fund'),
        fresh: q?.prof?.fresh ?? null, gapFreq: q?.prof?.gapFreq ?? null, secRS: q?.prof?.secRS ?? null, reach: q?.reach ?? null,
        agr: +m.agr.toFixed(2), pctile: s.analysis.pctile?.zone ?? null,
        mktNorm: Math.round(outlookData.norm ?? 0),
        sector: getStockList().find(x => x.id === s.id)?.sector ?? null,
        // 進場條件學習用：ADX/乖離/趨勢階段/成熟度 — 讓實績回饋能評估「進場邏輯」本身
        adx: s.analysis.adx != null ? +s.analysis.adx.toFixed(1) : null,
        ext20: s.analysis.ema20 ? +((s.analysis.price / s.analysis.ema20 - 1) * 100).toFixed(1) : null,
        trend: s.analysis.trend?.phase ?? null,
        maturity: s.analysis.trend?.maturity ?? null,
        revYoy: s.rev?.yoy ?? null,
        fams: famSnapshot(m),
        qf: (() => { try { const q0 = entryQuality(s, m, p); const o = {}; for (const x of q0.factors) o[x.k] = x.max ? +(x.pts / x.max).toFixed(2) : 0; return o; } catch { return null; } })(),
        brk: s.analysis.brk?.type ?? null,
      },
    });
    added++;
    logSignal('entry', `${s.name}（${s.id}）符合進場條件`,
      `建議區 ${p.lo}~${p.hi}｜停損 ${p.stop}｜${p.t1 ? `目標 ${p.t1}` : '無壓力續抱'}｜研判 ${m.stance}`,
      { id: s.id, dir: 1, dedupKey: s.id });
  }
  if (added) saveAiSignals(list);
}

// 用後續 K 棒結算追蹤中的訊號（保守規則：同日觸及停損與停利判停損）
// ── 波段訊號止損學習 ───────────────────────────────────────────────────────
// 先前只有當沖有「為什麼賠」的分類；波段/長期的 AI 訊號只記勝負與情境勝率。
// 使用者要的是：系統自己給的交易止損後，系統自己學 —— 不是靠使用者手動結案。
const SWING_LOSS_RULES = [
  { k: 'mkt-flip',     txt: '大盤同期轉弱 — 進場後大盤研判大幅下修，系統性回落壓過個股',
    hit: (t) => t.ctx?.mktNorm != null && (Math.round(outlookData.norm ?? 0) - t.ctx.mktNorm) <= -20 },
  { k: 'late-stage',   txt: '末升段進場 — 趨勢成熟度已達末段，追的是最後一波',
    hit: (t) => t.ctx?.maturity === 'late' },
  { k: 'high-pctile',  txt: '高位階追高 — 進場時價格位於長期高位階',
    hit: (t) => t.ctx?.pctile === 'high' },
  { k: 'overext',      txt: '乖離過大進場 — 距 EMA20 逾 5%，回檔空間本來就大',
    hit: (t) => t.ctx?.ext20 != null && t.ctx.ext20 >= 5 },
  { k: 'low-agr',      txt: '證據分歧仍進場 — 一致性低於 45%，多空證據互相打架',
    hit: (t) => t.ctx?.agr != null && t.ctx.agr < 0.45 },
  { k: 'event-gap',    txt: '事件跳空 — 進場時 5 天內有除息或財報截止，被事件缺口打到',
    hit: (t) => t.ctx?.evt?.length > 0 && /跳空/.test(t.exitReason || '') },
  { k: 'weekly-flat',  txt: '週線無趨勢 — 進場時週線中性盤整，日線訊號缺乏更大級別的支撐',
    hit: (t) => t.ctx?.weekly === 0 },
  { k: 'thin',         txt: '流動性偏薄 — 日均成交金額不足 1 億，停損滑價放大虧損',
    hit: (t) => t.ctx?.liqM != null && t.ctx.liqM < 100 },
  { k: 'gap-jump',     txt: '跳空跳過停損 — 常跳空的股票，停損以更差的開盤價成交',
    hit: (t) => t.ctx?.gapFreq != null && t.ctx.gapFreq >= 0.08 && /跳空/.test(t.exitReason || '') },
  { k: 'far-target',   txt: '目標偏遠到期 — 目標距離超過期望波幅兩倍，到期結算時仍未達',
    hit: (t) => t.ctx?.reach != null && t.ctx.reach > 2 && /到期/.test(t.exitReason || '') },
  { k: 'stale-break',  txt: '追已老化的突破 — 突破後超過 10 天才進場，動能早已消耗',
    hit: (t) => t.ctx?.fresh != null && t.ctx.fresh > 10 },
  { k: 'fund-turn',    txt: '營收轉差 — 持有期間月營收年增率明顯下修',
    hit: (t, s) => t.ctx?.revYoy != null && s?.rev?.yoy != null && (s.rev.yoy - t.ctx.revYoy) <= -15 },
  { k: 'gave-back',    txt: '賺過又變虧 — 曾達 +3% 以上未落袋，回吐後觸停損',
    hit: (t) => t.mfePct != null && t.mfePct >= 3 },
  { k: 'never-worked', txt: '進場後從未有利 — 最大有利波動不到 1%，進場點本身就錯',
    hit: (t) => t.mfePct != null && t.mfePct < 1 },
  { k: 'sector-out',   txt: '族群資金流出 — 結算時所屬族群處於流出狀態',
    hit: (t, s) => { try { return s?.sector && sectorStatsCached().find(g => g.sector === s.sector)?.rotation?.state === 'out'; } catch { return false; } } },
];
function classifySwingLoss(t, s) {
  for (const r of SWING_LOSS_RULES) {
    let hit = false;
    try { hit = r.hit(t, s); } catch {}
    if (hit) return { lossCause: r.k, lossCauseTxt: r.txt };
  }
  return { lossCause: 'other', lossCauseTxt: '無單一主因 — 屬正常機率內的虧損（任何策略都會有）' };
}
function aiLossLearnings() {
  const done = getAiSignals().filter(t => t.status !== 'open' && t.retPct != null).slice(-LEARN_WINDOW);   // 衰減窗
  const losses = done.filter(t => t.status === 'loss' && t.lossCause);
  if (losses.length < 3) return { n: losses.length, total: done.length, rules: [], insufficient: true };
  const by = {};
  for (const t of losses) (by[t.lossCause] = by[t.lossCause] || []).push(t);
  const fix = {
    'mkt-flip': '→ 已加嚴：大盤研判 ≤ -5 即停發新多單（原 -15）',
    'late-stage': '→ 已加嚴：末升段不再給進場訊號',
    'high-pctile': '→ 已加嚴：長期高位階不再給進場訊號',
    'overext': '→ 已加嚴：乖離 EMA20 逾 4% 不進場（原 5%）',
    'low-agr': '→ 已加嚴：證據一致性需 ≥55%',
    'never-worked': '→ 已加嚴：進場需帶量突破或吸籌確認',
    'gave-back': '→ 既有規則：+1R 減半並保本（賺過又變虧的解法已在實盤啟用）',
    'fund-turn': '→ 已加嚴：月營收年增 <0 不進場',
    'sector-out': '→ 已加嚴：族群資金流出中不進場',
    'event-gap': '→ 已加嚴：除息／財報截止 5 天內不進場',
    'weekly-flat': '→ 已加嚴：週線必須偏多才給進場訊號',
    'thin': '→ 已加嚴：日均成交金額需 ≥1 億',
    'gap-jump': '→ 已加嚴：跳空頻率 ≥8% 的股票不進場',
    'far-target': '→ 已加嚴：目標距離 >2× 期望波幅不進場',
    'stale-break': '→ 已加嚴：突破後超過 10 天不再追進',
  };
  const rules = Object.entries(by).map(([k, arr]) => ({
    k, n: arr.length, pct: Math.round(arr.length / losses.length * 100),
    txt: SWING_LOSS_RULES.find(r => r.k === k)?.txt || '其他', fix: fix[k] || '',
    active: learnState('swing', k).on, status: learnStatusTxt('swing', k),
  })).sort((a, b) => b.n - a.n);
  return { n: losses.length, total: done.length, rules, insufficient: false };
}
// 學到的門檻（同一原因重複 ≥2 次才視為模式）
function aiLearnedFilters() {
  const f = { headwind: -15, noLate: false, noHighPctile: false, maxExt: 5, minAgr: 0.4,
              needVolConfirm: false, minRevYoy: null, noSectorOut: false,
              noEventWindow: false, needWeeklyUp: false, minTurnover: null,
              maxGapFreq: null, maxReach: null, maxFresh: null, learned: [] };
  const L = aiLossLearnings();
  if (L.insufficient) return f;
  const settled = getAiSignals().filter(t => t.status !== 'open' && t.retPct != null);
  const win = settled.slice(-LEARN_WINDOW);
  const expNow = win.length ? win.reduce((a, b) => a + (b.retPct || 0), 0) / win.length : null;
  for (const r of L.rules) {
    if (!learnGate('swing', r.k, r.n, r.pct / 100, expNow, settled.length)) continue;
    if (r.k === 'mkt-flip') f.headwind = -5;
    if (r.k === 'late-stage') f.noLate = true;
    if (r.k === 'high-pctile') f.noHighPctile = true;
    if (r.k === 'overext') f.maxExt = 4;
    if (r.k === 'low-agr') f.minAgr = 0.55;
    if (r.k === 'never-worked') f.needVolConfirm = true;
    if (r.k === 'fund-turn') f.minRevYoy = 0;
    if (r.k === 'sector-out') f.noSectorOut = true;
    if (r.k === 'event-gap') f.noEventWindow = true;
    if (r.k === 'weekly-flat') f.needWeeklyUp = true;
    if (r.k === 'thin') f.minTurnover = 1e8;
    if (r.k === 'gap-jump') f.maxGapFreq = 0.08;
    if (r.k === 'far-target') f.maxReach = 2;
    if (r.k === 'stale-break') f.maxFresh = 10;
    f.learned.push(r.k);
  }
  return f;
}
function renderAiLossLearning() {
  const el = document.getElementById('ai-loss-learn-body');
  if (!el) return;
  const L = aiLossLearnings();
  if (L.insufficient) {
    el.innerHTML = `<div style="font-size:0.75rem;color:var(--text3)">已結算 ${L.total} 筆、止損 ${L.n} 筆 — 需累積 3 筆止損才開始歸納原因。系統只從「自己發出的訊號」學習，不需要使用者手動結案。</div>`;
    return;
  }
  el.innerHTML = `<div style="font-size:0.75rem;color:var(--text2);line-height:1.8">
    共 ${L.n} 筆止損（總結算 ${L.total} 筆）：<br>
    ${L.rules.map(r => `・<strong>${r.txt.split(' —')[0]}</strong>　${r.n} 次（${r.pct}%）${r.active ? `<span style="color:var(--bull)">${r.fix}</span>` : ''}<br><span style="font-size:0.7rem;color:var(--text3)">　${r.status}</span>`).join('<br>')}
  </div>`;
}

// ── 學習安全閥（三套學習共用）────────────────────────────────────────────
// 先前同一原因出現 2 次就永久加嚴，且沒有任何回退 —— 兩筆是雜訊不是模式，
// 棘輪只會越鎖越死。改為：
//   啟用：最近 40 筆窗口內，該原因 ≥5 次且占虧損 ≥30%
//   評估：啟用後再累積 20 筆結算，期望值沒改善 → 自動回退並冷卻 30 筆
// ── 學習日誌：系統每一次「改變自己」都留一筆，學習成長看得見、可稽核 ──────
// 記錄：規則加嚴／回退、策略冠軍切換、A 級門檻校準、調參採用、斷路器觸發與解除、實驗室結果更新
function learnLog(kind, txt, extra = null) {
  try {
    const log = JSON.parse(localStorage.getItem('learn-log') || '[]');
    const last = log[log.length - 1];
    if (last && last.kind === kind && last.txt === txt && last.date === twClock().date) return;   // 同日同事件不重複
    log.push({ t: new Date().toISOString(), date: twClock().date, kind, txt, ...(extra ? { extra } : {}) });
    localStorage.setItem('learn-log', JSON.stringify(log.slice(-200)));
  } catch {}
}
function getLearnLog() { try { return JSON.parse(localStorage.getItem('learn-log') || '[]'); } catch { return []; } }
const LEARN_KIND = { rule: '📏 規則', strategy: '🧭 策略', cut: '🎚 門檻', tune: '🎯 調參', breaker: '⛔ 斷路器', lab: '🧪 實驗室', model: '📐 模型' };
const LEARN_WINDOW = 40, LEARN_MIN_N = 5, LEARN_MIN_SHARE = 0.3, LEARN_EVAL_AFTER = 20, LEARN_COOLDOWN = 30;
function learnStateAll() { try { return JSON.parse(localStorage.getItem('learn-state') || '{}'); } catch { return {}; } }
function learnState(store, cause) { return learnStateAll()[`${store}:${cause}`] || { on: false }; }
function learnGate(store, cause, n, share, expNow, settledN) {
  const all = learnStateAll();
  const key = `${store}:${cause}`;
  const rec = all[key] || { on: false };
  const qualifies = n >= LEARN_MIN_N && share >= LEARN_MIN_SHARE;
  if (!rec.on) {
    if (rec.cooldownUntil != null && settledN < rec.cooldownUntil) { /* 冷卻中 */ }
    else if (qualifies) {
      rec.on = true; rec.at = twClock().date; rec.expAt = expNow; rec.settledAt = settledN; rec.reverted = false;
      learnLog('rule', `加嚴啟用：${store}／${cause}（最近 ${LEARN_WINDOW} 筆內 ${n} 次、占 ${(share * 100).toFixed(0)}%）`, { store, cause, n, share });
    }
  } else if (settledN - (rec.settledAt ?? settledN) >= LEARN_EVAL_AFTER && expNow != null && rec.expAt != null) {
    if (expNow <= rec.expAt) {        // 加嚴後期望值沒改善 → 回退
      rec.on = false; rec.reverted = true; rec.revertedAt = twClock().date; rec.cooldownUntil = settledN + LEARN_COOLDOWN;
      learnLog('rule', `加嚴回退：${store}／${cause}（啟用後 ${LEARN_EVAL_AFTER} 筆期望值 ${expNow?.toFixed?.(2)} 未優於 ${rec.expAt?.toFixed?.(2)}，冷卻 ${LEARN_COOLDOWN} 筆）`, { store, cause });
    } else { rec.expAt = expNow; rec.settledAt = settledN; }   // 有效 → 續用並重設基準
  }
  all[key] = rec;
  try { localStorage.setItem('learn-state', JSON.stringify(all)); } catch {}
  return !!rec.on;
}
function learnStatusTxt(store, cause) {
  const r = learnState(store, cause);
  if (r.on) return `已啟用（${r.at}），啟用後 20 筆結算若期望值未改善將自動回退`;
  if (r.reverted) return `已回退（${r.revertedAt}：加嚴後期望值未改善），冷卻中`;
  return '未達啟用門檻（需最近 40 筆內 ≥5 次且占虧損 ≥30%）';
}

// v98 模擬規則 —— 「模擬什麼就建議什麼」：記分板跑的規則必須與推薦卡上寫的紀律一模一樣，
// 否則期望值、MAE、半凱利全是另一套交易的統計。
//   成交：限價掛進場區 [entry, hi]；開盤在區內→開盤價；開盤高於區間但盤中回到區內→上緣；3 日未進區→未成交
//   失效：成交前開盤已在停損之下、或未成交日盤中跌破停損 → 設定失效不追（不是「更便宜」，是結構壞了）
//   成交當日跌破停損 → 記停損（真實會被掃出，不再假裝成交當天免疫）
//   +1R：減半落袋、停損上移至成本（同日先看停損再看 1R，保守）
//   固定目標：剩餘部位達目標一出場；續抱型：+1R 後以移動停利（收盤 −2ATR 與 EMA20 取高、只升不降）追蹤
//   到期：固定目標 20 日、續抱型 40 日；跳空一律以開盤價成交；報酬含息；淨報酬扣來回稅費
function updateAiSignals(key = 'ai-signals') {
  const list = getSigList(key);
  let changed = false;
  const cost = tradeCostPct('long');
  for (const t of list) {
    if (t.status !== 'open' && t.status !== 'pending') continue;
    const s = allStocks.find(x => x.id === t.id);
    if (!s?.ohlcv?.length) continue;
    const closes = s.ohlcv.map(b => b.close);
    // 除息還原：缺口累計 cum，停損/目標隨之平移，報酬含息 — 除息跳空不是虧損
    let cum = 0, seen = 0;
    const finish = (b, fill, reason) => {
      const restPct = (fill + cum - t.entry) / t.entry * 100;
      const ret = t.halfPct != null ? +((t.halfPct + restPct) / 2).toFixed(2) : +restPct.toFixed(2);
      const status = ret >= 0 ? 'win' : 'loss';
      Object.assign(t, { status, exitDate: b.time, exitPrice: +fill.toFixed(2), retPct: ret,
                         netPct: +(ret - cost).toFixed(2), exitReason: reason, bars: seen });
      if (status === 'loss') Object.assign(t, classifySwingLoss(t, s));   // 止損學習：這次為什麼賠
      t.famHits = famHits(t.ctx?.fams, status === 'win' ? 1 : -1);
      changed = true;
    };
    for (let i = 0; i < s.ohlcv.length; i++) {
      const b = s.ohlcv[i];
      if (!(b.time > t.date)) continue;
      const divToday = b.exDiv && i > 0 ? (b.divAmt != null ? b.divAmt : Math.max(0, s.ohlcv[i - 1].close - b.open)) : 0;
      if (t.status === 'pending') {
        const hi = t.hi ?? t.entry;
        if (b.open <= t.stop || (b.open > hi && b.low <= t.stop)) {
          Object.assign(t, { status: 'unfilled', exitReason: '成交前已跌破停損（進場設定失效，不追）', exitDate: b.time });
          changed = true; break;
        }
        if (b.open <= hi) { t.entry = +b.open.toFixed(2); t.status = 'open'; t.fillDate = b.time; changed = true; }
        else if (b.low <= hi) { t.entry = +hi.toFixed(2); t.status = 'open'; t.fillDate = b.time; changed = true; }
        else {
          t.waitBars = (t.waitBars || 0) + 1;
          if (t.waitBars >= 3) { t.status = 'unfilled'; t.exitReason = '3 日未進入進場區（跳空開高買不到）'; t.exitDate = b.time; changed = true; break; }
          continue;
        }
        cum += divToday;
        t.r = +(t.entry - t.stop).toFixed(2);   // 實際 1R 以成交價計
        seen = 1;
        if (b.low <= t.stop) { finish(b, t.stop, '成交當日即跌破停損'); break; }
        continue;
      }
      seen++;
      cum += divToday;
      const t1Adj = t.t1 != null ? t.t1 - cum : null;
      // 有效停損：原始停損 → +1R 後上移至成本 → 續抱型再以移動停利追蹤（只升不降）
      let stopAdj = (t.beStop != null ? Math.max(t.stop, t.beStop) : t.stop) - cum;
      if (t.trail != null) stopAdj = Math.max(stopAdj, t.trail - cum);
      // MAE/MFE：持有期間最大不利/有利波動（含息）— 風控學習的原料。
      // 贏單的 MAE 分佈回答「停損到底該設多遠」，比任何理論值都誠實。
      const maeP = +(((b.low + cum) - t.entry) / t.entry * 100).toFixed(2);
      const mfeP = +(((b.high + cum) - t.entry) / t.entry * 100).toFixed(2);
      if (t.maePct == null || maeP < t.maePct) { t.maePct = maeP; changed = true; }
      if (t.mfePct == null || mfeP > t.mfePct) { t.mfePct = mfeP; changed = true; }
      if (b.low <= stopAdj) {
        // 跳空開在停損之下只拿得到開盤價 —— 用停損價會低估虧損，連帶讓「停損可收緊」的建議變危險
        const gap = b.open < stopAdj;
        const fill = gap ? b.open : stopAdj;
        const why = t.trail != null && stopAdj > (t.beStop ?? t.stop) - cum + 1e-9
          ? `移動停利出場${gap ? `（跳空，開盤 ${b.open}）` : ''}`
          : t.beStop != null && stopAdj >= t.beStop - cum - 1e-9
            ? `回落至成本（+1R 減半後保本出場${gap ? `，跳空開盤 ${b.open}` : ''}）`
            : gap ? `跳空跌破停損（開盤 ${b.open} 出場）` : '跌破停損';
        finish(b, fill, why); break;
      }
      // +1R：先減半落袋、停損上移至成本 —— 推薦卡上寫的紀律，模擬照做
      if (t.halfPct == null && t.r > 0 && b.high + cum >= t.entry + t.r) {
        const fill1 = b.open + cum >= t.entry + t.r ? b.open + cum : t.entry + t.r;   // 跳空開高就拿開盤價（比 1R 更好）
        t.halfPct = +((fill1 - t.entry) / t.entry * 100).toFixed(2);
        t.halfDate = b.time; t.beStop = t.entry;
        changed = true;
      }
      if (!t.holdOn && t1Adj != null && b.high >= t1Adj) {
        finish(b, b.open >= t1Adj ? b.open : t1Adj, '達目標停利'); break;
      }
      // 續抱型：+1R 後啟動移動停利＝max(收盤 −2ATR, EMA20)，只升不降（換算回原始價位空間存放）
      if (t.holdOn && t.beStop != null) {
        const atr = t.ctx?.atrPct ? b.close * t.ctx.atrPct / 100 : null;
        const e20 = (() => { const a = calcEMA(closes.slice(0, i + 1), 20); return a.length ? a[a.length - 1] : null; })();
        const cand = Math.max(atr != null ? b.close - 2 * atr : 0, e20 || 0);
        if (cand > 0 && (t.trail == null || cand + cum > t.trail)) { t.trail = +(cand + cum).toFixed(2); changed = true; }
      }
      const maxBars = t.holdOn ? 40 : 20;
      if (seen >= maxBars) { finish(b, b.close, `${maxBars} 日到期結算`); break; }
    }
  }
  if (changed) saveSigList(key, list);
}

function renderAiSignals() {
  const el = document.getElementById('ai-signals-body');
  if (!el) return;
  const list = getAiSignals();
  const done = list.filter(t => !['open', 'pending', 'unfilled'].includes(t.status));
  const open = list.filter(t => t.status === 'open' || t.status === 'pending');
  const unfilled = list.filter(t => t.status === 'unfilled').length;
  const legacy = done.filter(t => !t.simVer).length;
  if (!list.length) {
    el.innerHTML = '<p style="font-size:0.8rem;color:var(--text3)">尚無訊號記錄。推薦交易出現時會自動建檔追蹤，無需手動操作。</p>';
    return;
  }
  const simNote = `<div style="font-size:0.7rem;color:var(--text3);margin-bottom:8px">📐 v98 模擬＝推薦卡紀律：限價進場區成交、3 日未進場或成交前已破停損記「未成交」不計分（目前 ${unfilled} 筆）、成交當日破停損即停損、+1R 減半並保本、續抱型 +1R 後移動停利、跳空以開盤價成交、報酬含息並另計稅費後淨報酬。${legacy ? `<span style="color:var(--yellow)">另有 ${legacy} 筆為舊版即時成交樣本，偏樂觀，對照時請留意斷點。</span>` : ''}</div>`;
  const wins = done.filter(t => t.status === 'win');
  const reasons = {};
  done.filter(t => t.status === 'loss').forEach(t => { reasons[t.exitReason] = (reasons[t.exitReason] || 0) + 1; });
  const eq = (() => { const d = done.filter(t => t.entry > 0 && t.stop != null && t.entry > t.stop).sort((a, b) => String(a.exitDate).localeCompare(String(b.exitDate))); let c = 0; return d.map(t => +(c += (t.netPct ?? t.retPct ?? 0) / ((t.entry - t.stop) / t.entry * 100)).toFixed(2)); })();
  const eqHTML = eq.length >= 2 ? `<div style="margin-bottom:8px;padding:6px 10px;border-radius:8px;background:rgba(255,255,255,0.02)"><div style="font-size:0.68rem;color:var(--text3)">📉 權益曲線（累計淨 R，${eq.length} 筆）：目前 <b style="color:${eq[eq.length - 1] >= 0 ? 'var(--bull)' : 'var(--bear)'}">${eq[eq.length - 1] >= 0 ? '+' : ''}${eq[eq.length - 1]}R</b></div>${sparklineSVG(eq)}</div>` : '';
  el.innerHTML = simNote + eqHTML + `
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:10px">
      <div class="inst-card"><div class="inst-card-lbl">追蹤中</div><div class="inst-card-val" style="color:var(--blue)">${open.length}</div></div>
      <div class="inst-card"><div class="inst-card-lbl">已結算</div><div class="inst-card-val">${done.length}</div></div>
      <div class="inst-card"><div class="inst-card-lbl">訊號勝率</div><div class="inst-card-val" style="color:${done.length && wins.length / done.length >= 0.5 ? 'var(--bull)' : done.length ? 'var(--bear)' : 'var(--text3)'}">${done.length ? (wins.length / done.length * 100).toFixed(0) + '%' : '--'}</div></div>
      <div class="inst-card"><div class="inst-card-lbl">平均淨報酬</div><div class="inst-card-val">${done.length ? (done.reduce((n, t) => n + (t.netPct ?? t.retPct ?? 0), 0) / done.length).toFixed(2) + '%' : '--'}</div></div>
    </div>
    ${Object.keys(reasons).length ? `<div style="font-size:0.78rem;color:var(--text2);margin-bottom:8px">
      虧損原因分佈：${Object.entries(reasons).map(([r, n]) => `${r} ×${n}`).join('、')}</div>` : ''}
    ${done.slice(-5).reverse().map(t => `
      <div style="display:flex;align-items:center;gap:8px;font-size:0.76rem;padding:5px 0;border-bottom:1px solid var(--border)">
        <span style="cursor:pointer" onclick="openStock('${t.id}')">${t.name}</span>
        <span style="color:var(--text3);font-size:0.68rem">${t.date} → ${t.exitDate}</span>
        <span style="color:var(--text3);font-size:0.68rem">${t.exitReason}</span>
        <span style="margin-left:auto;font-family:var(--mono);font-weight:700;color:${t.retPct >= 0 ? 'var(--bull)' : 'var(--bear)'}">${t.retPct >= 0 ? '+' : ''}${t.retPct}%</span>
      </div>`).join('')}
    ${(() => {
      const rules = signalPerfStats();
      return rules.length
        ? `<div style="margin-top:9px;padding:8px 11px;border-radius:8px;background:rgba(0,212,255,0.05);border-left:3px solid var(--blue)">
            <div style="font-size:0.72rem;font-weight:700;color:var(--blue)">🔁 實績回饋規則（已自動生效 — 進場邏輯持續學習中）</div>
            <div style="font-size:0.73rem;color:var(--text2);margin-top:3px;line-height:1.7">${rules.map(r => r.kind === 'bad'
              ? `・🔻「${r.label}」實測勝率僅 ${r.winRate}%（n=${r.n}）→ 同情境推薦自動扣分`
              : `・🔺「${r.label}」實測勝率 ${r.winRate}%（n=${r.n}）→ 同情境推薦自動加分`).join('<br>')}</div>
          </div>`
        : done.length
          ? `<div style="font-size:0.68rem;color:var(--text3);margin-top:8px">實績回饋：追蹤 10 種進場情境（RSI/位階/一致性/大盤/ADX/乖離/趨勢階段/成熟度），樣本滿 8 筆後勝率 &lt;40% 自動扣分、≥60% 自動加分（目前樣本累積中）</div>`
          : '';
    })()}`;
}

// ── 技術訊號歷史回測 ────────────────────────────────────────────────────────
// 把進場規則的「技術核心」套回每檔手上的 14 個月日 K，驗證條件過去是否有優勢。
// 誠實限制：法人買賣超/營收等歷史快照拿不到，所以只回測技術面條件 —
// 實際系統還疊了籌碼與基本面過濾，實盤表現應優於（至少不同於）此結果。
// 規則鏡射實盤：收盤>EMA20>EMA50、MACD>訊號、RSI 50~70、ADX≥20，
// 次日開盤進場；停損=5日低*0.99（上限 min(8%,3ATR)）；目標 2R；
// 連兩日收破 EMA20 出場；40 日時間停損；除息缺口全程還原。

function btEMA(vals, n) {
  const k = 2 / (n + 1); const out = []; let e = vals[0];
  for (let i = 0; i < vals.length; i++) { e = i ? vals[i] * k + e * (1 - k) : vals[i]; out.push(e); }
  return out;
}
function btRSI(closes, n = 14) {
  const out = new Array(closes.length).fill(null);
  let ag = 0, al = 0; // Wilder 平滑的平均漲/跌幅
  for (let i = 1; i < closes.length; i++) {
    const d = closes[i] - closes[i - 1];
    const up = Math.max(d, 0), dn = Math.max(-d, 0);
    if (i <= n) { ag += up / n; al += dn / n; if (i === n) out[i] = 100 - 100 / (1 + ag / (al || 1e-9)); continue; }
    ag = (ag * (n - 1) + up) / n; al = (al * (n - 1) + dn) / n;
    out[i] = 100 - 100 / (1 + ag / (al || 1e-9));
  }
  return out;
}
function btMACD(closes) {
  const e12 = btEMA(closes, 12), e26 = btEMA(closes, 26);
  const macd = closes.map((_, i) => e12[i] - e26[i]);
  const sig = btEMA(macd, 9);
  return { macd, sig };
}
function btATR(highs, lows, closes, n = 14) {
  const out = new Array(closes.length).fill(null);
  let a = null;
  for (let i = 1; i < closes.length; i++) {
    const tr = Math.max(highs[i] - lows[i], Math.abs(highs[i] - closes[i - 1]), Math.abs(lows[i] - closes[i - 1]));
    a = a == null ? tr : (a * (n - 1) + tr) / n;
    if (i >= n) out[i] = a;
  }
  return out;
}
function btADX(highs, lows, closes, n = 14) {
  const len = closes.length;
  const out = new Array(len).fill(null);
  let trS = 0, pS = 0, mS = 0, adx = null;
  for (let i = 1; i < len; i++) {
    const up = highs[i] - highs[i - 1], dn = lows[i - 1] - lows[i];
    const pDM = up > dn && up > 0 ? up : 0;
    const mDM = dn > up && dn > 0 ? dn : 0;
    const tr = Math.max(highs[i] - lows[i], Math.abs(highs[i] - closes[i - 1]), Math.abs(lows[i] - closes[i - 1]));
    if (i <= n) { trS += tr; pS += pDM; mS += mDM; if (i < n) continue; }
    else { trS = trS - trS / n + tr; pS = pS - pS / n + pDM; mS = mS - mS / n + mDM; }
    const pDI = 100 * pS / (trS || 1e-9), mDI = 100 * mS / (trS || 1e-9);
    const dx = 100 * Math.abs(pDI - mDI) / ((pDI + mDI) || 1e-9);
    adx = adx == null ? dx : (adx * (n - 1) + dx) / n;
    if (i >= n * 2) out[i] = adx;
  }
  return out;
}

// opts：勝率調整參數
//   rsiMax    — RSI 進場上限（預設 70；調低可避開追高段）
//   extMax    — 收盤相對 EMA20 乖離上限（如 1.05 = 超過 +5% 不追）
//   scaleOut  — 觸及 1R 先出一半並把停損上移到成本（大幅減少「賺過又變虧」）
//   regimeFn  — 大盤濾網：date → 是否允許進場（大盤空頭時不做多）
//   resistTarget — 停利改用真實壓力區（前波高點/樞紐），非固定 2R；
//                  無壓力則不設目標、靠移動出場續抱；壓力距離不足 1R 不進場
//   pullback   — 近 3 根曾回踩 EMA20（貼近成本區買，不在半空中追）
//   volConfirm — 進場訊號日量能不低於 20 日均量（有量才有跟隨）
//   frontRun   — 停利掛在壓力前緣（壓力 ×0.995），壓力下常見的「差一點沒到」轉為成交
//   longTerm   — 長期模式：加要求長期結構（EMA100 之上、EMA50>EMA100），
//                無固定停利、移動出場改用 EMA50、時間停損放寬到 120 日
function backtestStock(s, opts = {}) {
  const bars = s.ohlcv;
  if (!bars || bars.length < 80) return [];
  const rsiMax = opts.rsiMax ?? 70;
  const closes = bars.map(b => b.close), highs = bars.map(b => b.high), lows = bars.map(b => b.low);
  const vols = bars.map(b => b.volume);
  const e20 = btEMA(closes, 20), e50 = btEMA(closes, 50);
  const e100 = opts.longTerm ? btEMA(closes, 100) : null;
  const rsi = btRSI(closes), { macd, sig } = btMACD(closes);
  const adx = btADX(highs, lows, closes), atr = btATR(highs, lows, closes);
  const trailEMA = opts.longTerm ? e50 : e20;
  // 長期組連 3 收破才出場（減少均線附近洗刷出場 → 贏單抱得住，獲利因子提升）
  const trailN = opts.longTerm ? 3 : 2;
  const timeStop = opts.timeStop ?? (opts.longTerm ? 120 : 40);
  const adxMin = opts.adxMin ?? 20;
  const rsiLo = opts.rsiLo ?? 50;
  const trades = [];
  let pos = null;
  const startI = opts.longTerm ? 100 : 60;
  // ── 改法實驗用的序列（一次算好）：突破後天數、滾動跳空頻率、相對大盤 20 日報酬 ──
  const sinceBrk = new Array(bars.length).fill(null);
  if (opts.fresh != null) {
    let last = null;
    for (let i = 21; i < bars.length; i++) {
      const hiPrev = Math.max(...highs.slice(i - 20, i));
      const hiPrev2 = Math.max(...highs.slice(i - 21, i - 1));
      if (closes[i] > hiPrev && !(closes[i - 1] > hiPrev2)) last = i;
      sinceBrk[i] = last == null ? null : i - last;
    }
  }
  const gapFreq = new Array(bars.length).fill(null);
  if (opts.gapMax != null) {
    let g = 0, c = 0; const q = [];
    for (let i = 1; i < bars.length; i++) {
      const isGap = closes[i - 1] > 0 && Math.abs(bars[i].open / closes[i - 1] - 1) >= 0.03 ? 1 : 0;
      q.push(isGap); g += isGap; c++;
      if (q.length > 120) { g -= q.shift(); c--; }
      if (c >= 30) gapFreq[i] = g / c;
    }
  }
  let confirmPending = null;   // confirmDay：訊號日索引，等隔日確認
  const mode = opts.mode || 'breakout';   // breakout｜pullback 走原路徑；meanrev／trail 有自己的進出場
  const lo20Arr = new Array(bars.length).fill(null);
  if (mode === 'meanrev') for (let i = 20; i < bars.length; i++) lo20Arr[i] = Math.min(...lows.slice(i - 20, i));
  for (let i = startI; i < bars.length; i++) {
    const b = bars[i];
    if (pos) {
      if (b.exDiv && i > 0) pos.cum += b.divAmt != null ? b.divAmt : Math.max(0, closes[i - 1] - b.open);
      const stopAdj = pos.stop - pos.cum;
      const tgtAdj = pos.t1 != null ? pos.t1 - pos.cum : null;
      // 1R 分批：先判停損（同日先低後高保守處理），未觸停損且過 1R → 減半、停損上移成本
      let exit = null, why = null;
      // 動能續抱：吊燈停損＝進場後最高收盤 −3×ATR，只升不降（取代均線出場與固定目標）
      if (mode === 'trail') {
        pos.hiClose = Math.max(pos.hiClose ?? -Infinity, closes[i] + pos.cum);
        const ch = pos.hiClose - 3 * (atr[i] || pos.risk);
        if (ch > pos.stop) pos.stop = ch;
      }
      const stopEff = Math.max(stopAdj, mode === 'trail' ? pos.stop - pos.cum : -Infinity);
      if (b.low <= stopEff) { exit = b.open < stopEff ? b.open : stopEff; why = pos.scaled ? 'be' : (mode === 'trail' && stopEff > pos.entry0 - pos.cum ? 'trail' : 'stop'); }   // 跳空以開盤價出場
      else {
        if (opts.scaleOut && !pos.scaled && mode !== 'trail' && b.high >= pos.entry + pos.risk - pos.cum) {
          pos.scaled = true;
          pos.realized = 0.5;            // 半數部位在 +1R 落袋
          pos.stop = pos.entry + pos.cum; // 剩餘部位保本（cum 之後仍會持續平移）
        }
        if (tgtAdj != null && b.high >= tgtAdj) { exit = tgtAdj; why = 'target'; }
        else if (mode === 'breakout' || mode === 'pullback') {
          if (closes[i] < trailEMA[i]) { pos.below++; if (pos.below >= trailN) { exit = closes[i]; why = 'trail'; } }
          else pos.below = 0;
        }
      }
      // MAE/MFE 追蹤（R 為單位）— 回測的止損學習原料
      {
        const maeR = ((b.low + pos.cum) - pos.entry) / pos.risk;
        const mfeR = ((b.high + pos.cum) - pos.entry) / pos.risk;
        if (pos.maeR == null || maeR < pos.maeR) pos.maeR = maeR;
        if (pos.mfeR == null || mfeR > pos.mfeR) pos.mfeR = mfeR;
      }
      // 時間衰減停損（實驗）：持有 ≥10 日仍在 −0.5R~+0.3R → 停損收至 −0.5R
      if (opts.decayStop && exit == null && !pos.scaled && i - pos.i >= 10) {
        const ur = (closes[i] + pos.cum - pos.entry) / pos.risk;
        if (ur < 0.3 && ur > -0.5) { const ns = pos.entry - pos.risk * 0.5 + pos.cum; if (ns > pos.stop) pos.stop = +ns.toFixed(2); }
      }
      if (exit == null && i - pos.i >= (mode === 'meanrev' ? (opts.timeStop ?? 10) : mode === 'trail' ? (opts.timeStop ?? 60) : timeStop)) { exit = closes[i]; why = 'time'; }
      if (exit == null && i === bars.length - 1 && opts.longTerm) { exit = closes[i]; why = 'end'; } // 長期模式：期末結算未平倉部位
      if (exit != null) {
        const restR = (exit + pos.cum - pos.entry) / pos.risk;
        const r = pos.scaled ? pos.realized + 0.5 * restR : restR;
        trades.push({
          id: s.id, name: s.name, entryTime: bars[pos.i].time, exitTime: b.time, why,
          r: +r.toFixed(2),
          retPct: +(r * pos.risk / pos.entry * 100).toFixed(2),
          hold: i - pos.i,
          maeR: pos.maeR != null ? +pos.maeR.toFixed(2) : null,
          mfeR: pos.mfeR != null ? +pos.mfeR.toFixed(2) : null,
        });
        pos = null;
      }
      continue;
    }
    if (i + 1 >= bars.length) break;
    const c = closes[i];
    // confirmDay：昨天出訊號，今天收盤要高於訊號日收盤才算確認，明日開盤進場
    if (opts.confirmDay && confirmPending != null) {
      const sIdx = confirmPending; confirmPending = null;
      if (!(c > closes[sIdx])) continue;
      if (opts.regimeFn && !opts.regimeFn(b.time)) continue;
      const entry = bars[i + 1].open;
      const a = atr[i] || entry * 0.02;
      let stop = Math.min(Math.min(...lows.slice(i - 4, i + 1)) * 0.99, entry - a);
      const maxRisk = Math.min(entry * 0.08, a * (opts.stopATR ?? 3));
      if (entry - stop > maxRisk) stop = entry - maxRisk;
      if (stop >= entry) continue;
      const risk = entry - stop;
      let t1 = opts.targetR ? entry + risk * opts.targetR : (opts.resistTarget ? btFindResistance(highs, i, entry) : entry + risk * 2);
      if (t1 != null && opts.resistTarget && !opts.targetR) { if (opts.frontRun) t1 = +(t1 * 0.995).toFixed(2); if (t1 - entry < risk) continue; }
      pos = { i: i + 1, entry, entry0: entry, stop, risk, t1, cum: 0, below: 0, scaled: false, realized: 0 };
      continue;
    }
    if (opts.regimeFn && !opts.regimeFn(b.time)) continue;      // 大盤濾網
    if (mode === 'meanrev') {
      // 均值回歸：中期趨勢仍在（價在 EMA50 上）、短線超賣（RSI<40）、貼近 20 日低點、當日收紅止穩
      // 止穩要看「向上收復」：收盤高於前一根高點（買盤推升），不只是收紅（賣壓減弱）
      if (!(c > e50[i] && rsi[i] != null && rsi[i] < 42 && lo20Arr[i] != null && c <= lo20Arr[i] * 1.04 && c > b.open && c > highs[i - 1])) continue;
      const entry = bars[i + 1].open;
      const a = atr[i] || entry * 0.02;
      let stop = Math.min(lows[i], lows[i - 1]) * 0.98;
      const maxRisk = Math.min(entry * 0.06, a * 2.5);
      if (entry - stop > maxRisk) stop = entry - maxRisk;
      if (stop >= entry) continue;
      const risk = entry - stop;
      const t1 = e20[i] >= entry + risk * 0.8 ? +e20[i].toFixed(2) : +(entry + risk * 1.5).toFixed(2);   // 回到 EMA20 就走
      pos = { i: i + 1, entry, entry0: entry, stop, risk, t1, cum: 0, below: 0, scaled: false, realized: 0 };
      continue;
    }
    if (!(c > e20[i] && e20[i] > e50[i])) continue;
    if (opts.settled) {                                           // 結構站穩：近 5 日 ≥3 日收在 EMA20 之上
      let above = 0; for (let k = i - 4; k <= i; k++) if (closes[k] > e20[k]) above++;
      if (above < 3) continue;
    }
    if (opts.weekly && !(e50[i] > e50[i - 5] && c > e50[i])) continue;   // 週線代理：50 日 EMA 上升且價在其上
    if (opts.fresh != null && !(sinceBrk[i] != null && sinceBrk[i] <= opts.fresh)) continue;
    if (opts.gapMax != null && gapFreq[i] != null && gapFreq[i] >= opts.gapMax) continue;
    if (opts.rsMarket && opts.twiiRet20) {                        // 相對大盤：20 日報酬需不輸大盤
      const mr = opts.twiiRet20(b.time);
      if (mr != null && i >= 20 && (c - closes[i - 20]) / closes[i - 20] * 100 < mr) continue;
    }
    if (opts.longTerm && !(e100 && c > e100[i] && e50[i] > e100[i])) continue; // 長期結構
    if (opts.extMax && c > e20[i] * opts.extMax) continue;       // 乖離過大不追
    if (opts.pullback && Math.min(lows[i], lows[i - 1], lows[i - 2]) > e20[i] * 1.015) continue; // 近 3 根未回踩 EMA20 → 半空中不追
    if (opts.volConfirm) {
      const n = Math.min(20, i);
      const avgV = vols.slice(i - n, i).reduce((x, y) => x + y, 0) / n;
      // 回踩日常態量縮，只過濾「明顯量縮」（<0.8 倍均量）的無人問津訊號
      if (avgV > 0 && vols[i] < avgV * 0.8) continue;
    }
    if (!(macd[i] > sig[i])) continue;
    if (!(rsi[i] != null && rsi[i] >= rsiLo && rsi[i] < rsiMax)) continue;
    if (!(adx[i] != null && adx[i] >= adxMin)) continue;
    if (opts.confirmDay) { confirmPending = i; continue; }     // 等隔日確認再進場
    const entry = bars[i + 1].open;
    const a = atr[i] || entry * 0.02;
    let stop = Math.min(Math.min(...lows.slice(i - 4, i + 1)) * 0.99, entry - a);
    const maxRisk = Math.min(entry * 0.08, a * (opts.stopATR ?? 3));
    if (entry - stop > maxRisk) stop = entry - maxRisk;
    if (stop >= entry) continue;
    const risk = entry - stop;
    let t1;
    if (opts.longTerm) {
      t1 = null;                                        // 長期：不設固定停利，跟著趨勢走
    } else if (mode === 'trail') {
      t1 = null;                                        // 動能續抱：不設目標，吊燈停損跟到底
    } else if (opts.targetR) {
      t1 = entry + risk * opts.targetR;                 // 固定 R 倍數目標（實驗用）
    } else if (opts.resistTarget) {
      t1 = btFindResistance(highs, i, entry);           // 最近的真實壓力區
      if (t1 != null && opts.frontRun) t1 = +(t1 * 0.995).toFixed(2); // 掛壓力前緣，提高成交率
      if (t1 != null && t1 - entry < risk) continue;    // 壓力太近（不足 1R）→ 風險報酬不划算，不進場
      // t1 == null：上方無壓力 → 不設固定目標，靠移動出場續抱（鏡射實盤「無壓力就續抱」）
    } else {
      t1 = entry + risk * 2;                            // 基準版：固定 2R
    }
    pos = { i: i + 1, entry, entry0: entry, stop, risk, t1, cum: 0, below: 0, scaled: false, realized: 0 };
  }
  return trades;
}

// 當沖回測（日內近似）：無免費分鐘資料，以「訊號隔日開盤買進、收盤前出場」近似，
// 停損 -1.5%（同日觸及先保守判停損）。訊號條件鏡射當沖篩選：前日 1.3 倍量收紅、
// 漲幅 0.5~8%、波動夠、量夠大。
function backtestDayTrade(s, regimeFn) {
  const bars = s.ohlcv;
  if (!bars || bars.length < 40) return [];
  const closes = bars.map(b => b.close), highs = bars.map(b => b.high), lows = bars.map(b => b.low);
  const atr = btATR(highs, lows, closes);
  const trades = [];
  for (let i = 21; i < bars.length - 1; i++) {
    const b = bars[i];
    if (regimeFn && !regimeFn(b.time)) continue;
    const n = Math.min(20, i);
    const avgV = bars.slice(i - n, i).reduce((x, y) => x + y.volume, 0) / n;
    if (!(avgV > 0 && b.volume >= avgV * 1.3 && b.close > b.open)) continue;  // 前日放量收紅
    if (b.volume / 1000 < 5000) continue;                                      // 流動性
    const chg = (b.close - closes[i - 1]) / closes[i - 1] * 100;
    if (chg < 0.5 || chg > 8) continue;
    if (!atr[i] || atr[i] / b.close < 0.018) continue;                         // 波動不夠沖不出價差
    // 強收盤確認：收在當日振幅前 30% 才有隔日跟隨力（收上影長的隔日常開高走低）
    const rng = b.high - b.low;
    if (rng > 0 && (b.close - b.low) / rng < 0.7) continue;
    const d = bars[i + 1];
    if (d.exDiv) continue;                                                     // 除息日不當沖
    const entry = d.open;
    // 跳空窗：開低 >0.5% 代表動能已失，開高 >2% 是隔日沖最大虧損源（開高走低）
    const gap = (entry - b.close) / b.close * 100;
    if (gap < -0.5 || gap > 2) continue;
    const stop = entry * 0.985;                                                // 日內硬停損 -1.5%
    const risk = entry - stop;
    let exit, why;
    if (d.low <= stop) { exit = stop; why = 'stop'; }        // 保守：同日觸停損先判輸
    else { exit = d.close; why = 'eod'; }                    // 收盤前出場
    const r = (exit - entry) / risk;
    trades.push({ id: s.id, name: s.name, entryTime: d.time, exitTime: d.time, why,
      r: +r.toFixed(2), retPct: +((exit - entry) / entry * 100).toFixed(2), hold: 1 });
  }
  return trades;
}

// 進場當下往前找最近的真實壓力區（無前視：只用進場前的資料）
// 依據：前波樞紐高點（左右各 2 根的局部極大值）、前 20 日高、前 60 日高，
// 一律排除最近 3 根（避免把自己當天的高點當壓力），只取高於進場價 1.5% 者。
function btFindResistance(highs, i, entry) {
  const prior = highs.slice(Math.max(0, i - 82), Math.max(0, i - 2)); // 近 80 根、排除最近 3 根
  if (prior.length < 10) return null;
  const cand = [];
  for (let k = 2; k < prior.length - 2; k++) {
    const v = prior[k];
    if (v >= prior[k - 1] && v >= prior[k - 2] && v >= prior[k + 1] && v >= prior[k + 2]) cand.push(v);
  }
  if (prior.length >= 20) cand.push(Math.max(...prior.slice(-20)));
  if (prior.length >= 60) cand.push(Math.max(...prior.slice(-60)));
  const above = cand.filter(v => v > entry * 1.015).sort((a, b) => a - b);
  return above.length ? +above[0].toFixed(2) : null; // 最近的壓力；null = 上方無壓力
}

// 大盤濾網：加權指數收盤 > 其 50 日 EMA 的日期才允許進場
function makeRegimeFn(twiiBars) {
  if (!twiiBars || twiiBars.length < 60) return null;
  const closes = twiiBars.map(b => b.close);
  const e50 = btEMA(closes, 50);
  const dates = twiiBars.map(b => b.time);
  return (date) => {
    // 找最後一根 ≤ date 的大盤 K（日期均為 ISO 字串，可直接比較）
    let lo = 0, hi = dates.length - 1, idx = -1;
    while (lo <= hi) { const mid = (lo + hi) >> 1; if (dates[mid] <= date) { idx = mid; lo = mid + 1; } else hi = mid - 1; }
    if (idx < 50) return true; // 資料不足時不擋（誠實：無法判斷就不假裝有濾網）
    return closes[idx] > e50[idx];
  };
}

function summarizeBacktest(trades) {
  if (!trades.length) return { trades: 0 };
  const wins = trades.filter(t => t.r > 0);
  const posR = trades.filter(t => t.r > 0).reduce((x, t) => x + t.r, 0);
  const negR = Math.abs(trades.filter(t => t.r <= 0).reduce((x, t) => x + t.r, 0));
  let maxConsec = 0, cur = 0;
  for (const t of trades) { cur = t.r <= 0 ? cur + 1 : 0; maxConsec = Math.max(maxConsec, cur); }
  const byWhy = {};
  trades.forEach(t => { byWhy[t.why] = (byWhy[t.why] || 0) + 1; });
  const byStock = {};
  trades.forEach(t => { (byStock[t.id] = byStock[t.id] || { name: t.name, rs: [] }).rs.push(t.r); });
  const stockRank = Object.entries(byStock)
    .map(([id, v]) => ({ id, name: v.name, n: v.rs.length, avgR: +(v.rs.reduce((x, y) => x + y, 0) / v.rs.length).toFixed(2) }))
    .filter(x => x.n >= 3)
    .sort((x, y) => y.avgR - x.avgR);
  return {
    trades: trades.length,
    winRate: +(wins.length / trades.length * 100).toFixed(1),
    avgR: +(trades.reduce((x, t) => x + t.r, 0) / trades.length).toFixed(2),
    pf: negR > 0 ? +(posR / negR).toFixed(2) : null,
    maxConsec,
    avgHold: +(trades.reduce((x, t) => x + t.hold, 0) / trades.length).toFixed(1),
    byWhy, best: stockRank.slice(0, 3), worst: stockRank.slice(-3).reverse(),
  };
}

// ── 回測的止損學習與問題診斷 ───────────────────────────────────────────────
// 回測只給勝率/獲利因子等於只給成績單；真正有用的是「哪裡做錯了、下次怎麼改」。
// 這裡從 MAE/MFE 與出場原因分佈反推四類可執行的結論。
function backtestLessons(trades) {
  const t = (trades || []).filter(x => x && x.r != null);
  if (t.length < 20) return null;
  const wins = t.filter(x => x.r > 0), losses = t.filter(x => x.r <= 0);
  const out = [];

  // ① 停損距離：贏單的 MAE 分佈 → 停損可否收緊
  const winMae = wins.map(x => x.maeR).filter(v => v != null).map(v => Math.abs(Math.min(0, v))).sort((a, b) => a - b);
  if (winMae.length >= 10) {
    const p90 = +winMae[Math.floor(winMae.length * 0.9)].toFixed(2);
    if (p90 <= 0.6) out.push({ k: 'stop', txt: `停損可收緊：九成獲利單的最大逆行僅 ${p90}R（樣本 ${winMae.length}）— 停損設在 ${(p90 * 1.3).toFixed(2)}R 即可，同資金風險下可放大部位約 ${(1 / (p90 * 1.3)).toFixed(1)} 倍` });
    else if (p90 >= 0.9) out.push({ k: 'stop', txt: `停損不宜再收緊：九成獲利單曾逆行至 ${p90}R，收窄會把最終獲利的單提前掃出` });
  }

  // ② 被掃出的假停損：虧損單中「事後有回到獲利」的比例
  const badStops = losses.filter(x => x.mfeR != null && x.mfeR >= 1);
  if (losses.length >= 10) {
    const pct = badStops.length / losses.length * 100;
    if (pct >= 25) out.push({ k: 'stop', txt: `⚠ ${pct.toFixed(0)}% 的虧損單在停損前曾達 +1R 以上 — 這是「賺過又變虧」，應在 +1R 時先減半並將停損上移至成本（此規則已在實盤啟用）` });
  }

  // ③ 停利效率：贏單平均只吃到 MFE 的幾成
  const capt = wins.filter(x => x.mfeR != null && x.mfeR > 0);
  if (capt.length >= 10) {
    const ratio = capt.reduce((a, b) => a + b.r / b.mfeR, 0) / capt.length;
    const avgMfe = capt.reduce((a, b) => a + b.mfeR, 0) / capt.length;
    if (ratio < 0.5) out.push({ k: 'exit', txt: `停利偏早：獲利單平均衝到 +${avgMfe.toFixed(1)}R 卻只拿到 ${(ratio * 100).toFixed(0)}% — 建議 T1 只減半、剩餘改移動停利` });
    else if (ratio > 0.85) out.push({ k: 'exit', txt: `出場效率 ${(ratio * 100).toFixed(0)}%（平均最高 +${avgMfe.toFixed(1)}R）— 停利與行情相稱，不需調整` });
  }

  // ④ 出場原因分佈：哪一種出場最傷
  const byWhy = {};
  for (const x of t) { const k = x.why || 'other'; (byWhy[k] = byWhy[k] || []).push(x.r); }
  const whyName = { stop: '停損', target: '達壓力區停利', trail: '破均線出場', time: '時間停損', be: '保本出場', eod: '當沖收盤', end: '期末結算' };
  const worst = Object.entries(byWhy).filter(([, rs]) => rs.length >= 8)
    .map(([k, rs]) => ({ k, n: rs.length, avg: rs.reduce((a, b) => a + b, 0) / rs.length }))
    .sort((a, b) => a.avg - b.avg)[0];
  if (worst && worst.avg < -0.3)
    out.push({ k: 'diag', txt: `最傷的出場類型是「${whyName[worst.k] || worst.k}」：${worst.n} 筆平均 ${worst.avg.toFixed(2)}R${worst.k === 'time' ? ' — 時間停損多代表進場後盤整，應提高進場的動能門檻' : worst.k === 'trail' ? ' — 移動停利被震出，考慮改用結構位（前波低點）而非均線' : ''}` });

  // ⑤ 持有期效率
  const avgHoldWin = wins.length ? wins.reduce((a, b) => a + (b.hold || 0), 0) / wins.length : null;
  const avgHoldLoss = losses.length ? losses.reduce((a, b) => a + (b.hold || 0), 0) / losses.length : null;
  if (avgHoldWin != null && avgHoldLoss != null && avgHoldLoss > avgHoldWin * 1.4)
    out.push({ k: 'diag', txt: `虧損單平均持有 ${avgHoldLoss.toFixed(0)} 日、獲利單僅 ${avgHoldWin.toFixed(0)} 日 — 典型的「賠錢抱、賺錢跑」，時間停損應更早觸發` });

  return out.length ? out : null;
}

async function runBacktest() {
  const el = document.getElementById('backtest-body');
  if (!el) return;
  const ready = allStocks.filter(s => s.ohlcv?.length >= 80);
  if (ready.length < 5) { el.innerHTML = '<p style="font-size:0.8rem;color:var(--text3)">歷史資料尚未就緒，請等掃描完成後再執行。</p>'; return; }
  el.innerHTML = '<div class="adv-loading">回測中...</div>';

  // 調整版參數：大盤濾網 + RSI 65 + 乖離過濾 + 回踩確認 + 量能確認 +
  // 1R 減半保本 + 壓力區停利（掛前緣）
  let regimeFn = null;
  try { regimeFn = makeRegimeFn(await fetchTWIIOHLC(14)); } catch {}
  const SWING = { rsiMax: 65, extMax: 1.05, scaleOut: true, regimeFn, resistTarget: true,
                  pullback: true, volConfirm: true, frontRun: true, adxMin: 22 };
  const LONG = { rsiMax: 65, extMax: 1.05, scaleOut: true, regimeFn, longTerm: true, pullback: true };

  const base = [], swing = [], long = [], day = [];
  for (let k = 0; k < ready.length; k++) {
    try {
      base.push(...backtestStock(ready[k]));
      swing.push(...backtestStock(ready[k], SWING));
      long.push(...backtestStock(ready[k], LONG));
      day.push(...backtestDayTrade(ready[k], regimeFn));
    } catch (e) { console.warn(`回測 ${ready[k].id} 失敗:`, e); }
    if (k % 8 === 7) {
      el.innerHTML = `<div class="adv-loading">回測中... ${k + 1}/${ready.length}</div>`;
      await new Promise(r => setTimeout(r, 0)); // 讓出主執行緒，不凍結 UI
    }
  }
  const all = [...long, ...swing, ...day];
  const res = summarizeBacktest(all);
  const lessons = backtestLessons(all);
  const sum4 = tr => { const x = summarizeBacktest(tr); return { trades: x.trades || 0, winRate: x.winRate ?? null, avgR: x.avgR ?? null, pf: x.pf ?? null }; };
  const baseRes = summarizeBacktest(base);
  try {
    localStorage.setItem('backtest-result', JSON.stringify({
      at: twClock().date, universe: ready.length, hasRegime: !!regimeFn,
      ...res,
      cats: { long: sum4(long), swing: sum4(swing), day: sum4(day) },
      lessons,
      base: { trades: baseRes.trades, winRate: baseRes.winRate, avgR: baseRes.avgR, pf: baseRes.pf, maxConsec: baseRes.maxConsec },
    }));
  } catch {}
  renderBacktest();
}

function renderBacktest() {
  const el = document.getElementById('backtest-body');
  if (!el) return;
  let r;
  try { r = JSON.parse(localStorage.getItem('backtest-result') || 'null'); } catch { r = null; }
  const btn = '<button class="btn-ghost" style="padding:5px 14px;font-size:0.74rem;margin-top:8px" onclick="runBacktest()">🔄 重新回測</button>';
  if (!r) { el.innerHTML = '<button class="btn-primary" style="padding:7px 18px;font-size:0.78rem" onclick="runBacktest()">▶ 執行回測（掃描完成後可用）</button>'; return; }
  if (!r.trades) {
    el.innerHTML = `<p style="font-size:0.8rem;color:var(--text3)">調整版（含大盤濾網、RSI ≤65、乖離 ≤5%）近 14 個月無符合全部條件的進場點 — 濾網偏嚴屬正常，代表這段期間多數進場點品質不佳。${r.base?.trades ? `基準版（無濾網）同期有 ${r.base.trades} 筆、勝率 ${r.base.winRate}%，可對照參考。` : ''}</p>${btn}`;
    return;
  }
  const whyName = { stop: '停損', target: '達壓力區停利', trail: '破均線出場', time: '時間停損', be: '1R 減半後保本出場', eod: '當沖收盤出場', end: '期末結算' };
  const verdict = r.pf == null || r.pf >= 1.5
    ? { t: '✅ 此技術條件過去 14 個月具正期望值優勢', c: 'var(--bull)' }
    : r.pf >= 1.0
      ? { t: '🟡 邊際優勢 — 有賺但不厚，須靠籌碼/基本面過濾提升勝率', c: 'var(--yellow)' }
      : { t: '🔴 此期間無優勢 — 純技術進場在近期市況下不賺錢，訊號僅供參考、倚重其他維度過濾', c: 'var(--bear)' };
  el.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:10px;margin-bottom:10px">
      <div class="inst-card"><div class="inst-card-lbl">交易次數</div><div class="inst-card-val">${r.trades}</div></div>
      <div class="inst-card"><div class="inst-card-lbl">勝率</div><div class="inst-card-val" style="color:${r.winRate >= 50 ? 'var(--bull)' : 'var(--text1)'}">${r.winRate}%</div></div>
      <div class="inst-card"><div class="inst-card-lbl">平均 R</div><div class="inst-card-val" style="color:${r.avgR > 0 ? 'var(--bull)' : 'var(--bear)'}">${r.avgR > 0 ? '+' : ''}${r.avgR}</div></div>
      <div class="inst-card"><div class="inst-card-lbl">獲利因子</div><div class="inst-card-val">${r.pf ?? '∞'}</div></div>
      <div class="inst-card"><div class="inst-card-lbl">最大連虧</div><div class="inst-card-val">${r.maxConsec} 筆</div></div>
      <div class="inst-card"><div class="inst-card-lbl">平均持有</div><div class="inst-card-val">${r.avgHold} 日</div></div>
    </div>
    <div style="padding:9px 12px;border-radius:8px;background:${verdict.c}0d;border-left:3px solid ${verdict.c};font-size:0.78rem;color:${verdict.c};font-weight:600;margin-bottom:8px">${verdict.t}</div>
    ${r.cats ? (() => {
      const row = (icon, label, c) => c && c.trades
        ? `<tr><td style="padding:4px 8px">${icon} ${label}</td><td style="padding:4px 8px;text-align:right;font-family:var(--mono)">${c.trades}</td><td style="padding:4px 8px;text-align:right;font-family:var(--mono);font-weight:700;color:${c.winRate >= 50 ? 'var(--bull)' : 'var(--text1)'}">${c.winRate}%</td><td style="padding:4px 8px;text-align:right;font-family:var(--mono);color:${c.avgR > 0 ? 'var(--bull)' : 'var(--bear)'}">${c.avgR > 0 ? '+' : ''}${c.avgR}</td><td style="padding:4px 8px;text-align:right;font-family:var(--mono)">${c.pf ?? '∞'}</td></tr>`
        : `<tr><td style="padding:4px 8px">${icon} ${label}</td><td colspan="4" style="padding:4px 8px;color:var(--text3)">此期間無符合條件的交易</td></tr>`;
      return `<div style="overflow-x:auto;margin-bottom:8px"><table style="width:100%;border-collapse:collapse;font-size:0.74rem;color:var(--text2)">
        <tr style="color:var(--text3);font-size:0.68rem"><td style="padding:4px 8px">類別</td><td style="padding:4px 8px;text-align:right">筆數</td><td style="padding:4px 8px;text-align:right">勝率</td><td style="padding:4px 8px;text-align:right">平均R</td><td style="padding:4px 8px;text-align:right">獲利因子</td></tr>
        ${row('🏛', '長期持有', r.cats.long)}
        ${row('📈', '短期波段', r.cats.swing)}
        ${row('⚡', '當沖（日內近似）', r.cats.day)}
        <tr style="border-top:1px solid var(--border);font-weight:700"><td style="padding:4px 8px">Σ 總計</td><td style="padding:4px 8px;text-align:right;font-family:var(--mono)">${r.trades}</td><td style="padding:4px 8px;text-align:right;font-family:var(--mono);color:${r.winRate >= 50 ? 'var(--bull)' : 'var(--text1)'}">${r.winRate}%</td><td style="padding:4px 8px;text-align:right;font-family:var(--mono);color:${r.avgR > 0 ? 'var(--bull)' : 'var(--bear)'}">${r.avgR > 0 ? '+' : ''}${r.avgR}</td><td style="padding:4px 8px;text-align:right;font-family:var(--mono)">${r.pf ?? '∞'}</td></tr>
      </table></div>
      <div style="font-size:0.66rem;color:var(--text3);margin-bottom:8px">長期組：EMA100 作長期結構代理（資料僅 14 個月）、回踩進場、連 3 收破 EMA50 才出場。當沖組：日內近似（隔日開盤買、收盤前出場、-1.5% 硬停損），僅取強收盤訊號（收在振幅前 30%）且開盤跳空 -0.5%~+2% 內才進場 — 開高逾 2% 不追（開高走低是隔日沖最大虧損源）。無免費分鐘資料。</div>`;
    })() : ''}
    ${r.base ? `<div style="font-size:0.73rem;color:var(--text3);margin-bottom:8px;padding:7px 11px;border-radius:8px;background:rgba(255,255,255,0.03)">
      對照｜基準版（無濾網、固定 2R）：${r.base.trades} 筆・勝率 ${r.base.winRate}%・平均 R ${r.base.avgR > 0 ? '+' : ''}${r.base.avgR}・獲利因子 ${r.base.pf ?? '∞'}・最大連虧 ${r.base.maxConsec} 筆<br>
      調整版加入：大盤站上 50 日均線才進場${r.hasRegime ? '' : '（本輪大盤資料未到位，此濾網未生效）'}・RSI 上限 65・乖離 EMA20 逾 5% 不追・達 1R 先減半並保本・停利改用真實壓力區（前波高點/樞紐；無壓力則續抱移動出場、壓力不足 1R 不進場）<br>
      <span style="font-size:0.66rem">壓力區依據為價格結構 — 歷史新聞與歷史掛單無免費資料可回測；實盤推薦另有新聞面與盤中五檔掛單判斷</span>
    </div>` : ''}
    ${r.lessons?.length ? `<div style="margin-bottom:10px;padding:9px 12px;border-radius:8px;background:rgba(0,212,255,0.05);border-left:3px solid var(--blue)">
      <div style="font-size:0.74rem;font-weight:700;color:var(--blue);margin-bottom:4px">🎓 回測學到的教訓（止損與出場的實證修正）</div>
      <div style="font-size:0.75rem;color:var(--text2);line-height:1.8">${r.lessons.map(x => `・${x.txt}`).join('<br>')}</div>
      <div style="font-size:0.68rem;color:var(--text3);margin-top:4px">此處結論來自本次回測的 MAE/MFE 分佈與出場原因；實盤的停損收緊另有「AI 訊號實績」版本（交易總結頁），兩者互相印證</div>
    </div>` : ''}
    <div style="font-size:0.74rem;color:var(--text2);line-height:1.7">
      出場分佈：${Object.entries(r.byWhy).map(([w, n]) => `${whyName[w] || w} ${n} 筆`).join('・')}<br>
      ${r.best?.length ? `此規則最適合：${r.best.map(x => `${x.name}（均 ${x.avgR > 0 ? '+' : ''}${x.avgR}R）`).join('、')}<br>` : ''}
      ${r.worst?.length ? `最不適合：${r.worst.map(x => `${x.name}（均 ${x.avgR > 0 ? '+' : ''}${x.avgR}R）`).join('、')}<br>` : ''}
      <span style="color:var(--text3);font-size:0.7rem">${r.at} 回測｜${r.universe} 檔｜僅回測技術核心（次日開盤進場、除息已還原）；實盤另有籌碼/基本面/大盤過濾，結果會不同</span>
    </div>${btn}`;
}

// ── 波段改法實驗室：每個「提高勝率的辦法」都用真實日 K 驗證，不憑感覺採用 ────
// 基準＝實盤現行技術核心（SWING 設定）。每個改法只改一件事，走動式：以時間 70/30 切開，
// 只看最後 30%（驗證段）的成績決定有沒有用 —— 全段好看但驗證段變差的改法，是過擬合。
// 判定：驗證段 n≥15，勝率 ≥基準+3pp 且平均 R ≥基準+0.10 → ✅ 有效；平均 R ≤基準−0.10 → ❌ 更差；其餘 ➖。
const SWING_VARIANTS = [
  { k: 'pullbackRSI', name: '拉回進場（RSI 45~60）', why: '不在 RSI 60+ 追突破，等回到均線附近、動能剛轉強時買 — 進場價更低、停損更近', opts: { rsiLo: 45, rsiMax: 60, pullback: true } },
  { k: 'fresh5',      name: '只追剛突破（≤5 天）',    why: '突破後 5 天內跟進續航力最好；老化突破失敗率高', opts: { fresh: 5 } },
  { k: 'gap8',        name: '排除常跳空（≥8%）',      why: '常跳空的股票停損會被跳過，真實虧損大於計畫', opts: { gapMax: 0.08 } },
  { k: 'settled',     name: '結構站穩（5 日 3 日在 EMA20 上）', why: '碰到均線就買的訊號隔天常消失；站穩再買', opts: { settled: true } },
  { k: 'weekly',      name: '週線同向（50 日 EMA 上升）', why: '大級別向下時日線多單是逆勢', opts: { weekly: true } },
  { k: 'rsMarket',    name: '不輸大盤（20 日相對強弱 ≥0）', why: '資金在的股票才會續漲', opts: { rsMarket: true } },
  { k: 'confirmDay',  name: '隔日確認再進場',          why: '訊號日隔天收盤要再創高才進，濾掉一日行情', opts: { confirmDay: true } },
  { k: 'adx25',       name: 'ADX ≥25（趨勢更明確）',     why: '弱趨勢裡的訊號多半盤整到時間停損', opts: { adxMin: 25 } },
  { k: 'stop2',       name: '停損上限 2×ATR',           why: '停損更近：單筆賠得少、但更容易被掃出 — 用數據決定', opts: { stopATR: 2 } },
  { k: 'target15',    name: '固定 1.5R 停利',           why: '目標近 → 勝率高，但賠率降低 — 看期望值而非勝率', opts: { targetR: 1.5 } },
  { k: 'time20',      name: '時間停損 20 日',           why: '20 天沒走就不會走；資金效率', opts: { timeStop: 20 } },
  { k: 'noVol',       name: '取消量能確認',             why: '回踩日本來量縮；量能門檻可能濾掉好的拉回單', opts: { volConfirm: false } },
  { k: 'decayStop',   name: '時間衰減停損',             why: '持有 10 日仍不動的單先把停損收到 −0.5R — 賠錢抱是回撤主因', opts: { decayStop: true } },
];
// ── 波段策略庫：四種不同「賺錢邏輯」，依盤性分別驗證、分別派上場 ─────────────
// 單一策略在所有盤性都要賺是不可能的：突破追蹤在趨勢盤賺、在盤整盤被反覆打臉；
// 均值回歸相反。帳面越來越爛的根本原因常常不是門檻不夠，而是「在錯的盤性用錯的策略」。
const SWING_STRATEGIES = [
  { k: 'breakout', name: '突破追蹤', desc: '多頭排列＋MACD＋RSI 50~65＋回踩確認，壓力區停利、1R 減半', opts: {} },
  { k: 'pullback', name: '拉回買', desc: '趨勢中回到 EMA20 附近、RSI 45~60 剛轉強時買，進場更低、停損更近', opts: { rsiLo: 45, rsiMax: 60, pullback: true } },
  { k: 'meanrev',  name: '均值回歸', desc: '價在 EMA50 上但短線超賣（RSI<42、貼近 20 日低）、收紅且收復前一根高點才買，回到 EMA20 即走，10 日時間停損', opts: { mode: 'meanrev' } },
  { k: 'trail',    name: '動能續抱', desc: '突破進場但不設目標，吊燈停損（最高收盤 −3ATR）跟到底，讓大行情跑完', opts: { mode: 'trail' } },
];
const KIND_NAME = { trend: '趨勢盤', range: '盤整盤', transition: '轉換中' };
// 每種盤性的冠軍：驗證段 n≥12 且平均 R>0 者取最高；都沒有＝該盤性目前沒有經驗證的優勢
function pickChampions(strategies) {
  const out = { overall: null };
  const best = (getter) => {
    let b = null;
    for (const st of strategies) { const v = getter(st); if (!v || v.trades < 12 || !(v.avgR > 0)) continue; if (!b || v.avgR > getter(b).avgR) b = st; }
    return b ? b.k : null;
  };
  out.overall = best(st => st.val);
  for (const kind of ['trend', 'range', 'transition']) out[kind] = best(st => st.byKind?.[kind]);
  return out;
}
function swingLabResult() { try { return JSON.parse(localStorage.getItem('swing-lab-result') || 'null'); } catch { return null; } }
function edgeGateOn() { return localStorage.getItem('edge-gate') !== 'false'; }
// 訊號數量模式：嚴選（預設）／平衡／積極 —— 交易量不足時放寬的是「品質門檻與支柱數」，
// 不放寬的是風控（停損、部位、斷路器）。放寬一定換來勝率下降，設定頁明講。
function signalVolumeMode() { const v = localStorage.getItem('signal-volume'); return ['strict', 'balanced', 'aggressive'].includes(v) ? v : 'strict'; }
function volumeModeParams() {
  const m = signalVolumeMode();
  return m === 'aggressive' ? { aCutAdj: -10, pillarsMin: 1, sectorCap: 3, rrAdj: -0.2, name: '積極' }
       : m === 'balanced'   ? { aCutAdj: -5, pillarsMin: 1, sectorCap: 3, rrAdj: 0, name: '平衡' }
       : { aCutAdj: 0, pillarsMin: 2, sectorCap: 2, rrAdj: 0, name: '嚴選' };
}
// 現行波段策略（依今日盤性）：冠軍存在就用冠軍；沒冠軍 → 無優勢（閘門開啟時停發）；還沒跑實驗 → 預設突破追蹤
function currentSwingStrategy() {
  const lab = swingLabResult();
  const kind = outlookData.regime?.kind;
  if (!lab?.champion) return { k: 'breakout', name: '突破追蹤', src: 'default', kind, stats: null, noEdge: false, tuned: currentTunedParams('breakout') };
  const k = (kind && lab.champion[kind]) || lab.champion.overall || null;
  if (!k) return { k: null, name: null, src: 'lab', kind, stats: null, noEdge: edgeGateOn() };
  const st = lab.strategies?.find(x => x.k === k);
  const stats = (kind && st?.byKind?.[kind]?.trades >= 12) ? st.byKind[kind] : st?.val || null;
  return { k, name: SWING_STRATEGIES.find(x => x.k === k)?.name || k, src: kind && lab.champion[kind] ? 'kind' : 'overall', kind, stats, noEdge: false, tuned: currentTunedParams(k) };
}

// 權益曲線最大回撤（R）：依出場日排序累加
function btMaxDD(trades) {
  const t = [...(trades || [])].sort((a, b) => String(a.exitTime).localeCompare(String(b.exitTime)));
  let eq = 0, peak = 0, dd = 0;
  for (const x of t) { eq += x.r; peak = Math.max(peak, eq); dd = Math.min(dd, eq - peak); }
  return +dd.toFixed(2);
}
// 贏單 MAE p90／MFE p50（R）：止損該多遠、止盈該多遠的實證距離
function btMaeMfe(trades) {
  const wins = (trades || []).filter(t => t.r > 0);
  const mae = wins.map(t => t.maeR).filter(v => v != null).map(v => Math.abs(Math.min(0, v))).sort((a, b) => a - b);
  const mfe = (trades || []).map(t => t.mfeR).filter(v => v != null && v > 0).sort((a, b) => a - b);
  const q = (arr, p) => arr.length ? +arr[Math.min(arr.length - 1, Math.floor(arr.length * p))].toFixed(2) : null;
  return { n: wins.length, mae90: q(mae, 0.9), mfe50: q(mfe, 0.5), mfe30: q(mfe, 0.3) };
}
// ── 目標導向調參：在「期望值為正、回撤受控」的前提下，找這個池子勝率最高能到多少 ──
// 訓練段（前 70%）挑參數、驗證段（後 30%）打分。目標勝率是使用者的期望，能不能達到由資料回答，
// 不會為了湊勝率去犧牲期望值 —— 勝率 80% 但賠率 1:0.4 的系統長期照樣賠錢。
const TUNE_TARGET = { winRate: 80, maxDD: -4 };   // 目標勝率 80%；訓練段權益回撤不得深於 −4R
const TUNE_GRID = {
  breakout: { rsiMax: [60, 65, 70], stopATR: [1.5, 2, 3], targetR: [1.2, 1.5, 2, null], adxMin: [20, 25], decayStop: [false, true] },
  pullback: { rsiMax: [55, 60], stopATR: [1.5, 2, 3], targetR: [1.2, 1.5, 2, null], adxMin: [20, 25], decayStop: [false, true] },
  meanrev:  { timeStop: [6, 10, 15] },
  trail:    { stopATR: [2, 3] },
};
function gridCombos(grid) {
  const keys = Object.keys(grid);
  let out = [{}];
  for (const k of keys) out = out.flatMap(o => grid[k].map(v => ({ ...o, [k]: v })));
  return out;
}
async function tuneStrategy(st, ready, split, BASE, objective = 'winrate', onProgress = null) {
  const grid = TUNE_GRID[st.k]; if (!grid) return null;
  const sum = tr => { const x = summarizeBacktest(tr); return { trades: x.trades || 0, winRate: x.winRate ?? 0, avgR: x.avgR ?? 0, pf: x.pf ?? null, maxDD: btMaxDD(tr) }; };
  let best = null; const tried = [];
  const combos = gridCombos(grid);
  for (let ci = 0; ci < combos.length; ci++) {
    const params = combos[ci];
    // 每 4 組讓出主執行緒：144 組 × 全池同步跑會卡住畫面十幾秒，手機 Safari 會直接把頁面砍掉
    if (ci % 4 === 3) { if (onProgress) onProgress(ci + 1, combos.length); await new Promise(r0 => setTimeout(r0, 0)); }
    const opts = { ...BASE, ...st.opts, ...params };
    if (params.targetR != null) opts.resistTarget = false;
    const all = [];
    for (const s of ready) { try { all.push(...backtestStock(s, opts)); } catch {} }
    const train = sum(all.filter(t => !split || t.entryTime < split)), val = sum(all.filter(t => split && t.entryTime >= split));
    const ok = train.trades >= 25 && train.avgR >= 0.1 && train.maxDD >= TUNE_TARGET.maxDD;
    const score = objective === 'winrate' ? train.winRate + train.avgR * 10 : train.avgR * 100 + train.winRate * 0.1;
    tried.push({ params, train, val, ok });
    if (ok && (!best || score > best.score)) best = { params, train, val, score };
  }
  const mm = best ? btMaeMfe(ready.flatMap(s => { try { return backtestStock(s, { ...BASE, ...st.opts, ...best.params, resistTarget: best.params.targetR == null }); } catch { return []; } })) : null;
  return { k: st.k, name: st.name, best, tried: tried.length, feasible: tried.filter(t => t.ok).length, maeMfe: mm };
}
function tunedLive() { try { return JSON.parse(localStorage.getItem('swing-tuned-live') || '{}'); } catch { return {}; } }
function currentTunedParams(k) { const t = tunedLive(); return k && t[k] ? t[k] : null; }
function swingTuneAdopt() {
  const r = swingLabResult(); if (!r?.tuned) return;
  const live = {};
  for (const t of r.tuned) if (t.best && t.best.val.trades >= 12 && t.best.val.avgR > 0) live[t.k] = t.best.params;
  localStorage.setItem('swing-tuned-live', JSON.stringify(live));
  if (Object.keys(live).length) learnLog('tune', `採用調參參數：${Object.entries(live).map(([k, p]) => `${SWING_STRATEGIES.find(x => x.k === k)?.name}（${Object.entries(p).map(([a, b]) => `${a}=${b === null ? '壓力區' : b}`).join('、')}）`).join('；')}`);
  showToast(Object.keys(live).length ? `已採用 ${Object.keys(live).length} 套調參結果（驗證段 n≥12 且期望值為正者）` : '沒有通過驗證段的調參結果可採用', Object.keys(live).length ? 'success' : 'info');
  renderSwingLab(); try { renderEntrySignals(); } catch {}
}
function swingTuneClear() { localStorage.removeItem('swing-tuned-live'); showToast('已取消調參採用，回到預設參數', 'info'); renderSwingLab(); try { renderEntrySignals(); } catch {} }

// 驗證段切點：所有股票日期聯集的 70% 分位
function btSplitDate(stocks) {
  const dates = [...new Set(stocks.flatMap(s => (s.ohlcv || []).map(b => b.time)))].sort();
  return dates.length ? dates[Math.floor(dates.length * 0.7)] : null;
}
function btTwiiRet20Fn(twiiBars) {
  if (!twiiBars || twiiBars.length < 25) return null;
  const dates = twiiBars.map(b => b.time), closes = twiiBars.map(b => b.close);
  return (date) => {
    let lo = 0, hi = dates.length - 1, idx = -1;
    while (lo <= hi) { const mid = (lo + hi) >> 1; if (dates[mid] <= date) { idx = mid; lo = mid + 1; } else hi = mid - 1; }
    if (idx < 20) return null;
    return (closes[idx] - closes[idx - 20]) / closes[idx - 20] * 100;
  };
}
function labVerdict(v, base) {
  if (!v || !base || (v.trades || 0) < 15 || (base.trades || 0) < 15) return { k: 'na', t: '樣本不足' };
  // 回撤也要看：平均 R 更好但回撤深了 1R 以上，不算有效（賺得多但中途會被洗出場）
  const ddWorse = v.maxDD != null && base.maxDD != null && v.maxDD < base.maxDD - 1;
  if (v.avgR >= base.avgR + 0.10 && v.winRate >= base.winRate + 3 && !ddWorse) return { k: 'good', t: '✅ 有效' };
  if (v.avgR <= base.avgR - 0.10 || (ddWorse && v.avgR < base.avgR + 0.10)) return { k: 'bad', t: ddWorse && v.avgR > base.avgR - 0.10 ? '❌ 回撤更深' : '❌ 更差' };
  return { k: 'flat', t: ddWorse ? '➖ 期望值略佳但回撤更深' : '➖ 無明顯差異' };
}
// 是否為手機／低效能裝置：實驗室自動重跑只在電腦上做，手機請手動按（避免背景把頁面跑到被砍）
function isLowPowerDevice() {
  try { return (window.innerWidth || 1024) < 900 || (navigator.hardwareConcurrency || 8) <= 4 || /iPhone|iPad|Android/i.test(navigator.userAgent || ''); } catch { return false; }
}
// 自動重跑守門：實驗「開始」就先蓋章，上次開始距今 <1 天不再自動跑 ——
// 先前只在「完成」時記錄日期，頁面在實驗中途被砍掉 → 每輪掃描都重跑 → 每輪都被砍（崩潰迴圈）
function swingLabAutoDue() {
  try {
    if (isLowPowerDevice()) return false;
    const started = +(localStorage.getItem('swing-lab-attempt') || 0);
    if (Date.now() - started < 24 * 60 * 60 * 1000) return false;
    const last = JSON.parse(localStorage.getItem('swing-lab-result') || 'null');
    const age = last?.at ? tradingDaysBetween(last.at, twClock().date) : 99;
    return age >= 5;
  } catch { return false; }
}
// ── 實驗室排程：不用人按，掃描結束、休市時自動依序補跑過期的實驗 ───────────
// 規則：電腦（非手機）、非盤中、該實驗結果超過 2 個交易日（回測 5 日）、同一實驗 12 小時內不重複嘗試；
// 一次只跑一項（波段實驗室 → 當沖實驗室 → 歷史回測），避免把主機跑滿。
function labAttemptDue(key, hours) { const at = +(localStorage.getItem(`lab-attempt:${key}`) || 0); return Date.now() - at >= hours * 3600 * 1000; }
function labStamp(key) { try { localStorage.setItem(`lab-attempt:${key}`, String(Date.now())); } catch {} }
function labAgeDays(at) { return at ? tradingDaysBetween(at, twClock().date) : 99; }
function labSchedulePlan() {
  const ready = allStocks.filter(s => s.ohlcv?.length >= 80).length;
  if (isLowPowerDevice()) return { next: null, why: '手機／低效能裝置不自動跑，請在電腦上開著網站' };
  if (liveWindowTW() === 'open') return { next: null, why: '盤中不跑實驗，收盤後自動進行' };
  if (ready < 20) return { next: null, why: '掃描池資料不足 20 檔' };
  let swingAt = null, dayAt = null, btAt = null;
  try { swingAt = swingLabResult()?.at || null; } catch {}
  try { dayAt = getStrategyRank()?.at || null; } catch {}
  try { btAt = JSON.parse(localStorage.getItem('backtest-result') || 'null')?.at || null; } catch {}
  if (labAgeDays(swingAt) >= 2 && labAttemptDue('swing', 12)) return { next: 'swing', why: `波段實驗室結果 ${swingAt ? labAgeDays(swingAt) + ' 個交易日前' : '尚未執行'}` };
  if (labAgeDays(dayAt) >= 2 && labAttemptDue('day', 12)) return { next: 'day', why: `當沖實驗室結果 ${dayAt ? labAgeDays(dayAt) + ' 個交易日前' : '尚未執行'}` };
  if (labAgeDays(btAt) >= 5 && labAttemptDue('bt', 12)) return { next: 'bt', why: `歷史回測 ${btAt ? labAgeDays(btAt) + ' 個交易日前' : '尚未執行'}` };
  return { next: null, why: `三項實驗皆在期限內（波段 ${swingAt || '—'}、當沖 ${dayAt || '—'}、回測 ${btAt || '—'}）` };
}
let _labRunning = false;
async function labScheduler() {
  if (_labRunning) return null;
  const plan = labSchedulePlan();
  if (!plan.next) return plan;
  _labRunning = true;
  try {
    labStamp(plan.next);
    logSysError(`實驗室自動排程：開始 ${{ swing: '波段實驗室', day: '當沖實驗室', bt: '歷史回測' }[plan.next]}（${plan.why}）`);
    if (plan.next === 'swing') await runSwingLab();
    else if (plan.next === 'day') await runStrategyLab();
    else await runBacktest();
    try { renderLearningOverview(); renderEffectiveness(); } catch {}
  } catch (e) { logSysError(`實驗室自動排程失敗：${e?.message || e}`); }
  finally { _labRunning = false; }
  return plan;
}
function labScheduleTxt() {
  const plan = labSchedulePlan();
  return plan.next ? `⏱ 下一輪掃描後將自動執行：${{ swing: '波段實驗室', day: '當沖實驗室', bt: '歷史回測' }[plan.next]}（${plan.why}）` : `⏱ 自動排程：${plan.why}`;
}
async function runSwingLab() {
  const el = document.getElementById('swing-lab-body');
  try { localStorage.setItem('swing-lab-attempt', String(Date.now())); } catch {}
  const ready = allStocks.filter(s => s.ohlcv?.length >= 80);
  if (ready.length < 5) { if (el) el.innerHTML = '<p style="font-size:0.8rem;color:var(--text3)">歷史資料尚未就緒，請等掃描完成後再執行。</p>'; return null; }
  if (el) el.innerHTML = '<div class="adv-loading">實驗中（每個改法都跑全池 14 個月）...</div>';
  let regimeFn = null, twiiRet20 = null, kindMap = {};
  try { const tw = await fetchTWIIOHLC(14); regimeFn = makeRegimeFn(tw); twiiRet20 = btTwiiRet20Fn(tw); kindMap = regimeKindMap(tw); } catch {}
  const BASE = { rsiMax: 65, extMax: 1.05, scaleOut: true, regimeFn, resistTarget: true, pullback: true, volConfirm: true, frontRun: true, adxMin: 22, twiiRet20 };
  const split = btSplitDate(ready);
  const run = async (opts) => {
    const all = [];
    for (let i = 0; i < ready.length; i++) { try { all.push(...backtestStock(ready[i], opts)); } catch {} if (i % 25 === 24) await new Promise(r0 => setTimeout(r0, 0)); }
    const val = split ? all.filter(t => t.entryTime >= split) : all;
    const sum = tr => { const x = summarizeBacktest(tr); return { trades: x.trades || 0, winRate: x.winRate ?? 0, avgR: x.avgR ?? 0, pf: x.pf ?? null, maxDD: btMaxDD(tr) }; };
    return { all: sum(all), val: sum(val) };
  };
  const base = await run(BASE);
  const rows = [];
  for (let i = 0; i < SWING_VARIANTS.length; i++) {
    const v = SWING_VARIANTS[i];
    const r = await run({ ...BASE, ...v.opts });
    rows.push({ k: v.k, name: v.name, why: v.why, all: r.all, val: r.val, verdict: labVerdict(r.val, base.val) });
    if (el) { el.innerHTML = `<div class="adv-loading">實驗中... ${i + 1}/${SWING_VARIANTS.length}</div>`; await new Promise(r0 => setTimeout(r0, 0)); }
  }
  // 組合：把所有「有效」的改法疊在一起再驗一次（疊加不一定更好 —— 條件太多會訊號枯竭）
  const good = rows.filter(r => r.verdict.k === 'good');
  let combo = null;
  if (good.length >= 2) {
    const opts = Object.assign({}, BASE, ...good.map(r => SWING_VARIANTS.find(v => v.k === r.k).opts));
    const r = await run(opts);
    combo = { ks: good.map(r => r.k), all: r.all, val: r.val, verdict: labVerdict(r.val, base.val) };
  }
  // 策略庫：四種策略各自跑全池，驗證段再依「進場日的盤性」分組 —— 回答「哪種盤性該用哪一套」
  const strategies = [];
  for (const st of SWING_STRATEGIES) {
    const all = [];
    for (let i = 0; i < ready.length; i++) { try { all.push(...backtestStock(ready[i], { ...BASE, ...st.opts })); } catch {} if (i % 25 === 24) await new Promise(r0 => setTimeout(r0, 0)); }
    const val = split ? all.filter(t => t.entryTime >= split) : all;
    const sum = tr => { const x = summarizeBacktest(tr); return { trades: x.trades || 0, winRate: x.winRate ?? 0, avgR: x.avgR ?? 0, pf: x.pf ?? null, maxDD: btMaxDD(tr) }; };
    const byKind = {};
    for (const kind of ['trend', 'range', 'transition']) byKind[kind] = sum(val.filter(t => kindMap[t.entryTime] === kind));
    strategies.push({ k: st.k, name: st.name, desc: st.desc, all: sum(all), val: sum(val), byKind });
    if (el) { el.innerHTML = `<div class="adv-loading">策略庫驗證中... ${st.name}</div>`; await new Promise(r0 => setTimeout(r0, 0)); }
  }
  const champion = pickChampions(strategies);
  try {
    const prev = swingLabResult();
    for (const kind of ['trend', 'range', 'transition', 'overall']) {
      const a = prev?.champion?.[kind] ?? null, b = champion[kind] ?? null;
      if (prev && a !== b) learnLog('strategy', `${{ trend: '趨勢盤', range: '盤整盤', transition: '轉換中', overall: '整體' }[kind]}冠軍：${a ? SWING_STRATEGIES.find(x => x.k === a)?.name : '無'} → ${b ? SWING_STRATEGIES.find(x => x.k === b)?.name : '無優勢'}`);
    }
    learnLog('lab', `波段實驗室更新：驗證段 ${split} 之後，基準勝率 ${base.val.winRate}%／${base.val.avgR >= 0 ? '+' : ''}${base.val.avgR}R，有效改法 ${rows.filter(r => r.verdict.k === 'good').length} 項`);
  } catch {}
  // 目標導向調參：每種策略在訓練段找「期望值為正、回撤受控」下勝率最高的參數，驗證段打分
  const tuned = [];
  for (const st of SWING_STRATEGIES) {
    if (el) { el.innerHTML = `<div class="adv-loading">目標導向調參中... ${st.name}</div>`; await new Promise(r0 => setTimeout(r0, 0)); }
    try { const t = await tuneStrategy(st, ready, split, BASE, 'winrate', (i, n) => { if (el) el.innerHTML = `<div class="adv-loading">目標導向調參中... ${st.name} ${i}/${n}</div>`; }); if (t) tuned.push(t); } catch {}
  }
  const result = { at: twClock().date, universe: ready.length, split, hasRegime: !!regimeFn, hasKind: Object.keys(kindMap).length > 0, base, rows, combo, strategies, champion, tuned };
  try { localStorage.setItem('swing-lab-result', JSON.stringify(result)); } catch {}
  renderSwingLab();
  return result;
}
// 採用：使用者按下後，有效的改法變成實盤進場的硬門檻（可隨時取消）；每週自動重跑實驗更新判定
function swingLabAdopted() { try { return JSON.parse(localStorage.getItem('swing-lab-adopt') || '{}'); } catch { return {}; } }
function swingLabAdoptGood() {
  let r = null; try { r = JSON.parse(localStorage.getItem('swing-lab-result') || 'null'); } catch {}
  if (!r) return;
  const adopt = {};
  for (const row of r.rows) if (row.verdict.k === 'good') adopt[row.k] = true;
  localStorage.setItem('swing-lab-adopt', JSON.stringify(adopt));
  showToast(Object.keys(adopt).length ? `已採用 ${Object.keys(adopt).length} 項有效改法，下次掃描生效` : '目前沒有驗證有效的改法可採用', Object.keys(adopt).length ? 'success' : 'info');
  renderSwingLab();
  try { renderEntrySignals(); } catch {}
}
function swingLabClear() { localStorage.removeItem('swing-lab-adopt'); showToast('已取消採用，回到基準規則', 'info'); renderSwingLab(); try { renderEntrySignals(); } catch {} }
function renderSwingLab() {
  const el = document.getElementById('swing-lab-body');
  if (!el) return;
  let r = null; try { r = JSON.parse(localStorage.getItem('swing-lab-result') || 'null'); } catch {}
  const adopt = swingLabAdopted();
  const btn = `<button class="btn-primary" style="padding:6px 16px;font-size:0.76rem" onclick="runSwingLab()">▶ ${r ? '重新' : ''}執行實驗</button>`;
  const lowNote = (isLowPowerDevice() ? '<div style="font-size:0.68rem;color:var(--yellow);margin-bottom:6px">📱 手機／低效能裝置不自動重跑實驗（避免背景運算把頁面跑到被系統關閉）；要更新請在電腦上開啟，或在這裡手動執行並保持畫面開著。</div>' : '') + `<div style="font-size:0.68rem;color:var(--text3);margin-bottom:6px">${labScheduleTxt()}</div>`;
  if (!r) { el.innerHTML = `${lowNote}<p style="font-size:0.78rem;color:var(--text3);margin-bottom:8px">把 13 個「提高勝率的辦法」各自套回全池真實日 K，用最後 30% 時段的成績判定有沒有用。</p>${btn}`; return; }
  const cell = (x, base) => x.trades
    ? `<td style="text-align:right;font-family:var(--mono)">${x.trades}</td><td style="text-align:right;font-family:var(--mono);color:${base && x.winRate >= base.winRate + 3 ? 'var(--bull)' : base && x.winRate <= base.winRate - 3 ? 'var(--bear)' : 'var(--text1)'}">${x.winRate}%</td><td style="text-align:right;font-family:var(--mono);color:${x.avgR > 0 ? 'var(--bull)' : 'var(--bear)'}">${x.avgR > 0 ? '+' : ''}${x.avgR}</td><td style="text-align:right;font-family:var(--mono)" title="獲利因子／最大回撤(R)">${x.pf ?? '∞'}${x.maxDD != null ? `<span style="color:${base && x.maxDD < base.maxDD - 1 ? 'var(--bear)' : 'var(--text3)'};font-size:0.62rem"> ${x.maxDD}R</span>` : ''}</td>`
    : '<td colspan="4" style="color:var(--text3);text-align:center">無交易</td>';
  const vc = { good: 'var(--bull)', bad: 'var(--bear)', flat: 'var(--text3)', na: 'var(--text3)' };
  const rows = [...r.rows].sort((a, b) => ({ good: 0, flat: 1, na: 2, bad: 3 }[a.verdict.k] - { good: 0, flat: 1, na: 2, bad: 3 }[b.verdict.k]) || (b.val.avgR - a.val.avgR));
  const cur = currentSwingStrategy();
  const stratHTML = r.strategies?.length ? (() => {
    const kc = x => x && x.trades ? `<td style="text-align:right;font-family:var(--mono);color:${x.avgR > 0 ? 'var(--bull)' : 'var(--bear)'}" title="筆數 ${x.trades}・勝率 ${x.winRate}%">${x.avgR > 0 ? '+' : ''}${x.avgR}R<span style="color:var(--text3);font-size:0.62rem"> (${x.trades})</span></td>` : '<td style="text-align:right;color:var(--text3)">—</td>';
    const champTxt = ['trend', 'range', 'transition'].map(k => `${KIND_NAME[k]}：<b style="color:${r.champion?.[k] ? 'var(--bull)' : 'var(--bear)'}">${r.champion?.[k] ? SWING_STRATEGIES.find(x => x.k === r.champion[k])?.name : '無優勢'}</b>`).join('　');
    return `<div style="margin:4px 0 6px;font-size:0.76rem;font-weight:700;color:var(--text1)">🧭 策略庫 × 盤性（驗證段平均 R，括號為筆數）</div>
    <div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:0.72rem;color:var(--text2)">
      <tr style="color:var(--text3);font-size:0.66rem"><td style="padding:4px 6px">策略</td><td style="text-align:right;padding:4px 6px">趨勢盤</td><td style="text-align:right;padding:4px 6px">盤整盤</td><td style="text-align:right;padding:4px 6px">轉換中</td><td style="text-align:right;padding:4px 6px">驗證段全部</td><td style="text-align:right;padding:4px 6px">全段</td></tr>
      ${r.strategies.map(st => `<tr style="border-bottom:1px solid rgba(255,255,255,0.04)${cur.k === st.k ? ';background:rgba(34,197,94,0.06)' : ''}"><td style="padding:5px 6px"><b>${st.name}</b>${cur.k === st.k ? ' <span style="color:var(--bull);font-size:0.64rem">（現行）</span>' : ''}<br><span style="color:var(--text3);font-size:0.66rem">${st.desc}</span></td>${kc(st.byKind?.trend)}${kc(st.byKind?.range)}${kc(st.byKind?.transition)}${kc(st.val)}${kc(st.all)}</tr>`).join('')}
    </table></div>
    <div style="font-size:0.72rem;color:var(--text2);margin:6px 0 10px;line-height:1.7">冠軍 — ${champTxt}${r.hasKind ? '' : '<br><span style="color:var(--yellow)">⚠ 本輪無大盤資料，無法分盤性，只用驗證段全部</span>'}<br>
      今日盤性 <b>${KIND_NAME[cur.kind] || '不明'}</b> → 實盤採用 <b style="color:${cur.k ? 'var(--bull)' : 'var(--bear)'}">${cur.k ? cur.name : '無策略'}</b>${cur.stats ? `（驗證段 ${cur.stats.avgR > 0 ? '+' : ''}${cur.stats.avgR}R、勝率 ${cur.stats.winRate}%、n=${cur.stats.trades}）` : ''}${cur.noEdge ? '<span style="color:var(--bear)"> — 沒有經驗證的優勢，新訊號停發（設定頁可關閉「無優勢停發」）</span>' : ''}<br>
      <span style="color:var(--text3);font-size:0.66rem">每種盤性各取「驗證段 n≥12 且平均 R>0」中最高者；一個都沒有＝該盤性沒優勢。策略會隨每 5 個交易日的自動重跑切換。</span></div>`;
  })() : '';
  const live = tunedLive();
  const tuneHTML = r.tuned?.length ? (() => {
    const fmt = x => x && x.trades ? `${x.winRate}%／${x.avgR > 0 ? '+' : ''}${x.avgR}R／回撤 ${x.maxDD}R（n=${x.trades}）` : '無交易';
    const rowsT = r.tuned.map(t => {
      if (!t.best) return `<tr><td style="padding:5px 6px"><b>${t.name}</b></td><td colspan="3" style="padding:5px 6px;color:var(--text3)">訓練段沒有任何參數同時滿足 n≥25、期望值 ≥+0.1R、回撤 ≥${TUNE_TARGET.maxDD}R（試了 ${t.tried} 組）— 此策略在這個池子沒有可用的參數</td></tr>`;
      const v = t.best.val;
      const verdict = v.trades < 12 ? { t: '驗證段樣本不足', c: 'var(--text3)' }
        : v.avgR <= 0 ? { t: '❌ 驗證段期望值為負（訓練段過擬合）', c: 'var(--bear)' }
        : v.winRate >= TUNE_TARGET.winRate ? { t: `✅ 驗證段達 ${v.winRate}%`, c: 'var(--bull)' }
        : { t: `此池可達 ${v.winRate}%（目標 ${TUNE_TARGET.winRate}%）`, c: 'var(--yellow)' };
      const pTxt = Object.entries(t.best.params).map(([k, v2]) => `${{ rsiMax: 'RSI≤', stopATR: '停損≤', targetR: '目標', adxMin: 'ADX≥', decayStop: '時間衰減', timeStop: '時間停損' }[k] || k}${v2 === null ? '壓力區' : v2 === true ? '開' : v2 === false ? '關' : v2}${k === 'stopATR' ? 'ATR' : k === 'targetR' && v2 != null ? 'R' : k === 'timeStop' ? '日' : ''}`).join('・');
      return `<tr style="border-bottom:1px solid rgba(255,255,255,0.04)"><td style="padding:5px 6px"><b>${t.name}</b>${live[t.k] ? ' <span style="color:var(--bull);font-size:0.64rem">（已採用）</span>' : ''}<br><span style="color:var(--text3);font-size:0.66rem">${pTxt}</span>${t.maeMfe?.mae90 != null ? `<br><span style="color:var(--text3);font-size:0.66rem">實證：贏單 MAE90 ${t.maeMfe.mae90}R・MFE 中位 ${t.maeMfe.mfe50}R → 停損可收至 ${(t.maeMfe.mae90 * 1.2).toFixed(2)}R、停利設 ${t.maeMfe.mfe50}R 約半數到得了</span>` : ''}</td><td style="padding:5px 6px;font-family:var(--mono);font-size:0.68rem">${fmt(t.best.train)}</td><td style="padding:5px 6px;font-family:var(--mono);font-size:0.68rem">${fmt(v)}</td><td style="padding:5px 6px;color:${verdict.c};font-weight:700;white-space:nowrap">${verdict.t}</td></tr>`;
    }).join('');
    return `<div style="margin:10px 0 6px;font-size:0.76rem;font-weight:700;color:var(--text1)">🎯 目標導向調參（目標勝率 ${TUNE_TARGET.winRate}%、訓練段回撤 ≥${TUNE_TARGET.maxDD}R、期望值 ≥+0.1R）</div>
    <div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:0.72rem;color:var(--text2)">
      <tr style="color:var(--text3);font-size:0.66rem"><td style="padding:4px 6px">策略／最佳參數</td><td style="padding:4px 6px">訓練段 勝率／期望值／回撤</td><td style="padding:4px 6px">驗證段</td><td style="padding:4px 6px">判定</td></tr>${rowsT}
    </table></div>
    <div style="font-size:0.68rem;color:var(--text3);margin:6px 0 8px;line-height:1.6">勝率是「目標」，期望值與回撤是「底線」：調參只在底線內找最高勝率，驗證段數字才算數。達不到 ${TUNE_TARGET.winRate}% 代表這個池子與市況下，守住底線的勝率上限就是表上的數字 —— 這是誠實答案，不是演算法沒盡力。</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px"><button class="btn-ghost" style="padding:6px 14px;font-size:0.74rem" onclick="swingTuneAdopt()">🎯 採用調參參數（驗證段通過者）</button>${Object.keys(live).length ? `<button class="btn-ghost" style="padding:6px 14px;font-size:0.74rem;color:var(--text3)" onclick="swingTuneClear()">取消調參採用</button>` : ''}</div>`;
  })() : '';
  el.innerHTML = lowNote + stratHTML + tuneHTML + `
    <div style="font-size:0.72rem;color:var(--text3);margin-bottom:6px">${r.at}｜${r.universe} 檔｜驗證段＝${r.split} 之後${r.hasRegime ? '' : '｜⚠ 本輪無大盤資料，大盤濾網未生效'}｜基準＝實盤現行技術核心</div>
    <div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:0.72rem;color:var(--text2)">
      <tr style="color:var(--text3);font-size:0.66rem"><td style="padding:4px 6px">改法</td><td colspan="4" style="text-align:center;padding:4px 6px">驗證段（最後 30%）：筆數／勝率／平均R／獲利因子 回撤</td><td colspan="4" style="text-align:center;padding:4px 6px">全段</td><td style="padding:4px 6px">判定</td></tr>
      <tr style="font-weight:700;border-bottom:1px solid var(--border)"><td style="padding:5px 6px">基準（現行）</td>${cell(r.base.val)}${cell(r.base.all)}<td style="padding:5px 6px;color:var(--text3)">—</td></tr>
      ${rows.map(x => `<tr style="border-bottom:1px solid rgba(255,255,255,0.04)"><td style="padding:5px 6px"><b>${x.name}</b>${adopt[x.k] ? ' <span style="color:var(--bull);font-size:0.64rem">（已採用）</span>' : ''}<br><span style="color:var(--text3);font-size:0.66rem">${x.why}</span></td>${cell(x.val, r.base.val)}${cell(x.all, r.base.all)}<td style="padding:5px 6px;color:${vc[x.verdict.k]};font-weight:700;white-space:nowrap">${x.verdict.t}</td></tr>`).join('')}
      ${r.combo ? `<tr style="border-top:1px solid var(--border);font-weight:700"><td style="padding:5px 6px">疊加全部有效改法<br><span style="color:var(--text3);font-size:0.66rem;font-weight:400">${r.combo.ks.join('＋')}</span></td>${cell(r.combo.val, r.base.val)}${cell(r.combo.all, r.base.all)}<td style="padding:5px 6px;color:${vc[r.combo.verdict.k]}">${r.combo.verdict.t}</td></tr>` : ''}
    </table></div>
    <div style="font-size:0.68rem;color:var(--text3);margin:6px 0 8px;line-height:1.6">判定只看驗證段（避免過擬合）：n≥15、勝率 ≥基準+3pp 且平均 R ≥基準+0.10 才算有效。勝率高但平均 R 變差的改法（如固定 1.5R）會被判「更差」— 系統看的是期望值，不是勝率。只回測技術核心；籌碼／基本面／新聞的歷史快照無免費資料，它們的有效性由「AI 訊號成績單」的情境分組統計驗證。</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap">${btn}<button class="btn-ghost" style="padding:6px 14px;font-size:0.74rem" onclick="swingLabAdoptGood()">✅ 採用所有有效改法</button>${Object.keys(adopt).length ? `<button class="btn-ghost" style="padding:6px 14px;font-size:0.74rem;color:var(--text3)" onclick="swingLabClear()">取消採用（${Object.keys(adopt).length} 項）</button>` : ''}</div>`;
}

// ── 週一開盤前情勢簡報 ──────────────────────────────────────────────────────
// 每週一 08:00（台北時間）自動生成：上週收在哪、隔夜與國際情勢、本週有什麼
// 事件與數據、持倉怎麼佈局、有哪些交易機會 —— 並推送 Telegram。
// 全部取自系統既有資料，不新增外部相依；沒有的資料就誠實標明「無」。

function twClock() {
  // 取台北時區的年/月/日/時/分/星期
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei', hour12: false,
    year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short' })
    .formatToParts(new Date());
  const g = t => p.find(x => x.type === t)?.value;
  return { date: `${g('year')}-${g('month')}-${g('day')}`, hour: +g('hour'), minute: +g('minute'), wd: g('weekday') };
}

// 以「本週一的日期」當識別，確保同一週只推一次
function weekKey() {
  const t = twClock();
  const d = new Date(`${t.date}T00:00:00Z`);
  const dow = d.getUTCDay();                        // 0=Sun
  const back = dow === 0 ? 6 : dow - 1;
  d.setUTCDate(d.getUTCDate() - back);
  return d.toISOString().slice(0, 10);
}

// 本週內的既有行事曆事件（資金流動事件表已涵蓋法說會、除權息、結算、作帳等）
function weekEvents() {
  const out = [];
  const now = new Date();
  const end = new Date(now.getTime() + 7 * 86400000);
  for (const e of getCapitalFlowEvents()) if (e.date >= new Date(now.getTime() - 86400000) && e.date <= end) out.push(e);
  // 每月 10 日前為上市櫃月營收公布期
  const t = twClock();
  const dom = +t.date.slice(8, 10);
  if (dom <= 10) out.push({ name: '月營收公布期', desc: '上市櫃公司需於每月 10 日前公布上月營收，個股易因營收數字跳動', dir: 'mix', date: now });
  return out;
}

// 交易日判定：週六日一律不推播。國定假日盤前無法從資料判定，
// 但 09:00 之後可用「今日是否有即時成交」偵測（見 marketTradedToday）。
function isTradingDayTW() {
  const wd = twClock().wd;
  return wd !== 'Sat' && wd !== 'Sun';
}

// 推播時段守門：只在交易日的 08:30–13:35（台北時間）推播。
// 過去只擋假日、沒擋時段 —— 掃描在半夜跑到就會推訊號（實際發生過 00:32 推播）。
// 資料本身（盤後法人、隔夜美股）半夜確實會更新，但那時推播對使用者沒有可行動性，
// 一律留到隔日盤前的排程報告一起呈現。
function inNotifyWindow() {
  if (!isTradingDayTW()) return false;
  const t = twClock();
  const m = t.hour * 60 + t.minute;
  // 08:30 盤前 → 13:30 收盤 → 14:30 盤後定價交易撮合。
  // 盤後定價（14:00–14:30 申報、依收盤價成交）仍可下單，故納入可推播時段。
  return m >= 8 * 60 + 30 && m <= 14 * 60 + 30;
}

// 盤後總結時段：三大法人買賣超約 16:00 公布，這才是規劃「明天怎麼做」的關鍵資料。
// 盤中無法行動的資訊集中在這裡一次送出，一天一則，不洗版。
function inAfterCloseWindow() {
  if (!isTradingDayTW()) return false;
  const t = twClock();
  const m = t.hour * 60 + t.minute;
  return m >= 16 * 60 + 30 && m <= 21 * 60;
}

// 今天市場是否真的有開（僅盤中之後可判定）：任一檔有今日的即時分鐘資料即為有開盤
function marketTradedToday() {
  const today = twClock().date;
  for (const s of allStocks.slice(0, 12)) {
    const bars = getIntradayBars(s.id, 5);
    if (bars.length && String(bars[bars.length - 1].time).slice(0, 10) === today) return true;
  }
  return null;   // 無法判定（尚未累積盤中資料）
}

// 三大法人與量能的白話摘要（多份報告共用）
function instAndVolumeSummary() {
  const out = [];
  const it = outlookData.instTotal;
  if (it) {
    const f = (n) => `${n >= 0 ? '+' : ''}${Math.round(n).toLocaleString()} 張`;
    out.push(`外資 ${f(it.foreign)}／投信 ${f(it.investment)}／自營商 ${f(it.dealer)}`);
  }
  try { const mb = marketBreadthAll(); if (mb) out.push(`全市場 上漲 ${mb.up}／下跌 ${mb.down} 家（漲停 ${mb.lu}／跌停 ${mb.ld}）— ${mb.ratio >= 0.65 ? '普漲' : mb.ratio <= 0.35 ? '普跌' : '漲跌互見'}${mb.date ? `（${mb.date.slice(5)}）` : ''}`); } catch {}
  const tv = outlookData.turnover;
  if (tv) out.push(`大盤成交 ${(tv.amount / 1e8).toFixed(0)} 億（20 日均量的 ${tv.ratio.toFixed(2)} 倍）— ${tv.verdict.split(' —')[0]}`);
  // 掃描池的量能變化（今日量 vs 20 日均量的中位數）
  const ratios = allStocks.filter(s => s.analysis?.volMA > 0)
    .map(s => s.analysis.lastVol / s.analysis.volMA).sort((a, b) => a - b);
  if (ratios.length >= 5) {
    const med = ratios[Math.floor(ratios.length / 2)];
    out.push(`個股量能中位數為均量的 ${med.toFixed(2)} 倍（${med >= 1.2 ? '普遍放量' : med <= 0.8 ? '普遍量縮' : '量能持平'}）`);
  }
  return out;
}

// 大戶掛單真假判定摘要（盤中才有五檔資料；盤前誠實說明無資料）
function whaleOrderSummary() {
  if (!_whaleResults?.length) return { has: false, txt: '目前未偵測到大戶大量買超或掛單訊號' };
  const withBook = _whaleResults.filter(r => r.book);
  const fake = _whaleResults.filter(r => r.trap.some(x => x.includes('掛單撐盤假象')));
  const clean = _whaleResults.filter(r => !r.trap.length);
  const lines = [];
  if (clean.length) lines.push(`通過陷阱檢查：${clean.slice(0, 3).map(r => `${r.s.name}(${r.s.id})`).join('、')}`);
  if (fake.length) lines.push(`⚠ 疑似假掛單（大量掛買但股價貼盤中低點）：${fake.map(r => `${r.s.name}(${r.s.id})`).join('、')}`);
  const trapped = _whaleResults.filter(r => r.trap.length && !fake.includes(r));
  if (trapped.length) lines.push(`⚠ 其他陷阱跡象：${trapped.slice(0, 3).map(r => `${r.s.name}(${r.s.id})：${r.trap[0].split(' —')[0]}`).join('；')}`);
  if (!withBook.length) lines.push('（盤前無五檔掛單資料，掛單真假需開盤後才能判定）');
  return { has: true, txt: lines.join('\n'), clean, fake };
}

// AI 推薦（紙上追蹤中）的持倉是否需要平倉
function checkAiSignalExits() {
  const open = getAiSignals().filter(t => t.status === 'open');
  const out = [];
  for (const t of open) {
    const s = allStocks.find(x => x.id === t.id);
    if (!s?.analysis) continue;
    const px = s.analysis.price;
    const div = exDivAdjust(s.ohlcv, t.date);
    const stop = t.stop - div, tgt = t.t1 != null ? t.t1 - div : null;
    const ret = (px + div - t.entry) / t.entry * 100;
    let action = null;
    if (px <= stop) action = `🔴 已跌破停損 ${stop.toFixed(2)} — 訊號失效，若有跟單應平倉`;
    else if (tgt != null && px >= tgt) action = `🟢 已達目標 ${tgt.toFixed(2)} — 可減碼鎖利`;
    else if (px <= stop * 1.02) action = `🟡 逼近停損 ${stop.toFixed(2)} — 留意跌破`;
    if (action) out.push({ t, px, ret, action });
  }
  return out;
}

function buildWeeklyBrief() {
  const ready = allStocks.filter(s => s.analysis);
  if (ready.length < 5) return null;
  const t = twClock();

  // ① 大盤與國際情勢
  const norm = Math.round(outlookData.norm ?? 0);
  const regime = norm >= 35 ? '偏多' : norm >= 15 ? '中性偏多' : norm <= -35 ? '偏空' : norm <= -15 ? '中性偏空' : '中性盤整';
  const fac = sym => outlookData.factors?.find(f => f.sym === sym);
  const intl = [];
  for (const [sym, label] of [['^SOX', '費半'], ['^GSPC', 'S&P500'], ['^IXIC', '那斯達克']]) {
    const f = fac(sym);
    if (f?.chg5 != null) intl.push(`${label} 週線 ${f.chg5 >= 0 ? '+' : ''}${f.chg5.toFixed(1)}%`);
  }
  const vix = fac('^VIX');
  const ov = outlookData.overnight;

  // ② 上週市場寬度（掃描池）
  const bullN = ready.filter(s => verdictScore(s) >= getThreshold('bull')).length;
  const bearN = ready.filter(s => verdictScore(s) <= getThreshold('bear')).length;

  // ③ 新聞指向（近 7 日，已由新聞解讀模組彙整）
  const newsSec = _newsSignals ? Object.entries(_newsSignals.sectors)
    .filter(([, v]) => Math.abs(v.score) >= 2)
    .sort((a, b) => Math.abs(b[1].score) - Math.abs(a[1].score)).slice(0, 4) : [];
  const newsStk = _newsSignals ? Object.entries(_newsSignals.stocks)
    .filter(([, v]) => v.score !== 0)
    .sort((a, b) => Math.abs(b[1].score) - Math.abs(a[1].score)).slice(0, 4) : [];

  // ④ 本週事件
  const evts = weekEvents();

  // ④-b 假日期間（週五收盤後至今）發布的新聞 —— 週一開盤前最需要消化的部分
  const holidayNews = (() => {
    const news = _newsRaw || [];
    const now = Date.now();
    const cutoff = now - 3.2 * 86400000;          // 約週五盤後至今
    return news.filter(n => n.ts && n.ts >= cutoff)
      .filter(n => { const d = new Date(n.ts).getDay(); return d === 0 || d === 6 || d === 5; })
      .slice(0, 6);
  })();

  // ④-c 美股（夜盤／週五收盤）與法人量能
  const usClose = [];
  for (const [sym, label] of [['^DJI', '道瓊'], ['^GSPC', 'S&P500'], ['^IXIC', '那斯達克'], ['^SOX', '費半']]) {
    const f = fac(sym);
    if (f?.chg1 != null) usClose.push(`${label} ${f.chg1 >= 0 ? '+' : ''}${f.chg1.toFixed(2)}%`);
  }
  const instVol = instAndVolumeSummary();
  const whale = whaleOrderSummary();

  // ⑤ 持倉佈局
  const holdRows = getHoldings().map(h => {
    const r = checkHoldingExit(h);
    const s = allStocks.find(x => x.id === h.id);
    if (!r) return { h, plan: '尚未取得分析資料，等本輪掃描完成後再評估', level: 'hold', pending: true };
    const v = s ? getVerdict(s) : null;
    const sec = s?.sector;
    const newsHit = sec && _newsSignals?.sectors[sec] && Math.abs(_newsSignals.sectors[sec].score) >= 2
      ? `（${sec}族群本週新聞面${_newsSignals.sectors[sec].score > 0 ? '偏多' : '偏空'}）` : '';
    let plan;
    if (r.level === 'exit') plan = `本週優先處理：${r.reasons[0]}。反彈即減碼，不要凹`;
    else if (r.level === 'watch') plan = `留意：${r.reasons[0]}。續抱但停損上移，跌破 ${r.h.stop} 出場`;
    else plan = norm <= -15
      ? `結構仍健康，但大盤偏空 — 續抱不加碼，停損守 ${r.h.stop}`
      : `結構健康，續抱。停損 ${r.h.stop}${r.h.t1 ? `，接近 ${r.h.t1} 可減碼一半` : '，上方無壓力則移動停利'}`;
    return { h, r, v, plan: plan + newsHit, level: r.level, retPct: r.retPct };
  });

  // ⑥ 交易機會（沿用推薦引擎的同一套標準，維持全站一致）
  const picks = computeEntrySignals();
  const longs = [], swings = [];
  for (const pk of picks.slice(0, 6)) (classifyLongTerm(pk.s) ? longs : swings).push(pk);

  // ⑦ 本週操作基調
  let tone;
  if (norm >= 15 && bullN > bearN) tone = '順勢偏多：可依建議區間分批進場，但仍守紀律停損';
  else if (norm <= -15 || bearN > bullN * 1.5) tone = '保守應對：降低部位與進場頻率，優先處理弱勢持股';
  else tone = '中性觀望：等突破表態再加碼，區間內高賣低買為主';
  if (vix?.price >= 25) tone += `；VIX ${vix.price.toFixed(1)} 偏高，波動放大請縮小單筆部位`;

  return { t, norm, regime, intl, vix, ov, bullN, bearN, total: ready.length,
           newsSec, newsStk, evts, holidayNews, usClose, instVol, whale,
           holdRows, longs, swings, tone, at: new Date().toISOString().slice(0, 16).replace('T', ' ') };
}

function renderWeeklyBrief() {
  const el = document.getElementById('weekly-brief-body');
  if (!el) return;
  const b = buildWeeklyBrief();
  if (!b) { el.innerHTML = '<div class="adv-loading">等待掃描完成後生成本週佈局...</div>'; return; }
  const c = b.norm >= 15 ? 'var(--bull)' : b.norm <= -15 ? 'var(--bear)' : 'var(--yellow)';
  const lvIcon = { exit: '🔴', watch: '🟡', hold: '🟢' };

  el.innerHTML = `
    <div style="padding:10px 12px;border-radius:8px;background:${c}0d;border-left:3px solid ${c};margin-bottom:10px">
      <div style="font-size:0.84rem;font-weight:700;color:${c}">本週基調：${b.tone}</div>
      <div style="font-size:0.73rem;color:var(--text3);margin-top:3px">
        大盤研判 ${b.regime}（${b.norm > 0 ? '+' : ''}${b.norm}）｜掃描池 多 ${b.bullN} / 空 ${b.bearN} / 共 ${b.total} 檔
        ${b.intl.length ? `<br>國際：${b.intl.join('・')}` : ''}
        ${b.vix?.price != null ? `｜VIX ${b.vix.price.toFixed(1)}` : ''}
        ${b.ov?.adr ? `<br>隔夜：台積電 ADR ${b.ov.adr.chg1 >= 0 ? '+' : ''}${b.ov.adr.chg1}%${b.ov.premium != null ? `（溢價 ${b.ov.premium >= 0 ? '+' : ''}${b.ov.premium}%）` : ''}` : ''}
      </div>
    </div>

    ${b.usClose?.length ? `<div style="margin-bottom:9px">
      <div style="font-size:0.76rem;font-weight:700;color:var(--text2);margin-bottom:3px">🌙 美股最新收盤</div>
      <div style="font-size:0.75rem;color:var(--text2)">${b.usClose.join('・')}</div>
    </div>` : ''}

    ${b.instVol?.length ? `<div style="margin-bottom:9px">
      <div style="font-size:0.76rem;font-weight:700;color:var(--text2);margin-bottom:3px">💰 籌碼與量能</div>
      <div style="font-size:0.75rem;color:var(--text2);line-height:1.7">${b.instVol.map(x => '・' + x).join('<br>')}</div>
    </div>` : ''}

    ${b.whale?.txt ? `<div style="margin-bottom:9px">
      <div style="font-size:0.76rem;font-weight:700;color:var(--text2);margin-bottom:3px">🐋 大戶動向與掛單判定</div>
      <div style="font-size:0.75rem;color:var(--text2);line-height:1.7">${b.whale.txt.replace(/\n/g, '<br>')}</div>
    </div>` : ''}

    ${b.holidayNews?.length ? `<div style="margin-bottom:9px">
      <div style="font-size:0.76rem;font-weight:700;color:var(--text2);margin-bottom:3px">🗞 假日期間發布的新聞</div>
      <div style="font-size:0.75rem;color:var(--text2);line-height:1.7">${b.holidayNews.map(n => `・${n.headline}<span style="color:var(--text3)">（${n.date}${n.source ? '・' + n.source : ''}）</span>`).join('<br>')}</div>
    </div>` : ''}

    ${b.evts.length ? `<div style="margin-bottom:9px">
      <div style="font-size:0.76rem;font-weight:700;color:var(--text2);margin-bottom:3px">📅 本週事件</div>
      <div style="font-size:0.75rem;color:var(--text2);line-height:1.7">${b.evts.map(e => `・<b>${e.name}</b> — ${e.desc}`).join('<br>')}</div>
    </div>` : ''}

    ${(b.newsSec.length || b.newsStk.length) ? `<div style="margin-bottom:9px">
      <div style="font-size:0.76rem;font-weight:700;color:var(--text2);margin-bottom:3px">📰 近一週新聞指向</div>
      <div style="font-size:0.75rem;color:var(--text2);line-height:1.7">
        ${b.newsSec.length ? `產業：${b.newsSec.map(([s, v]) => `<span style="color:${v.score > 0 ? 'var(--bull)' : 'var(--bear)'}">${s}${v.score > 0 ? '偏多' : '偏空'}</span>`).join('・')}<br>` : ''}
        ${b.newsStk.length ? `個股：${b.newsStk.map(([id, v]) => `<span style="color:${v.score > 0 ? 'var(--bull)' : 'var(--bear)'}">${v.name}(${id})</span>`).join('・')}` : ''}
      </div>
    </div>` : '<div style="font-size:0.73rem;color:var(--text3);margin-bottom:9px">📰 近一週無明確指向特定產業或個股的新聞</div>'}

    <div style="margin-bottom:9px">
      <div style="font-size:0.76rem;font-weight:700;color:var(--text2);margin-bottom:3px">📌 持倉佈局（${b.holdRows.length} 檔）</div>
      ${b.holdRows.length ? b.holdRows.map(r => `
        <div style="font-size:0.75rem;color:var(--text2);line-height:1.65;padding:4px 0;border-bottom:1px solid var(--border)">
          ${lvIcon[r.level] || '⏳'} <b>${r.h.name}(${r.h.id})</b>
          ${r.retPct != null ? `<span style="font-family:var(--mono);color:${r.retPct >= 0 ? 'var(--bull)' : 'var(--bear)'}">${r.retPct >= 0 ? '+' : ''}${r.retPct.toFixed(2)}%</span>` : ''}
          <br><span style="color:var(--text3)">${r.plan}</span>
        </div>`).join('')
        : '<div style="font-size:0.75rem;color:var(--text3)">目前無持倉 — 可從下方交易機會挑選，或維持空手等待更好的進場點</div>'}
    </div>

    <div>
      <div style="font-size:0.76rem;font-weight:700;color:var(--text2);margin-bottom:3px">🎯 本週交易機會</div>
      ${(b.longs.length || b.swings.length) ? `
        ${b.longs.length ? `<div style="font-size:0.75rem;color:var(--text2);line-height:1.7">🏛 可長期持有：${b.longs.map(p => `${p.s.name}(${p.s.id}) 進場 ${p.p.lo}~${p.p.hi}／停損 ${p.p.stop}`).join('；')}</div>` : ''}
        ${b.swings.length ? `<div style="font-size:0.75rem;color:var(--text2);line-height:1.7">📈 短期波段：${b.swings.map(p => `${p.s.name}(${p.s.id}) 進場 ${p.p.lo}~${p.p.hi}／停損 ${p.p.stop}`).join('；')}</div>` : ''}`
        : '<div style="font-size:0.75rem;color:var(--text3)">本週開盤前無符合條件的標的 — 標準較嚴，寧可空手也不硬給訊號</div>'}
    </div>
    <div style="font-size:0.66rem;color:var(--text3);margin-top:8px">生成於 ${b.at}｜⚠ 規則化分析，僅供參考，非投資建議</div>`;
  return b;
}

// 週一 09:30 起自動推送（同一週只推一次；錯過時間仍會在下次掃描補推）
function notifyWeeklyBrief() {
  const t = twClock();
  if (!inNotifyWindow()) return;                   // 假日與非交易時段不推
  if (t.wd !== 'Mon') return;
  // 09:30 才推：五檔掛單是盤中資料，盤前拿不到 —— 等開盤半小時後
  // 大戶掛單真假、開盤走勢、量能才有實際數據可判斷
  if (t.hour * 60 + t.minute < 9 * 60 + 30) return;
  const wk = weekKey();
  if (localStorage.getItem('tg-weekly') === wk) return;
  const b = buildWeeklyBrief();
  if (!b) return;                                  // 資料未就緒，下輪再試
  logSignal('brief', '本週開盤佈局已推送', '週一盤前：假日新聞/數據＋美股夜盤＋籌碼綜合佈局建議', { dedupKey: 'weekly' });
  localStorage.setItem('tg-weekly', wk);
  if (!tgWants('sig')) return;

  const lvIcon = { exit: '🔴', watch: '🟡', hold: '🟢' };
  const lines = [];
  lines.push(`🗓 本週佈局　${t.date}（週一）09:30`);
  lines.push('');
  lines.push(`【大盤】${b.regime}（${b.norm > 0 ? '+' : ''}${b.norm}）｜掃描池 多 ${b.bullN} / 空 ${b.bearN} / 共 ${b.total} 檔`);
  if (b.intl.length) lines.push(`【國際】${b.intl.join('・')}${b.vix?.price != null ? `｜VIX ${b.vix.price.toFixed(1)}` : ''}`);
  if (b.ov?.adr) lines.push(`【隔夜】台積電 ADR ${b.ov.adr.chg1 >= 0 ? '+' : ''}${b.ov.adr.chg1}%${b.ov.premium != null ? `（溢價 ${b.ov.premium >= 0 ? '+' : ''}${b.ov.premium}%）` : ''}`);
  if (b.evts.length) { lines.push(''); lines.push('【本週事件】'); b.evts.forEach(e => lines.push(`・${e.name} — ${e.desc}`)); }
  if (b.newsSec.length || b.newsStk.length) {
    lines.push(''); lines.push('【近一週新聞指向】');
    if (b.newsSec.length) lines.push(`產業：${b.newsSec.map(([s, v]) => `${s}${v.score > 0 ? '偏多' : '偏空'}`).join('、')}`);
    if (b.newsStk.length) lines.push(`個股：${b.newsStk.map(([id, v]) => `${v.name}(${id})${v.score > 0 ? '利多' : '利空'}`).join('、')}`);
  }
  if (b.usClose?.length) { lines.push(''); lines.push(`【美股收盤】${b.usClose.join('・')}`); }
  if (b.instVol?.length) { lines.push(''); lines.push('【籌碼與量能】'); b.instVol.forEach(x => lines.push(`・${x}`)); }
  if (b.whale?.txt) { lines.push(''); lines.push('【大戶動向與掛單判定】'); lines.push(b.whale.txt); }
  if (b.holidayNews?.length) {
    lines.push(''); lines.push('【假日期間發布的新聞】');
    b.holidayNews.forEach(n => lines.push(`・${n.headline}（${n.date}${n.source ? '・' + n.source : ''}）`));
  }
  lines.push(''); lines.push('【持倉佈局】');
  if (b.holdRows.length) b.holdRows.forEach(r => {
    lines.push(`${lvIcon[r.level] || '⏳'} ${r.h.name}(${r.h.id})${r.retPct != null ? ` ${r.retPct >= 0 ? '+' : ''}${r.retPct.toFixed(2)}%` : ''}`);
    lines.push(`　${r.plan}`);
  });
  else lines.push('目前無持倉');
  lines.push(''); lines.push('【本週交易機會】');
  if (b.longs.length || b.swings.length) {
    b.longs.forEach(p => lines.push(`🏛 ${p.s.name}(${p.s.id})　進場 ${p.p.lo}~${p.p.hi}｜停損 ${p.p.stop}｜${p.p.holdOn ? '無壓力續抱' : `目標 ${p.p.t1}`}`));
    b.swings.forEach(p => lines.push(`📈 ${p.s.name}(${p.s.id})　進場 ${p.p.lo}~${p.p.hi}｜停損 ${p.p.stop}｜${p.p.holdOn ? '無壓力續抱' : `目標 ${p.p.t1}`}`));
  } else lines.push('無符合條件的標的（標準較嚴，寧可空手）');
  lines.push(''); lines.push(`【本週基調】${b.tone}`);
  lines.push(''); lines.push('⚠ 規則化分析，僅供參考，非投資建議');
  tgPush(lines.join('\n'));
}

// ── 每日 09:00 市場簡報 ────────────────────────────────────────────────────
function buildDailyBrief() {
  const ready = allStocks.filter(s => s.analysis);
  if (ready.length < 5) return null;
  const norm = Math.round(outlookData.norm ?? 0);
  const regime = norm >= 35 ? '偏多' : norm >= 15 ? '中性偏多' : norm <= -35 ? '偏空' : norm <= -15 ? '中性偏空' : '中性盤整';
  const fac = sym => outlookData.factors?.find(f => f.sym === sym);
  const us = [];
  for (const [sym, label] of [['^SOX', '費半'], ['^GSPC', 'S&P500'], ['^IXIC', '那斯達克']]) {
    const f = fac(sym);
    if (f?.chg1 != null) us.push(`${label} ${f.chg1 >= 0 ? '+' : ''}${f.chg1.toFixed(2)}%`);
  }
  const focus = [...ready].sort((a, b) => verdictScore(b) - verdictScore(a)).slice(0, 5)
    .map(s => ({ s, v: getVerdict(s) }));
  const holdings = getHoldings().map(h => checkHoldingExit(h)).filter(Boolean);
  const exits = holdings.filter(r => r.level === 'exit');
  const watches = holdings.filter(r => r.level === 'watch');
  return {
    norm, regime, us, vix: fac('^VIX'), ov: outlookData.overnight,
    instVol: instAndVolumeSummary(), focus, holdings, exits, watches,
    picks: computeEntrySignals().slice(0, 4),
    date: twClock().date,
  };
}

// ── 每日 08:30 盤前簡報 ─────────────────────────────────────────────────────
// 開盤前 30 分鐘：昨收＋美股夜盤＋隔夜新聞＋今日數據事件 → 開盤研判與交易重點。
// 每一節都「有資料才寫」；連基本盤（掃描池／美股）都沒有就整份不發，不硬湊。
function buildPreOpen() {
  const ready = allStocks.filter(s => s.analysis);
  if (ready.length < 5) return null;
  const fac = sym => outlookData.factors?.find(f => f.sym === sym);

  // ① 昨日收盤與市場寬度
  const twii = fac('^TWII');
  const bullN = ready.filter(s => verdictScore(s) >= getThreshold('bull')).length;
  const bearN = ready.filter(s => verdictScore(s) <= getThreshold('bear')).length;
  const norm = Math.round(outlookData.norm ?? 0);
  const regime = norm >= 35 ? '偏多' : norm >= 15 ? '中性偏多' : norm <= -35 ? '偏空' : norm <= -15 ? '中性偏空' : '中性盤整';

  // ② 美股夜盤收盤
  const us = [];
  for (const [sym, label] of [['^DJI', '道瓊'], ['^GSPC', 'S&P500'], ['^IXIC', '那斯達克'], ['^SOX', '費半']]) {
    const f = fac(sym);
    if (f?.chg1 != null) us.push(`${label} ${f.chg1 >= 0 ? '+' : ''}${f.chg1.toFixed(2)}%`);
  }
  const vix = fac('^VIX');
  const ov = outlookData.overnight;

  // ③ 開盤方向研判（ADR/EWT 隱含跳空 — 與當沖紀律同一套邏輯）
  let openCall = null;
  if (ov?.adr?.chg1 != null) {
    const c = ov.adr.chg1;
    openCall = c > 2.5 ? `台積電 ADR ${c >= 0 ? '+' : ''}${c}% — 預期大幅開高，追價風險極高：開高逾 2% 的標的不追，等回測缺口`
      : c > 1 ? `台積電 ADR +${c}% — 預期開高，開盤價超過建議區上緣就別追，等拉回`
      : c < -2 ? `台積電 ADR ${c}% — 預期大幅開低，昨日動能訊號先視為失效，開盤 30 分不接刀`
      : c < -0.5 ? `台積電 ADR ${c}% — 可能小幅開低，開低逾 0.5% 的當沖標的依紀律放棄`
      : `台積電 ADR ${c >= 0 ? '+' : ''}${c}% 持平 — 無不利跳空，昨日訊號有效性維持`;
    if (ov.premium != null) openCall += `（ADR 溢價 ${ov.premium >= 0 ? '+' : ''}${ov.premium}%）`;
  }

  // ④ 隔夜新聞（昨 16:00 後發布）與新聞面指向
  const cutoff = Date.now() - 18 * 60 * 60 * 1000;
  const nightNews = (_newsRaw || []).filter(n => n.ts && n.ts >= cutoff).slice(0, 5);
  const newsSec = _newsSignals ? Object.entries(_newsSignals.sectors)
    .filter(([, v]) => Math.abs(v.score) >= 2)
    .sort((a, b) => Math.abs(b[1].score) - Math.abs(a[1].score)).slice(0, 3) : [];

  // ⑤ 今日數據事件（weekEvents 的 date 為 Date 物件，取台北當日者）
  const todayIso = twClock().date;
  const todayEvts = (weekEvents() || []).filter(e => {
    try {
      const d = e.date instanceof Date ? e.date : new Date(e.date);
      return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei' }).format(d) === todayIso;
    } catch { return false; }
  });

  // ⑤-b 近日重要數據倒數（3 天內）＋事前方向判讀 — 原獨立推播，併入盤前
  // 只列 1~5「日曆日」後的（今日事件已在【今日數據】段，避免同一事件列兩次）
  const evtsSoon = imminentEvents(5).filter(e => e.days >= 1);

  // ⑥ 持倉與交易重點（昨收資料的評估 — 開盤後 09:30 另有追蹤版）
  const holdings = getHoldings().map(h => checkHoldingExit(h)).filter(Boolean);
  const exits = holdings.filter(r => r.level === 'exit');
  const watches = holdings.filter(r => r.level === 'watch');
  const picks = computeEntrySignals().slice(0, 3);
  const days = computeDayTradePicks().slice(0, 2);

  // ⑦ 重點關注（原獨立推播，併入盤前；與進場訊號重複者不再列）
  let focus = [];
  try {
    const pickIds = new Set(picks.map(p => p.s.id));
    focus = (computeFocusStocks().daily || []).filter(f => !pickIds.has(f.s.id)).slice(0, 3);
  } catch {}

  // ⑧ 族群資金輪動：今天優先看哪個族群
  let rotation = null;
  try {
    const secs = sectorStats().filter(g => g.rotation);
    const inflow = secs.filter(g => g.rotation.state === 'in').sort((a, b) => b.rotation.accel - a.rotation.accel).slice(0, 3);
    const outflow = secs.filter(g => g.rotation.state === 'out').sort((a, b) => a.rotation.accel - b.rotation.accel).slice(0, 2);
    if (inflow.length || outflow.length) rotation = { inflow, outflow };
  } catch {}

  return { date: twClock().date, twii, bullN, bearN, total: ready.length, norm, regime,
           us, vix, ov, openCall, nightNews, newsSec, todayEvts, evtsSoon,
           holdings, exits, watches, picks, days, focus, rotation };
}

function notifyPreOpen() {
  const t = twClock();
  if (!inNotifyWindow()) return;                                  // 假日與非交易時段不推
  const mins = t.hour * 60 + t.minute;
  if (mins < 8 * 60 + 30 || mins >= 9 * 60) return;               // 只在 08:30~08:59
  if (localStorage.getItem('tg-preopen') === t.date) return;
  const b = buildPreOpen();
  if (!b) return;                                                  // 資料不足不發，下一分鐘再試
  notifyPreOpenSend(b, false);
}

// 實際組裝與發送（排程與手動共用同一份格式）
function notifyPreOpenSend(b, manual) {
  const t = twClock();
  logSignal('brief', '盤前簡報已推送', '08:30：昨收＋美股夜盤＋隔夜新聞＋今日開盤研判與交易重點', { dedupKey: manual ? `preopen-manual-${t.hour}${t.minute}` : 'preopen' });
  localStorage.setItem('tg-preopen', t.date);
  if (!tgWants('sig')) return;

  const L = [];
  L.push(`🌅 盤前簡報　${b.date}${manual ? '（手動發送）' : ' 08:30'}`);
  L.push('');
  try { const ab = actionBlockLines(); L.push(...ab.lines); L.push(''); L.push('—— 參考資訊 ——'); } catch {}
  L.push(`【昨日收盤】${b.twii?.price != null ? `加權 ${b.twii.price.toFixed(0)}（${b.twii.chg1 >= 0 ? '+' : ''}${b.twii.chg1?.toFixed(2) ?? '--'}%）｜` : ''}研判${b.regime}（${b.norm > 0 ? '+' : ''}${b.norm}）｜掃描池 多 ${b.bullN} / 空 ${b.bearN} / 共 ${b.total}`);
  if (b.us.length) L.push(`【美股夜盤】${b.us.join('・')}${b.vix?.price != null ? `｜VIX ${b.vix.price.toFixed(1)}` : ''}`);
  (() => { const dv = derivsSummary(); if (dv) L.push(`【期貨籌碼】${dv.parts.join('｜')}`); })();
  if (b.openCall) { L.push(''); L.push(`【開盤研判】${b.openCall}`); }
  if (b.newsSec.length || b.nightNews.length) {
    L.push(''); L.push('【新聞面】');
    if (b.newsSec.length) L.push(`指向：${b.newsSec.map(([s, v]) => `${s}${v.score > 0 ? '偏多' : '偏空'}`).join('、')}`);
    b.nightNews.slice(0, 3).forEach(n => L.push(`・${n.headline}${n.dir && n.dir !== '中性' ? `（${n.dir}）` : ''}`));
  }
  if (b.todayEvts.length) { L.push(''); L.push(`【今日數據】${b.todayEvts.map(e => e.name || e.txt).join('、')}`); }
  if (b.evtsSoon.length) {
    L.push(''); L.push(`【數據倒數】${b.evtsSoon.map(e => `${e.days === 0 ? '今日' : `${e.days} 天後`} ${e.name}`).join('、')}`);
    L.push(b.norm >= 15 ? '事前判讀：偏多（動能強，數據符合預期易噴出）'
         : b.norm <= -15 ? '事前判讀：偏空（市場已弱，數據不佳恐加速下跌）'
         : '事前判讀：中性（數據公布前建議降部位觀望）');
  }
  if (b.holdings.length) {
    L.push(''); L.push('【持倉重點】');
    if (b.exits.length) L.push(`⚠ ${b.exits.length} 檔昨收已觸出場條件：${b.exits.map(r => `${r.h.name}（${r.reasons[0]}）`).join('；')} — 開盤反彈即處理`);
    if (b.watches.length) L.push(`留意 ${b.watches.length} 檔：${b.watches.map(r => r.h.name).join('、')}`);
    if (!b.exits.length && !b.watches.length) L.push(`${b.holdings.length} 檔結構健康，開盤續抱`);
  }
  if (b.picks.length) {
    L.push(''); L.push('【今日交易重點】');
    b.picks.forEach(({ s, p }) => L.push(`・${s.name}(${s.id})　進場 ${p.lo}~${p.hi}｜停損 ${p.stop}${b.openCall && /開高/.test(b.openCall) ? '（開高逾區間上緣不追）' : ''}`));
  }
  if (b.days.length) L.push(`當沖觀察：${b.days.map(d => d.s.name).join('、')}（開盤跳空逾 +2% 不追、開低逾 -0.5% 放棄）`);
  if (b.focus.length) L.push(`重點關注：${b.focus.map(f => `${f.s.name}(${f.s.id})`).join('、')}`);
  if (b.rotation) {
    const rIn = b.rotation.inflow.map(g => `${g.sector}（5日${g.rotation.r5 >= 0 ? '+' : ''}${g.rotation.r5}%）`).join('、');
    const rOut = b.rotation.outflow.map(g => g.sector).join('、');
    L.push(`族群輪動：${rIn ? `🔥流入 ${rIn}` : ''}${rIn && rOut ? '｜' : ''}${rOut ? `🧊流出 ${rOut}` : ''} — 波段優先選加速中的族群`);
  }
  // 最強族群論點（論點分 ≥4 才有資格佔簡報版面）
  try {
    const th = sectorThesis().filter(x => x.pts >= 4)[0];
    if (th) L.push(`族群論點：${th.sector}（+${th.pts}）— ${th.ev.slice(0, 2).join('；')}${th.leader ? `｜領頭羊 ${th.leader.name}` : ''}`);
  } catch {}
  L.push(''); L.push('⚠ 規則化分析，僅供參考，非投資建議｜09:30 開盤後追蹤將另行推送');
  tgPush(L.join('\n'));
  // 登記已推內容：這些股票與持倉狀態今天不必再由其他訊號重推一次
  tgMarkKeys([
    ...b.picks.map(({ s }) => `sig:${s.id}`),
    ...b.days.map(d => `sig:${d.s.id}`),
    ...b.focus.map(f => `sig:${f.s.id}`),
    ...b.holdings.map(r => `hold:${r.h.id}:${r.level}`),
  ]);
  localStorage.setItem('tg-event-sent', twClock().date);   // 數據倒數已併入，獨立版不再發
}

function notifyDailyBrief() {
  const t = twClock();
  if (!inNotifyWindow()) return;
  if (t.hour * 60 + t.minute < 9 * 60) return;             // 09:00 起
  if (localStorage.getItem('tg-daily-brief') === t.date) return;
  // 08:30 盤前簡報已發就不再發 — 兩者內容高度重疊（大盤/美股/持倉/機會），
  // 30 分鐘連發兩份幾乎相同的報告是重複推送的主要來源
  if (localStorage.getItem('tg-preopen') === t.date) {
    localStorage.setItem('tg-daily-brief', t.date);
    return;
  }
  const b = buildDailyBrief();
  if (!b) return;
  notifyDailyBriefSend(b, false);
}

// 實際組裝與發送（排程與手動共用同一份格式）
function notifyDailyBriefSend(b, manual) {
  const t = twClock();
  logSignal('brief', '每日市場簡報已推送', '09:00：大盤研判、多空家數、事件倒數、重點關注', { dedupKey: manual ? `daily-manual-${t.hour}${t.minute}` : 'daily' });
  localStorage.setItem('tg-daily-brief', t.date);
  if (!tgWants('sig')) return;

  const L = [];
  L.push(`📊 每日市場簡報　${b.date}${manual ? '（手動發送）' : ' 09:00'}`);
  L.push('');
  L.push(`【大盤】${b.regime}（${b.norm > 0 ? '+' : ''}${b.norm}）`);
  if (b.us.length) L.push(`【美股】${b.us.join('・')}${b.vix?.price != null ? `｜VIX ${b.vix.price.toFixed(1)}` : ''}`);
  if (b.ov?.adr) L.push(`【隔夜】台積電 ADR ${b.ov.adr.chg1 >= 0 ? '+' : ''}${b.ov.adr.chg1}%${b.ov.premium != null ? `（溢價 ${b.ov.premium >= 0 ? '+' : ''}${b.ov.premium}%）` : ''}`);
  if (b.instVol.length) { L.push(''); L.push('【籌碼與量能】'); b.instVol.forEach(x => L.push(`・${x}`)); }
  // 重大事件倒數（5 天內每天提醒到事件結束 — 與盤前簡報同一套資料）
  (() => {
    const ev = imminentEvents(5);
    if (!ev.length) return;
    L.push(''); L.push('【重大事件倒數】');
    ev.forEach(e => L.push(`・${e.days === 0 ? '📌 今日' : `⏳ ${e.days} 天後`} ${e.name}（${e.impact}）`));
    L.push('事件前波動放大：新倉縮小、持倉停損收緊');
  })();
  L.push(''); L.push('【今日重點關注】');
  b.focus.forEach(f => L.push(`・${f.s.name}(${f.s.id})　${f.v.signal}　評分 ${f.v.score}`));
  if (b.holdings.length) {
    L.push(''); L.push('【持倉狀態】');
    L.push(b.exits.length ? `⚠ ${b.exits.length} 檔出現出場訊號：${b.exits.map(r => r.h.name).join('、')}`
         : b.watches.length ? `留意 ${b.watches.length} 檔：${b.watches.map(r => r.h.name).join('、')}`
         : `${b.holdings.length} 檔全部續抱，無出場訊號`);
  }
  if (b.picks.length) {
    L.push(''); L.push('【今日進場機會】');
    b.picks.forEach(p => L.push(`・${p.s.name}(${p.s.id})　進場 ${p.p.lo}~${p.p.hi}｜停損 ${p.p.stop}`));
  }
  L.push(''); L.push('⚠ 規則化分析，僅供參考，非投資建議');
  tgPush(L.join('\n'));
  tgMarkKeys([
    ...b.picks.map(p => `sig:${p.s.id}`),
    ...b.focus.map(f => `sig:${f.s.id}`),
    ...b.holdings.map(r => `hold:${r.h.id}:${r.level}`),
  ]);
}

// ── Telegram「現在要做什麼」：每則報告最上面，一行一個動作 ───────────────────
// 使用者回饋：訊息不夠直白。原則：先講動作（賣／賣一半／買／等），再講價位與張數，理由最多一句。
function lotsTxt(p) { const sz = p?.sizing; return sz ? (sz.shares > 0 ? `${sz.shares} 張` : sz.oddLot ? `零股 ${sz.oddLot} 股` : '') : ''; }
function actionBlockLines(opts = {}) {
  const tomorrow = !!opts.tomorrow;
  const L = [];
  const head = tomorrow ? '📌 明天要做什麼' : '📌 現在要做什麼';
  const rows = [];
  let holdN = 0;
  // 持倉：出場 > 到停利賣一半 > 留意
  for (const h of getHoldings()) {
    let r = null; try { r = checkHoldingExit(h); } catch {}
    if (!r) continue;
    const px = r.price ?? allStocks.find(x => x.id === h.id)?.analysis?.price;
    const pxT = px != null ? `現價 ${(+px).toFixed(2)}` : '';
    if (r.level === 'exit') rows.push({ o: 0, t: `🔴 賣出 ${h.name}(${h.id})：${pxT}｜${String(r.reasons?.[0] || '結構轉弱').split('（')[0]}` });
    else if (h.t1 && px != null && px >= h.t1 * 0.995 && !h.halfTaken) rows.push({ o: 1, t: `🟡 賣一半 ${h.name}(${h.id})：${pxT} 已到停利 ${h.t1}｜剩下的停損移到成本 ${h.entry}` });
    else if (r.level === 'watch') rows.push({ o: 2, t: `👀 留意 ${h.name}(${h.id})：${pxT}｜跌破 ${h.stop} 就賣` });
    else holdN++;
  }
  // 新買點
  let picks = [];
  try { const inH = new Set(getHoldings().map(h => h.id)); picks = computeEntrySignals().filter(pk => !inH.has(pk.s.id)).slice(0, 5); } catch {}
  for (const pk of picks) {
    const { s, p } = pk;
    const px = s.analysis?.price;
    const lots = lotsTxt(p);
    const tgt = p.holdOn ? `續抱（跌破 ${p.trail} 出場）` : `${p.t1}`;
    if (tomorrow) rows.push({ o: 3, t: `🟢 明天掛買 ${s.name}(${s.id})：${p.lo}~${p.hi}${lots ? `｜${lots}` : ''}｜停損 ${p.stop}｜停利 ${tgt}` });
    else if (px != null && px >= p.lo * 0.998 && px <= p.hi) rows.push({ o: 3, t: `🟢 可以買 ${s.name}(${s.id})：現價 ${px.toFixed(2)} 在掛買區內 → 限價 ${p.hi} 以下買${lots ? ` ${lots}` : ''}｜停損 ${p.stop}｜停利 ${tgt}` });
    else if (px != null && px > p.hi) rows.push({ o: 4, t: `⏳ 等回檔 ${s.name}(${s.id})：現價 ${px.toFixed(2)} 高於掛買區 → 回到 ${p.hi} 以下才買${lots ? ` ${lots}` : ''}｜停損 ${p.stop}｜停利 ${tgt}` });
    else rows.push({ o: 3, t: `🟢 掛買 ${s.name}(${s.id})：${p.lo}~${p.hi}${lots ? `｜${lots}` : ''}｜停損 ${p.stop}｜停利 ${tgt}` });
  }
  // 當沖（只在盤前／盤中給）
  let days = [];
  if (!tomorrow) {
    try { days = computeDayTradePicks().filter(d => d.plan).slice(0, 2); } catch {}
    for (const d of days) {
      const long = d.side !== 'short';
      rows.push({ o: 5, t: `⚡ 當沖${long ? '做多' : '做空'} ${d.s.name}(${d.s.id})：${long ? '掛買' : '掛賣'} ${d.plan.entryLo}~${d.plan.entryHi}｜停損 ${d.plan.stop}｜停利 ${d.plan.target}｜13:00 沒到停利就平倉` });
    }
  }
  rows.sort((a, b) => a.o - b.o);
  L.push(head);
  if (!rows.length) {
    let why = '';
    try {
      const env = entryEnv();
      const F = _entryFunnel || {};
      const top = Object.entries(F).filter(([k]) => FUNNEL_LABELS[k] && F[k] > 0).sort((a, b) => b[1] - a[1])[0];
      why = env.breaker?.on ? '回撤斷路器啟動中，先停手' : env.noEdge ? '目前盤勢沒有驗證過的優勢，空手' : top ? `候選主要卡在「${FUNNEL_LABELS[top[0]]}」` : '';
    } catch {}
    L.push(`✅ ${tomorrow ? '明天' : '今天'}不用動作${holdN ? `：持倉 ${holdN} 檔續抱` : ''}${why ? `｜${why}` : ''}`);
  } else {
    rows.forEach(r => L.push(r.t));
    if (holdN) L.push(`🟢 其餘持倉 ${holdN} 檔續抱，不用動`);
  }
  try { const env = entryEnv(); if (env.cooldown?.on) L.push('🧊 系統冷卻中：新買進一律減半'); } catch {}
  L.push('規則：限價掛單不追；到停利先賣一半、停損移到成本；跌破停損當天就賣');
  return { lines: L, picks, days, rows };
}

// ── 盤中即時提醒：價格進入掛買區、持倉到停利 ─────────────────────────────────
// 「什麼時候可以進出」最直白的答案就是在那一刻推給你。每檔每天各一次。
function checkEntryZoneHits() {
  if (!tgWants('sig') || !inNotifyWindow() || liveWindowTW() !== 'open') return 0;
  let list = _lastPicks && Date.now() - _lastPicks.at < 30 * 60 * 1000 ? _lastPicks.list : null;
  if (!list) { try { list = computeEntrySignals(); } catch { list = []; } }
  const inH = new Set(getHoldings().map(h => h.id));
  let n = 0;
  for (const pk of list) {
    const { s, p } = pk;
    if (inH.has(s.id) || !p) continue;
    const px = s.analysis?.price;
    if (!(px > 0) || px < p.lo * 0.998 || px > p.hi || px <= p.stop) continue;
    if (tgKeySent(`zone:${s.id}`)) continue;
    const lots = lotsTxt(p);
    tgPush(`🟢 現在可以買：${s.name}(${s.id})\n現價 ${px.toFixed(2)} 已進入掛買區 ${p.lo}~${p.hi}\n👉 限價 ${p.hi} 以下買進${lots ? ` ${lots}` : ''}\n停損 ${p.stop}（跌破就賣）｜停利 ${p.holdOn ? `續抱，跌破 ${p.trail} 出場` : `${p.t1}（到了先賣一半）`}\n⚠ 僅供參考，非投資建議`);
    tgMarkKeys([`zone:${s.id}`]);
    try { logSignal('entry', `${s.name}（${s.id}）進入掛買區`, `現價 ${px.toFixed(2)}｜掛買 ${p.lo}~${p.hi}｜停損 ${p.stop}`, { id: s.id, dir: 1, dedupKey: `zone-${s.id}` }); } catch {}
    n++;
  }
  return n;
}
function checkTargetHits() {
  if (!tgWants('sig') || !inNotifyWindow()) return 0;
  let n = 0;
  for (const h of getHoldings()) {
    if (!h.t1 || h.halfTaken) continue;
    const s = allStocks.find(x => x.id === h.id);
    const px = s?.analysis?.price;
    if (!(px > 0) || px < h.t1 * 0.995) continue;
    if (tgKeySent(`tgt:${h.id}`)) continue;
    tgPush(`🎯 到停利了：${h.name}(${h.id})\n現價 ${px.toFixed(2)} ≥ 停利 ${h.t1}\n👉 先賣一半落袋，剩下的停損移到成本 ${h.entry}（保本續抱）\n⚠ 僅供參考，非投資建議`);
    tgMarkKeys([`tgt:${h.id}`]);
    try { logSignal('exit', `${h.name}（${h.id}）到達停利`, `現價 ${px.toFixed(2)} ≥ ${h.t1}`, { id: h.id, dir: 1, dedupKey: `tgt-${h.id}` }); } catch {}
    n++;
  }
  return n;
}

// ── 今日可交易清單（Telegram 共用）：名稱、代碼、掛買區、停損、停利、張數 ───────
// 09:30 推播與「今日」指令共用同一份，確保使用者看到的和跟單表一致。
function tradableListLines() {
  const L = [];
  const inH = new Set(getHoldings().map(h => h.id));
  let picks = [], days = [];
  try { picks = computeEntrySignals().filter(pk => !inH.has(pk.s.id)).slice(0, 5); } catch {}
  try { days = computeDayTradePicks().slice(0, 3); } catch {}
  L.push('【今日可交易：波段】');
  if (!picks.length) {
    let why = '';
    try { const env = entryEnv(); why = env.breaker?.on ? '回撤斷路器啟動中' : env.noEdge ? '目前盤性無經驗證優勢' : ''; } catch {}
    const F = _entryFunnel || {};
    const top = Object.entries(F).filter(([k]) => FUNNEL_LABELS[k] && F[k] > 0).sort((a, b) => b[1] - a[1])[0];
    L.push(`今日無 A 級進場訊號${why ? `（${why}）` : top ? `（候選 ${F.total ?? '--'} 檔，主要卡在：${FUNNEL_LABELS[top[0]]}）` : ''} — 空手也是部位`);
  }
  picks.forEach((pk, i) => {
    const { s, p, q } = pk;
    const px = s.analysis?.price;
    const sz = p.sizing ? (p.sizing.shares > 0 ? `${p.sizing.shares} 張` : p.sizing.oddLot ? `零股 ${p.sizing.oddLot} 股` : null) : null;
    const tgt = p.holdOn ? `續抱（移動停利 ${p.trail}）` : `${p.t1}（+${p.rewardPct1.toFixed(1)}%）`;
    const chase = px != null && px > p.hi * 1.02 ? '　⚠ 現價已高於區間上緣，不追' : '';
    L.push(`${i + 1}. ${s.name}(${s.id})　${q.grade} 級 ${q.score} 分${px != null ? `　現價 ${px.toFixed(2)}` : ''}${chase}`);
    L.push(`　掛買 ${p.lo}~${p.hi}｜停損 ${p.stop}（−${p.riskPct.toFixed(1)}%）｜停利 ${tgt}${sz ? `｜${sz}` : ''}`);
    const why = [(p.support?.tech || [])[0], (p.support?.chips || [])[0], (p.support?.fund || [])[0]].filter(Boolean).map(x => String(x).replace(/^[📚🐋]\s*/, '').split('（')[0]).slice(0, 2).join('；');
    if (why) L.push(`　依據：${why}`);
  });
  if (days.length) {
    L.push(''); L.push('【今日可交易：當沖】');
    days.forEach((d, i) => {
      const long = d.side !== 'short';
      if (!d.plan) { L.push(`${i + 1}. ${d.s.name}(${d.s.id})　${long ? '做多' : '做空'}候選 — 開盤後 5 分 K 累積中，掛單價稍後推送`); return; }
      L.push(`${i + 1}. ${d.s.name}(${d.s.id})　${long ? '🟢 做多' : '🔴 做空'}`);
      L.push(`　${long ? '掛買' : '掛賣'} ${d.plan.entryLo}~${d.plan.entryHi}｜停損 ${d.plan.stop}（−${d.plan.riskPct}%）｜停利 ${d.plan.target}（+${d.plan.rewardPct}%，稅後 ${d.plan.netPct}%）`);
    });
    L.push('　13:00 前未達停利準備平倉，收盤前一律出清');
  }
  L.push('紀律：限價掛單不追價、到 +1R 減半並把停損上移到成本、跌破停損當天出場');
  return { lines: L, picks, days };
}

// ── 每日 09:30 開盤後追蹤 ──────────────────────────────────────────────────
// 開盤半小時後才有意義：走勢已表態、五檔掛單可判真假、持倉是否該平倉已有依據。
function buildPostOpen() {
  const ready = allStocks.filter(s => s.analysis);
  if (ready.length < 5) return null;
  const twii = outlookData.factors?.find(f => f.sym === '^TWII');

  // 開盤後走勢：以盤中分鐘 K 的開盤價與現價比較
  const movers = [];
  for (const s of ready) {
    const bars = getIntradayBars(s.id, 5);
    if (bars.length < 2) continue;
    const open = bars[0].open, now = bars[bars.length - 1].close;
    if (!(open > 0)) continue;
    movers.push({ s, chg: (now - open) / open * 100, now });
  }
  movers.sort((a, b) => b.chg - a.chg);

  const holdings = getHoldings().map(h => checkHoldingExit(h)).filter(Boolean);
  return {
    twii, holdings,
    exits: holdings.filter(r => r.level === 'exit'),
    watches: holdings.filter(r => r.level === 'watch'),
    aiExits: checkAiSignalExits(),
    whale: whaleOrderSummary(),
    instVol: instAndVolumeSummary(),
    up: movers.slice(0, 4), down: movers.slice(-4).reverse(),
    focus: [...ready].sort((a, b) => verdictScore(b) - verdictScore(a)).slice(0, 5).map(s => ({ s, v: getVerdict(s) })),
    newsSec: _newsSignals ? Object.entries(_newsSignals.sectors)
      .filter(([, v]) => Math.abs(v.score) >= 2).sort((a, b) => Math.abs(b[1].score) - Math.abs(a[1].score)).slice(0, 3) : [],
    date: twClock().date, hasIntraday: movers.length > 0,
  };
}

function notifyPostOpen() {
  const t = twClock();
  if (!inNotifyWindow()) return;
  if (t.hour * 60 + t.minute < 9 * 60 + 30) return;        // 09:30 起
  if (localStorage.getItem('tg-postopen') === t.date) return;
  if (marketTradedToday() === false) return;               // 國定假日（無任何盤中成交）
  const b = buildPostOpen();
  if (!b) return;
  logSignal('brief', '開盤後走勢分析已推送', '09:30：開盤走勢＋新聞數據＋持倉平倉檢查＋今日重點關注', { dedupKey: 'postopen' });
  localStorage.setItem('tg-postopen', t.date);
  if (!tgWants('sig')) return;

  const L = [];
  L.push(`🔔 開盤後追蹤　${b.date} 09:30`);
  L.push('');
  let ab = null;
  try { ab = actionBlockLines(); L.push(...ab.lines); L.push(''); L.push('—— 參考資訊 ——'); } catch {}
  if (b.twii?.chg1 != null) L.push(`【大盤】加權 ${b.twii.price?.toLocaleString(undefined, { maximumFractionDigits: 0 })}（${b.twii.chg1 >= 0 ? '+' : ''}${b.twii.chg1.toFixed(2)}%）`);
  if (!b.hasIntraday) L.push('（盤中分鐘資料累積中，開盤走勢以日線最新價為準）');
  if (b.up.length) L.push(`【開盤走強】${b.up.map(m => `${m.s.name} ${m.chg >= 0 ? '+' : ''}${m.chg.toFixed(1)}%`).join('・')}`);
  if (b.down.length) L.push(`【開盤走弱】${b.down.map(m => `${m.s.name} ${m.chg >= 0 ? '+' : ''}${m.chg.toFixed(1)}%`).join('・')}`);
  if (b.newsSec.length) L.push(`【新聞面】${b.newsSec.map(([s, v]) => `${s}${v.score > 0 ? '偏多' : '偏空'}`).join('、')}`);
  if (b.instVol.length) { L.push(''); L.push('【籌碼與量能】'); b.instVol.forEach(x => L.push(`・${x}`)); }

  L.push(''); L.push('【自行持倉：是否需平倉】');
  if (!b.holdings.length) L.push('目前無持倉');
  else b.holdings.forEach(r => {
    const icon = r.level === 'exit' ? '🔴' : r.level === 'watch' ? '🟡' : '🟢';
    const act = r.level === 'exit' ? '建議平倉' : r.level === 'watch' ? '留意，未破停損先續抱' : '續抱';
    L.push(`${icon} ${r.h.name}(${r.h.id}) ${r.retPct >= 0 ? '+' : ''}${r.retPct.toFixed(2)}%　${act}`);
    L.push(`　${r.reasons[0]}`);
  });

  L.push(''); L.push('【系統推薦持倉：是否需平倉】');
  if (!b.aiExits.length) L.push('追蹤中的推薦訊號均未觸及停損或目標');
  else b.aiExits.forEach(x => L.push(`・${x.t.name}(${x.t.id}) ${x.ret >= 0 ? '+' : ''}${x.ret.toFixed(2)}%　${x.action}`));

  L.push(''); L.push('【大戶掛單判定】');
  L.push(b.whale.txt);

  const tl = ab;   // 可交易清單已在最上方「現在要做什麼」

  L.push(''); L.push('【今日重點關注】');
  b.focus.forEach(f => L.push(`・${f.s.name}(${f.s.id})　${f.v.signal}　評分 ${f.v.score}`));
  // 當沖觀察股的開盤區間（ORB）：09:30 正好是開盤區間定型的時刻
  const orbLines = computeDayTradePicks().slice(0, 3).map(dp => {
    const o = orbStatus(dp.s);
    return o ? `・${dp.s.name}(${dp.s.id})　${o.txt}` : null;
  }).filter(Boolean);
  if (orbLines.length) { L.push(''); L.push('【當沖開盤區間 ORB】'); orbLines.forEach(x => L.push(x)); }
  L.push(''); L.push('輸入「今日」可隨時重發可交易清單；輸入「幫助」看全部指令');
  try { L.push(tgInboundStatusTxt()); } catch {}
  L.push('⚠ 規則化分析，僅供參考，非投資建議');
  tgPush(L.join('\n'));
  tgMarkKeys([
    ...b.focus.map(f => `sig:${f.s.id}`),
    ...(tl?.picks || []).map(pk => `sig:${pk.s.id}`),
    ...b.holdings.map(r => `hold:${r.h.id}:${r.level}`),
  ]);
}

// ── 盤後總結（約 16:30，三大法人買賣超公布後）──────────────────────────────
// 盤中推播只涵蓋「現在能下單」的資訊；真正決定明天怎麼做的是盤後才出爐的
// 法人買賣超與集保資料。這裡一天一則，把當日結果與明日佈局一次講完。
function buildAfterClose() {
  const ready = allStocks.filter(s => s.analysis);
  if (ready.length < 5) return null;
  const twii = outlookData.factors?.find(f => f.sym === '^TWII');
  const norm = Math.round(outlookData.norm ?? 0);

  // 今日漲跌幅排行（以日 K 收盤 vs 前收）
  let movers = ready.map(s => {
    const a = s.analysis;
    const chg = a.prevClose ? (a.price - a.prevClose) / a.prevClose * 100 : null;
    return chg == null ? null : { s, chg };
  }).filter(Boolean).sort((a, b) => b.chg - a.chg);
  // 八成以上個股漲跌幅恰為 0 ＝ 今日收盤還沒進來（最後兩根 K 相同），不列假排行
  const zeroShare = movers.length ? movers.filter(m => Math.abs(m.chg) < 1e-9).length / movers.length : 0;
  const moversStale = movers.length >= 5 && zeroShare >= 0.8;
  if (moversStale) movers = [];

  const holdings = getHoldings().map(h => checkHoldingExit(h)).filter(Boolean);
  const picks = computeEntrySignals().slice(0, 5);
  const longs = [], swings = [];
  for (const pk of picks) (classifyLongTerm(pk.s) ? longs : swings).push(pk);

  return {
    date: twClock().date, twii, norm,
    instVol: instAndVolumeSummary(),
    whale: whaleOrderSummary(),
    up: movers.slice(0, 5), down: movers.slice(-5).reverse(), moversStale,
    holdings,
    exits: holdings.filter(r => r.level === 'exit'),
    watches: holdings.filter(r => r.level === 'watch'),
    aiExits: checkAiSignalExits(),
    longs, swings,
    newsSec: _newsSignals ? Object.entries(_newsSignals.sectors)
      .filter(([, v]) => Math.abs(v.score) >= 2).sort((a, b) => Math.abs(b[1].score) - Math.abs(a[1].score)).slice(0, 3) : [],
  };
}

function notifyAfterClose() {
  if (!inAfterCloseWindow()) return;
  // 去重鍵必須用「日曆日」而非資料日：16:30~21:00 窗口橫跨法人資料
  // 從昨天翻到今天的時刻，用資料日當鍵會在翻面時重發（實際發生過發兩次）
  const today = twClock().date;
  if (localStorage.getItem('tg-afterclose') === today) return;
  // 今日收盤資料到位才發 — 否則第一輪會拿昨天的資料做「今日」總結
  const s0 = allStocks.find(x => x.ohlcv?.length);
  const lastBar = s0 ? s0.ohlcv[s0.ohlcv.length - 1].time.slice(0, 10) : null;
  if (lastBar !== today) return;                 // 未到位，等下一輪掃描再試
  const b = buildAfterClose();
  if (!b) return;
  logSignal('brief', '盤後總結已推送', '16:30：收盤結果、法人買賣超、明日觀察重點', { dedupKey: 'afterclose' });
  localStorage.setItem('tg-afterclose', today);
  if (!tgWants('sig')) return;

  const L = [];
  L.push(`🌇 盤後總結與明日佈局　${b.date}`);
  L.push('');
  try { const ab = actionBlockLines({ tomorrow: true }); L.push(...ab.lines); L.push(''); L.push('—— 參考資訊 ——'); } catch {}
  if (b.twii?.chg1 != null)
    L.push(`【收盤】加權 ${b.twii.price?.toLocaleString(undefined, { maximumFractionDigits: 0 })}（${b.twii.chg1 >= 0 ? '+' : ''}${b.twii.chg1.toFixed(2)}%）｜研判分數 ${b.norm > 0 ? '+' : ''}${b.norm}`);
  if (b.instVol.length) { L.push(''); L.push('【今日籌碼與量能】'); b.instVol.forEach(x => L.push(`・${x}`)); }
  (() => { const dv = derivsSummary(); if (dv) L.push(`・${dv.parts.join('；')}`); })();
  if (b.moversStale) L.push('\n【今日強勢／弱勢】今日個股收盤尚未更新（來源仍為前一交易日），不列排行；系統會自動重抓');
  if (b.up.length) L.push(`\n【今日強勢】${b.up.map(m => `${m.s.name} ${m.chg >= 0 ? '+' : ''}${m.chg.toFixed(1)}%`).join('・')}`);
  if (b.down.length) L.push(`【今日弱勢】${b.down.map(m => `${m.s.name} ${m.chg >= 0 ? '+' : ''}${m.chg.toFixed(1)}%`).join('・')}`);
  if (b.newsSec.length) L.push(`【新聞面】${b.newsSec.map(([s, v]) => `${s}${v.score > 0 ? '偏多' : '偏空'}`).join('、')}`);

  L.push(''); L.push('【🐋 今日大戶動向】');
  L.push(b.whale.txt);

  L.push(''); L.push('【持倉：明日該怎麼做】');
  if (!b.holdings.length) L.push('目前無持倉');
  else b.holdings.forEach(r => {
    const icon = r.level === 'exit' ? '🔴' : r.level === 'watch' ? '🟡' : '🟢';
    const act = r.level === 'exit' ? '明日開盤優先處理，反彈即減碼'
              : r.level === 'watch' ? `續抱但盯緊，跌破 ${r.h.stop} 出場`
              : `續抱，停損守 ${r.h.stop}`;
    L.push(`${icon} ${r.h.name}(${r.h.id}) ${r.retPct >= 0 ? '+' : ''}${r.retPct.toFixed(2)}%　${act}`);
  });
  if (b.aiExits.length) {
    L.push(''); L.push('【系統推薦訊號狀態】');
    b.aiExits.forEach(x => L.push(`・${x.t.name}(${x.t.id})　${x.action}`));
  }

  L.push(''); L.push('【明日觀察標的】');
  if (b.longs.length || b.swings.length) {
    b.longs.forEach(p => L.push(`🏛 ${p.s.name}(${p.s.id})　進場 ${p.p.lo}~${p.p.hi}｜停損 ${p.p.stop}`));
    b.swings.forEach(p => L.push(`📈 ${p.s.name}(${p.s.id})　進場 ${p.p.lo}~${p.p.hi}｜停損 ${p.p.stop}`));
  } else L.push('無符合條件的標的（標準較嚴，寧可空手）');
  L.push('');
  L.push('※ 盤後定價交易時段為 14:00–14:30（依收盤價撮合），此報告發布時已結束；');
  L.push('　以上為明日盤前的準備依據。');
  L.push('⚠ 規則化分析，僅供參考，非投資建議');
  tgPush(L.join('\n'));
}

// ── 大戶動向偵測：大量買超/大單掛買 → 陷阱判斷 → Telegram ──────────────────
// 「大量買入」以法人籌碼為準（買超量佔均量比、連續買超），盤中再輔以 MIS
// 五檔委買掛單；每一筆偵測都先過陷阱檢查（誘多/出貨跡象），乾淨的才推送。

let _whaleResults = [];

// 通過陷阱檢查的大戶偵測結果（供交易建議的進場理由引用）
function whaleFor(stockId) {
  return _whaleResults.find(r => r.s.id === stockId && !r.trap.length && r.sig?.length) || null;
}

// 即時報價時段：open＝盤中（09:00–13:35，每 15 秒）；post＝盤後（13:35–15:30，每 5 分鐘）。
// 盤後 MIS 仍回「今日最後成交價」，這是今日收盤價最早也最可靠的來源 ——
// 先前 13:30 一過就完全不抓，今日收盤只能等官方全市場行情（約 14:30 後）或 Yahoo（常限流），
// 於是「收盤價要手動更新」。
function liveWindowTW() {
  try {
    const p = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Taipei', hour12: false, weekday: 'short', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date());
    const g = t => p.find(x => x.type === t)?.value;
    if (['Sat', 'Sun'].includes(g('weekday'))) return null;
    const hm = +g('hour') * 60 + +g('minute');
    if (hm >= 540 && hm <= 815) return 'open';
    if (hm > 815 && hm <= 930) return 'post';
    return null;
  } catch { return null; }
}
let _postLastAt = 0;
function isMarketOpenTW() {
  try {
    const p = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Taipei', hour12: false, weekday: 'short', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date());
    const g = t => p.find(x => x.type === t)?.value;
    const hm = +g('hour') * 60 + +g('minute');
    return !['Sat', 'Sun'].includes(g('weekday')) && hm >= 540 && hm <= 810; // 09:00–13:30
  } catch { return false; }
}

async function detectWhales() {
  const ready = allStocks.filter(s => s.analysis && s.ohlcv?.length >= 20);
  if (ready.length < 5) return;
  const marketOpen = isMarketOpenTW();
  const results = [];
  let bookProbes = 0;

  for (const s of ready) {
    if (s._staleDays >= STALE_LIMIT) continue;   // 資料過期不列大戶訊號
    const a = s.analysis;
    const bars = s.ohlcv;
    const last = bars[bars.length - 1];
    const vols = bars.map(b => b.volume);
    const n = Math.min(20, vols.length - 1);
    const avg20 = vols.slice(-n - 1, -1).reduce((x, y) => x + y, 0) / Math.max(1, n); // 股
    const avgZ = avg20 / 1000; // 張
    const net = (s.foreign ?? 0) + (s.investment ?? 0) + (s.dealer ?? 0); // 三大法人合計（張）
    const st = instStreak(s.id);

    // ── 大量買入跡象（必須有法人籌碼證據，單純爆量不算大戶） ──
    const sig = [];
    if (net >= 500 && avgZ > 0 && net / avgZ >= 0.15)
      sig.push(`法人買超 ${net.toLocaleString()} 張，約當近 20 日均量的 ${(net / avgZ * 100).toFixed(0)}%`);
    else if (net >= 3000)
      sig.push(`法人大量買超 ${net.toLocaleString()} 張`);
    if (st?.dir > 0 && st.days >= 3)
      sig.push(`法人連續 ${st.days} 日買超（累計 ${st.total.toLocaleString()} 張）`);
    // 集保千張大戶增持：週度證據，可獨立成立（不需當日法人買超）
    const td = s._tdccTrend;
    if (td?.dir > 0 && td.dBig >= 0.3)
      sig.push(`集保千張大戶持股週增 ${td.dBig} 個百分點至 ${td.big}%${td.streak >= 2 ? `（連 ${td.streak} 週增持）` : ''}`);
    if (!sig.length) continue;
    if (avg20 > 0 && last.volume >= avg20 * 2.2 && last.close > last.open)
      sig.push(`今日量能為均量 ${(last.volume / avg20).toFixed(1)} 倍且收紅`);

    // ── 盤中大單掛買（僅開盤時段；MIS 無五檔資料就跳過，偵測不到就算了） ──
    let book = null;
    // 優先用即時批次報價已存下的五檔（不用另外打 MIS）；沒有才單獨補抓
    const cached = s._book && Date.now() - s._book.at <= 3 * 60 * 1000 ? s._book : null;
    if (marketOpen && cached && cached.bid && cached.ask) {
      book = { bid: cached.bid, ask: cached.ask, ratio: cached.ratio, price: s.analysis?.price, low: null };
      if (cached.bid >= cached.ask * 2 && cached.bid >= 300)
        sig.push(`盤中五檔委買 ${cached.bid.toLocaleString()} 張，為委賣的 ${cached.ratio.toFixed(1)} 倍（大單掛買）`);
    } else if (marketOpen && bookProbes < 12) {
      bookProbes++;
      try {
        const q = await fetchRealtimeQuote(s.id);
        const bid = (q?.bidV || []).reduce((x, y) => x + y, 0);
        const ask = (q?.askV || []).reduce((x, y) => x + y, 0);
        if (bid && ask) {
          book = { bid, ask, ratio: bid / ask, price: q.price, low: q.low };
          if (bid >= ask * 2 && bid >= 300)
            sig.push(`盤中五檔委買 ${bid.toLocaleString()} 張，為委賣的 ${(bid / ask).toFixed(1)} 倍（大單掛買）`);
        }
      } catch {}
    }

    // ── 陷阱判斷（誘多 / 拉高出貨跡象） ──
    const m = buildManagerAnalysis(s);
    const trap = [];
    { const tpW = trapAnalysis(s); if (tpW?.verdict === 'trap') trap.push(tpW.txt.split(' —')[0] + '：' + tpW.trap.slice(0, 2).map(x => x.txt.split('：')[0]).join('、')); }
    const range = last.high - last.low;
    if (range > 0 && avg20 > 0 && last.volume >= avg20 * 2 && (last.high - Math.max(last.open, last.close)) / range >= 0.45)
      trap.push('爆量收長上影線 — 高檔邊拉邊出，疑似出貨');
    if (a.pctile?.zone === 'high' && a.rsi >= 75)
      trap.push(`位於長期高位階且 RSI ${a.rsi.toFixed(0)} 過熱 — 此時的買超常是誘多`);
    if (a.ema20 && last.close > a.ema20 * 1.12)
      trap.push('股價乖離 EMA20 逾 12% — 短線過熱，大戶可能藉利多調節');
    if (m && m.dir <= 0)
      trap.push(`技術結構為「${m.stance}」— 買超與結構背離，可能是接刀或對倒`);
    if (m?.oi?.dFin > 0 && avgZ > 0 && m.oi.dFin >= avgZ * 0.1)
      trap.push(`融資單日大增 ${m.oi.dFin.toLocaleString()} 張 — 散戶跟風重，籌碼轉髒`);
    // 最強的陷阱訊號之一：帳面法人買超但集保大戶其實在減碼（單日買超掩護出貨）
    if (td?.dir < 0 && td.dBig <= -0.3)
      trap.push(`集保千張大戶持股週減 ${Math.abs(td.dBig)} 個百分點 — 單日法人買超與大戶減碼背離，慎防買超掩護出貨`);
    if (s._alert?.level === 'punish') trap.push('處置股 — 分盤交易，流動性陷阱');
    else if (s._alert) trap.push('注意股 — 波動異常已被交易所警示');
    if (book && book.ratio >= 2 && book.price != null && book.low != null && book.price <= book.low * 1.005)
      trap.push('大量掛買但股價貼盤中低點 — 掛單撐盤假象，慎防誘多掛單（掛單可隨時抽單）');

    results.push({ s, m, sig, trap, book, net, mktBad: (outlookData.norm ?? 0) <= -15 });
  }

  results.sort((x, y) => y.net - x.net);
  _whaleResults = results.slice(0, 10);
  renderWhales();
  // 不再推播 Telegram — 乾淨的偵測結果改寫進交易建議的進場理由（whaleFor），
  // 儀表板與流水帳仍完整記錄
  for (const r of _whaleResults) {
    if (r.trap.length || !r.sig?.length) continue;
    logSignal('whale', `${r.s.name}（${r.s.id}）大戶動向（已過陷阱檢查）`,
      r.sig.join('；'), { id: r.s.id, dir: 1, dedupKey: r.s.id });
  }
}

function renderWhales() {
  const el = document.getElementById('whale-body');
  if (!el) return;
  if (!_whaleResults.length) {
    el.innerHTML = '<p style="font-size:0.8rem;color:var(--text3)">今日未偵測到大戶大量買入（法人買超佔均量 15% 以上或連 3 日買超）。掛單偵測僅盤中有效。</p>';
    return;
  }
  el.innerHTML = _whaleResults.map(r => {
    const clean = !r.trap.length;
    const c = clean ? 'var(--bull)' : 'var(--yellow)';
    return `
    <div style="padding:10px 12px;border-radius:9px;background:${c}0a;border-left:3px solid ${c};margin-bottom:8px">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <strong style="font-size:0.86rem;cursor:pointer" onclick="openStock('${r.s.id}')">${r.s.name} <span style="color:var(--text3);font-size:0.72rem">${r.s.id}</span></strong>
        <span style="font-size:0.68rem;font-weight:700;color:${c}">${clean ? '✅ 陷阱檢查通過' : '⚠ 疑似陷阱，不推送'}</span>
        ${r.m ? `<span style="margin-left:auto;font-size:0.7rem;color:${r.m.stanceColor}">${r.m.stance}</span>` : ''}
      </div>
      <div style="font-size:0.75rem;color:var(--text2);margin-top:4px;line-height:1.6">${r.sig.map(t => '・' + t).join('<br>')}</div>
      ${r.trap.length ? `<div style="font-size:0.73rem;color:var(--yellow);margin-top:4px;line-height:1.6">${r.trap.map(t => '⚠ ' + t).join('<br>')}</div>` : ''}
    </div>`;
  }).join('');
}

// ── 全市場大戶粗篩：法人買超佔成交比異常高、但不在掃描清單的股票 ─────────
// 深度分析需要 14 個月歷史（重），所以先用兩份「本來就在抓」的全市場快照粗篩：
// T86 全市場法人買賣超 × STOCK_DAY_ALL 全市場行情 → 候選按一鍵加入自選深掃。

let _screenResults = null;

// 法人自動追蹤清單：粗篩合格者自動納入下輪掃描（毋須手動加入），
// 連續 7 天未再入榜自動移除，上限 10 檔避免清單無限膨脹
function getAutoStocks() {
  try { return JSON.parse(localStorage.getItem('auto-stocks') || '[]'); } catch { return []; }
}
function updateAutoStocks(cands) {
  const today = twClock().date;
  const cutoff = new Date(new Date(today + 'T00:00:00Z').getTime() - 7 * 86400000).toISOString().slice(0, 10);
  let autos = getAutoStocks().filter(a => (a.lastHit || '') >= cutoff);
  for (const c of cands) {
    const ex = autos.find(a => a.id === c.id);
    if (ex) { ex.lastHit = today; ex.name = c.name; }
    else autos.push({ id: c.id, name: c.name, sector: '法人動向', lastHit: today, auto: true });
  }
  autos = autos.slice(-30);   // 上限 10 → 30：母體擴大才有更多候選
  try { localStorage.setItem('auto-stocks', JSON.stringify(autos)); } catch {}
  return autos;
}

async function marketWideWhaleScreen() {
  const [t86, day] = await Promise.all([
    fetchT86Parsed().catch(() => null),
    fetchTWDayAll().catch(() => null),
  ]);
  if (!t86 || !day) { _screenResults = null; renderMarketScreen(); return; }
  const inList = new Set(getStockList().map(x => x.id));
  const cands = [];
  for (const r of t86) {
    const net = r.foreign + r.investment + (r.dealer || 0); // 三大法人合計（張）
    if (net < 1000) continue;                  // 買超規模門檻
    const q = day[r.id];
    if (!q?.close || !q.volume) continue;
    const volZ = q.volume / 1000;              // 股 → 張
    if (volZ < 2000) continue;                 // 流動性門檻（太冷門不碰）
    const ratio = net / volZ;
    if (ratio < 0.10) continue;                // 法人買超 ≥ 當日成交量 10%
    if (q.chg != null && q.chg < 0) continue;  // 收跌不追（避免接刀情境）
    cands.push({ id: r.id, name: q.name || r.name || r.id, net, ratio,
                 close: q.close, chg: q.chg, inList: inList.has(r.id) });
  }
  cands.sort((a, b) => b.ratio - a.ratio);
  _screenResults = cands.filter(c => !c.inList).slice(0, 20);
  // 合格者自動納入下輪掃描 — 不必手動按加入
  updateAutoStocks(_screenResults);
  renderMarketScreen();
}

function renderMarketScreen() {
  const el = document.getElementById('whale-screen-body');
  if (!el) return;
  if (_screenResults == null) {
    el.innerHTML = '<p style="font-size:0.76rem;color:var(--text3)">全市場法人資料暫時無法取得（非交易日或來源異常），下輪掃描自動重試。</p>';
    return;
  }
  if (!_screenResults.length) {
    el.innerHTML = '<p style="font-size:0.76rem;color:var(--text3)">今日清單外沒有「法人買超佔成交比 ≥10%」的標的（門檻：買超 ≥1000 張、成交 ≥2000 張、收紅）。</p>';
    return;
  }
  el.innerHTML = _screenResults.map(c => `
    <div style="display:flex;align-items:center;gap:8px;font-size:0.78rem;padding:6px 0;border-bottom:1px solid var(--border);flex-wrap:wrap">
      <strong style="cursor:pointer" onclick="openStock('${c.id}')">${c.name} <span style="color:var(--text3);font-size:0.7rem">${c.id}</span></strong>
      <span style="color:var(--text3);font-size:0.72rem;font-family:var(--mono)">收 ${c.close}${c.chg != null ? `（${c.chg >= 0 ? '+' : ''}${c.chg}）` : ''}</span>
      <span style="color:var(--blue);font-size:0.72rem">法人買超 ${c.net.toLocaleString()} 張・佔成交 ${(c.ratio * 100).toFixed(0)}%</span>
      <span style="margin-left:auto;font-size:0.68rem;color:var(--bull)">✓ 已自動納入掃描</span>
      <button class="btn-ghost" style="padding:3px 10px;font-size:0.68rem" onclick="addWatchStock('${c.id}','${c.name}')">＋轉正式自選</button>
    </div>`).join('') +
    '<div style="font-size:0.68rem;color:var(--text3);margin-top:6px">合格者已自動納入下輪掃描做完整技術/籌碼/陷阱分析（連 7 天未再入榜自動移除）；按「轉正式自選」可永久保留</div>';
}

function addWatchStock(id, name) {
  const list = getStockList();
  if (list.find(x => x.id === id)) { showToast('已在掃描清單中', 'info'); return; }
  const full = list === DEFAULT_STOCKS ? [...DEFAULT_STOCKS] : list;
  full.push({ id, name, sector: '自訂' });
  localStorage.setItem('custom-stocks', JSON.stringify(full));
  const c = (_screenResults || []).find(x => x.id === id);
  if (c) c.inList = true;
  showToast(`已加入 ${name}(${id})，下輪掃描納入完整分析`, 'success');
  _screenResults = (_screenResults || []).filter(x => x.id !== id);
  renderMarketScreen();
  try { renderCustomStocksList(); } catch {}
}

// 通知去重一律用「資料日期」而非日曆日期：法人/日 K 是盤後資料，
// 過午夜日曆換日但資料沒換 — 用日曆去重會在半夜把同一份資料重推一次。
function notifyDataDate() {
  const t86 = localStorage.getItem('t86-last-date');
  if (t86) return t86;
  const s = allStocks.find(x => x.ohlcv?.length);
  return s ? s.ohlcv[s.ohlcv.length - 1].time.slice(0, 10) : twClock().date;
}

// ── 交易紀錄（結案後的檢討資料庫）───────────────────────────────────────────
function getJournal() {
  try { return JSON.parse(localStorage.getItem('trade-journal') || '[]'); } catch { return []; }
}
function saveJournal(j) { localStorage.setItem('trade-journal', JSON.stringify(j.slice(-500))); }

// 出場原因自動分類（可在紀錄頁補充教訓）
function classifyExit(h, exitPrice, s) {
  const m = s?.analysis ? buildManagerAnalysis(s) : null;
  if (exitPrice <= h.stop * 1.005) return '跌破停損';
  if (h.t1 && exitPrice >= h.t1 * 0.995) return '達目標停利';
  if (m && m.dir <= -1) return '研判轉空出場';
  return exitPrice >= h.entry ? '獲利了結（手動）' : '停損出場（手動）';
}

// 交易評分（1~5 星）：從紀律與品質面向給分，低於 3 星列出可改進重點
function rateTrade(h, exit, retPct, reason, s) {
  const notes = [];
  let stars = 3; // 基準：有進場、有停損、正常出場
  // 評分一律用「原始停損」：移動停損上移後 h.stop 可能等於成本，
  // 若用它算 R 會失真（risk→0），凹單/紀律判定也要對原始計畫衡量
  const risk = h.entry - (h.stop0 ?? h.stop);
  const rMult = risk > 0 ? (exit - h.entry) / risk : null; // R 倍數

  // ── 加分項 ──
  if (rMult != null && rMult >= 2) stars += 1;                      // 抓到 2R 以上的行情
  else if (rMult != null && rMult >= 1) stars += 0.5;
  if (retPct < 0 && exit >= h.stop * 0.99) stars += 1;              // 虧損但紀律停損（在停損價附近出場）
  if (h.t1 && exit >= h.t1 * 0.995) stars += 0.5;                   // 按計畫達目標出場

  // ── 扣分項（每項附改進重點） ──
  if (retPct < 0 && risk > 0 && exit < h.stop * 0.97) {
    stars -= 1.5;
    notes.push(`出場價 ${exit} 已低於停損 ${h.stop} 達 ${((h.stop - exit) / h.stop * 100).toFixed(1)}% — 凹單擴大虧損。改進：跌破停損當日就執行，不等反彈`);
  }
  if (h.planHi && h.entry > h.planHi * 1.01) {
    stars -= 1;
    notes.push(`進場價 ${h.entry} 高於建議區上緣 ${h.planHi} — 追價使停損距離變大。改進：只在建議區間內掛單，錯過就放掉`);
  }
  if (h.kind === 'day') {
    const heldDays = Math.round((new Date(twClock().date) - new Date(h.addedAt)) / 86400000);
    if (heldDays > 5) {
      stars -= 1;
      notes.push(`當沖單持有 ${heldDays} 天 — 當沖失敗轉存股是常見虧損放大來源。改進：當沖單收盤前未達預期就出場，不轉長線`);
    }
  }
  if (retPct < 0 && h.ctx?.rsi >= 70) notes.push(`進場時 RSI ${h.ctx.rsi} 已過熱 — 高檔追多勝率偏低。改進：等 RSI 回落 60 以下再進場`);
  if (retPct < 0 && h.ctx?.agr != null && h.ctx.agr < 0.4) notes.push(`進場時訊號一致性僅 ${(h.ctx.agr * 100).toFixed(0)}% — 多空分歧時進場等同賭方向。改進：等證據收斂`);
  if (retPct < 0 && h.ctx?.mktNorm <= -15) notes.push(`進場時大盤偏空（${h.ctx.mktNorm}）— 逆風做多難度高。改進：空頭市場降低進場頻率與部位`);
  if (retPct < 0 && !notes.length) notes.push('進場情境無明顯違規，屬正常停損 — 檢視是否單筆部位過大，虧損控制在總資金 2% 內即可');

  stars = Math.max(1, Math.min(5, Math.round(stars)));
  return { stars, notes };
}

// 結案：輸入實際出場價 → 評分 → 寫入交易紀錄 → 移出持倉
function closeHolding(stockId) {
  const holdings = getHoldings();
  const h = holdings.find(x => x.id === stockId);
  if (!h) return;
  const s = allStocks.find(x => x.id === stockId);
  const cur = s?.analysis?.price;
  const input = prompt(`結案「${h.name}(${stockId})」\n成本 ${h.entry}｜停損 ${h.stop}${h.t1 ? `｜目標 ${h.t1}` : ''}\n\n請輸入實際出場價：`, cur ? cur.toFixed(2) : '');
  if (input === null) return;
  const exit = parseFloat(input);
  if (!isFinite(exit) || exit <= 0) { showToast('出場價格式不正確', 'error'); return; }
  closeHoldingAt(stockId, exit);
}
// 程式化結案（Telegram 指令與介面共用）：回傳結案摘要或 null
function closeHoldingAt(stockId, exit, opts = {}) {
  const holdings = getHoldings();
  const h = holdings.find(x => x.id === stockId);
  if (!h || !(exit > 0)) return null;
  const s = allStocks.find(x => x.id === stockId);

  // 除息還原：報酬含息、停損基準平移，除息缺口不算虧損也不算凹單
  const div = s ? exDivAdjust(s.ohlcv, h.addedAt) : 0;
  const hAdj = div > 0 ? { ...h, stop: +(h.stop - div).toFixed(2), t1: h.t1 ? +(h.t1 - div).toFixed(2) : null } : h;
  const retPct = +((exit + div - h.entry) / h.entry * 100).toFixed(2);
  const reason = classifyExit(hAdj, exit, s);
  const rating = rateTrade(hAdj, exit, retPct, reason, s);
  const journal = getJournal();
  journal.push({
    id: stockId, name: h.name, entry: h.entry, exit: +exit.toFixed(2),
    entryDate: h.addedAt, exitDate: opts.date || twClock().date,
    retPct, reason, ctx: h.ctx ?? null, lesson: '',
    src: h.src ?? 'ai', kind: h.kind ?? 'long',
    stars: rating.stars, review: rating.notes,
    ...(div > 0 ? { divAdj: div } : {}),
  });
  saveJournal(journal);
  saveHoldings(holdings.filter(x => x.id !== stockId));
  const starStr = '★'.repeat(rating.stars) + '☆'.repeat(5 - rating.stars);
  if (!opts.quiet) showToast(`已結案 ${h.name}：${retPct >= 0 ? '+' : ''}${retPct}%（${reason}）評分 ${starStr}`, retPct >= 0 ? 'success' : 'error');
  try { renderHoldings(); renderJournal(); } catch {}
  if (!opts.noTg && tgWants('sig')) tgPush(`📒 交易結案\n\n${h.name}(${stockId}) ${reason}\n進場 ${h.entry} → 出場 ${exit}\n報酬 ${retPct >= 0 ? '+' : ''}${retPct}%`);
  return { id: stockId, name: h.name, entry: h.entry, exit: +exit.toFixed(2), retPct, reason, stars: rating.stars };
}

function setLesson(idx) {
  const journal = getJournal();
  const t = journal[idx];
  if (!t) return;
  const input = prompt(`「${t.name}」${t.reason}（${t.retPct >= 0 ? '+' : ''}${t.retPct}%）\n\n這筆交易學到什麼？（判斷錯在哪、下次怎麼避免）`, t.lesson || '');
  if (input === null) return;
  t.lesson = input.trim();
  saveJournal(journal);
  renderJournal();
}

// 教訓學習：從虧損交易的進場情境歸納重複犯的錯 → 回饋到進場建議
function journalInsights() {
  const aiLosses = getAiSignals().filter(t => t.status === 'loss' && t.ctx)
    .map(t => ({ ...t, retPct: t.retPct ?? -1 }));
  const losses = [...getJournal().filter(t => t.retPct < 0 && t.ctx), ...aiLosses];
  const pat = [];
  // 樣本分級：2~4 筆僅屬「觀察中」（統計上不足以下結論），滿 5 筆才是正式警告
  const count = (label, fn, advice) => {
    const n = losses.filter(fn).length;
    if (n >= 2) pat.push({ label, n, advice, grade: n >= 5 ? 'firm' : 'weak' });
  };
  count('RSI 過熱時進場', t => t.ctx.rsi >= 70, '進場前 RSI ≥70 的虧損已重複發生，等回檔至 60 以下再進場');
  count('訊號分歧仍進場', t => t.ctx.agr != null && t.ctx.agr < 0.4, '證據一致性 <40% 時進場的虧損偏多，等訊號收斂');
  count('高檔位階追價', t => t.ctx.pctile === 'high', '在 90% 以上高位階進場的虧損偏多，避免追離長期底部太遠的價位');
  count('大盤逆風做多', t => t.ctx.mktNorm <= -15, '大盤偏空時做多的虧損偏多，空頭市場應降低進場頻率');
  // 產業集中虧損
  const bySector = {};
  losses.forEach(t => { if (t.ctx.sector) bySector[t.ctx.sector] = (bySector[t.ctx.sector] || 0) + 1; });
  Object.entries(bySector).filter(([, n]) => n >= 3)
    .forEach(([sec, n]) => pat.push({ label: `${sec}族群連續虧損`, n, advice: `在${sec}族群已虧損 ${n} 筆，該族群的判斷模型可能失準，暫時降低該族群部位`, grade: n >= 5 ? 'firm' : 'weak' }));
  return pat;
}

// ── 我的持倉：每日檢查出場訊號 ──────────────────────────────────────────────
// 不做自動撮合，只記錄你實際買進的部位，每輪掃描重新評估是否該離場。

// ── 交易成本（牌告價，未含券商折扣）──────────────────────────────────────
// 買賣手續費各 0.1425%＋證交稅 0.3%（現股當沖稅減半 0.15%）。
// 當沖若預期價差吃不下來回成本的 2 倍，這筆單期望值是負的，不該給。
function tradeCostPct(kind = 'long') {
  return kind === 'day' ? +(0.1425 * 2 + 0.15).toFixed(3) : +(0.1425 * 2 + 0.3).toFixed(3);
}

// ── 波段流動性：20 日平均成交金額（元）──────────────────────────────────
// 太薄的股票「進得去出不來」：停損時滑價把風報比吃掉，部位再小也一樣。
// 排除最後一根（盤中可能是未完成的半日量），至少 10 根有效樣本才給值。
const SWING_MIN_TURNOVER = 3e7;   // 日均成交金額門檻：3,000 萬
const SWING_MAX_PART = 0.05;      // 單一部位 ≤ 日均成交金額 5%（一天內出得掉）
function avgTurnover20(s) {
  const bars = s?.ohlcv; if (!bars?.length) return null;
  const sl = bars.length >= 12 ? bars.slice(-21, -1) : bars.slice(-20);
  const vals = sl.map(b => (b.close || 0) * (b.volume || 0)).filter(v => v > 0);
  if (vals.length < 10) return null;
  return vals.reduce((a, b) => a + b, 0) / vals.length;
}

// 台股跳動單位（tick size）— 買賣價差是當沖的隱形成本，先前完全沒算。
// 600 元的股票一檔 1 元＝0.167%，來回 0.33%，幾乎與稅費同級；
// 50 元的股票一檔 0.05 元只有 0.1%。兩者一視同仁等於高價股少算近一倍成本。
function tickSize(price) {
  if (!(price > 0)) return 0.01;
  if (price < 10) return 0.01;
  if (price < 50) return 0.05;
  if (price < 100) return 0.1;
  if (price < 500) return 0.5;
  if (price < 1000) return 1;
  return 5;
}

// 來回價差成本（%）：保守以「半個 tick 滑價 × 兩趟」估計。
// 實務上急單常吃到整檔，這裡取半檔是偏樂觀但不誇張的估計。
function spreadCostPct(price) {
  if (!(price > 0)) return 0;
  return +((tickSize(price) / price) * 100).toFixed(3);
}

// 全成本（%）：手續費＋交易稅＋買賣價差
function allInCostPct(price, kind = 'day') {
  return +(tradeCostPct(kind) + spreadCostPct(price)).toFixed(3);
}

// ── 組合風險總量（Portfolio Heat）───────────────────────────────────────────
// 單筆 2% 的限制擋不住「五檔各 2% 同時停損 = -10%」，也看不出
// 三檔同族群其實是同一注押三次。這裡把兩件事都攤開。
function portfolioHeat() {
  const holdings = getHoldings();
  if (!holdings.length) return null;
  const capital = parseFloat(localStorage.getItem('capital') || '1000000');
  let riskAmt = 0, knownN = 0, unknownN = 0;
  const rows = holdings.map(h => {
    // 停損已上移超過成本（鎖利）→ 該筆風險為 0，不是負數
    const perShare = Math.max(0, (h.entry ?? 0) - (h.stop ?? 0));
    const riskPct = h.entry > 0 ? perShare / h.entry * 100 : null;
    let amt = null;
    if (h.qty > 0) { amt = perShare * h.qty * 1000; riskAmt += amt; knownN++; }
    else unknownN++;
    return { h, riskPct, amt };
  });
  const heat = knownN && capital > 0 ? +(riskAmt / capital * 100).toFixed(2) : null;
  // 族群集中度：同族群 ≥2 檔，同漲同跌，等於同一注加倍押
  const list = getStockList();
  const bySec = {};
  for (const h of holdings) {
    const sec = list.find(x => x.id === h.id)?.sector
      || allStocks.find(x => x.id === h.id)?.sector || null;
    if (sec) (bySec[sec] = bySec[sec] || []).push(h.name);
  }
  const conc = Object.entries(bySec).filter(([, v]) => v.length >= 2)
    .map(([sec, names]) => ({ sec, names }));
  // 相關性：同族群 ≠ 相關。台積電與聯發科不同族群卻高度連動；
  // 買三檔「不同族群」的電子股，實際上還是同一注。用 60 日報酬相關係數檢查。
  const corr = [];
  const rets = {};
  for (const h of holdings) {
    const st = allStocks.find(x => x.id === h.id);
    const c = st?.ohlcv?.map(b => b.close);
    if (!c || c.length < 61) continue;
    const r = [];
    for (let i = c.length - 60; i < c.length; i++) if (c[i - 1] > 0) r.push((c[i] - c[i - 1]) / c[i - 1]);
    if (r.length >= 55) rets[h.id] = { name: h.name, r };
  }
  const ids = Object.keys(rets);
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) {
    const a = rets[ids[i]].r, b = rets[ids[j]].r;
    const n = Math.min(a.length, b.length);
    const ma = a.slice(-n).reduce((x, y) => x + y, 0) / n, mb = b.slice(-n).reduce((x, y) => x + y, 0) / n;
    let cov = 0, va = 0, vb = 0;
    for (let k = 0; k < n; k++) {
      const da = a[a.length - n + k] - ma, db = b[b.length - n + k] - mb;
      cov += da * db; va += da * da; vb += db * db;
    }
    const denom = Math.sqrt(va * vb);
    if (!(denom > 0)) continue;
    const c2 = cov / denom;
    if (c2 >= 0.7) corr.push({ a: rets[ids[i]].name, b: rets[ids[j]].name, c: +c2.toFixed(2) });
  }
  corr.sort((x, y) => y.c - x.c);
  // 上限依盤性：趨勢盤 6%；盤整／轉換中 4% —— 方向不明時不該把火力開滿
  const kind = outlookData.regime?.kind;
  const cap = kind === 'range' || kind === 'transition' ? 4 : 6;
  return { rows, heat, riskAmt: Math.round(riskAmt), capital, knownN, unknownN, conc,
           corr: corr.slice(0, 3), cap, kind,
           over: heat != null && heat >= cap };
}

// 組合風險已滿時，新倉推薦要附警告（不藏訊號，但把總量狀態講清楚）
function heatWarning() {
  const ph = portfolioHeat();
  if (!ph) return null;
  if (ph.over) return `⚠ 組合風險已達 ${ph.heat}%（全部持倉同時停損的總虧損，上限 ${ph.cap}%${ph.cap < 6 ? '：盤性不明時自動降低' : ''}）— 新倉建議暫緩，或先降既有部位`;
  if (ph.conc.length) return `⚠ 族群集中：${ph.conc.map(c => `${c.sec}（${c.names.join('、')}）`).join('；')} — 同族群同漲同跌，等於同一注加倍押`;
  if (ph.corr?.length) return `⚠ 高相關持倉：${ph.corr.map(c => `${c.a}↔${c.b}（60 日相關 ${c.c}）`).join('；')} — 雖非同族群，實際走勢高度連動，分散效果有限`;
  return null;
}

function setHoldingQty(stockId) {
  const holdings = getHoldings();
  const h = holdings.find(x => x.id === stockId);
  if (!h) return;
  const input = prompt(`「${h.name}」持有幾張？（1 張 = 1000 股，可填小數如 0.5 表示零股 500 股）`, h.qty || '');
  if (input === null) return;
  const qty = parseFloat(input);
  if (!isFinite(qty) || qty <= 0) { showToast('張數格式不正確', 'error'); return; }
  h.qty = qty;
  saveHoldings(holdings);
  renderHoldings();
  showToast(`已記錄 ${h.name} 持有 ${qty} 張`, 'success');
}

// 財報季報截止日（固定法規日期，不需 API）：5/15 Q1、8/14 Q2、11/14 Q3、3/31 年報。
// 截止日前常見「壓底線」公布，前後易暴雷跳空 — 持倉在截止日 5 天內給警示。
function earningsDeadline(withinDays = 5) {
  const today = twClock().date;
  const y = +today.slice(0, 4);
  const dl = [
    { d: `${y}-03-31`, label: '年報' }, { d: `${y}-05-15`, label: '第一季財報' },
    { d: `${y}-08-14`, label: '第二季財報' }, { d: `${y}-11-14`, label: '第三季財報' },
    { d: `${y + 1}-03-31`, label: '年報' },
  ];
  for (const e of dl) {
    const days = Math.round((new Date(e.d + 'T00:00:00Z') - new Date(today + 'T00:00:00Z')) / 86400000);
    if (days >= 0 && days <= withinDays) return { ...e, days };
  }
  return null;
}

// ── 持倉事件風險：未來除權息日警示（TWT48U 預告表）────────────────────────
let _exDivCal = null;   // fetchExDivCalendar 結果，掃描時載入
function upcomingExDiv(stockId, withinDays = 7) {
  if (!_exDivCal?.length) return null;
  const ev = _exDivCal.find(e => e.id === stockId);
  if (!ev) return null;
  const today = twClock().date;
  const days = Math.round((new Date(ev.date + 'T00:00:00Z') - new Date(today + 'T00:00:00Z')) / 86400000);
  if (days < 0 || days > withinDays) return null;
  return { ...ev, days };
}

function getHoldings() {
  try { return JSON.parse(localStorage.getItem('my-holdings') || '[]'); } catch { return []; }
}
function saveHoldings(h) { localStorage.setItem('my-holdings', JSON.stringify(h)); }

// 進場論點快照：結構化旗標，之後才能回答「買進理由還在不在」
function thesisSnapshot(s, m) {
  const a = s?.analysis; if (!a) return null;
  const st = instStreak(s.id);
  let rot = null; try { rot = sectorStatsCached().find(g => g.sector === s.sector)?.rotation?.state ?? null; } catch {}
  return {
    trendUp: !!(a.trend?.phase && /up/.test(a.trend.phase)),
    aboveEma50: !!(a.ema50 && a.price > a.ema50),
    revGrow: s.rev?.yoy != null ? s.rev.yoy >= 10 : null,
    instBuy: !!(st?.dir > 0 && st.days >= 2),
    sectorIn: rot === 'in' ? true : rot === 'out' ? false : null,
    bullStance: !!(m && m.dir >= 1.5),
  };
}
// 論點檢查：逐項比對「當時為什麼買」與「現在還成不成立」→ 跌時該加碼還是止損
function thesisCheck(h, s, m) {
  const t0 = h.thesis; if (!t0) return null;
  const now = thesisSnapshot(s, m); if (!now) return null;
  const items = [];
  const cmp = (k, label, was, is) => { if (was === true) items.push({ k, label, ok: is !== false }); };
  cmp('trendUp', '趨勢向上', t0.trendUp, now.trendUp);
  cmp('aboveEma50', '站上季線', t0.aboveEma50, now.aboveEma50);
  cmp('revGrow', '營收成長', t0.revGrow, now.revGrow);
  cmp('instBuy', '法人買超', t0.instBuy, now.instBuy);
  cmp('sectorIn', '族群資金流入', t0.sectorIn, now.sectorIn);
  cmp('bullStance', '研判偏多', t0.bullStance, now.bullStance);
  if (!items.length) return null;
  const broken = items.filter(x => !x.ok), intact = items.filter(x => x.ok);
  const ratio = intact.length / items.length;
  return { items, broken, intact, ratio,
    verdict: ratio >= 0.75 ? 'intact' : ratio >= 0.5 ? 'weak' : 'broken' };
}

function addHolding(stockId, kind = 'long') {
  const s = allStocks.find(x => x.id === stockId);
  if (!s?.analysis) { showToast('資料未就緒，稍後再試', 'error'); return; }
  const holdings = getHoldings();
  if (holdings.some(h => h.id === stockId)) { showToast('此股已在持倉清單中', 'info'); return; }

  const m = buildManagerAnalysis(s);
  let modeNow = 'breakout', tunedNow = null; try { const cs = currentSwingStrategy(); modeNow = cs.k || 'breakout'; tunedNow = cs.tuned || null; } catch {}
  const p = buildEntryPlan(s, m, { mode: modeNow, tuned: tunedNow });
  const def = s.analysis.price.toFixed(2);
  const input = prompt(`記錄「${s.name}(${stockId})」的持倉\n\n請輸入你的實際買進均價：`, def);
  if (input === null) return;
  const entry = parseFloat(input);
  if (!isFinite(entry) || entry <= 0) { showToast('進場價格式不正確', 'error'); return; }
  // 張數（選填）：有張數才能算組合風險總量；跳過也能記錄
  const qtyIn = prompt('持有幾張？（選填，用於組合風險計算；1 張 = 1000 股，可填 0.5 表示零股）', '');
  const qty = qtyIn !== null && isFinite(parseFloat(qtyIn)) && parseFloat(qtyIn) > 0 ? parseFloat(qtyIn) : null;

  holdings.push({
    id: stockId, name: s.name, entry: +entry.toFixed(2), qty,
    stop: p?.ok ? p.stop : +(entry * 0.93).toFixed(2),
    t1: p?.ok && p.t1 ? p.t1 : null,
    src: 'ai', kind: kind === 'day' ? 'day' : 'long', mode: p?.ok ? (p.mode || 'breakout') : 'breakout',
    thesis: thesisSnapshot(s, m),
    planLo: p?.ok ? p.lo : null, planHi: p?.ok ? p.hi : null,
    addedAt: twClock().date,
    // 進場情境快照 — 結案後檢討「當時憑什麼進場」的依據
    ctx: {
      score: s.analysis.score, rsi: s.analysis.rsi != null ? +s.analysis.rsi.toFixed(1) : null,
      adx: s.analysis.adx != null ? +s.analysis.adx.toFixed(1) : null,
      stance: m?.stance ?? null, agr: m ? +m.agr.toFixed(2) : null,
      pctile: s.analysis.pctile?.zone ?? null,
      ext20: s.analysis.ema20 ? +((s.analysis.price / s.analysis.ema20 - 1) * 100).toFixed(1) : null,
      trend: s.analysis.trend?.phase ?? null,
      maturity: s.analysis.trend?.maturity ?? null,
      sector: getStockList().find(x => x.id === stockId)?.sector ?? null,
      mktNorm: Math.round(outlookData.norm ?? 0),
      reasons: (m?.bull ?? []).slice(0, 3),
      warns: [...(m?.bear ?? []).slice(0, 2), ...(p?.ok && p.rrWarn ? [p.rrWarn] : [])],
    },
  });
  saveHoldings(holdings);
  showToast(`📌 已記錄 ${s.name} 持倉（每日自動檢查出場訊號）`, 'success');
  renderHoldings();
}

function removeHolding(stockId) {
  saveHoldings(getHoldings().filter(h => h.id !== stockId));
  renderHoldings();
}

// 輸入「代號或中文名稱」解析成 {id, name}：
// 先查本地清單與已掃描股票，再查官方全市場行情（上市+上櫃皆有名稱）
async function resolveStock(input) {
  const q = String(input || '').trim();
  if (!q) return null;
  if (/^\d{4,6}[A-Z]?$/.test(q)) {
    const local = getStockList().find(x => x.id === q) || allStocks.find(x => x.id === q);
    if (local) return { id: q, name: local.name };
    const all = await fetchTWDayAll().catch(() => null);
    return { id: q, name: all?.[q]?.name || q };
  }
  // 中文名稱：本地精確 → 官方精確 → 官方部分符合（唯一才採用，多筆回列表請使用者選）
  const local = getStockList().find(x => x.name === q) || allStocks.find(x => x.name === q);
  if (local) return { id: local.id, name: local.name };
  const all = await fetchTWDayAll().catch(() => null);
  if (all) {
    const entries = Object.entries(all).filter(([id, v]) => v.name && isRealStockId(id));
    const exact = entries.find(([, v]) => v.name === q);
    if (exact) return { id: exact[0], name: exact[1].name };
    const partial = entries.filter(([, v]) => v.name.includes(q));
    if (partial.length === 1) return { id: partial[0][0], name: partial[0][1].name };
    if (partial.length > 1) return { ambiguous: partial.slice(0, 6).map(([id, v]) => `${v.name}(${id})`) };
  }
  return null;
}

// ── 自行加入持倉（手動輸入：股票代號或中文名稱／進場價／當沖或長線） ──────
async function addManualHolding() {
  const idEl = document.getElementById('mh-id');
  const priceEl = document.getElementById('mh-price');
  const kindEl = document.getElementById('mh-kind');
  const qtyEl = document.getElementById('mh-qty');
  const qtyV = parseFloat(qtyEl?.value || '');
  const qty = isFinite(qtyV) && qtyV > 0 ? qtyV : null;
  const raw = (idEl?.value || '').trim();
  const entry = parseFloat(priceEl?.value || '');
  const kind = kindEl?.value === 'day' ? 'day' : 'long';
  if (!raw) { showToast('請輸入股票代號或中文名稱', 'error'); return; }
  if (!isFinite(entry) || entry <= 0) { showToast('進場價格式不正確', 'error'); return; }
  const r = await resolveStock(raw);
  if (r?.ambiguous) { showToast(`找到多檔符合「${raw}」：${r.ambiguous.join('、')} — 請輸入完整名稱或代號`, 'info'); return; }
  if (!r) { showToast(`找不到「${raw}」— 請確認代號或中文名稱是否正確（需為上市/上櫃股票）`, 'error'); return; }
  const res = addHoldingRecord({ id: r.id, name: r.name, entry, qty, kind, src: 'manual' });
  if (!res.ok) { showToast(res.msg, 'info'); return; }
  if (idEl) idEl.value = '';
  if (priceEl) priceEl.value = '';
  if (qtyEl) qtyEl.value = '';
  showToast(`已加入持倉：${res.name}（${res.id}・${kind === 'day' ? '當沖單' : '長線單'}）${res.addedToList ? '，並加入自選掃描清單' : ''}`, 'success');
  renderHoldings();
  if (res.hasAnalysis) showHoldingView(res.id); // 立即顯示 AI 對此價位的看法
  else if (res.addedToList) showToast('此股尚未掃描，下輪掃描後即可查看 AI 看法', 'info');
}

// 程式化新增持倉（介面表單與 Telegram 指令共用）
function addHoldingRecord({ id, name: resolvedName, entry, qty = null, kind = 'long', src = 'manual', stop: stopIn = null, date = null }) {
  const holdings = getHoldings();
  if (holdings.some(h => h.id === id)) return { ok: false, msg: '此股已在持倉清單中' };
  if (!(entry > 0)) return { ok: false, msg: '進場價格式不正確' };

  // 不在掃描清單的股票 → 自動加入自選股，下輪掃描即可取得分析資料
  let addedToList = false;
  const list = getStockList();
  if (!list.find(x => x.id === id)) {
    const full = list === DEFAULT_STOCKS ? [...DEFAULT_STOCKS] : list;
    full.push({ id, name: resolvedName, sector: '自訂' });
    localStorage.setItem('custom-stocks', JSON.stringify(full));
    addedToList = true;
  }

  const s = allStocks.find(x => x.id === id);
  const m = s?.analysis ? buildManagerAnalysis(s) : null;
  const p = m ? buildEntryPlan(s, m) : null;
  const stopAuto = (p?.ok && p.stop < entry) ? p.stop : +(entry * (kind === 'day' ? 0.97 : 0.93)).toFixed(2);
  const rec = {
    id, name: s?.name || resolvedName, entry: +entry.toFixed(2), qty,
    // 停損：指定優先；否則有進場計畫且其停損低於你的進場價就沿用；否則當沖 -3%、長線 -7%
    stop: stopIn > 0 && stopIn < entry ? +(+stopIn).toFixed(2) : stopAuto,
    t1: p?.ok && p.t1 ? p.t1 : null,
    src, kind, mode: p?.ok ? (p.mode || 'breakout') : 'breakout',
    thesis: s?.analysis ? thesisSnapshot(s, m) : null,
    planLo: p?.ok ? p.lo : null, planHi: p?.ok ? p.hi : null,
    addedAt: date || twClock().date,
    ctx: s?.analysis ? {
      score: s.analysis.score, rsi: s.analysis.rsi != null ? +s.analysis.rsi.toFixed(1) : null,
      adx: s.analysis.adx != null ? +s.analysis.adx.toFixed(1) : null,
      stance: m?.stance ?? null, agr: m ? +m.agr.toFixed(2) : null,
      pctile: s.analysis.pctile?.zone ?? null,
      ext20: s.analysis.ema20 ? +((s.analysis.price / s.analysis.ema20 - 1) * 100).toFixed(1) : null,
      trend: s.analysis.trend?.phase ?? null,
      maturity: s.analysis.trend?.maturity ?? null,
      sector: getStockList().find(x => x.id === id)?.sector ?? null,
      mktNorm: Math.round(outlookData.norm ?? 0),
      reasons: (m?.bull ?? []).slice(0, 3),
      warns: (m?.bear ?? []).slice(0, 2),
    } : null,
  };
  holdings.push(rec);
  saveHoldings(holdings);
  return { ok: true, id, name: rec.name, stop: rec.stop, t1: rec.t1, addedToList, hasAnalysis: !!s?.analysis, rec };
}

// ── 持倉檢視小頁面：AI 對此股與你的進場價的看法 ────────────────────────────
function closeHoldingModal() {
  const el = document.getElementById('holding-modal');
  if (el) el.style.display = 'none';
}

function showHoldingView(stockId) {
  const modal = document.getElementById('holding-modal');
  const title = document.getElementById('holding-modal-title');
  const body = document.getElementById('holding-modal-body');
  if (!modal || !body) return;
  const h = getHoldings().find(x => x.id === stockId);
  if (!h) return;
  const s = allStocks.find(x => x.id === stockId);
  if (title) title.textContent = `${h.name}（${stockId}）${h.kind === 'day' ? '・當沖單' : '・長線單'}`;

  if (!s?.analysis) {
    body.innerHTML = `<div style="font-size:0.82rem;color:var(--text3);line-height:1.8">
      此股尚未完成掃描分析。${getStockList().find(x => x.id === stockId) ? '請等待本輪掃描完成後再開啟。' : '已不在掃描清單，請至設定頁加入自選股。'}<br>
      目前記錄：進場 ${h.entry}｜停損 ${h.stop}${h.t1 ? `｜目標 ${h.t1}` : ''}</div>`;
    modal.style.display = 'flex';
    return;
  }

  const a = s.analysis;
  const price = a.price;
  const m = buildManagerAnalysis(s);
  const retPct = (price - h.entry) / h.entry * 100;
  const ck = checkHoldingExit(h);

  // 你的進場價位於什麼位置（相對支撐 / EMA20 / 現價）
  const posNotes = [];
  if (m?.sup) posNotes.push(h.entry >= m.sup ? `進場價高於支撐 ${m.sup}（支撐仍有效）` : `進場價已低於目前支撐 ${m.sup}`);
  if (a.ema20) posNotes.push(h.entry <= a.ema20 * 1.02 ? `進場價貼近/低於 EMA20（${a.ema20.toFixed(2)}），非追高位` : `進場價高於 EMA20（${a.ema20.toFixed(2)}）約 ${((h.entry / a.ema20 - 1) * 100).toFixed(1)}%`);
  if (h.planHi && h.entry > h.planHi) posNotes.push(`⚠ 進場價 ${h.entry} 高於當時建議區上緣 ${h.planHi}，屬追價進場`);

  // 上方壓力位範圍（排除近 3 根 K 的自身高點，合併 <1% 重複區）
  const highs = s.ohlcv.map(d => d.high);
  const prior = highs.slice(0, -3);
  const resSet = [];
  for (const v of (calcSR(s.ohlcv).resistances || [])) if (v > price * 1.01) resSet.push({ v: +v.toFixed(2), why: '前波壓力區' });
  const pHi20 = prior.length >= 20 ? Math.max(...prior.slice(-20)) : null;
  const pHi60 = prior.length >= 60 ? Math.max(...prior.slice(-60)) : null;
  if (pHi20 > price * 1.01) resSet.push({ v: +pHi20.toFixed(2), why: '前 20 日高點' });
  if (pHi60 > price * 1.01) resSet.push({ v: +pHi60.toFixed(2), why: '前 3 個月高點' });
  if (a.boll?.upper > price * 1.01) resSet.push({ v: +a.boll.upper.toFixed(2), why: '布林上軌' });
  if (a.ob?.resist && a.ob.resist.bottom > price * 1.01) resSet.push({ v: +a.ob.resist.bottom.toFixed(2), why: '空方訂單塊下緣' });
  if (a.vp?.vah > price * 1.01) resSet.push({ v: +a.vp.vah.toFixed(2), why: '價值區上緣 VAH' });
  if (a.vp?.poc > price * 1.01) resSet.push({ v: +a.vp.poc.toFixed(2), why: '最大量價位 POC' });
  resSet.sort((x, y) => x.v - y.v);
  const resMerged = [];
  for (const r0 of resSet) {
    const prev = resMerged[resMerged.length - 1];
    if (prev && (r0.v - prev.v) / prev.v < 0.01) { prev.why += `／${r0.why}`; continue; }
    resMerged.push({ ...r0 });
  }

  const stanceColor = m ? m.stanceColor : 'var(--text2)';
  const retColor = retPct >= 0 ? 'var(--bull)' : 'var(--bear)';
  const lvBadge = ck ? { exit: { t: '🔴 建議出場', c: 'var(--bear)' }, watch: { t: '🟡 留意', c: 'var(--yellow)' }, hold: { t: '🟢 續抱', c: 'var(--bull)' } }[ck.level] : null;

  body.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">
      <span style="font-size:0.82rem;font-weight:700;color:${stanceColor}">AI 研判：${m ? m.stance : '--'}</span>
      ${m ? `<span style="font-size:0.72rem;color:var(--text3)">一致性 ${(m.agr * 100).toFixed(0)}%</span>` : ''}
      ${lvBadge ? `<span style="font-size:0.72rem;font-weight:700;color:${lvBadge.c}">${lvBadge.t}</span>` : ''}
      <span style="margin-left:auto;font-family:var(--mono);font-weight:800;color:${retColor}">${retPct >= 0 ? '+' : ''}${retPct.toFixed(2)}%</span>
    </div>
    <div style="font-size:0.74rem;color:var(--text3);font-family:var(--mono);margin-bottom:10px">
      進場 ${h.entry}｜現價 ${price.toFixed(2)}｜停損 ${h.stop}（-${((h.entry - h.stop) / h.entry * 100).toFixed(1)}%）${h.t1 ? `｜目標 ${h.t1}` : ''}
    </div>
    ${posNotes.length ? `<div style="margin-bottom:10px"><div style="font-size:0.72rem;color:var(--text3);margin-bottom:4px">你的進場價位評估</div>
      <div style="font-size:0.78rem;color:var(--text2);line-height:1.7">${posNotes.map(t => `・${t}`).join('<br>')}</div></div>` : ''}
    <div style="margin-bottom:10px"><div style="font-size:0.72rem;color:var(--text3);margin-bottom:4px">🛑 止損價</div>
      <div style="font-size:0.8rem;color:var(--text1);line-height:1.7">
        目前設定 <b style="font-family:var(--mono)">${h.stop}</b>${m?.sup ? `；技術支撐位 ${m.sup}${a.ema20 ? `、EMA20 ${a.ema20.toFixed(2)}` : ''}` : ''}<br>
        <span style="font-size:0.74rem;color:var(--text3)">${price <= h.stop ? '⚠ 現價已低於停損，建議立即處理' : `距現價 -${((price - h.stop) / price * 100).toFixed(1)}%，跌破代表進場邏輯失效`}</span>
      </div></div>
    <div style="margin-bottom:10px"><div style="font-size:0.72rem;color:var(--text3);margin-bottom:4px">⛰ 上方壓力位範圍</div>
      ${resMerged.length ? `<div style="font-size:0.8rem;color:var(--text1);line-height:1.8">${resMerged.slice(0, 4).map(r0 =>
        `<b style="font-family:var(--mono)">${r0.v}</b> <span style="font-size:0.72rem;color:var(--text3)">（${r0.why}，+${((r0.v / price - 1) * 100).toFixed(1)}%）</span>`).join('<br>')}</div>`
        : '<div style="font-size:0.78rem;color:var(--bull)">上方無明顯壓力區 — 突破近期高點，可採移動停利續抱</div>'}</div>
    ${ck ? `<div style="padding:9px 12px;border-radius:8px;background:rgba(255,255,255,0.03)">
      <div style="font-size:0.72rem;color:var(--text3);margin-bottom:3px">AI 目前建議</div>
      <div style="font-size:0.78rem;color:var(--text2);line-height:1.7">${ck.reasons.join('；')}${ck.trail ? `<br><span style="color:var(--text3);font-size:0.72rem">移動停利參考：${ck.trail}</span>` : ''}</div>
    </div>` : ''}
    <div style="margin-top:12px;display:flex;gap:8px">
      <button class="btn-primary" style="padding:6px 16px;font-size:0.76rem" onclick="closeHoldingModal();closeHolding('${stockId}')">💰 已賣出（結案）</button>
      <button class="btn-ghost" style="padding:6px 16px;font-size:0.76rem" onclick="closeHoldingModal();openStock('${stockId}')">查看完整分析</button>
    </div>`;
  modal.style.display = 'flex';
}

// 自 sinceDate（不含）以來的除權息缺口總額（元）。
// 未還原股價在除息日跳空下跌，但那不是虧損 — 停損/目標/報酬判定都要扣掉這段缺口。
function exDivAdjust(ohlcv, sinceDate) {
  let adj = 0;
  for (let i = 1; i < (ohlcv?.length || 0); i++) {
    const b = ohlcv[i];
    if (!b.exDiv) continue;
    if (sinceDate && !(b.time > sinceDate)) continue;
    adj += b.divAmt != null ? b.divAmt : Math.max(0, ohlcv[i - 1].close - b.open);
  }
  return +adj.toFixed(2);
}

// ── 移動停損自動化：把「大賺小賠」變成機制而不是紀律口號 ──────────────────
// 獲利 ≥1R → 停損上移至成本（保本）；≥2R → 跟隨結構（max(現價-2ATR, EMA20)）。
// 停損只上移不下移；原始停損保留在 stop0 供評分（凹單/紀律判定）使用。
function updateTrailingStops() {
  const holdings = getHoldings();
  if (!holdings.length) return;
  let changed = false;
  for (const h of holdings) {
    const s = allStocks.find(x => x.id === h.id);
    if (!s?.analysis) continue;
    if (h.stop0 == null) { h.stop0 = h.stop; changed = true; }  // 首次記錄原始停損
    const a = s.analysis;
    const price = a.price;
    const div = exDivAdjust(s.ohlcv, h.addedAt);
    const risk0 = h.entry - h.stop0;
    if (risk0 <= 0) continue;
    const rNow = (price + div - h.entry) / risk0;
    let target = null, note = null;
    const atr = (() => { try { return buildManagerAnalysis(s)?.atr || price * 0.02; } catch { return price * 0.02; } })();
    if (h.mode === 'trail' && rNow >= 1) {
      // 動能續抱單：吊燈停損＝進場後最高收盤 −3ATR，只升不降（與策略庫驗證的規則一致）
      const hi = Math.max(...s.ohlcv.filter(b => b.time >= h.addedAt).map(b => b.close), price);
      target = +Math.max(h.entry - div, hi - atr * 3).toFixed(2);
      note = `動能續抱：吊燈停損 ${target}（最高收盤 ${hi.toFixed(2)} −3×ATR）`;
    } else if (rNow >= 2) {
      const structTrail = Math.max(price - atr * 2, a.ema20 || 0) ;
      target = +Math.max(h.entry - div, structTrail).toFixed(2);
      note = `已達 +${rNow.toFixed(1)}R，停損上移至結構位 ${target}（鎖住獲利跟隨趨勢）`;
    } else if (rNow >= 1) {
      target = +(h.entry - div).toFixed(2);
      note = `已達 +${rNow.toFixed(1)}R，停損上移至成本 ${target}（保本單）`;
    } else if (h.kind !== 'day') {
      // 時間衰減停損：持有 ≥10 個交易日仍在 −0.5R~+0.3R 之間 —— 不會動的單先把風險縮一半。
      // 虧損單平均持有比贏單久、賠錢抱賺錢跑，是回撤的主要來源之一
      const held = tradingDaysBetween(h.addedAt, twClock().date);
      if (held != null && held >= 10 && rNow < 0.3 && rNow > -0.5) {
        target = +(h.entry - div - risk0 * 0.5).toFixed(2);
        note = `持有 ${held} 個交易日仍在 ±0.5R 內（${rNow >= 0 ? '+' : ''}${rNow.toFixed(2)}R）— 時間衰減：停損收至 ${target}（−0.5R），風險先減半`;
      }
    }
    if (target != null && target > h.stop) {
      h.stop = target;
      h.trailNote = note;
      changed = true;
    }
  }
  if (changed) saveHoldings(holdings);
}

// ── 當沖盤中觸發通知（ORB 突破 → 立刻可掛單的價格）───────────────────────
// 盤前給的是「候選」，真正的進場點在開盤區間表態之後。突破當下才通知，
// 並附上含緩衝的掛單價 —— 事後才說「早上有推」對當沖沒有意義。
function notifyDayTradeTriggers() {
  if (!tgWants('sig') || !inNotifyWindow()) return;
  const t = twClock();
  const mins = t.hour * 60 + t.minute;
  if (mins < 9 * 60 + 30 || mins > 12 * 60 + 30) return;   // 09:30 區間成形後 ~ 12:30（太晚不開新倉）
  for (const d of computeDayTradePicks()) {
    const o = orbStatus(d.s);
    if (!o) continue;
    const long = d.side !== 'short';
    const hit = long ? o.state === 'break-up' : o.state === 'break-down';
    if (!hit) continue;
    if (tgKeySent(`dt-trig:${d.s.id}`)) continue;
    // 突破當下主動買賣盤必須不反向：買盤不接手的突破不推（下一輪 tick 再看）
    const of = (() => { try { return orderFlowSummary(d.s); } catch { return null; } })();
    if (of && ((long && of.dir < 0) || (!long && of.dir > 0))) continue;
    const plan = dayTradePlan(d.s, d.side, d.atrPct, d.stratP) || d.plan;
    const px = d.s.analysis.price;
    tgPush(
      `⚡ 當沖進場訊號｜${long ? '做多' : '做空'}\n${d.s.name}(${d.s.id})　現價 ${px.toFixed(2)}\n\n` +
      `${o.txt}\n\n` +
      `${long ? '掛買' : '掛賣'} ${plan.entryLo}~${plan.entryHi}（含通知緩衝 ±${plan.buf}，勿追市價）\n` +
      `停損 ${plan.stop}（-${plan.riskPct}%）\n停利 ${plan.target}（+${plan.rewardPct}%，稅費後 ${plan.netPct}%）\n` +
      `${plan.vwap != null ? `日內 VWAP ${plan.vwap}\n` : ''}` +
      `${of ? `Order flow：${of.txt}\n` : ''}` +
      `${!long ? '\n⚠ 現股當沖「先賣後買」需平盤之上才可放空，下單前確認券源與規則\n' : ''}` +
      `\n⏰ 13:00 前未達停利即準備平倉，收盤前務必出清\n⚠ 僅供參考，非投資建議`);
    tgMarkKeys([`dt-trig:${d.s.id}`]);
    logSignal('entry', `${d.s.name}（${d.s.id}）當沖${long ? '做多' : '做空'}訊號觸發`,
      `${o.txt}｜掛單 ${plan.entryLo}~${plan.entryHi}｜停損 ${plan.stop}｜停利 ${plan.target}`,
      { id: d.s.id, dir: long ? 1 : -1, dedupKey: `dt-${d.s.id}` });
  }
}

// ── 當沖收盤平倉提醒（12:50 一次）─────────────────────────────────────────
// 當沖留倉等於把「已知風險」換成「隔夜跳空的未知風險」，是紀律崩壞的起點。
function notifyDayCloseout() {
  if (!tgWants('sig') || !inNotifyWindow()) return;
  const t = twClock();
  const mins = t.hour * 60 + t.minute;
  if (mins < 12 * 60 + 50 || mins > 13 * 60 + 20) return;
  const days = getHoldings().filter(h => h.kind === 'day');
  // 系統當日已觸發過的當沖訊號也要提醒 —— 使用者可能照做但沒按「記錄持倉」
  const triggered = todaySignalLog()
    .filter(x => x.kind === 'entry' && /當沖.*訊號觸發/.test(x.title) && x.id)
    .filter(x => !days.some(h => h.id === x.id));
  if (!days.length && !triggered.length) return;
  if (tgKeySent('dt-closeout')) return;
  const rows = days.map(h => {
    const s = allStocks.find(x => x.id === h.id);
    const px = s?.analysis?.price;
    const ret = px && h.entry ? (px / h.entry - 1) * 100 : null;
    return `・${h.name}(${h.id})　成本 ${h.entry}｜現價 ${px != null ? px.toFixed(2) : '--'}${ret != null ? `　${ret >= 0 ? '+' : ''}${ret.toFixed(2)}%` : ''}`;
  }).join('\n');
  const trigRows = triggered.map(x => `・${x.title.replace(/（.*/, '')}（今日曾發出訊號，若有進場請一併出清）`).join('\n');
  tgPush(`⏰ 當沖平倉提醒（收盤前 30 分）\n\n` +
         (days.length ? `已記錄的當沖單 ${days.length} 筆：\n${rows}\n` : '') +
         (trigRows ? `${days.length ? '\n' : ''}今日發出過訊號：\n${trigRows}\n` : '') +
         `\n當沖留倉＝把已知風險換成隔夜跳空的未知風險。無論盈虧，收盤前一律出清。\n⚠ 僅供參考，非投資建議`);
  tgMarkKeys(['dt-closeout']);
  logSignal('exit', '當沖平倉提醒', `${days.length} 筆已記錄＋${triggered.length} 筆訊號需於收盤前出清`, { dir: 0, dedupKey: 'dt-closeout' });
}

// ── 持倉停損逼近警報（盤中即時）───────────────────────────────────────────
// 每日持倉檢查是「盤後等級」的節奏；但價格逼近停損是「現在就要知道」的事。
// 即時報價每輪 tick 檢查：跌破停損立即推、距停損 1% 內預警，各每檔每日一次。
function checkStopProximity() {
  if (!tgWants('sig') || !inNotifyWindow()) return;
  for (const h of getHoldings()) {
    const s = allStocks.find(x => x.id === h.id);
    const px = s?.analysis?.price;
    if (!(px > 0) || !(h.stop > 0)) continue;
    const div = exDivAdjust(s.ohlcv, h.addedAt);
    const stopAdj = h.stop - div;
    if (px <= stopAdj) {
      if (tgKeySent(`stop-hit:${h.id}`)) continue;
      tgPush(`🚨 停損觸發：${h.name}(${h.id})\n現價 ${px.toFixed(2)} 已跌破停損 ${stopAdj.toFixed(2)}\n依紀律出場 — 「等反彈再賣」是虧損擴大的起點\n⚠ 僅供參考，非投資建議`);
      tgMarkKeys([`stop-hit:${h.id}`]);
      logSignal('exit', `${h.name}（${h.id}）盤中觸發停損`, `現價 ${px.toFixed(2)} ≤ 停損 ${stopAdj.toFixed(2)}`, { id: h.id, dir: -1, dedupKey: `stop-hit-${h.id}` });
    } else if ((px - stopAdj) / px <= 0.01) {
      if (tgKeySent(`stop-near:${h.id}`)) continue;
      tgPush(`⚠️ 逼近停損：${h.name}(${h.id})\n現價 ${px.toFixed(2)}，距停損 ${stopAdj.toFixed(2)} 不到 1%\n先想好：跌破就走，不向下攤平、不臨時移停損\n⚠ 僅供參考，非投資建議`);
      tgMarkKeys([`stop-near:${h.id}`]);
      logSignal('alert', `${h.name}（${h.id}）逼近停損`, `現價 ${px.toFixed(2)}，距停損 ${stopAdj.toFixed(2)} <1%`, { id: h.id, dir: -1, dedupKey: `stop-near-${h.id}` });
    }
  }
}

// ── 持倉健康度：進場之後「這筆交易走得怎麼樣」的階段化管理 ────────────────
// 出場檢查答的是「該不該跑」，健康度答的是「這筆交易現在處於哪個階段、
// 下一步該做什麼」。以 R 倍數（相對原始停損的風險單位）分段：
//   試煉期(<0.5R) → 保護期(0.5~1R) → 保本期(≥1R) → 追蹤期(≥2R)
function holdingHealth(h, s, m) {
  const a = s?.analysis;
  if (!a || !h?.entry) return null;
  const div = exDivAdjust(s.ohlcv, h.addedAt);
  const stop0 = h.stop0 ?? h.stop;
  const risk0 = h.entry - stop0;
  if (!(risk0 > 0)) return null;
  const rNow = +(((a.price + div) - h.entry) / risk0).toFixed(2);

  const stage = rNow >= 2 ? { k: 'trail', txt: '追蹤期（≥2R）', icon: '🏃' }
              : rNow >= 1 ? { k: 'be', txt: '保本期（≥1R）', icon: '🛡' }
              : rNow >= 0.5 ? { k: 'protect', txt: '保護期（0.5~1R）', icon: '🌱' }
              : { k: 'test', txt: '試煉期（<0.5R）', icon: '🥚' };

  const actions = [];
  if (stage.k === 'trail') actions.push(`已達 +${rNow}R — 停損只上移不下調，跟隨 EMA20/2×ATR 追蹤，讓利潤奔跑`);
  else if (stage.k === 'be') {
    if (h.stop < h.entry - div) actions.push(`已達 +${rNow}R 但停損仍在成本之下 — 依紀律上移至成本 ${(h.entry - div).toFixed(2)} 變保本單`);
    else actions.push(`保本單成立（停損 ${h.stop} ≥ 成本）— 最壞打平，可安心持有等 2R`);
  }
  else if (stage.k === 'protect') actions.push('獲利尚未覆蓋風險 — 不加碼，跌回成本下代表進場點失效');
  else if (rNow <= -0.5) actions.push(`已回撤 ${rNow}R — 距停損不遠，禁止向下攤平，觸價就走`);

  // 資金效率：持有超過 10 個交易日仍在原地（<0.3R），資金卡在不會動的地方
  const held = tradingDaysBetween(h.addedAt, twClock().date);
  const stagnant = held != null && held >= 10 && Math.abs(rNow) < 0.3;
  if (stagnant) actions.push(`持有 ${held} 個交易日仍在 ±0.3R 內震盪 — 資金效率差，若無催化劑可考慮換股（時間也是成本）`);

  // 上方最近壓力：接近時先減碼再說
  const res = [];
  if (a.ob?.resist && a.ob.resist.bottom > a.price) res.push(a.ob.resist.bottom);
  if (a.vp?.vah > a.price) res.push(a.vp.vah);
  const nearRes = res.length ? Math.min(...res) : null;
  if (nearRes && (nearRes - a.price) / a.price <= 0.02 && rNow > 0)
    actions.push(`距上方壓力 ${nearRes.toFixed(2)} 不到 2% — 可先減碼一部分，突破站穩再接回`);

  // 健康分數（0~100）：方向 40、R 進度 30、量能行為 15、資金效率 15
  let score = 0;
  const dir = m?.dir ?? 0;
  score += dir >= 3 ? 40 : dir >= 1.5 ? 30 : dir >= 0 ? 18 : dir >= -1.5 ? 8 : 0;
  score += rNow >= 2 ? 30 : rNow >= 1 ? 24 : rNow >= 0.3 ? 16 : rNow >= -0.3 ? 10 : rNow >= -0.7 ? 4 : 0;
  const bt = a.brk?.type;
  score += (bt === 'distribution' || bt === 'churn') ? 2 : (bt === 'breakout-vol' || bt === 'accumulation') ? 15 : 9;
  score += stagnant ? 2 : 15;
  score = Math.min(100, score);
  const tone = score >= 70 ? 'good' : score >= 45 ? 'ok' : 'bad';

  return { rNow, stage, actions, score, tone, held, stagnant, nearRes };
}

// 對單一持倉做出場研判
function checkHoldingExit(h) {
  const s = allStocks.find(x => x.id === h.id);
  if (!s?.analysis) return null;
  const a = s.analysis;
  const price = a.price;
  const m = buildManagerAnalysis(s);
  // 除息還原：報酬含息計算，停損/目標往下平移息值，避免除息跳空被誤判成跌破
  const div = exDivAdjust(s.ohlcv, h.addedAt);
  const stopAdj = +(h.stop - div).toFixed(2);
  const t1Adj = h.t1 ? +(h.t1 - div).toFixed(2) : null;
  const retPct = (price + div - h.entry) / h.entry * 100;
  const reasons = [];
  let level = 'hold';  // hold | watch | exit

  if (div > 0) reasons.push(`持有期間除息 ${div} 元已還原（停損調整為 ${stopAdj}）`);
  if (h.trailNote) reasons.push(`🔒 ${h.trailNote}`);
  if (price <= stopAdj) { level = 'exit'; reasons.push(`跌破停損 ${stopAdj}`); }
  if (m && m.dir <= -1) { level = 'exit'; reasons.push(`研判轉為「${m.stance}」，多方結構失效`); }
  // 當沖單跨日：當沖紀律是收盤前出清；留到隔天就是把已知風險換成隔夜跳空風險（先前這裡完全沒檢查，各處都顯示「續抱」）
  if (h.kind === 'day' && h.addedAt && h.addedAt < twClock().date) {
    level = 'exit';
    const n = tradingDaysBetween(h.addedAt, twClock().date);
    reasons.unshift(`當沖單已跨日${n ? `（${n} 個交易日）` : ''} — 當沖不留倉，今天開盤後出清；若要改成波段持有，請刪除後以長線單重新記錄並設停損`);
  }
  if (a.ema20 && price < a.ema20 && a.ema50 && price < a.ema50) {
    if (level !== 'exit') level = 'watch';
    reasons.push('跌破 EMA20 與 EMA50，短中期均線雙破');
  }
  if (a.diverg?.type === 'bear') {
    if (level !== 'exit') level = 'watch';
    reasons.push('出現量價頂背離，追價動能減弱');
  }
  if (s.foreign != null && s.foreign < -2000) {
    if (level !== 'exit') level = 'watch';
    reasons.push(`外資賣超 ${Math.abs(s.foreign).toLocaleString()} 張`);
  }
  if (s.rev?.yoy != null && s.rev.yoy <= -20) {
    if (level !== 'exit') level = 'watch';
    reasons.push(`月營收年減 ${s.rev.yoy.toFixed(0)}%，基本面轉差`);
  }
  if (t1Adj && price >= t1Adj) {
    if (level === 'hold') level = 'watch';
    reasons.push(`已達目標價 ${t1Adj}${div > 0 ? '（除息還原後）' : ''}，可考慮減碼鎖利`);
  }
  // 事件風險：財報截止日將至 → 暴雷跳空風險（全市場性提醒，不改變出場等級）
  const ed = earningsDeadline(5);
  if (ed) reasons.push(`📅 ${ed.days === 0 ? '今日' : `${ed.days} 天後`}為${ed.label}截止日（${ed.d}）— 財報公布前後波動放大，留意跳空風險`);

  // 事件風險：即將除權息 → 跳空與棄息賣壓，事前提醒（不直接改變出場等級）
  const exEv = upcomingExDiv(h.id, 7);
  if (exEv) {
    if (level === 'hold') level = 'watch';
    reasons.push(`📅 ${exEv.days === 0 ? '今日' : `${exEv.days} 天後（${exEv.date}）`}除權息${exEv.amt ? `（${exEv.type || '息值'} ${exEv.amt} 元）` : ''} — 留意棄息賣壓與跳空，可考慮事件前收緊停損或降部位`);
  }
  // 時間停損（實盤）：回測有 40/120 日，實盤先前完全沒有 —— 錢卡在不動的
  // 股票上，機會成本是隱形的虧損。當沖不適用（本來就當日出清）。
  if (h.kind !== 'day') {
    const heldD = tradingDaysBetween(h.addedAt, twClock().date);
    const limit = h.src === 'lt' || getLongTermList().some(x => x.id === h.id) ? 120 : 40;
    if (heldD != null && heldD >= limit) {
      if (level === 'hold') level = 'watch';
      reasons.push(`⏳ 時間停損：已持有 ${heldD} 個交易日（上限 ${limit} 日）— 進場論點未在合理時間內兌現，建議換到更有效率的機會`);
    } else if (heldD != null && heldD >= limit * 0.75) {
      reasons.push(`⏳ 已持有 ${heldD}／${limit} 個交易日，接近時間停損 — 若無新催化劑，開始物色替代標的`);
    }
  }

  // 誘多 vs 洗盤：同樣是漲勢中的震盪，出貨要減碼、洗盤可續抱 —— 這是回落時最該分清的事
  const tpH = trapAnalysis(s);
  if (tpH && h.kind !== 'day') {
    if (tpH.verdict === 'trap') {
      if (level === 'hold') level = 'watch';
      reasons.push(`🪤 ${tpH.txt.split(' —')[0]}：${tpH.trap.slice(0, 2).map(x => x.txt.split('：')[0]).join('、')} — 跌破關鍵位置別猶豫，先減碼`);
    } else if (tpH.verdict === 'washout' && retPct < 0) {
      reasons.push(`🧹 ${tpH.txt.split(' —')[0]}：${tpH.wash.slice(0, 2).map(x => x.txt.split('：')[0]).join('、')} — 較像清理浮籌，不是出貨，可續抱`);
    }
  }

  // 買進理由還在不在？跌多少不是加碼/止損的依據，論點是否失效才是。
  const tc = thesisCheck(h, s, m);
  if (tc) {
    const dd = retPct;   // 含息報酬
    if (tc.verdict === 'broken') {
      if (level !== 'exit') level = 'watch';
      reasons.push(`🧭 買進理由已失效（${tc.broken.map(x => x.label).join('、')}不再成立）— 就算價格很香也該減碼或出清，不向下攤平`);
    } else if (tc.verdict === 'weak') {
      reasons.push(`🧭 買進理由部分動搖（${tc.broken.map(x => x.label).join('、')}）— 不加碼，等理由重新成立`);
    } else if (dd <= -5 && h.kind !== 'day') {
      reasons.push(`🧭 買進理由仍在（${tc.intact.map(x => x.label).join('、')}）但價格回落 ${dd.toFixed(1)}% — 屬「論點沒變、價格變便宜」，可依分批計畫在支撐加碼（限總風險內）`);
    }
  }

  // 持倉健康度：階段化管理建議（R 倍數/資金效率/壓力減碼），最多取兩條
  const hh = holdingHealth(h, s, m);
  if (hh) {
    for (const act of hh.actions.slice(0, 2)) reasons.push(`📊 ${act}`);
    // 資金效率差且方向轉平 → 至少升為留意（錢卡著不動也是風險）
    if (hh.stagnant && level === 'hold' && (m?.dir ?? 0) < 1.5) level = 'watch';
  }

  if (!reasons.length) reasons.push(m ? `結構維持「${m.stance}」，續抱` : '結構穩定，續抱');

  return { h, s, price, retPct, level, reasons, stance: m?.stance, health: hh, thesis: tc,
           trail: m ? +Math.max(price - (m.atr || price * 0.02) * 2, a.ema20 || 0).toFixed(2) : null };
}

// 組合風險總量卡（持倉清單頂部）
function portfolioHeatHTML() {
  const ph = portfolioHeat();
  if (!ph) return '';
  const heatC = ph.heat == null ? 'var(--text3)' : ph.heat >= ph.cap ? 'var(--bear)' : ph.heat >= ph.cap * 0.67 ? 'var(--yellow)' : 'var(--bull)';
  const heatTxt = ph.heat == null
    ? `無法計算 — ${ph.unknownN} 檔未填張數`
    : `${ph.heat}%（約 ${(ph.riskAmt / 10000).toFixed(1)} 萬）${ph.unknownN ? `，另有 ${ph.unknownN} 檔未填張數未計入` : ''}`;
  return `
    <div style="padding:11px 13px;border-radius:9px;background:rgba(255,255,255,0.03);border:1px solid var(--border);margin-bottom:10px">
      <div style="display:flex;align-items:baseline;gap:10px;flex-wrap:wrap">
        <span style="font-size:0.78rem;font-weight:700;color:var(--text2)">🌡 組合風險總量</span>
        <span style="font-size:0.82rem;font-weight:800;font-family:var(--mono);color:${heatC}">${heatTxt}</span>
        <span style="font-size:0.68rem;color:var(--text3)">＝ 全部持倉同時觸發停損的總虧損 ÷ 資金 ${(ph.capital / 10000).toFixed(0)} 萬｜上限 ${ph.cap}%${ph.kind === 'range' ? '（盤整盤自動降低）' : ph.kind === 'transition' ? '（盤性轉換中自動降低）' : ''}</span>
      </div>
      ${ph.over ? `<div style="margin-top:6px;padding:6px 10px;background:rgba(239,68,68,0.08);border-left:3px solid var(--bear);border-radius:0 6px 6px 0;font-size:0.74rem;color:var(--bear)">⚠ 總風險超標 — 新倉暫緩；優先把獲利中持倉的停損上移（風險歸零後即可騰出額度）</div>` : ''}
      ${ph.conc.length ? `<div style="margin-top:6px;font-size:0.73rem;color:var(--yellow)">⚠ 族群集中：${ph.conc.map(c => `${c.sec}（${c.names.join('、')}）`).join('；')} — 同族群同漲同跌，等於同一注加倍押</div>` : ''}
      ${ph.corr?.length ? `<div style="margin-top:4px;font-size:0.73rem;color:var(--yellow)">⚠ 高相關持倉：${ph.corr.map(c => `${c.a}↔${c.b}（${c.c}）`).join('；')} — 60 日報酬高度連動，即使不同族群也不算分散</div>` : ''}
    </div>`;
}

function holdingsHTML() {
  const holdings = getHoldings();
  if (!holdings.length)
    return '<p style="font-size:0.8rem;color:var(--text3)">尚無記錄。可在上方表單自行輸入持倉，或在個股分析頁按「📌 記錄我的持倉」，系統每輪掃描會自動檢查出場訊號。</p>';
  // 未掃描到的股票（如剛加入的自選股）也要顯示，只是暫無 AI 評估
  const rows = holdings.map(h => checkHoldingExit(h) ||
    ({ h, price: null, retPct: null, level: 'hold', reasons: ['尚未取得分析資料，等待下輪掃描'], pending: true }));

  return portfolioHeatHTML() + rows.map(holdingCardHTML).join('');
}

// 持倉價位尺：停損 ─ 成本 ─ 目標，加上「現價」標記；一眼看出離停損多遠、離目標多遠
function holdLadderHTML(stop, entry, tgt, price) {
  if (!(stop > 0) || !(entry > 0) || !(price > 0)) return '';
  const top = Math.max(tgt || entry * 1.1, price * 1.01, entry * 1.02);
  const bottom = Math.min(stop, price * 0.99);
  const span = top - bottom; if (!(span > 0)) return '';
  const pct = v => Math.max(0, Math.min(100, (v - bottom) / span * 100));
  const w = (a, b2) => `${Math.max(0, pct(b2) - pct(a)).toFixed(1)}%`;
  return `<div class="sig-ladder pos">
    <div class="sig-mark" style="left:${pct(price).toFixed(1)}%">現價 ${price.toFixed(2)}</div>
    <div class="sig-bar"><i style="width:${w(bottom, stop)}"></i><i class="risk" style="width:${w(stop, entry)}"></i><i class="rew" style="width:${w(entry, top)}"></i></div>
    <div class="sig-bar-txt"><span>停損 ${stop}</span><span>成本 ${entry}</span><span>${tgt ? `目標 ${tgt}` : '續抱・移動停利'}</span></div>
  </div>`;
}

function holdingCardHTML(r) {
  const badge = { exit: { t: '🔴 建議出場', c: 'var(--bear)', k: 'exit' }, watch: { t: '🟡 留意', c: 'var(--yellow)', k: 'watch' }, hold: { t: '🟢 續抱', c: 'var(--bull)', k: 'hold' } };
  const bd = badge[r.level] || badge.hold;
  const h = r.h;
  const div = (() => { try { const s = allStocks.find(x => x.id === h.id); return s ? exDivAdjust(s.ohlcv, h.addedAt) : 0; } catch { return 0; } })();
  const stopAdj = h.stop != null ? +(h.stop - div).toFixed(2) : null;
  const distStop = r.price && stopAdj ? (r.price - stopAdj) / r.price * 100 : null;
  const distTgt = r.price && h.t1 ? ((h.t1 - div) - r.price) / r.price * 100 : null;
  // 下一步：出場→第一條理由；留意→第一條理由；續抱→健康度建議或「停損不動」
  const next = r.pending ? '等待下輪掃描取得分析資料'
    : r.level === 'exit' ? `依紀律出場 — ${r.reasons[0]}`
    : r.level === 'watch' ? `${r.reasons[0]}`
    : (r.health?.actions?.[0] || `續抱；停損 ${stopAdj} 不動${distStop != null ? `（距停損 ${distStop.toFixed(1)}%）` : ''}`);
  const rest = r.reasons.slice(r.level === 'hold' && !r.health?.actions?.[0] ? 0 : 1);
  const chips = [
    `<span class="sig-tag">${h.kind === 'day' ? '當沖單' : '長線單'}</span>`,
    `<span class="sig-tag" style="color:${h.src === 'manual' ? 'var(--yellow)' : 'var(--blue)'}">${h.src === 'manual' ? '自行購入' : 'AI 建議'}</span>`,
    r.health ? `<span class="sig-tag" title="持倉健康度" style="color:${r.health.tone === 'good' ? 'var(--bull)' : r.health.tone === 'ok' ? 'var(--yellow)' : 'var(--bear)'}">${r.health.stage.icon} ${r.health.stage.txt.split('（')[0]}・${r.health.rNow >= 0 ? '+' : ''}${r.health.rNow}R</span>` : '',
    r.thesis ? `<span class="sig-tag" title="${r.thesis.items.map(x => `${x.label}${x.ok ? '✓' : '✗'}`).join(' ')}" style="color:${r.thesis.verdict === 'intact' ? 'var(--bull)' : r.thesis.verdict === 'weak' ? 'var(--yellow)' : 'var(--bear)'}">🧭 理由 ${r.thesis.intact.length}/${r.thesis.items.length}</span>` : '',
  ].filter(Boolean).join('');
  return `
    <div class="sig-card" style="border-color:${bd.c}55;background:linear-gradient(180deg, ${bd.c}12, rgba(255,255,255,0.02));cursor:pointer" onclick="showHoldingView('${h.id}')" title="點擊查看 AI 對此持倉的看法">
      <div class="sig-head">
        <div class="sig-grade" style="color:${bd.c};border-color:${bd.c};background:${bd.c}1f"><b>${r.pending ? '⏳' : bd.t.slice(0, 2)}</b><small>${r.pending ? '待掃' : bd.t.slice(3, 5)}</small></div>
        <div>
          <div class="sig-name">${h.name}<small>${h.id}</small></div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:3px">${chips}</div>
        </div>
        <div class="sig-ret">
          <div class="r" style="color:${(r.retPct ?? 0) >= 0 ? 'var(--bull)' : 'var(--bear)'}">${r.retPct == null ? '--' : `${r.retPct >= 0 ? '+' : ''}${r.retPct.toFixed(2)}%`}</div>
          <div class="s">${h.qty > 0 ? `${h.qty} 張` : `<button class="btn-ghost" style="padding:0 7px;font-size:0.62rem" onclick="event.stopPropagation();setHoldingQty('${h.id}')">填張數</button>`}${div > 0 ? `・含息 ${div}` : ''}</div>
        </div>
      </div>
      <div class="sig-levels">
        <div class="sig-lv stop"><div class="l">停損（跌破就走）</div><div class="v">${stopAdj ?? '--'}</div><div class="p">${distStop != null ? `距 ${distStop.toFixed(1)}%` : ''}</div></div>
        <div class="sig-lv entry"><div class="l">成本 → 現價</div><div class="v">${h.entry} → ${r.price != null ? r.price.toFixed(2) : '--'}</div><div class="p" style="color:var(--text3)">${h.addedAt ? `${h.addedAt.slice(5)} 進場` : ''}</div></div>
        <div class="sig-lv tgt"><div class="l">${h.t1 ? '目標（先減半）' : '目標'}</div><div class="v">${h.t1 ? +(h.t1 - div).toFixed(2) : '續抱'}</div><div class="p">${distTgt != null ? `還差 ${distTgt.toFixed(1)}%` : (r.trail ? `移動停利 ${r.trail}` : '')}</div></div>
      </div>
      ${r.price != null ? holdLadderHTML(stopAdj, h.entry, h.t1 ? +(h.t1 - div).toFixed(2) : null, r.price) : ''}
      <div class="hold-next ${bd.k}">${r.level === 'exit' ? '🚪 ' : r.level === 'watch' ? '👀 ' : '✅ '}<b>下一步</b>：${next}</div>
      ${rest.length ? `<details class="sig-details" onclick="event.stopPropagation()"><summary>其餘 ${rest.length} 項觀察</summary><div class="dl">${rest.map(x => `・${x}`).join('<br>')}</div></details>` : ''}
      <div class="sig-foot">
        <button class="btn-ghost" style="padding:5px 12px;font-size:0.72rem" onclick="event.stopPropagation();closeHolding('${h.id}')">💰 已賣出</button>
        <button class="btn-ghost" style="padding:5px 12px;font-size:0.72rem" onclick="event.stopPropagation();showHoldingView('${h.id}')">🔍 AI 看法</button>
        <button class="btn-ghost" style="padding:5px 12px;font-size:0.72rem;color:var(--text3)" onclick="event.stopPropagation();removeHolding('${h.id}')">移除（不記錄）</button>
      </div>
    </div>`;
}

function renderHoldings() {
  const html = holdingsHTML();
  const a = document.getElementById('holdings-body');
  const b = document.getElementById('holdings-page-body');
  if (a) a.innerHTML = html;
  if (b) b.innerHTML = html;
  renderEntrySignals();
}

// ── 推薦交易的持有週期分類 ─────────────────────────────────────────────────
// 長期（3 個月以上）：長期趨勢結構 + 基本面至少兩項過硬，靠營收/獲利撐 3 個月。
// 短期波段（數日~數週）：通過進場門檻但基本面/長期結構不足以撐長抱。
// 當沖：流動性 + 波動 + 當日動能的獨立篩選（處置/注意股一律排除）。

function classifyLongTerm(s) {
  const a = s.analysis;
  // ── 長抱的報酬來源只有三個：獲利成長、估值合理、資金持續流入。
  //    選入精準度 = 三者都要有證據，缺一不可（過去只要基本面湊兩項就過，太鬆）──

  const LR = (() => { try { return ltLearnedRules(); } catch { return { needRevAccel: false, maxExtYear: 25, ema50Margin: 1.0, minNetMargin: null }; } })();
  // 結構前提：站上年線且中期均線多頭排列（季線領先年線的幅度可由剔除學習加嚴）
  if (!(a.ema200 && a.price > a.ema200)) return null;
  if (!(a.ema50 && a.ema50 > a.ema200 * LR.ema50Margin)) return null;
  // 防追高：乖離年線過大才入選的長抱，起點就輸（上限可由剔除學習收緊）
  const extYear = (a.price / a.ema200 - 1) * 100;
  if (extYear > LR.maxExtYear) return null;
  if (LR.minNetMargin != null && s._fin?.netMargin != null && s._fin.netMargin < LR.minNetMargin) return null;
  if (LR.needRevAccel && revenueMomentum(s.id)?.dir !== 1) return null;
  // 長期相對強弱：60 日要贏過大盤 — 長抱弱勢股是報酬率的第一殺手
  const closes = s.ohlcv?.map(b => b.close);
  if (closes?.length >= 61 && _twiiSeries?.length >= 61) {
    const r60 = (a.price - closes[closes.length - 61]) / closes[closes.length - 61] * 100;
    const tw = _twiiSeries.map(b => b.close).filter(v => v > 0);
    const m60 = tw.length >= 61 ? (tw[tw.length - 1] - tw[tw.length - 61]) / tw[tw.length - 61] * 100 : null;
    if (m60 != null && r60 - m60 < 0) return null;   // 60 日輸大盤 → 不長抱
  }

  const why = [`站上年線（乖離 +${extYear.toFixed(0)}%）、中期均線多頭排列`];
  let f = 0;
  // 成長證據（含加速度 — 營收「正在變好」比「曾經好」值錢）
  const rm = revenueMomentum(s.id);
  if (rm?.dir === 1) { f++; why.push(rm.txt); }
  if (s.rev?.yoy >= 10) { f++; why.push(`月營收年增 +${s.rev.yoy.toFixed(0)}%`); }
  if (s.rev?.cumYoy >= 5) { f++; why.push(`累計營收年增 +${s.rev.cumYoy.toFixed(0)}%`); }
  if (s._fin?.grossMargin >= 25) { f++; why.push(`毛利率 ${s._fin.grossMargin.toFixed(0)}%`); }
  if (s._fin?.roe >= 10) { f++; why.push(`ROE ${s._fin.roe.toFixed(0)}%`); }
  // 估值：PE 絕對值之外加 PEG 概念 — 高成長可容忍較高 PE，低成長不行
  // 估值：優先用「自身歷史分位」（絕對值對不同產業沒有可比性）
  const pv = s._pePct || peValuation(s.id, s._fd?.pe);
  if (pv && !pv.insufficient) {
    if (pv.zone === 'high') return null;                 // 估值在自身歷史頂部 → 長抱起點太差
    if (pv.zone === 'low') { f++; why.push(`估值位階第 ${pv.pct} 百分位（自身 ${pv.n} 日歷史，相對便宜）`); }
    else { f++; why.push(`估值位階第 ${pv.pct} 百分位（自身歷史常態區間內）`); }
  } else if (s._fd?.pe > 0 && s._fd.pe < 25) { f++; why.push(`本益比 ${s._fd.pe.toFixed(1)}x 未過熱`); }
  else if (s._fd?.pe > 0 && s.rev?.yoy > 0 && s._fd.pe / s.rev.yoy <= 1.5) { f++; why.push(`PEG ${(s._fd.pe / s.rev.yoy).toFixed(1)}（成長支撐估值）`); }
  if (s._fd?.divYield >= 0.03) { f++; why.push(`殖利率 ${(s._fd.divYield * 100).toFixed(1)}%`); }
  if (f < 3) return null;   // 由 2 項提高到 3 項 — 長抱要更挑剔

  // 資金流入證據（至少一項）：長抱沒人抬轎，時間只會磨掉耐心
  const flow = [];
  const st = instStreak(s.id);
  if (st?.dir > 0 && st.days >= 3) flow.push(`法人連 ${st.days} 日買超`);
  const td = s._tdccTrend;
  if (td?.dir > 0 && td.dBig >= 0.2) flow.push(`千張大戶持股週增 ${td.dBig}pp`);
  const fg = s._fgnTrend;
  if (fg?.delta > 0) flow.push(`外資持股比率上升中（+${fg.delta}pp）`);
  if (!flow.length) return null;
  why.push(...flow.slice(0, 2));
  return why;
}

// 隔夜跳空預判：ADR/EWT 隱含的開盤方向 → 當沖執行紀律的事前提示。
// 半導體族群與 2330 受 ADR 影響最直接，其他股票以 EWT（整體台股）為準。
function overnightGapNote(s) {
  const o = outlookData.overnight;
  if (!o?.adr) return null;
  const semi = s.id === '2330' || ['半導體', 'IC設計', '記憶體', '封測', '砷化鎵', '半導體檢測'].includes(s.sector);
  const chg = semi ? o.adr.chg1 : (o.ewt?.chg1 ?? o.adr.chg1 * 0.6);
  const src = semi ? '台積電 ADR' : 'EWT 台灣 ETF';
  if (chg > 2.5)
    return { pts: -6, txt: `⚠ 隔夜${src} ${chg >= 0 ? '+' : ''}${chg}% — 明日大機率開高逾 2%，依當沖紀律應放棄追進（開高走低風險）` };
  if (chg > 1)
    return { pts: -1, txt: `隔夜${src} +${chg}% — 明日可能開高，開盤價超過建議區上緣就別追` };
  if (chg < -2)
    return { pts: -5, txt: `⚠ 隔夜${src} ${chg}% — 明日大機率開低，動能訊號已失效` };
  if (chg < -0.5)
    return { pts: -2, txt: `隔夜${src} ${chg}% — 明日恐開低，開低逾 0.5% 依紀律放棄` };
  return { pts: 1, txt: `隔夜${src} ${chg >= 0 ? '+' : ''}${chg}% 持平 — 無不利跳空，訊號有效性維持` };
}

// ── 開盤區間突破（ORB）：當沖的盤中執行訊號 ───────────────────────────────
// 開盤前 30 分鐘（09:00~09:29）高低點畫出區間：帶量站上上緣才追多、
// 跌破下緣放棄。昨晚選的股要不要進，開盤半小時後由這個區間決定。
// 昨日價值區（由累積的 5 分 K 計算）與今天價格的關係
function dayValueContext(s) {
  const today = twClock().date;
  const bars = getIntradayBars(s.id, 5);
  const days = [...new Set(bars.map(b => b.time.slice(0, 10)))].filter(d => d < today).sort();
  const yd = days[days.length - 1]; if (!yd) return null;
  const va = intradayValueArea(bars.filter(b => b.time.slice(0, 10) === yd)); if (!va) return null;
  const px = s.analysis?.price; if (!(px > 0)) return null;
  const tb = bars.filter(b => b.time.slice(0, 10) === today);
  const holdN = tb.slice(-3).filter(b => px > va.vah ? b.close > va.vah : px < va.val ? b.close < va.val : true).length;
  const state = px > va.vah && holdN >= 2 ? 'above' : px < va.val && holdN >= 2 ? 'below' : 'inside';
  const txt = state === 'above' ? `站在昨日價值區上緣 ${va.vah} 之上（昨日 POC ${va.poc}）— 多方接受更高價，順勢做多`
            : state === 'below' ? `跌在昨日價值區下緣 ${va.val} 之下（昨日 POC ${va.poc}）— 賣方主導，不做多`
            : `在昨日價值區 ${va.val}~${va.vah} 內（POC ${va.poc}）— 區間盤，價值區內高出低進，不追突破`;
  return { ...va, state, txt, date: yd };
}

function orbStatus(s) {
  const today = twClock().date;
  const bars = getIntradayBars(s.id, 5).filter(b => b.time.slice(0, 10) === today);
  const or = bars.filter(b => { const hm = b.time.slice(11); return hm >= '09:00' && hm < '09:30'; });
  if (or.length < 3) return null;                     // 桶數不足（開盤資料不完整）不判
  const hi = +Math.max(...or.map(b => b.high)).toFixed(2);
  const lo = +Math.min(...or.map(b => b.low)).toFixed(2);
  const px = s.analysis?.price;
  if (!(px > 0) || !(hi > lo)) return null;
  const rangePct = +((hi - lo) / lo * 100).toFixed(2);
  const state = px > hi ? 'break-up' : px < lo ? 'break-down' : 'inside';
  const txt = state === 'break-up'
    ? `已站上開盤區間上緣 ${hi}（區間 ${lo}~${hi}，幅 ${rangePct}%）— 順勢訊號成立，回測 ${hi} 不破可進`
    : state === 'break-down'
      ? `跌破開盤區間下緣 ${lo} — 依紀律放棄做多，今日不碰`
      : `仍在開盤區間 ${lo}~${hi} 內（幅 ${rangePct}%）— 等帶量突破上緣再進，別在區間裡猜方向`;
  return { hi, lo, rangePct, state, txt };
}

// ── 日線 → 週線重採樣（當沖也要看週線：週線方向決定日內順勢的邊）──────────
function toWeeklyBars(bars, maxWeeks = 30) {
  if (!bars?.length) return [];
  const wk = [];
  let cur = null, curKey = null;
  for (const b of bars) {
    const d = new Date(b.time + 'T00:00:00Z');
    if (isNaN(d)) continue;
    // ISO 週鍵：以該日所屬週的週一為鍵
    const wd = (d.getUTCDay() + 6) % 7;
    const mon = new Date(d.getTime() - wd * 86400000).toISOString().slice(0, 10);
    if (mon !== curKey) {
      if (cur) wk.push(cur);
      curKey = mon;
      cur = { time: mon, open: b.open, high: b.high, low: b.low, close: b.close, volume: b.volume };
    } else {
      cur.high = Math.max(cur.high, b.high);
      cur.low = Math.min(cur.low, b.low);
      cur.close = b.close;
      cur.volume += b.volume;
    }
  }
  if (cur) wk.push(cur);
  return wk.slice(-maxWeeks);
}

// 週線結構方向：+1 多／-1 空／0 中性（當沖只做「與週線同邊」的順勢單）
function weeklyBias(s) {
  const wk = toWeeklyBars(s.ohlcv || []);
  if (wk.length < 12) return { dir: 0, txt: '週線資料不足，方向不明' };
  const closes = wk.map(b => b.close);
  const px = closes[closes.length - 1];
  const e10 = (() => { const a = calcEMA(closes, 10); for (let i = a.length - 1; i >= 0; i--) if (a[i] != null) return a[i]; return null; })();
  if (e10 == null) return { dir: 0, txt: '週線資料不足，方向不明' };
  const hi8 = Math.max(...wk.slice(-9, -1).map(b => b.high));
  const lo8 = Math.min(...wk.slice(-9, -1).map(b => b.low));
  const up = px > e10 && closes[closes.length - 1] > closes[closes.length - 3];
  const dn = px < e10 && closes[closes.length - 1] < closes[closes.length - 3];
  if (up && px >= hi8 * 0.98) return { dir: 1, txt: `週線多方（站上週線 EMA10 ${e10.toFixed(2)}、逼近 8 週高 ${hi8.toFixed(2)}）` };
  if (up) return { dir: 1, txt: `週線偏多（站上週線 EMA10 ${e10.toFixed(2)}）` };
  if (dn && px <= lo8 * 1.02) return { dir: -1, txt: `週線空方（跌破週線 EMA10、逼近 8 週低 ${lo8.toFixed(2)}）` };
  if (dn) return { dir: -1, txt: `週線偏空（跌破週線 EMA10 ${e10.toFixed(2)}）` };
  return { dir: 0, txt: '週線中性盤整（日內順勢基礎不足）' };
}

// ── 日內相對強度：今天開盤到現在，這檔比大盤強還是弱 ─────────────────────
// 日線 RS（20 日跑贏大盤）答的是「這個月誰強」；當沖真正該問的是「今天誰強」。
// 強於大盤才做多、弱於大盤才做空 —— 這是日內選邊最有效的單一指標。
function intradayRS(s) {
  const today = twClock().date;
  const bars = getIntradayBars(s.id, 5).filter(b => b.time.slice(0, 10) === today);
  if (bars.length < 3) return null;
  const openPx = bars[0].open, nowPx = s.analysis?.price ?? bars[bars.length - 1].close;
  if (!(openPx > 0) || !(nowPx > 0)) return null;
  const stockChg = (nowPx - openPx) / openPx * 100;
  // 大盤日內漲幅：優先用 MIS 即時指數，其次用加權指數日線的今日開盤
  let mktChg = null;
  const live = outlookData.twiiLive;
  if (live?.chgPct != null) mktChg = live.chgPct;
  else {
    const f = outlookData.factors?.find(x => x.sym === '^TWII');
    if (f?.chg1 != null) mktChg = f.chg1;
  }
  if (mktChg == null) return null;
  const rs = +(stockChg - mktChg).toFixed(2);
  return {
    rs, stockChg: +stockChg.toFixed(2), mktChg: +mktChg.toFixed(2),
    strong: rs >= 1, weak: rs <= -1,
    txt: `日內相對強度 ${rs >= 0 ? '+' : ''}${rs}pp（個股 ${stockChg >= 0 ? '+' : ''}${stockChg.toFixed(2)}% vs 大盤 ${mktChg >= 0 ? '+' : ''}${mktChg.toFixed(2)}%）`,
  };
}

// ── 5 分 K 交易計畫：進場/停損/停利，含「通知後可掛單」的緩衝 ──────────────
// 通知到你看到手機、開 App、輸入單子，現實中至少 1~3 分鐘。
// 直接給「現價」當進場價是假的 —— 這裡一律給可掛的限價與有效區間。
function dayTradePlan(s, side, atrPct, sp = null) {
  const px = s.analysis?.price;
  if (!(px > 0)) return null;
  const stopPct = sp?.stopPct ?? 1.5, tgtR = sp?.tgtR ?? 1.5;   // 由現行策略決定
  const orb = orbStatus(s);
  const bars5 = getIntradayBars(s.id, 5).filter(b => b.time.slice(0, 10) === twClock().date);
  // 日內 VWAP（5 分 K 近似）：日內多空分界，也是最常見的拉回接單位置
  let vwap = null;
  if (bars5.length >= 3) {
    let pv = 0, vv = 0;
    for (const b of bars5) { const tp = (b.high + b.low + b.close) / 3; pv += tp * (b.volume || 1); vv += (b.volume || 1); }
    if (vv > 0) vwap = +(pv / vv).toFixed(2);
  }
  // 緩衝：以日內波動的 1/8 或 0.15% 取大者，代表「通知後 1~3 分鐘的合理滑價」
  const buf = +Math.max(px * 0.0015, px * (atrPct / 100) / 8).toFixed(2);
  const feeCost = tradeCostPct('day');
  const spCost = spreadCostPct(px);
  const cost = +(feeCost + spCost).toFixed(3);   // 全成本：稅費＋買賣價差
  const long = side === 'long';
  // 進場：優先掛「回測關鍵位」的限價（ORB 上緣/VWAP），不追市價
  const anchor = long
    ? (orb?.hi != null && px > orb.hi ? orb.hi : (vwap != null && vwap < px ? vwap : px - buf))
    : (orb?.lo != null && px < orb.lo ? orb.lo : (vwap != null && vwap > px ? vwap : px + buf));
  const entryLo = +(long ? anchor - buf : anchor - buf).toFixed(2);
  const entryHi = +(long ? anchor + buf : anchor + buf).toFixed(2);
  const entryRef = +((entryLo + entryHi) / 2).toFixed(2);
  // 停損：ORB 另一端、或 1.2%（當沖不能扛，最大 1.5%）
  const structStop = long ? (orb?.lo ?? px * 0.988) : (orb?.hi ?? px * 1.012);
  let stop = long ? Math.min(structStop, entryRef * 0.988) : Math.max(structStop, entryRef * 1.012);
  const maxRisk = entryRef * (stopPct / 100);
  if (Math.abs(entryRef - stop) > maxRisk) stop = long ? entryRef - maxRisk : entryRef + maxRisk;
  stop = +stop.toFixed(2);
  const riskPct = Math.abs(entryRef - stop) / entryRef * 100;
  // 停利：依現行策略的 R 倍數，且必須大於全成本的 2 倍才有意義
  const rr = tgtR;
  let target = long ? entryRef + (entryRef - stop) * rr : entryRef - (stop - entryRef) * rr;
  const minMove = entryRef * (cost * 2) / 100;
  if (Math.abs(target - entryRef) < minMove) target = long ? entryRef + minMove : entryRef - minMove;
  target = +target.toFixed(2);
  const netPct = +((Math.abs(target - entryRef) / entryRef * 100) - cost).toFixed(2);
  return {
    side, entryLo, entryHi, entryRef, stop, target, riskPct: +riskPct.toFixed(2),
    rewardPct: +(Math.abs(target - entryRef) / entryRef * 100).toFixed(2), netPct, cost, feeCost, spCost, buf,
    tick: tickSize(px),
    vwap, orb: orb ? { hi: orb.hi, lo: orb.lo, state: orb.state } : null,
    bars5: bars5.length, stopPct, tgtR,
    note: long
      ? `掛買限價 ${entryLo}~${entryHi}（含通知緩衝 ±${buf}）；跌破 ${stop} 立即停損；${target} 停利`
      : `掛賣限價 ${entryLo}~${entryHi}（含通知緩衝 ±${buf}）；站回 ${stop} 立即回補；${target} 回補獲利`,
  };
}

let _dayCandIds = [];   // 當沖候選（供即時輪詢累積 5 分 K，日內決策才有資料）

function computeDayTradePicks() {
  const sig = pipelineSig() + '|' + (localStorage.getItem('dt-trades') || '').length;
  if (_dpMemo && _dpMemo.sig === sig && Date.now() - _dpMemo.at < 15000) { _dayCandIds = _dpMemo.ids; return _dpMemo.out; }
  const out = computeDayTradePicksRaw();
  _dpMemo = { sig, at: Date.now(), out, ids: _dayCandIds };
  return out;
}
function computeDayTradePicksRaw() {
  const ready = allStocks.filter(s => s.analysis && s.ohlcv?.length >= 21);
  const mktNorm = Math.round(outlookData.norm ?? 0);
  const mktConf = outlookData.regime?.confidence ?? 0;
  // 今日大盤方向：當沖只做「與大盤同邊」的順勢單 —— 逆大盤的日內單勝率最差。
  // 大盤中性或信心不足時兩邊都可做，但條件加嚴（要求更強的個股證據）。
  const mktSide = (mktConf >= 0.35 && mktNorm >= 15) ? 1 : (mktConf >= 0.35 && mktNorm <= -15) ? -1 : 0;
  const settleWarn = (() => {
    try { return imminentEvents(0).some(e => e.name.includes('結算'))
      ? '⚠ 今日台指期結算 — 尾盤易有異常波動、假訊號多，部位減半' : null; } catch { return null; }
  })();
  const dayCost = tradeCostPct('day');
  const SP = (() => { try { return activeStrategyParams(); } catch { return { ...DT_STRATEGIES[0].p, k: 'momo-vol', name: '放量動能' }; } })();
  // 止損學習的成果：反覆失敗的情境會在這裡把門檻自動拉高
  const LF = (() => { try { return dayLearnedFilters(); } catch { return { minAtr: 1.8, minTurnover: 2e8, needChips: false, minIrs: -0.5, needVwapSide: false }; } })();
  const out = [];

  for (const s of ready) {
    if (s._alert) continue;                      // 注意/處置股不當沖
    if (s._staleDays >= STALE_LIMIT) continue;   // 資料過期不當沖
    const a = s.analysis;
    const bars = s.ohlcv;
    const last = bars[bars.length - 1];
    const prev = bars[bars.length - 2];
    const vols = bars.map(b => b.volume);
    const n = Math.min(20, vols.length - 1);
    const avg = vols.slice(-n - 1, -1).reduce((x, y) => x + y, 0) / Math.max(1, n);
    const volZ = last.volume / 1000;             // 張

    // ── ① 流動性優先（當沖的第一原則：進得去、出得來）──
    const turnoverVal = a.price * last.volume;   // 成交金額（元）
    if (volZ < 3000) continue;                   // 日成交 <3000 張：滑價吃掉價差
    if (turnoverVal < LF.minTurnover) continue;  // 成交金額門檻（止損學習可自動拉高）
    const m = buildManagerAnalysis(s);
    if (!m) continue;

    // ── ② 波動足夠且能覆蓋稅費 ──
    const atrPct = (m.atr / a.price) * 100;
    if (atrPct < Math.max(LF.minAtr, SP.minAtr)) continue;   // 波動門檻：學習與策略取較嚴者
    // 全成本＝稅費＋買賣價差。高價股（tick 大）門檻自然更嚴 —— 這才公平
    const allCost = allInCostPct(a.price, 'day');
    if (atrPct / 2 < allCost * 2) continue;      // 吃不到全成本 2 倍，期望值為負

    // ── ③ 漲跌停距離（追價風險）──
    const ld = limitDistance(s);

    // ── ④ 多空雙邊各自的日線條件 ──
    const chg = prev ? (last.close - prev.close) / prev.close * 100 : 0;
    const rng0 = last.high - last.low;
    const closePos = rng0 > 0 ? (last.close - last.low) / rng0 : 0.5;
    const net = (s.foreign ?? 0) + (s.investment ?? 0) + (s.dealer ?? 0);
    const chipRatio = volZ > 0 ? net / volZ : 0;
    const st = instStreak(s.id);
    const wk = weeklyBias(s);
    const newsScore = _newsSignals?.stocks?.[s.id]?.score ?? 0;
    const volSurge = avg > 0 ? last.volume / avg : 1;

    const cands = [];
    // 多方：放量收紅、收在高檔、法人不倒貨、週線不空、大盤不空
    if (volSurge >= SP.volX && last.close > last.open && closePos >= SP.closePos &&
        chg >= SP.chgLo && chg <= SP.chgHi && m.dir >= 1 &&
        !(SP.regime && mktSide < 0) && !(SP.minLots && volZ < SP.minLots) &&
        !(net < 0 && Math.abs(net) > volZ * 0.05) &&
        wk.dir >= 0 && mktSide >= 0 &&
        !(ld?.toUp != null && ld.toUp <= 1.5)) {
      cands.push({ side: 'long', base: chg + atrPct + (net > 0 ? Math.min(chipRatio * 100, 30) : -5) });
    }
    // 空方：放量收黑、收在低檔、法人倒貨、週線不多、大盤不多
    // 台股做空限制必須誠實揭露 —— 現股當沖「先賣後買」需平盤之上才可放空
    if (volSurge >= SP.volX && last.close < last.open && closePos <= (1 - SP.closePos) &&
        chg <= -SP.chgLo && chg >= -SP.chgHi && m.dir <= -1 &&
        !(SP.regime && mktSide > 0) && !(SP.minLots && volZ < SP.minLots) &&
        !(net > 0 && net > volZ * 0.05) &&
        wk.dir <= 0 && mktSide <= 0 &&
        !(ld?.toDown != null && ld.toDown <= 1.5)) {
      cands.push({ side: 'short', base: -chg + atrPct + (net < 0 ? Math.min(-chipRatio * 100, 30) : -5) });
    }
    const tpD = trapAnalysis(s);
    if (tpD?.verdict === 'trap') { const i0 = cands.findIndex(c => c.side === 'long'); if (i0 >= 0) cands.splice(i0, 1); }   // 誘多不做多
    if (!cands.length) continue;
    // 大盤中性時要求更強證據（雙邊都能做 → 標準拉高）
    const pick = cands.sort((x, y) => y.base - x.base)[0];
    if (mktSide === 0 && pick.base < 12) continue;
    // 日內相對強度：有資料時，與大盤逆向者直接剔除（做多卻弱於大盤 = 選錯邊）
    const irs = intradayRS(s);
    if (irs) {
      if (pick.side === 'long' && irs.rs <= -Math.abs(LF.minIrs)) continue;
      if (pick.side === 'short' && irs.rs >= Math.abs(LF.minIrs)) continue;
      if ((pick.side === 'long' && irs.strong) || (pick.side === 'short' && irs.weak)) pick.base += 6;
    }
    if (LF.needChips && !((pick.side === 'long' && net > 0) || (pick.side === 'short' && net < 0))) continue;
    // 盤中量價：昨天 5 分 K 的價值區 vs 今天價格 —— 開在價值區上方且站穩＝多方接受新價格；回到價值區內＝區間盤
    const dva = (() => { try { return dayValueContext(s); } catch { return null; } })();
    if (dva) {
      if (pick.side === 'long') { if (dva.state === 'above') pick.base += 4; else if (dva.state === 'below') continue; }
      else { if (dva.state === 'below') pick.base += 4; else if (dva.state === 'above') continue; }
    }
    // 盤中 order flow：主動買賣方向與本單相反且強烈 → 不做（買盤不接手的突破最常失敗）
    const of = (() => { try { return orderFlowSummary(s); } catch { return null; } })();
    if (of) {
      const against = (pick.side === 'long' && of.dir < 0) || (pick.side === 'short' && of.dir > 0);
      const withFlow = (pick.side === 'long' && of.dir > 0) || (pick.side === 'short' && of.dir < 0);
      if (against && (of.strong || LF.needFlowSide)) continue;
      if (withFlow) pick.base += 5;
    }

    const long = pick.side === 'long';
    const plan = dayTradePlan(s, pick.side, atrPct, SP);
    if (!plan) continue;
    if (LF.needVwapSide && plan.vwap != null) {
      if (long && a.price < plan.vwap) continue;      // 學到「跌破 VWAP 常失敗」→ 要求站在正確側
      if (!long && a.price > plan.vwap) continue;
    }
    if (plan.netPct <= allCost) continue;        // 全成本後淨利仍吃不到成本，不推

    // ── ⑤ 證據彙整（日線/週線/量能/籌碼/新聞/當沖實績/跳空/結算）──
    const dt = s._dayTrade;
    const dtRatio = dt?.vol && last.volume > 0 ? dt.vol / last.volume : null;
    const gapWarn = overnightGapNote(s);
    const dFin = m.oi?.dFin;
    const why = [
      `日線：${volSurge.toFixed(1)} 倍均量收${long ? '紅' : '黑'}（${chg >= 0 ? '+' : ''}${chg.toFixed(1)}%），收盤位於當日區間${long ? '高' : '低'}檔 ${(closePos * 100).toFixed(0)}%`,
      `週線：${wk.txt}`,
      `流動性：成交 ${Math.round(volZ).toLocaleString()} 張／${(turnoverVal / 1e8).toFixed(1)} 億，日均波動 ${atrPct.toFixed(1)}%`,
      net !== 0
        ? `法人${net > 0 ? '買' : '賣'}超 ${Math.abs(net).toLocaleString()} 張（佔成交 ${Math.abs(chipRatio * 100).toFixed(0)}%）${st?.days >= 2 ? `、連 ${st.days} 日${st.dir > 0 ? '買' : '賣'}超` : ''}`
        : '⚠ 法人未明顯站隊 — 缺乏籌碼推力，只宜小部位',
      dtRatio != null
        ? `官方當沖成交佔今日量 ${(dtRatio * 100).toFixed(0)}%（可現股當沖、有實際參與者）`
        : '⚠ 官方當日無此股當沖成交紀錄 — 可能不可現股當沖或無人參與，下單前請先確認',
      `大盤：研判 ${mktNorm >= 0 ? '+' : ''}${mktNorm}（信心 ${(mktConf * 100).toFixed(0)}%）${mktSide === 0 ? ' — 方向不明，已提高選股標準' : `，本單為${long ? '順勢做多' : '順勢做空'}`}`,
    ];
    if (irs) why.push(`${irs.txt} — ${(pick.side === 'long' && irs.strong) || (pick.side === 'short' && irs.weak) ? '與大盤同向且明顯領先，選邊正確' : '方向一致但領先幅度普通'}`);
    if (dva) why.push(`盤中量價：${dva.txt}`);
    if (of) why.push(`盤中 order flow：${of.txt} — ${((long && of.dir > 0) || (!long && of.dir < 0)) ? '主動買賣方向與本單一致' : of.dir === 0 ? '尚未明顯站隊，進場後若主動買盤轉弱即縮手' : '⚠ 與本單方向相反，部位減半'}`);
    else why.push('盤中 order flow：尚無足夠即時成交樣本（開盤後逐筆累積，屆時自動納入方向確認）');
    if (tpD && tpD.verdict !== 'none') why.push(`${tpD.txt.split(' —')[0]}${tpD.verdict === 'caution' && long ? ' — 做多部位減半、突破站穩再加' : ''}`);
    else why.push('日內相對強度：尚無今日 5 分 K（開盤後累積中，屆時會自動納入選邊判斷）');
    if (s._oapi) {
      for (const [path, row] of Object.entries(s._oapi)) {
        for (const [k, v] of Object.entries(row)) {
          const sig = oapiFieldSignal(path, k, v, s);
          if (!sig || sig.w <= 0 || sig.dir === 0) continue;
          const same = (long && sig.dir > 0) || (!long && sig.dir < 0);
          why.push(`${same ? '📚' : '⚠ 📚'} 官方資料：${sig.txt}${same ? '' : '（與本單方向相反，部位宜縮）'}`);
        }
      }
    }
    if (newsScore !== 0) why.push(`新聞面：近 7 日${newsScore > 0 ? '偏多' : '偏空'}（${_newsSignals.stocks[s.id].items?.[0] || ''}）`);
    if (ld?.toUp != null) why.push(`距漲停 ${ld.toUp}%／距跌停 ${ld.toDown}%`);
    if (dFin != null && dFin > 0 && volZ > 0 && dFin >= volZ * 0.08) why.push(`⚠ 融資大增 ${dFin.toLocaleString()} 張，散戶追價籌碼偏髒`);
    if (gapWarn) why.push(gapWarn.txt);
    if (!long) why.push('⚠ 做空限制：現股當沖「先賣後買」需平盤之上才可放空，且非所有標的可借券 — 下單前務必確認券源與規則');
    if (settleWarn) why.push(settleWarn);
    why.push(`全成本 ${allCost}%（稅費 ${dayCost}%＋買賣價差 ${plan.spCost}%，跳動單位 ${plan.tick} 元）— 本計畫扣除後淨利約 ${plan.netPct}%`);
    why.push(`現行策略「${SP.name}」：量 ≥${SP.volX}×、收盤位 ≥${(SP.closePos * 100).toFixed(0)}%、停損 ${plan.stopPct}%、停利 ${plan.tgtR}R（由實驗室排名與自動調參決定）`);
    why.push('⏰ 當沖紀律：13:00 前未達停利即準備平倉，收盤前務必出清，絕不留倉');

    out.push({
      s, m, side: pick.side, plan, wk, atrPct, turnoverVal, irs, of, stratP: SP,
      hasChips: (long ? net > 0 : net < 0) ? 1 : 0,
      why,
      // 排序：流動性為主（當沖第一原則），再看證據強度
      score: pick.base + Math.min(turnoverVal / 1e9, 10)
             + (dtRatio != null ? Math.min(dtRatio * 20, 8) : -4)
             + (gapWarn?.pts ?? 0) + (newsScore > 0 && long ? 3 : newsScore < 0 && !long ? 3 : 0),
    });
  }
  out.sort((x, y) => (y.hasChips - x.hasChips) || (y.score - x.score));
  const top = out.slice(0, 4);
  _dayCandIds = top.map(x => x.s.id);
  return top;
}

// 持有中頁：今日推薦交易（分三類呈現）
// ── 長期持有名單（持久化）─────────────────────────────────────────────────
// 問題：長期名單過去每天從「短線進場訊號」重新海選 — 乖離/量能/品質分
// 一晃動就進進出出，說是放 3 個月以上的股票卻天天換臉。
// 原則：慢變數選入、選入後黏住。只有「長期論點壞掉」才剔除：
//   跌破年線（緩衝 3%）／中期死亡交叉（EMA50<EMA200）／
//   營收明顯衰退或本業虧損／列入處置。短線拉回不是剔除理由。
const LT_MAX = 8;
function getLongTermList() {
  try { return JSON.parse(localStorage.getItem('longterm-list') || '[]'); } catch { return []; }
}
function saveLongTermList(l) { try { localStorage.setItem('longterm-list', JSON.stringify(l.slice(0, LT_MAX))); } catch {} }

// 長期論點是否壞掉（只看慢變數；回傳剔除原因或 null）
function longTermThesisBroken(s) {
  const a = s?.analysis;
  if (!a) return null;                             // 無資料不動名單，等資料
  if (s._alert?.level === 'punish') return '列入處置股，流動性風險';
  // 年線改採「二次確認制」，不在此立即剔除（見 updateLongTermList）—
  // 單日插針洗出再噴回去，是長抱報酬被吃掉的典型場景
  if (a.ema50 && a.ema200 && a.ema50 < a.ema200 * 0.995) return '季線跌破年線（中期死亡交叉）';
  if (s.rev?.yoy != null && s.rev.yoy <= -10) return `月營收年減 ${s.rev.yoy.toFixed(0)}% — 成長論點動搖`;
  if (s._fin?.netMargin != null && s._fin.netMargin < 0) return '本業轉虧';
  return null;
}

// ── 長期名單剔除學習（永久保留）──────────────────────────────────────────
// 名單被剔除＝長期論點看走眼。記下「因為什麼」，重複的原因回頭加嚴選入條件。
function recordLtRemoval(it, s, why) {
  const cause = /處置/.test(why) ? 'punish' : /死亡交叉|死叉/.test(why) ? 'deathcross'
    : /營收/.test(why) ? 'rev' : /轉虧/.test(why) ? 'netloss' : /年線/.test(why) ? 'yearline' : 'other';
  const px = s?.analysis?.price;
  const ret = px && it.basePrice ? +((px / it.basePrice - 1) * 100).toFixed(2) : null;
  try {
    const log = JSON.parse(localStorage.getItem('lt-removals') || '[]');
    log.push({ id: it.id, name: it.name, addedAt: it.addedAt, removedAt: twClock().date, cause, why, ret,
               held: tradingDaysBetween(it.addedAt, twClock().date),
               famHits: famHits(it.fams, ret != null ? (ret >= 0 ? 1 : -1) : null) });
    localStorage.setItem('lt-removals', JSON.stringify(log.slice(-200)));
  } catch {}
}
function ltLearnings() {
  let log = [];
  try { log = JSON.parse(localStorage.getItem('lt-removals') || '[]'); } catch {}
  log = log.slice(-LEARN_WINDOW);   // 衰減窗
  if (log.length < 3) return { n: log.length, rules: [], insufficient: true };
  const by = {};
  for (const r of log) (by[r.cause] = by[r.cause] || []).push(r);
  const name = { punish: '列入處置', deathcross: '中期死亡交叉', rev: '營收轉差', netloss: '本業轉虧', yearline: '跌破年線', other: '其他' };
  const fix = { rev: '→ 已加嚴：選入必須有「營收加速」證據', yearline: '→ 已加嚴：選入時乖離年線須 ≤15%（原 25%）',
                deathcross: '→ 已加嚴：選入時季線須高於年線 2% 以上', netloss: '→ 已加嚴：選入時淨利率須 ≥5%' };
  const rules = Object.entries(by).map(([k, arr]) => ({
    k, n: arr.length, pct: Math.round(arr.length / log.length * 100), txt: name[k] || k, fix: fix[k] || '',
    avgRet: +(arr.reduce((a, b) => a + (b.ret ?? 0), 0) / arr.length).toFixed(1),
    active: learnState('lt', k).on, status: learnStatusTxt('lt', k),
  })).sort((a, b) => b.n - a.n);
  return { n: log.length, rules, insufficient: false };
}
function ltLearnedRules() {
  const r = { needRevAccel: false, maxExtYear: 25, ema50Margin: 1.0, minNetMargin: null };
  const L = ltLearnings();
  if (L.insufficient) return r;
  let logAll = []; try { logAll = JSON.parse(localStorage.getItem('lt-removals') || '[]'); } catch {}
  const win = logAll.slice(-LEARN_WINDOW);
  const expNow = win.length ? win.reduce((a, b) => a + (b.ret ?? 0), 0) / win.length : null;   // 剔除時平均報酬（越高越好）
  for (const x of L.rules) {
    if (!learnGate('lt', x.k, x.n, x.pct / 100, expNow, logAll.length)) continue;
    if (x.k === 'rev') r.needRevAccel = true;
    if (x.k === 'yearline') r.maxExtYear = 15;
    if (x.k === 'deathcross') r.ema50Margin = 1.02;
    if (x.k === 'netloss') r.minNetMargin = 5;
  }
  return r;
}

// 每輪掃描後維護名單：現有成員只用慢變數審核；新合格者補進（不擠掉舊成員）
function updateLongTermList() {
  const list = getLongTermList();
  const out = [];
  let changed = false;
  const today = twClock().date;
  for (const it of list) {
    const s = allStocks.find(x => x.id === it.id);
    if (!s?.analysis) { out.push(it); continue; }        // 沒掃到 → 保留，不亂動
    if (s._staleDays >= STALE_LIMIT) { out.push(it); continue; }
    const broken = longTermThesisBroken(s);
    if (broken) {
      changed = true;
      logSignal('exit', `${it.name}（${it.id}）移出長期持有名單`, broken, { id: it.id, dir: -1, dedupKey: `lt-${it.id}` });
      recordLtRemoval(it, s, broken);
      continue;
    }
    // 年線二次確認制：首次收破年線（含 3% 緩衝）記「保衛戰」，
    // 之後「另一個交易日」仍破才剔除；收復即解除 — 插針洗盤不出局
    const a = s.analysis;
    if (a.ema200 && a.price < a.ema200 * 0.97) {
      if (it.breachDate && it.breachDate !== today) {
        changed = true;
        logSignal('exit', `${it.name}（${it.id}）移出長期持有名單`,
          `連續兩個交易日收破年線 ${a.ema200.toFixed(2)}（首破 ${it.breachDate}）— 二次確認，長多結構失效`,
          { id: it.id, dir: -1, dedupKey: `lt-${it.id}` });
        recordLtRemoval(it, s, '跌破年線（二次確認）');
        continue;
      }
      if (!it.breachDate) { it.breachDate = today; changed = true; }
    } else if (it.breachDate) { delete it.breachDate; changed = true; }   // 收復年線，解除警戒
    out.push(it);
  }
  // 新合格者：今日進場訊號中通過長期分類者（名單未滿才補）
  if (out.length < LT_MAX) {
    try {
      for (const pk of computeEntrySignals()) {
        if (out.length >= LT_MAX) break;
        if (out.some(x => x.id === pk.s.id)) continue;
        const why = classifyLongTerm(pk.s);
        if (!why) continue;
        const twNow0 = _twiiSeries?.length ? _twiiSeries[_twiiSeries.length - 1].close : null;
        out.push({ id: pk.s.id, name: pk.s.name, addedAt: twClock().date,
                   basePrice: +pk.s.analysis.price.toFixed(2), fams: famSnapshot(pk.m),
                   twiiBase: twNow0 ? +twNow0.toFixed(0) : null,   // 同日大盤基準 → 之後算 alpha
                   why: why.slice(0, 4) });
        changed = true;
        logSignal('entry', `${pk.s.name}（${pk.s.id}）入選長期持有名單`, why.slice(0, 3).join('・'), { id: pk.s.id, dir: 1, dedupKey: `lt-${pk.s.id}` });
      }
    } catch {}
  }
  if (changed) saveLongTermList(out);
  return out;
}

function renderEntrySignals() {
  const el = document.getElementById('entry-signals-body');
  if (!el) return;
  const ready = allStocks.filter(s => s.analysis).length;
  if (ready < 5) { el.innerHTML = '<div class="adv-loading">等待掃描完成...</div>'; return; }
  const inH = new Set(getHoldings().map(h => h.id));
  try { renderOrderSheet(); } catch {}

  // 長期：改用持久化名單（慢變數審核，短線波動不換臉）；波段：當日訊號扣除長期成員
  const ltList = updateLongTermList();
  const ltIds = new Set(ltList.map(x => x.id));
  const all = computeEntrySignals({ includeWatch: true });
  const swings = all.filter(pk => pk.q.grade === 'A' && !ltIds.has(pk.s.id) && !classifyLongTerm(pk.s)).slice(0, 4);
  const watchers = all.filter(pk => pk.q.grade !== 'A' && !ltIds.has(pk.s.id)).slice(0, 4);
  const days = computeDayTradePicks();
  const hwNow = marketHeadwind();

  // 長期成員卡：入選日／期間報酬／目前狀態，短線拉回明講「屬正常波動」
  const ltCard = it => {
    const s = allStocks.find(x => x.id === it.id);
    const px = s?.analysis?.price;
    const ret = px && it.basePrice ? (px / it.basePrice - 1) * 100 : null;
    // Alpha：同期大盤報酬比較 — 長抱輸大盤不如買 0050，這個數字必須攤開
    const twNow0 = _twiiSeries?.length ? _twiiSeries[_twiiSeries.length - 1].close : null;
    const alpha = ret != null && it.twiiBase && twNow0
      ? ret - (twNow0 / it.twiiBase - 1) * 100 : null;
    const held = tradingDaysBetween(it.addedAt, twClock().date);
    const timing = (() => {
      if (!s?.analysis) return null;
      if (it.breachDate) return { t: `⚔️ 年線保衛戰中（${it.breachDate} 首破）— 再一日收破即移出名單，持有者應先減碼`, c: 'var(--bear)' };
      const a2 = s.analysis;
      const ext = a2.ema20 ? (px / a2.ema20 - 1) * 100 : null;
      if (ext == null) return null;
      if (a2.ema50 && px <= a2.ema50 * 1.02 && px >= a2.ema50 * 0.98)
        return { t: `回測季線 ${a2.ema50.toFixed(2)} — 長線分批加碼的標準位置`, c: 'var(--bull)' };
      if (ext <= 2.5) return { t: '目前貼近 EMA20 — 屬可加碼位', c: 'var(--bull)' };
      if (ext >= 6) return { t: `短線乖離 ${ext.toFixed(1)}% — 等拉回再加碼，非賣出訊號`, c: 'var(--yellow)' };
      return { t: '趨勢持有中，短線波動屬正常', c: 'var(--text3)' };
    })();
    return `
    <div style="padding:11px 13px;border-radius:9px;background:rgba(34,197,94,0.05);border:1px solid rgba(34,197,94,0.16);margin-bottom:9px">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <strong style="font-size:0.88rem;cursor:pointer" onclick="openStock('${it.id}')">${it.name} <span style="color:var(--text3);font-size:0.74rem">${it.id}</span></strong>
        <span style="font-size:0.66rem;padding:1px 8px;border-radius:9px;background:rgba(34,197,94,0.14);color:var(--bull);font-weight:700">入選 ${held ?? '--'} 個交易日</span>
        ${ret != null ? `<span style="margin-left:auto;font-family:var(--mono);font-weight:700;color:${ret >= 0 ? 'var(--bull)' : 'var(--bear)'}">${ret >= 0 ? '+' : ''}${ret.toFixed(1)}%${alpha != null ? ` <span style="font-size:0.68rem;color:${alpha >= 0 ? 'var(--bull)' : 'var(--bear)'}" title="相對同期大盤">α${alpha >= 0 ? '+' : ''}${alpha.toFixed(1)}</span>` : ''}</span>` : ''}
      </div>
      <div style="font-size:0.72rem;color:var(--text3);margin-top:3px;font-family:var(--mono)">入選日 ${it.addedAt}｜入選價 ${it.basePrice}｜現價 ${px != null ? px.toFixed(2) : '--'}</div>
      <div style="font-size:0.73rem;color:var(--text2);margin-top:4px;line-height:1.6">${(it.why || []).join('・')}</div>
      ${timing ? `<div style="font-size:0.7rem;margin-top:3px;color:${timing.c}">${timing.t}</div>` : ''}
      <div style="margin-top:7px">${inH.has(it.id)
        ? '<span style="font-size:0.74rem;color:var(--bull)">✓ 已在持倉中</span>'
        : `<button class="btn-ghost" style="padding:4px 13px;font-size:0.72rem" onclick="addHolding('${it.id}','long')">📌 記錄持倉</button>`}</div>
    </div>`;
  };

  // ── 直觀卡：三個價位（停損／掛買／目標）＋價位尺＋一句話理由，細節收在「詳細」裡 ──
  const card = (pk, kind) => sigCardHTML(pk, kind, inH);
  const dayCard = dp => dayCardHTML(dp, inH);

  const sect = (title, n, note, html) => html
    ? `<div class="sig-sec">${title}<span class="n">${n} 檔</span></div>
       <div class="sig-sec-note">${note}</div>${html}`
    : '';

  const dayList = days.filter(dp => !all.some(pk => pk.s.id === dp.s.id));
  const body =
    sect('🏛 長期持有名單', ltList.length, (() => {
      // 記分板：名單平均報酬與平均 alpha — 長抱的成績必須攤開對照大盤
      const twNow0 = _twiiSeries?.length ? _twiiSeries[_twiiSeries.length - 1].close : null;
      const rows = ltList.map(it => {
        const px = allStocks.find(x => x.id === it.id)?.analysis?.price;
        if (!px || !it.basePrice) return null;
        const ret = (px / it.basePrice - 1) * 100;
        const al = it.twiiBase && twNow0 ? ret - (twNow0 / it.twiiBase - 1) * 100 : null;
        return { ret, al };
      }).filter(Boolean);
      const base = '放 3 個月～半年以上；短線拉回屬正常波動，年線二次確認才剔除';
      if (!rows.length) return base;
      const avgRet = rows.reduce((a, b) => a + b.ret, 0) / rows.length;
      const als = rows.filter(r => r.al != null);
      const avgAl = als.length ? als.reduce((a, b) => a + b.al, 0) / als.length : null;
      return `名單平均 <b style="color:${avgRet >= 0 ? 'var(--bull)' : 'var(--bear)'}">${avgRet >= 0 ? '+' : ''}${avgRet.toFixed(1)}%</b>${avgAl != null ? `｜贏大盤 <b style="color:${avgAl >= 0 ? 'var(--bull)' : 'var(--bear)'}">${avgAl >= 0 ? '+' : ''}${avgAl.toFixed(1)}%</b>` : ''}｜${base}`;
    })(),
      ltList.map(ltCard).join('')) +
    sect('📈 今日可進場（短期波段）', swings.length, '通過全部門檻的 A 級進場點。掛在「掛買」區，不追市價；跌破停損就走',
      swings.map(pk => card(pk, 'long')).join('')) +
    sect('👀 觀察名單（等更好的位置）', watchers.length, '條件成立但進場點還不夠好。卡片上寫著「差幾分、缺什麼」，補齊就會升級',
      watchers.map(pk => card(pk, 'long')).join('')) +
    sect('⚡ 當沖（多空雙向・極高風險）', dayList.length, '掛單價已含通知緩衝，勿追市價；13:00 前未達停利準備平倉，收盤前一律出清',
      dayList.map(dayCard).join(''));

  const hw = heatWarning();
  const hwBanner = (hwNow ? `<div style="padding:8px 12px;border-radius:8px;background:rgba(245,158,11,0.08);border-left:3px solid var(--yellow);font-size:0.76rem;color:var(--yellow);margin-bottom:10px">🛑 大盤研判 ${hwNow.norm}（偏空）— 新多單訊號暫停，僅保留 20 日跑贏大盤 ≥10pp 的極強勢股。空手也是部位。</div>` : '');
  el.innerHTML = `<div style="margin-bottom:12px">${(() => { try { return todoHTML(); } catch { return ''; } })()}</div>` + actionStripHTML({ swings: swings.length, watchers: watchers.length, days: dayList.length, lt: ltList.length })
    + hwBanner
    + (hw && body ? `<div style="padding:8px 12px;border-radius:8px;background:rgba(239,68,68,0.07);border-left:3px solid var(--bear);font-size:0.76rem;color:var(--bear);margin-bottom:10px">${hw}</div>` : '')
    + (body || '<p style="font-size:0.8rem;color:var(--text3)">今日沒有符合條件的推薦 — 標準很高（研判偏多＋品質 A＋風報比足夠＋大盤不逆風），寧可空手也不硬給訊號。下方漏斗看得出卡在哪一道。</p>')
    + `<details class="sig-details" style="margin-top:6px"><summary>為什麼只有這些？（篩選漏斗）</summary><div class="dl">${funnelHTML() || '尚無漏斗資料'}</div></details>`;
}

// ── 今日行動摘要：一眼看到「幾檔可進、幾檔觀察、大盤能不能做」 ──────────────
function actionStripHTML(n) {
  const norm = Math.round(outlookData.norm ?? 0);
  const kind = outlookData.regime?.kind;
  const strict = norm < 0 || kind === 'transition';
  const cd = (() => { try { return systemCooldown(); } catch { return { on: false }; } })();
  const mktTxt = norm >= 15 ? '偏多' : norm <= -15 ? '偏空' : '中性';
  const mktC = norm >= 15 ? 'var(--bull)' : norm <= -15 ? 'var(--bear)' : 'var(--yellow)';
  let stg = null; try { stg = currentSwingStrategy(); } catch {}
  let brk = null; try { brk = drawdownBreaker(); } catch {}
  const modeTxt = brk?.on ? '斷路器' : stg?.noEdge ? '無優勢停發' : cd.on ? '冷卻中' : strict ? '嚴格' : '正常';
  const modeC = brk?.on || stg?.noEdge ? 'var(--bear)' : cd.on ? 'var(--blue)' : strict ? 'var(--yellow)' : 'var(--bull)';
  return `<div class="sig-strip">
    <div class="st"><div class="st-l">可進場</div><div class="st-v" style="color:${n.swings ? 'var(--bull)' : 'var(--text3)'}">${n.swings}</div><div class="st-s">A 級波段</div></div>
    <div class="st"><div class="st-l">觀察</div><div class="st-v" style="color:${n.watchers ? 'var(--yellow)' : 'var(--text3)'}">${n.watchers}</div><div class="st-s">等回檔升級</div></div>
    <div class="st"><div class="st-l">當沖</div><div class="st-v" style="color:${n.days ? 'var(--blue)' : 'var(--text3)'}">${n.days}</div><div class="st-s">多空雙向</div></div>
    <div class="st"><div class="st-l">長期名單</div><div class="st-v">${n.lt}</div><div class="st-s">放半年以上</div></div>
    <div class="st"><div class="st-l">大盤</div><div class="st-v" style="color:${mktC};font-size:0.95rem">${mktTxt}</div><div class="st-s">研判 ${norm >= 0 ? '+' : ''}${norm}${kind === 'range' ? '・盤整' : kind === 'transition' ? '・轉換中' : kind === 'trend' ? '・趨勢' : ''}</div></div>
    <div class="st"><div class="st-l">波段策略</div><div class="st-v" style="color:${stg?.k ? 'var(--bull)' : 'var(--bear)'};font-size:0.95rem">${stg?.k ? stg.name : '無'}</div><div class="st-s">${stg?.stats ? `驗證段 ${stg.stats.avgR > 0 ? '+' : ''}${stg.stats.avgR}R・勝率 ${stg.stats.winRate}%` : stg?.src === 'default' ? '尚未跑策略實驗' : '依盤性自動切換'}</div></div>
    <div class="st"><div class="st-l">出手模式</div><div class="st-v" style="color:${modeC};font-size:0.95rem">${modeTxt}</div><div class="st-s">${brk?.on ? `回撤 ${brk.dd}R 停手` : cd.on ? '部位減半' : `A≥${_entryFunnel?.aCut ?? (strict ? 80 : 75)}・賠率≥${strict ? 2 : 1.5}${_entryFunnel?.cutAdj ? '・門檻已校準' : ''}${signalVolumeMode() !== 'strict' ? `・${volumeModeParams().name}模式` : ''}`}</div></div>
  </div>`;
}

// 一句話理由：從最強的證據裡挑三個，用人話講（不是指標名稱堆疊）
function plainReason(pk) {
  const { s, p, q, pillars } = pk;
  const out = [];
  for (const t of (q?.top || [])) {
    if (t.pts / t.max < 0.6) continue;
    out.push(t.txt.split(' —')[0].split('（')[0]);
    if (out.length >= 2) break;
  }
  const sec = pillars?.includes('chips') ? (p.support?.chips?.[0] || '籌碼有法人／大戶支撐') : null;
  if (sec) out.push(sec.replace(/^🐋 |^📚 /, '').split('（')[0]);
  if (p.cat?.n && p.cat.links?.[0]) out.push(p.cat.links[0].txt.split('：')[0]);
  const uniq = [...new Set(out.filter(Boolean))].slice(0, 3);
  return uniq.length ? uniq.join('・') : (s.analysis?.trend?.phaseTxt || '技術結構轉強');
}

// 價位尺：停損 ─ 掛買區 ─ 目標，寬度依價差比例
function ladderHTML(stop, lo, hi, tgt, holdOn) {
  const top = tgt ?? hi * 1.06;
  const span = top - stop; if (!(span > 0)) return '';
  const w = v => `${Math.max(2, Math.min(96, v / span * 100)).toFixed(1)}%`;
  return `<div class="sig-ladder">
    <div class="sig-bar"><i class="risk" style="width:${w(lo - stop)}"></i><i class="zone" style="width:${w(hi - lo)}"></i><i class="rew" style="width:${w(top - hi)}"></i></div>
    <div class="sig-bar-txt"><span>停損 ${stop}</span><span>掛買 ${lo}~${hi}</span><span>${holdOn ? '無壓力・續抱' : `目標 ${tgt}`}</span></div>
  </div>`;
}

// 一行關鍵數據：分析員要「意見＋數字」一起看，不是只有結論
function dataLine(s) {
  const a = s?.analysis; if (!a) return '—';
  const parts = [];
  if (a.rsi != null) parts.push(`RSI ${a.rsi.toFixed(0)}`);
  if (a.adx != null) parts.push(`ADX ${a.adx.toFixed(0)}`);
  if (a.ema20) parts.push(`乖離月線 ${((a.price / a.ema20 - 1) * 100).toFixed(1)}%`);
  if (a.volMA && a.lastVol) parts.push(`量比 ${(a.lastVol / a.volMA).toFixed(1)}`);
  try { const st = instStreak(s.id); if (st?.days >= 2) parts.push(`法人連${st.dir > 0 ? '買' : '賣'} ${st.days} 日`); else if (s.foreign != null && Math.abs(s.foreign) >= 500) parts.push(`外資${s.foreign > 0 ? '買' : '賣'} ${Math.abs(s.foreign).toLocaleString()} 張`); } catch {}
  if (s.rev?.yoy != null) parts.push(`營收 YoY ${s.rev.yoy >= 0 ? '+' : ''}${s.rev.yoy.toFixed(0)}%`);
  if (s._fd?.pe > 0) parts.push(`PE ${s._fd.pe.toFixed(1)}`);
  try { const b = stockBeta(s); if (b != null) parts.push(`β ${b}`); } catch {}
  try { const w = weeklyBias(s); if (w?.dir) parts.push(`週線${w.dir > 0 ? '多' : '空'}`); } catch {}
  try { const of = orderFlowSummary(s); if (of) parts.push(`主動買 ${of.buyPct}%`); } catch {}
  try { const qf = quantFactors(s); if (qf) parts.push(`量化排名 ${qf.composite}%`); } catch {}
  return parts.join('・') || '—';
}
// 三個價位各自的依據（進場／停損／目標）＋基本面與籌碼一句 —— 每個數字都要說得出為什麼
function planEvidenceHTML(p, q) {
  if (!p?.ok) return '';
  const first = (arr) => (arr || []).find(Boolean) || '';
  const cut = (t, n = 46) => { t = String(t || '').replace(/^[📚🐋]\s*/, ''); return t.length > n ? t.slice(0, n) + '…' : t; };
  const entry = first([...(p.support?.tech || []), ...(p.support?.chips || [])]) || '回踩支撐區分批掛買';
  const stop = first(p.stopBasis) || '結構支撐之下';
  const tgt = p.holdOn ? `上方無壓力，續抱；移動停利 ${p.trail}` : `${(p.targetNote || '').split('；')[0] || `目標 ${p.t1}`}${p.reach ? `（過去約 ${p.reach.prob}% 的單到得了${p.reach.adjusted ? '，已拉近' : ''}）` : ''}`;
  const fund = q?.factors?.find(f => f.k === '基本面'), chip = q?.factors?.find(f => f.k === '籌碼');
  const pct = f => f && f.max ? Math.round(f.pts / f.max * 100) : null;
  const colOf = v => v == null ? 'var(--text3)' : v >= 60 ? 'var(--bull)' : v >= 35 ? 'var(--yellow)' : 'var(--bear)';
  return `<div class="sig-evid">
      <div><b>進場</b><span>${cut(entry)}</span></div>
      <div><b>停損</b><span>${cut(stop)}</span></div>
      <div><b>目標</b><span>${cut(tgt)}</span></div>
      <div><b style="color:${colOf(pct(fund))}">基本面 ${pct(fund) ?? '--'}%</b><span>${cut(fund?.txt, 60)}</span></div>
      <div><b style="color:${colOf(pct(chip))}">籌碼 ${pct(chip) ?? '--'}%</b><span>${cut(chip?.txt, 60)}</span></div>
    </div>`;
}

// ── 實倉跟單表：今天要下的單一行一筆 —— 動作、價位、張數、停損、目標、證據 ──────
// 讓交易員打開就能照表下單，不必在各頁拼湊；張數依設定頁的資金與單筆可接受虧損計算。
function orderSheetItems() {
  const rows = [];
  const fmt = v => v == null ? '--' : typeof v === 'number' ? v.toFixed(2) : String(v);
  try {
    for (const h of getHoldings()) {
      const s = allStocks.find(x => x.id === h.id);
      const px = s?.analysis?.price;
      const r = checkHoldingExit(h); if (!r) continue;
      const lots = h.qty > 0 ? `${h.qty} 張` : '全部';
      if (r.level === 'exit') rows.push({ act: '出場', cls: 'sell', id: h.id, name: h.name, px: px != null ? `市價約 ${px.toFixed(2)}` : '--', lots, stop: '—', tgt: '—', why: r.reasons?.[0] || '結構轉弱', go: `showHoldingView('${h.id}')`, btn: { txt: '結案', fn: `closeHolding('${h.id}')` } });
      else rows.push({ act: r.level === 'watch' ? '留意' : '續抱', cls: r.level === 'watch' ? 'watch' : 'hold', id: h.id, name: h.name, px: px != null ? px.toFixed(2) : '--', lots, stop: fmt(h.stop), tgt: h.t1 ? fmt(h.t1) : '續抱', why: h.trailNote ? `停損 ${fmt(h.stop)}（${h.trailNote.split('（')[0]}）` : (r.reasons?.[0] || '結構健康'), go: `showHoldingView('${h.id}')` });
    }
  } catch {}
  try {
    const inH = new Set(getHoldings().map(h => h.id));
    for (const pk of computeEntrySignals().filter(pk => !inH.has(pk.s.id)).slice(0, 5)) {
      const p = pk.p, sz = p.sizing;
      rows.push({ act: '買進', cls: 'buy', id: pk.s.id, name: pk.s.name, px: `${p.lo}~${p.hi}`,
        lots: sz ? (sz.shares > 0 ? `${sz.shares} 張${sz.cooldown ? '（冷卻減半）' : ''}` : `零股 ${sz.oddLot} 股`) : '設定頁填資金後計算',
        stop: fmt(p.stop), tgt: p.holdOn ? `續抱（移停 ${p.trail}）` : fmt(p.t1),
        why: `${((p.support?.tech || [])[0] || '技術結構').split('（')[0]}；停損依據：${((p.stopBasis || [])[0] || '').split('（')[0]}；品質 ${pk.q.grade} ${pk.q.score}`,
        go: `openStock('${pk.s.id}')`, btn: { txt: '買進後記錄', fn: `addHolding('${pk.s.id}','swing')` } });
    }
  } catch {}
  try {
    for (const d of computeDayTradePicks().slice(0, 2)) {
      if (!d.plan) continue;
      rows.push({ act: d.side === 'short' ? '當沖空' : '當沖多', cls: 'day', id: d.s.id, name: d.s.name, px: `${d.plan.entryLo}~${d.plan.entryHi}`, lots: '依當沖額度', stop: fmt(d.plan.stop), tgt: fmt(d.plan.target), why: `${(d.why?.[0] || '').split('（')[0]}；13:00 前未達停利平倉`, go: "navigateTo('daytrade')" });
    }
  } catch {}
  const order = { sell: 0, watch: 1, buy: 2, day: 3, hold: 4 };
  return rows.sort((a, b) => order[a.cls] - order[b.cls]);
}
function orderSheetHTML() {
  const rows = orderSheetItems();
  let riskLine = '';
  try {
    const cap = +(localStorage.getItem('capital') || 0), mal = +(localStorage.getItem('max-accept-loss') || 0);
    const env = entryEnv();
    riskLine = `資金 ${cap ? `${(cap / 10000).toFixed(0)} 萬` : '未設定'}・單筆可接受虧損 ${mal ? `${mal}%` : '未設定'}・組合風險 ${env.heat?.heat ?? '--'}%／上限 ${env.heat?.cap ?? '--'}%${env.cooldown?.on ? '・系統冷卻中（新倉減半）' : ''}${env.breaker?.on ? '・⛔ 回撤斷路器：今日不開新倉' : ''}`;
  } catch {}
  const col = { sell: 'var(--bear)', watch: 'var(--yellow)', buy: 'var(--bull)', day: 'var(--blue)', hold: 'var(--text3)' };
  const head = `<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span style="font-size:0.9rem;font-weight:800">🧾 實倉跟單表</span><span style="font-size:0.68rem;color:var(--text3)">今天照這張表下單：出場優先、再開新倉；每一列的價位都有依據，點股名看完整證據</span></div>` +
    (riskLine ? `<div style="font-size:0.7rem;color:var(--text3);margin-top:4px">${riskLine}</div>` : '');
  if (!rows.length) return head + '<div style="font-size:0.78rem;color:var(--text3);margin-top:8px">今天沒有要下的單：無新 A 級訊號、持倉無出場條件。空手也是部位。</div>';
  const body = rows.map(r => `<div class="osheet-row" style="border-left:3px solid ${col[r.cls]}">
      <div class="osheet-act" style="color:${col[r.cls]}">${r.act}</div>
      <div class="osheet-main"><span class="osheet-name" onclick="${r.go}">${r.name}<small>${r.id}</small></span><span class="osheet-why">${r.why}</span></div>
      <div class="osheet-lv"><small>價位</small><b>${r.px}</b></div>
      <div class="osheet-lv"><small>張數</small><b>${r.lots}</b></div>
      <div class="osheet-lv"><small>停損</small><b>${r.stop}</b></div>
      <div class="osheet-lv"><small>目標</small><b>${r.tgt}</b></div>
      <div class="osheet-btn">${r.btn ? `<button class="btn-ghost" style="padding:5px 10px;font-size:0.7rem" onclick="${r.btn.fn}">${r.btn.txt}</button>` : ''}</div>
    </div>`).join('');
  return head + `<div style="margin-top:8px">${body}</div>`;
}
function renderOrderSheet() {
  const el = document.getElementById('order-sheet-body');
  if (!el) return;
  if (allStocks.filter(s => s.analysis).length < 5) { el.innerHTML = '<div class="adv-loading">掃描完成後產生今日跟單表</div>'; return; }
  try { el.innerHTML = orderSheetHTML(); } catch (e) { el.innerHTML = `<div style="font-size:0.76rem;color:var(--text3)">跟單表產生失敗：${e?.message || e}</div>`; }
}

function sigCardHTML(pk, kind, inH) {
  const { s, m, p, d, q, pillars, corr } = pk;
  const isA = q?.grade === 'A';
  const r1 = +(p.lo * 2 - p.stop).toFixed(2);
  const rewardTxt = p.holdOn ? '續抱' : `${p.t1}`;
  const rewardP = p.holdOn ? (p.scen ? `樂觀 +${p.scen.optimistic}%` : '不設上限') : `+${p.rewardPct1.toFixed(1)}%`;
  const rr = p.holdOn ? null : p.rr;
  const warn = [];
  if (p.evt?.length) warn.push(...p.evt.map(e => e.txt.split(' —')[0]));
  if (p.trap?.verdict === 'caution') warn.push('有誘多警訊，別追高，等站穩');
  if (p.trap?.verdict === 'washout') warn.push('回檔較像洗盤，不是出貨');
  if (p.scen?.asym) warn.push('賠率不對稱：看錯賠的比看對賺的多');
  if (corr?.length) warn.push(`與持倉 ${corr[0].name} 高度連動（${corr[0].c}）`);
  const sizing = p.sizing ? (p.sizing.shares > 0 ? `${p.sizing.shares} 張（約 ${(p.sizing.posValue / 10000).toFixed(0)} 萬）` : `零股 ${p.sizing.oddLot} 股`) : null;
  const detail = [
    `📈 數據：${dataLine(s)}`,
    `📊 依據：${[...(p.support?.chips || []).slice(0, 2), ...(p.support?.fund || []).slice(0, 2), ...(p.support?.tech || []).slice(0, 2)].join('・') || '技術面'}`,
    pillars?.length ? `🧱 支柱：${pillars.map(k => ({ chips: '籌碼', fund: '基本面', buzz: '題材' }[k])).join('・')}（${pillars.length}/3）` : null,
    p.cat ? `🔗 續漲動力：${p.cat.n ? p.cat.links.slice(0, 2).map(l => l.txt.split('：')[0]).join('＋') : '說不出來，僅氣氛'}` : null,
    p.scen ? `⚖️ 情境：樂觀 +${p.scen.optimistic}%／中性 +${p.scen.neutral}%／悲觀 ${p.scen.pessimistic}%` : null,
    `🛑 停損依據：${(p.stopBasis || []).slice(0, 2).join('；')}`,
    `🎯 目標依據：${p.holdOn ? `${p.targetNote || '上方無壓力'}；移動停利 ${p.trail}` : (p.targetNote || '—')}`,
    `📚 基本面：${q?.factors?.find(f => f.k === '基本面')?.txt || '無資料'}`,
    `🧾 籌碼：${q?.factors?.find(f => f.k === '籌碼')?.txt || '無資料'}`,
    q?.penalties?.length ? `➖ 扣分：${q.penalties.map(x => `${x.k} −${x.v}`).join('・')}` : null,
    q?.weak?.length ? `⚠ 弱項：${q.weak.slice(0, 2).join('・')}` : null,
    `🔍 週線：${p.wk?.txt?.split('（')[0] || '—'}｜${p.liq?.txt?.split('（')[0] || ''}｜綜合 ${d.total}・一致性 ${(m.agr * 100).toFixed(0)}%`,
  ].filter(Boolean);
  return `
    <div class="sig-card ${isA ? 'k-swing' : 'k-watch'}">
      <div class="sig-head">
        <div class="sig-grade ${isA ? 'g-A' : 'g-B'}"><b>${q.grade}</b><small>${q.score}</small></div>
        <div>
          <div class="sig-name" onclick="openStock('${s.id}')">${s.name}<small>${s.id}</small></div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:3px">
            <span class="sig-tag">${s.sector || '—'}</span>
            <span class="sig-tag" style="color:${m.stanceColor}">${m.stance}</span>
            <span class="sig-tag">現價 ${s.analysis.price.toFixed(2)}</span>
          </div>
        </div>
        <div class="sig-act" style="color:${isA ? 'var(--bull)' : 'var(--yellow)'}">${pk.isNew ? '<span style="font-size:0.64rem;padding:1px 6px;border-radius:8px;background:rgba(0,212,255,0.18);color:var(--blue);margin-right:6px">🆕 今日新增</span>' : ''}${isA ? '✅ 可進場' : '⏳ 先觀察'}</div>
      </div>
      <div class="sig-reason">${plainReason(pk)}</div>
      <div class="sig-levels">
        <div class="sig-lv stop"><div class="l">停損（跌破就走）</div><div class="v">${p.stop}</div><div class="p">−${p.riskPct.toFixed(1)}%</div></div>
        <div class="sig-lv entry"><div class="l">掛買區（不追價）</div><div class="v">${p.lo}~${p.hi}</div><div class="p" style="color:var(--text3)">${p.note.includes('回踩') ? '現價偏高，等回踩' : p.note.includes('低於') ? '現價在區下緣' : '現價在區內'}</div></div>
        <div class="sig-lv tgt"><div class="l">${p.holdOn ? '目標（上方無壓力）' : '目標一（先減半）'}</div><div class="v">${rewardTxt}</div><div class="p">${rewardP}</div></div>
      </div>
      ${ladderHTML(p.stop, p.lo, p.hi, p.holdOn ? null : p.t1, p.holdOn)}
      ${planEvidenceHTML(p, q)}
      <div class="sig-meta">
        ${rr != null ? `<span>賠率 <b style="color:${rr >= 2 ? 'var(--bull)' : rr >= 1.5 ? 'var(--yellow)' : 'var(--bear)'}">1 : ${rr.toFixed(1)}</b></span>` : '<span>賠率 <b>續抱型</b></span>'}
        ${sizing ? `<span>部位 <b>${sizing}</b>${p.sizing.cooldown ? ' <span style="color:var(--blue)">冷卻減半</span>' : ''}</span>` : ''}
        <span>紀律 <b>+1R ${r1}</b> 減半、停損上移成本</span>
      </div>
      ${warn.length ? `<div class="sig-warn">⚠ ${warn.slice(0, 3).join('；')}</div>` : ''}
      ${!isA ? `<div class="sig-up">⬆ 升級條件：距 A 級差 <b>${q.gapToA}</b> 分 — 最弱：${(q.weakest || []).join('、')}${q.penalties?.length ? `；扣分項消失可回補 ${q.penalties.reduce((a, x) => a + x.v, 0)} 分` : ''}</div>` : ''}
      <details class="sig-details"><summary>詳細（依據／情境／停損邏輯）</summary><div class="dl">${detail.map(x => `・${x}`).join('<br>')}</div></details>
      <div class="sig-foot">${inH.has(s.id)
        ? '<span style="font-size:0.74rem;color:var(--bull)">✓ 已在持倉中</span>'
        : `<button class="${isA ? 'btn-primary' : 'btn-ghost'}" style="padding:6px 14px;font-size:0.76rem" onclick="addHolding('${s.id}','${kind}')">📌 買進後記錄持倉</button>`}
        <button class="btn-ghost" style="padding:6px 12px;font-size:0.72rem" onclick="openStock('${s.id}')">🔍 個股頁</button>
      </div>
    </div>`;
}

function dayCardHTML({ s, m, why, side, plan, of }, inH) {
  const long = side !== 'short';
  const c = long ? 'var(--bull)' : 'var(--bear)';
  const ofLine = of ? `<div class="sig-meta"><span style="color:${((long && of.dir > 0) || (!long && of.dir < 0)) ? 'var(--bull)' : of.dir === 0 ? 'var(--text2)' : 'var(--bear)'}">🔁 Order flow　${of.txt}</span></div>` : '';
  const lv = plan ? `
      <div class="sig-levels">
        <div class="sig-lv stop"><div class="l">停損</div><div class="v">${plan.stop}</div><div class="p">−${plan.riskPct}%</div></div>
        <div class="sig-lv entry"><div class="l">${long ? '掛買' : '掛賣'}（含緩衝 ±${plan.buf}）</div><div class="v">${plan.entryLo}~${plan.entryHi}</div><div class="p" style="color:var(--text3)">勿追市價</div></div>
        <div class="sig-lv tgt"><div class="l">停利</div><div class="v">${plan.target}</div><div class="p">+${plan.rewardPct}%（稅後 ${plan.netPct}%）</div></div>
      </div>
      ${long ? ladderHTML(plan.stop, plan.entryLo, plan.entryHi, plan.target, false) : ''}
      <div class="sig-meta"><span>${plan.vwap != null ? `VWAP <b>${plan.vwap}</b>${plan.orb ? `　開盤區間 <b>${plan.orb.lo}~${plan.orb.hi}</b>` : ''}` : '<b>開盤後 5 分 K 累積中</b>，進場價屆時依 ORB／VWAP 修正'}</span></div>${ofLine}`
    : `<div class="sig-meta"><span>尚無可掛單價（等日內資料）</span></div>${ofLine}`;
  return `
    <div class="sig-card ${long ? 'k-day' : 'k-short'}">
      <div class="sig-head">
        <div class="sig-grade ${long ? 'g-D' : 'g-S'}"><b>${long ? '多' : '空'}</b><small>當沖</small></div>
        <div>
          <div class="sig-name" onclick="openStock('${s.id}')">${s.name}<small>${s.id}</small></div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:3px"><span class="sig-tag">${s.sector || '—'}</span><span class="sig-tag" style="color:${m.stanceColor}">${m.stance}</span><span class="sig-tag">現價 ${s.analysis.price.toFixed(2)}</span></div>
        </div>
        <div class="sig-act" style="color:${c}">${long ? '🟢 做多' : '🔴 做空'}</div>
      </div>
      <div class="sig-reason">${why.slice(0, 2).map(w => w.split('（')[0]).join('・')}</div>
      ${lv}
      <details class="sig-details"><summary>詳細（篩選理由）</summary><div class="dl">${why.map(w => `・${w}`).join('<br>')}<br>・⏰ 13:00 前未達停利準備平倉，收盤前一律出清，絕不留倉</div></details>
      <div class="sig-foot">${inH.has(s.id)
        ? '<span style="font-size:0.74rem;color:var(--bull)">✓ 已在持倉中</span>'
        : `<button class="btn-ghost" style="padding:6px 13px;font-size:0.74rem" onclick="addHolding('${s.id}','day')">⚡ 記錄當沖單</button>`}</div>
    </div>`;
}

// 每日一次：持倉出場訊號 Telegram 推送
function notifyHoldingExits() {
  if (!tgWants('sig')) return;
  const holdings = getHoldings();
  if (!holdings.length) return;
  const today = twClock().date;
  // 去重鍵用日曆日：資料日翻面（快取的法人日期更新）會讓資料日鍵重發
  if (localStorage.getItem('tg-holdings-date') === twClock().date) return;

  const rows = holdings.map(checkHoldingExit).filter(Boolean);
  if (rows.length < holdings.length) return; // 資料未齊，等下輪再推

  // 內容去重：持倉狀態若已由盤前/每日簡報以「相同等級」報告過，就不再獨立推一次；
  // 有任一檔出現簡報之後的新變化（等級不同）才值得再發
  if (!rows.some(r => !tgKeySent(`hold:${r.h.id}:${r.level}`))) {
    localStorage.setItem('tg-holdings-date', twClock().date);
    return;
  }

  const icon = { exit: '🔴', watch: '🟡', hold: '🟢' };
  const lines = rows.map(r =>
    `${icon[r.level]} ${r.h.name}(${r.h.id}) ${r.retPct >= 0 ? '+' : ''}${r.retPct.toFixed(2)}%\n` +
    `　成本 ${r.h.entry}｜現價 ${r.price.toFixed(2)}｜停損 ${r.h.stop}\n　${r.reasons.join('；')}`
  ).join('\n\n');
  const exits = rows.filter(r => r.level === 'exit').length;
  const watches = rows.filter(r => r.level === 'watch').length;
  tgPush(`📋 台股雷達 每日持倉檢查\n${today}\n\n` +
    (exits ? `⚠ 有 ${exits} 檔出現出場訊號\n` : watches ? `留意 ${watches} 檔\n` : '全部續抱，無出場訊號\n') +
    `\n${lines}\n\n⚠ 僅供參考，非投資建議`);
  for (const r of rows) {
    if (r.level === 'hold') continue;
    logSignal(r.level === 'exit' ? 'exit' : 'alert',
      `${r.h.name}（${r.h.id}）${r.level === 'exit' ? '出現出場訊號' : '需留意'}`,
      `${r.retPct >= 0 ? '+' : ''}${r.retPct.toFixed(2)}%｜${r.reasons.join('；')}`,
      { id: r.h.id, dir: -1, dedupKey: r.h.id });
  }
  localStorage.setItem('tg-holdings-date', twClock().date);
  tgMarkKeys(rows.map(r => `hold:${r.h.id}:${r.level}`));
}

// ── 實績回饋權重：用「已結算的真實成績」自動修正評分，讓系統越用越準 ──────
// AI 訊號 + 交易紀錄的已結算樣本，按進場情境統計實際勝率；某情境樣本 ≥8 筆
// 且勝率 <40% → 之後同情境的推薦自動扣分。教訓學習只「警告」，這裡真的改行為。
function signalPerfStats() {
  const done = getAiSignals().filter(t => t.status !== 'open' && t.ctx)
    .map(t => ({ win: (t.retPct ?? 0) > 0, ctx: t.ctx }));
  const jt = getJournal().filter(t => t.ctx).map(t => ({ win: t.retPct > 0, ctx: t.ctx }));
  const all = [...done, ...jt];
  // 進場情境條件 — 涵蓋「進場邏輯」本身（ADX/乖離/趨勢階段/成熟度），
  // 每一條都雙向學習：實測勝率 <40% 扣分、≥60% 加分（樣本 ≥8 筆才下結論）
  const conds = [
    { label: 'RSI≥70 進場', fn: c => c.rsi >= 70 },
    { label: '長期高位階進場', fn: c => c.pctile === 'high' },
    { label: '證據一致性<40% 進場', fn: c => c.agr != null && c.agr < 0.4 },
    { label: '大盤偏空時做多', fn: c => c.mktNorm != null && c.mktNorm <= -15 },
    { label: 'ADX<20 無趨勢進場', fn: c => c.adx != null && c.adx < 20 },
    { label: '乖離 EMA20>5% 追高進場', fn: c => c.ext20 != null && c.ext20 > 5 },
    { label: '貼近均線進場（乖離≤2%）', fn: c => c.ext20 != null && c.ext20 >= -2 && c.ext20 <= 2 },
    { label: '盤整市進場', fn: c => c.trend === 'range' },
    { label: '末升段進場', fn: c => c.maturity === 'late' },
    { label: '主升段進場', fn: c => c.maturity === 'main' },
  ];
  const out = [];
  for (const cd of conds) {
    const hit = all.filter(x => { try { return cd.fn(x.ctx); } catch { return false; } });
    if (hit.length < 8) continue;                      // 樣本不足不下結論（與教訓學習同一誠實標準）
    // 收縮估計：勝率向 50% 收縮 4 筆虛擬樣本（wins+2）/（n+4）—— 8 筆裡 3 勝（37.5%）不該被當成「實證低勝率」，
    // 小樣本的極端值多半是運氣；樣本越多收縮越輕，結論自然越硬
    const winRate = (hit.filter(x => x.win).length + 2) / (hit.length + 4);
    if (winRate < 0.40) out.push({ label: cd.label, n: hit.length, winRate: Math.round(winRate * 100), fn: cd.fn, kind: 'bad' });
    else if (winRate >= 0.60) out.push({ label: cd.label, n: hit.length, winRate: Math.round(winRate * 100), fn: cd.fn, kind: 'good' });
  }
  return out;
}

// 今日符合進場條件的推薦交易（持有中頁與 Telegram 推送共用同一套標準）
// sectorStats 會掃全池算研判 — 逐檔評品質時每檔都重算會變 O(n²)，記憶化 60 秒
let _secStatsMemo = null, _secStatsAt = 0;
function sectorStatsCached() {
  if (_secStatsMemo && Date.now() - _secStatsAt < 60 * 1000) return _secStatsMemo;
  _secStatsMemo = sectorStats(); _secStatsAt = Date.now();
  return _secStatsMemo;
}

// ── 進場品質評分：多因子「匯流」才是好進場點 ──────────────────────────────
// 研判分數答的是「這檔強不強」，品質分數答的是「現在進場好不好」—
// 強勢股在乖離 8% 的位置進場，仍是爛進場。八個因子各自命名計分，
// 讓每一分都說得出來源，也讓推薦卡能解釋「為什麼是它」。
// ── 型態側寫：新鮮度／跳空頻率／族群內相對強弱 ─────────────────────────
// 三個實證上與勝率直接相關、但先前完全沒量化的變數：
//   fresh   — 突破後第幾天：突破 ≤5 日內跟進的續航力最好，拖過 10 日沒走的多半失敗
//   gapFreq — 近 120 日「開盤跳空 ≥3%」的比例：常跳空的股票停損會被跳過，真實虧損比計畫大
//   secRS   — 20 日報酬減族群平均：族群裡的領頭羊才是資金真正在買的
function setupProfile(s) {
  const bars = s?.ohlcv || [];
  const n = bars.length;
  const out = { fresh: null, gapFreq: null, secRS: null };
  if (n >= 25) {
    let brkIdx = null;
    for (let i = n - 1; i >= Math.max(21, n - 15); i--) {
      const hiPrev = Math.max(...bars.slice(i - 20, i).map(b => b.high));
      const hiPrev2 = Math.max(...bars.slice(i - 21, i - 1).map(b => b.high));
      if (bars[i].close > hiPrev && !(bars[i - 1].close > hiPrev2)) { brkIdx = i; break; }
    }
    out.fresh = brkIdx == null ? null : n - 1 - brkIdx;
  }
  if (n >= 30) {
    const sl = bars.slice(-121);
    let g = 0, c = 0;
    for (let i = 1; i < sl.length; i++) {
      const pc = sl[i - 1].close; if (!(pc > 0)) continue;
      c++; if (Math.abs(sl[i].open / pc - 1) >= 0.03) g++;
    }
    out.gapFreq = c ? +(g / c).toFixed(3) : null;
  }
  try {
    const c = bars.map(b => b.close);
    const r20 = c.length >= 21 ? (c[c.length - 1] - c[c.length - 21]) / c[c.length - 21] * 100 : null;
    const rot = sectorStatsCached().find(g => g.sector === (s.sector || '其他'))?.rotation;
    if (r20 != null && rot?.r20 != null) out.secRS = +(r20 - rot.r20).toFixed(2);
  } catch {}
  return out;
}

function entryQuality(s, m, p) {
  const a = s.analysis;
  const prof = setupProfile(s);
  const f = [];   // { k, pts, max, txt }
  const push = (k, pts, max, txt) => f.push({ k, pts: Math.max(0, Math.round(pts)), max, txt });

  // ① 進場位置（20）：離 EMA20 越近越好 — 拉回進場優於追突破後的乖離
  const ext = a.ema20 ? (a.price / a.ema20 - 1) * 100 : null;
  if (ext == null) push('位置', 8, 20, '無均線資料，位置中性');
  else if (ext <= 2) push('位置', 20, 20, `貼近 EMA20（乖離 ${ext.toFixed(1)}%）— 拉回進場位`);
  else if (ext <= 4) push('位置', 13, 20, `乖離 EMA20 ${ext.toFixed(1)}%，位置尚可`);
  else if (ext <= 6) push('位置', 6, 20, `乖離 EMA20 ${ext.toFixed(1)}%，稍有追高`);
  else push('位置', 0, 20, `乖離 EMA20 ${ext.toFixed(1)}% — 追高位，回檔空間大`);

  // ② 趨勢階段（15）：初升/主升段給分，末升段大砍 — 追末段是虧損主因
  const ph = a.trend?.phase, mat = a.trend?.maturity;
  if (ph === 'strong-up' || ph === 'up')
    push('趨勢階段', mat === 'early' ? 15 : mat === 'late' ? 4 : 11, 15,
      `${a.trend.phaseTxt}${mat === 'early' ? '（初段，空間大）' : mat === 'late' ? '（末段，追價風險高）' : ''}`);
  else push('趨勢階段', 0, 15, '趨勢未確立');

  // ③ 量能確認（10）
  const bt = a.brk?.type;
  if (bt === 'breakout-vol' || bt === 'accumulation') push('量能', 10, 10, a.brk.txt);
  else if (bt === 'breakout-novol' || bt === 'breakout-weak') push('量能', 4, 10, a.brk.txt);
  else if (bt === 'distribution' || bt === 'churn') push('量能', 0, 10, a.brk.txt);
  else push('量能', 5, 10, '量能中性');

  // ④ 相對大盤強弱（15）
  const mret = marketRet20();
  const closes = s.ohlcv.map(b => b.close);
  const r20 = closes.length >= 21 ? (a.price - closes[closes.length - 21]) / closes[closes.length - 21] * 100 : null;
  if (mret == null || r20 == null) push('相對強弱', 4, 10, '無大盤基準，中性');
  else {
    const gap = r20 - mret;
    if (gap >= 8) push('相對強弱', 10, 10, `20 日跑贏大盤 ${gap.toFixed(1)}pp（強勢股）`);
    else if (gap >= 4) push('相對強弱', 7, 10, `領先大盤 ${gap.toFixed(1)}pp`);
    else if (gap >= 0) push('相對強弱', 4, 10, '與大盤同步');
    else push('相對強弱', 0, 10, `落後大盤 ${Math.abs(gap).toFixed(1)}pp — 資金不在這`);
  }
  // ④b 族群內強弱（5）：同族群裡的領頭羊 — 資金進族群時先買龍頭，退潮時龍頭最後跌
  if (prof.secRS == null) push('族群內強弱', 2, 5, '族群樣本不足，中性');
  else if (prof.secRS >= 5) push('族群內強弱', 5, 5, `20 日跑贏族群 ${prof.secRS.toFixed(1)}pp（族群領頭羊）`);
  else if (prof.secRS >= 0) push('族群內強弱', 3, 5, `與族群同步（+${prof.secRS.toFixed(1)}pp）`);
  else if (prof.secRS >= -5) push('族群內強弱', 1, 5, `落後族群 ${Math.abs(prof.secRS).toFixed(1)}pp`);
  else push('族群內強弱', 0, 5, `族群內落後 ${Math.abs(prof.secRS).toFixed(1)}pp — 買的是族群裡最弱的`);
  // ④c 型態新鮮度（8）：突破 ≤5 日內續航力最好；拖過 10 日還沒走，多半是失敗中的突破
  if (prof.fresh == null) push('型態新鮮度', 4, 8, '近 15 日無 20 日高點突破（拉回型或盤整型進場）');
  else if (prof.fresh <= 2) push('型態新鮮度', 8, 8, `突破後第 ${prof.fresh} 天（剛突破，跟進續航力最好）`);
  else if (prof.fresh <= 5) push('型態新鮮度', 6, 8, `突破後第 ${prof.fresh} 天`);
  else if (prof.fresh <= 10) push('型態新鮮度', 3, 8, `突破後第 ${prof.fresh} 天 — 動能已消耗一半`);
  else push('型態新鮮度', 0, 8, `突破後已 ${prof.fresh} 天未走 — 失敗中的突破`);

  // ⑤ 族群輪動（10）：買加速中的族群，不買失寵的
  let rot = null;
  try { rot = sectorStatsCached().find(g => g.sector === (s.sector || '其他'))?.rotation ?? null; } catch {}
  if (rot?.state === 'in') push('族群輪動', 10, 10, `${s.sector}族群資金流入中（5日 ${rot.r5 >= 0 ? '+' : ''}${rot.r5}%）`);
  else if (rot?.state === 'out') push('族群輪動', 0, 10, `${s.sector}族群資金流出中 — 逆風`);
  else push('族群輪動', 5, 10, '族群動能中性');

  // ⑥ 籌碼（15）：法人連買＋大戶訊號
  let chip = 0; const chipTxt = [];
  const st = instStreak(s.id);
  if (st?.dir > 0 && st.days >= 3) { chip += 8; chipTxt.push(`法人連 ${st.days} 日買超`); }
  else if (st?.dir > 0 && st.days >= 2) { chip += 5; chipTxt.push(`法人連 ${st.days} 日買超`); }
  if (st?.dir > 0 && st.pctCap != null && st.pctCap >= 0.3) { chip += 3; chipTxt.push(`累計佔股本 ${st.pctCap.toFixed(2)}%`); }
  const trQ = instStreak(s.id, { who: 'i' });
  if (whaleFor(s.id)) { chip += 7; chipTxt.push('大戶訊號（已過陷阱檢查）'); }
  else if (trQ?.dir > 0 && trQ.days >= 3 && (trQ.pctCap != null ? trQ.pctCap >= 0.2 : trQ.total >= 3000)) { chip += 5; chipTxt.push(`投信連 ${trQ.days} 日買超${trQ.pctCap != null ? `（佔股本 ${trQ.pctCap.toFixed(2)}%）` : ''}`); }
  else if (capPct(s, s.investment) != null ? capPct(s, s.investment) >= 0.05 : s.investment > 500) { chip += 3; chipTxt.push('投信買超'); }
  // 慢變數籌碼：外資持股比率上升、千張大戶增持 —— 比單日買賣超更難造假
  if (s._fgnTrend?.delta > 0) { chip += 3; chipTxt.push(`外資持股比率 +${s._fgnTrend.delta}pp`); }
  if (s._tdccTrend?.dir > 0) { chip += 3; chipTxt.push('千張大戶增持'); }
  // 今日外資＋投信買超佔成交量：連買天數還沒累積出來時，至少看得到今天的買盤
  const lotsToday = (s.ohlcv?.[s.ohlcv.length - 1]?.volume || 0) / 1000;
  const netToday = (s.foreign ?? 0) + (s.investment ?? 0);
  if (!(st?.dir > 0 && st.days >= 2) && lotsToday > 0 && netToday / lotsToday >= 0.05) { chip += 3; chipTxt.push(`今日外資＋投信買超佔量 ${(netToday / lotsToday * 100).toFixed(0)}%`); }
  // 缺資料不等於沒籌碼：法人歷史還沒累積（剛安裝、新加入的成交熱門股、資料尚未公布）時給中性分，
  // 先前一律 0 分 → 這些股票幾乎不可能到 A 級（與基本面「無資料＝中性」的原則不一致）
  const instHistN = (instHistAll()[s.id] || []).length;
  if (chip === 0 && instHistN < 2 && !s._fgnTrend && !s._tdccTrend && netToday >= 0) push('籌碼', 5, 15, '法人歷史累積中（中性，不加不減）');
  else push('籌碼', Math.min(chip, 15), 15, chipTxt.join('＋') || '無明顯籌碼加持');

  // ⑨ 基本面（15）：營收趨勢／獲利品質／估值位階／財務體質 —— 推薦必須有基本面背書，不只看圖
  {
    let fp = 0; const ft = []; let any = false; let avail = 0;   // avail：有資料的項目的滿分合計
    const rev = s.rev, fin = s._fin;
    const pv = s._pePct || (s._fd?.pe > 0 ? peValuation(s.id, s._fd.pe) : null);
    if (rev?.yoy != null) {
      any = true; avail += 5;
      if (rev.yoy >= 20) { fp += 5; ft.push(`營收年增 +${rev.yoy.toFixed(0)}%（高成長）`); }
      else if (rev.yoy >= 0) { fp += 3; ft.push(`營收年增 +${rev.yoy.toFixed(0)}%`); }
      else if (rev.yoy > -10) { fp += 1; ft.push(`營收年減 ${Math.abs(rev.yoy).toFixed(0)}%`); }
      else ft.push(`營收年減 ${Math.abs(rev.yoy).toFixed(0)}%（衰退）`);
    }
    if (fin && (fin.netMargin != null || fin.roe != null)) {
      any = true; avail += 4;
      if (fin.netMargin != null && fin.netMargin < 0) ft.push(`本業虧損（淨利率 ${fin.netMargin.toFixed(1)}%）`);
      else if (fin.netMargin >= 8 || fin.roe >= 12) { fp += 4; ft.push(`獲利品質佳（淨利率 ${fin.netMargin?.toFixed(0) ?? '--'}%／ROE ${fin.roe?.toFixed(0) ?? '--'}%）`); }
      else { fp += 2; ft.push(`淨利率 ${fin.netMargin?.toFixed(0) ?? '--'}%`); }
    }
    if (pv && !pv.insufficient) {
      any = true; avail += 4;
      if (pv.zone === 'low') { fp += 4; ft.push(`本益比 ${pv.pe}x 在自身歷史低檔（第 ${pv.pct} 百分位，估值有保護）`); }
      else if (pv.zone === 'mid') { fp += 2; ft.push(`本益比 ${pv.pe}x 中檔`); }
      else ft.push(`本益比 ${pv.pe}x 在歷史高檔（第 ${pv.pct} 百分位，估值無保護）`);
    } else if (s._fd?.pe > 0) {
      any = true; avail += 3;
      if (s._fd.pe < 15) { fp += 3; ft.push(`本益比 ${s._fd.pe.toFixed(1)}x 偏低`); }
      else if (s._fd.pe < 25) { fp += 2; ft.push(`本益比 ${s._fd.pe.toFixed(1)}x`); }
      else ft.push(`本益比 ${s._fd.pe.toFixed(1)}x 偏高`);
    }
    const ftQ = s._finTrend;
    if (ftQ && !ftQ.pending) {
      any = true; avail += 3;
      if (ftQ.turnaround || (ftQ.epsYoY != null && ftQ.epsYoY >= 20)) { fp += 3; ft.push(ftQ.turnaround ? 'EPS 轉虧為盈' : `EPS 年增 ${ftQ.epsYoY}%`); }
      else if (ftQ.turnLoss || (ftQ.epsYoY != null && ftQ.epsYoY <= -30)) ft.push(ftQ.turnLoss ? 'EPS 轉盈為虧' : `EPS 年減 ${Math.abs(ftQ.epsYoY)}%`);
    }
    if (fin?.debtRatio != null) {
      any = true; avail += 2;
      if (fin.debtRatio < 50) { fp += 2; ft.push(`負債比 ${fin.debtRatio.toFixed(0)}%`); }
      else if (fin.debtRatio >= 70) ft.push(`負債比 ${fin.debtRatio.toFixed(0)}% 偏高`);
      else fp += 1;
    }
    if (!any) push('基本面', 6, 15, '無基本面資料（中性，不加不減）');
    else push('基本面', Math.min(15, Math.round(fp / Math.max(avail, 1) * 15)), 15, ft.join('、'));
  }

  // ⑦ 訊號一致性（10）
  push('一致性', m.agr >= 0.7 ? 10 : m.agr >= 0.55 ? 7 : m.agr >= 0.4 ? 4 : 0, 10,
    `證據一致性 ${(m.agr * 100).toFixed(0)}%`);

  // ⑧ 風報比（5）：續抱型（上方無壓力）是優勢不是缺陷，給 4 分
  push('風報比', p.holdOn ? 4 : p.rr >= 2 ? 5 : p.rr >= 1.5 ? 3 : 0, 5,
    p.holdOn ? '上方無壓力，續抱型（不受固定目標限制）' : p.rr ? `1:${p.rr.toFixed(1)}` : '風報比不明');

  // 因子權重校正：實績顯示某因子在贏單/輸單之間沒有區分力 → 降權（×0.7）；區分力強 → 微升（×1.15）
  const fAdj = (() => { try { return factorWeightAdj(outlookData.regime?.kind); } catch { return {}; } })();
  for (const x of f) { const m2 = fAdj[x.k]; if (m2 && m2 !== 1) { x.pts = Math.round(x.pts * m2); x.max = Math.round(x.max * m2); x.adj = m2; } }
  const maxSum = f.reduce((x, y) => x + y.max, 0) || 100;
  const score = Math.round(f.reduce((x, y) => x + y.pts, 0) / maxSum * 100);   // 正規化回 100 分制
  const grade = score >= 75 ? 'A' : score >= 60 ? 'B' : 'C';
  return { score, grade, factors: f, prof,
           top: [...f].sort((x, y) => (y.pts / y.max) - (x.pts / x.max)).slice(0, 3),
           weak: f.filter(x => x.pts === 0).map(x => x.txt) };
}

// 大盤逆風濾網狀態（供 UI 誠實說明為何今天沒訊號）
let _entryFunnel = null;   // 最近一次進場篩選的漏斗統計
let _lastPicks = null;     // 最近一次 A 級名單（盤中「進入掛買區」即時提醒用，避免每 15 秒重算整個管線）
const FUNNEL_LABELS = { stale: '資料過期', headwind: '大盤逆風', dir: '研判強度不足', plan: '無進場計畫', extended: '已追高',
  heat: '組合風險已滿', rr: '風報比不足', illiquid: '流動性不足', weekly: '週線逆勢', fresh: '結構未站穩', event: '事件視窗', excluded: '排除條件', range: '盤整盤位置', learned: '學習門檻', pricedIn: '利多已反映', trap: '主力誘多', quality: '品質 C 級',
  pillars: '三支柱缺二', fundbad: '基本面衰退', sectorCap: '族群上限', exposure: '族群曝險已滿', lab: '實驗室改法', noedge: '無經驗證優勢', strategy: '策略型態不符', breaker: '回撤斷路器' };
function funnelHTML() {
  const F = _entryFunnel; if (!F) return '';
  const steps = Object.keys(FUNNEL_LABELS).filter(k => F[k]).map(k => `${FUNNEL_LABELS[k]} −${F[k]}`);
  return `<div style="font-size:0.7rem;color:var(--text3);margin-bottom:8px;line-height:1.7">🔻 篩選漏斗：候選 ${F.total} 檔${steps.length ? ' → ' + steps.join(' → ') : ''} → <strong style="color:var(--bull)">A 級 ${F.finalA ?? 0}</strong>／觀察 B 級 ${F.watchB ?? 0}${F.strict ? '<span style="margin-left:6px;color:var(--yellow)">嚴格模式：大盤偏空／盤性轉換 → A 級需 ≥80、風報比 ≥2.0</span>' : ''}${F.cooldown ? `<span style="margin-left:6px;color:var(--yellow)">${F.cooldown}</span>` : ''}<span style="margin-left:6px">（看得出訊號少是嚴格還是壞了）</span></div>`;
}

// ── 與既有持倉的相關性：不同族群也可能是同一注 ─────────────────────────
function dailyRets(s, n = 60) {
  const c = s?.ohlcv?.map(b => b.close);
  if (!c || c.length < n + 1) return null;
  const r = [];
  for (let i = c.length - n; i < c.length; i++) if (c[i - 1] > 0) r.push((c[i] - c[i - 1]) / c[i - 1]);
  return r.length >= n - 5 ? r : null;
}
function pearson(a, b) {
  const n = Math.min(a.length, b.length); if (n < 20) return null;
  const A = a.slice(-n), B = b.slice(-n);
  const ma = A.reduce((x, y) => x + y, 0) / n, mb = B.reduce((x, y) => x + y, 0) / n;
  let cov = 0, va = 0, vb = 0;
  for (let k = 0; k < n; k++) { const da = A[k] - ma, db = B[k] - mb; cov += da * db; va += da * da; vb += db * db; }
  const den = Math.sqrt(va * vb);
  return den > 0 ? cov / den : null;
}
function corrWithHoldings(s, threshold = 0.7) {
  const out = [];
  const ra = dailyRets(s); if (!ra) return out;
  try {
    for (const h of getHoldings()) {
      if (h.id === s.id || h.kind === 'day') continue;
      const rb = dailyRets(allStocks.find(x => x.id === h.id));
      if (!rb) continue;
      const c = pearson(ra, rb);
      if (c != null && c >= threshold) out.push({ id: h.id, name: h.name, c: +c.toFixed(2) });
    }
  } catch {}
  return out.sort((x, y) => y.c - x.c);
}

// 個股 Beta（近 60 日對加權指數）：供部位縮放；無大盤序列時回 null
function stockBeta(s) {
  const tw = _twiiSeries; if (!tw?.length || !s?.ohlcv?.length) return null;
  const idx = new Map(tw.map(b => [b.time, b.close]));
  const pairs = [];
  const o = s.ohlcv;
  for (let i = 1; i < o.length; i++) { const m0 = idx.get(o[i - 1].time), m1 = idx.get(o[i].time); if (m0 && m1 && o[i - 1].close > 0) pairs.push([o[i].close / o[i - 1].close - 1, m1 / m0 - 1]); }
  const p = pairs.slice(-60); if (p.length < 20) return null;
  const sm = p.reduce((a, x) => a + x[0], 0) / p.length, mm = p.reduce((a, x) => a + x[1], 0) / p.length;
  let cov = 0, vm = 0; for (const [a0, b0] of p) { cov += (a0 - sm) * (b0 - mm); vm += (b0 - mm) ** 2; }
  return vm > 0 ? +(cov / vm).toFixed(2) : null;
}

// ── 系統冷卻（回撤斷路器）：連虧或滾動期望值轉負 → 部位減半 ─────────────
// 專業風控的常識：系統失靈時先把注碼縮小，不是換系統。連虧 3 筆或最近 20 筆淨 R 為負即啟動；
// 出現一筆贏單且滾動期望值回正就自動解除 —— 不需要人為判斷「現在好了沒」。
function systemCooldown() {
  const done = getAiSignals().filter(t => ['win', 'loss'].includes(t.status) && t.retPct != null && t.entry > 0 && t.stop != null && t.entry > t.stop);
  if (done.length < 5) return { on: false, factor: 1, txt: null, streak: 0, sumR: null, n: done.length };
  const last = done.slice(-20);
  const rs = last.map(t => (t.netPct ?? t.retPct) / ((t.entry - t.stop) / t.entry * 100));
  const sumR = +rs.reduce((a, b) => a + b, 0).toFixed(2);
  let streak = 0; for (let i = rs.length - 1; i >= 0 && rs[i] <= 0; i--) streak++;
  const why = [];
  if (streak >= 3) why.push(`最近連虧 ${streak} 筆`);
  if (last.length >= 10 && sumR < 0) why.push(`最近 ${last.length} 筆淨 ${sumR}R`);
  if (!why.length) return { on: false, factor: 1, txt: null, streak, sumR, n: last.length };
  return { on: true, factor: 0.5, streak, sumR, n: last.length,
           txt: `🧊 系統冷卻：${why.join('、')} — 新倉部位一律減半，直到出現贏單且滾動期望值回正` };
}

// ── 系統錯誤記錄：看得見的健康狀態（頁面不再默默壞掉） ────────────────────
function sysErrors() {
  let log = []; try { log = JSON.parse(localStorage.getItem('sys-errors') || '[]'); } catch {}
  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
  return log.filter(e => new Date(e.t).getTime() >= cutoff);
}
function logSysError(msg) {
  try {
    const log = sysErrors();
    log.push({ t: new Date().toISOString(), m: String(msg).slice(0, 160) });
    localStorage.setItem('sys-errors', JSON.stringify(log.slice(-20)));
  } catch {}
}
try { window.addEventListener('error', e => logSysError(e?.message || 'error')); window.addEventListener('unhandledrejection', e => logSysError(e?.reason?.message || e?.reason || 'unhandled rejection')); } catch {}

// ── 回撤斷路器：系統自己的權益曲線回撤 ≥6R → 停發新訊號，直到條件恢復 ─────
// 冷卻是「減半」，斷路器是「停手」。連續回撤代表系統與市況脫節，繼續出手只是把回撤做深。
// 恢復條件：觸發後 ≥10 個交易日，且最近 3 筆結算淨 R 合計 ≥0（市況與系統重新對上）；或使用者手動重置。
const DD_BREAKER_R = 6;
function ddBreakerState() { try { return JSON.parse(localStorage.getItem('dd-breaker') || '{}'); } catch { return {}; } }
function drawdownBreaker() {
  const st = ddBreakerState();
  const done = getAiSignals().filter(t => ['win', 'loss'].includes(t.status) && t.retPct != null && t.entry > 0 && t.stop != null && t.entry > t.stop);
  const rs = done.slice(-30).map(t => (t.netPct ?? t.retPct) / ((t.entry - t.stop) / t.entry * 100));
  let eq = 0, peak = 0, dd = 0;
  for (const r of rs) { eq += r; peak = Math.max(peak, eq); dd = Math.min(dd, eq - peak); }
  dd = +dd.toFixed(2);
  const today = twClock().date;
  if (st.on) {
    const days = tradingDaysBetween(st.at, today);
    const last3 = rs.slice(-3).reduce((a, b) => a + b, 0);
    const recovered = days >= 10 && rs.length >= 3 && last3 >= 0 && done.length > (st.settledAt ?? 0);
    if (recovered) { const n = { on: false, releasedAt: today, lastDD: dd }; learnLog('breaker', `回撤斷路器解除：觸發後 ${days} 個交易日、最近 3 筆淨 ${last3.toFixed(1)}R`); try { localStorage.setItem('dd-breaker', JSON.stringify(n)); } catch {} return { on: false, dd, txt: `斷路器已於 ${today} 自動解除（觸發後 ${days} 個交易日、最近 3 筆淨 ${last3.toFixed(1)}R）`, state: n }; }
    return { on: true, dd, days, txt: `⛔ 回撤斷路器：${st.at} 觸發（權益曲線回撤 ${st.dd}R）— 停發新訊號；恢復需 ≥10 個交易日（已 ${days}）且最近 3 筆淨 R ≥0（現 ${last3.toFixed(1)}R）`, state: st };
  }
  if (rs.length >= 10 && dd <= -DD_BREAKER_R) {
    const n = { on: true, at: today, dd, settledAt: done.length };
    learnLog('breaker', `回撤斷路器觸發：最近 ${rs.length} 筆權益回撤 ${dd}R`);
    try { localStorage.setItem('dd-breaker', JSON.stringify(n)); } catch {}
    return { on: true, dd, days: 0, txt: `⛔ 回撤斷路器：今日觸發（最近 ${rs.length} 筆權益曲線回撤 ${dd}R ≥ ${DD_BREAKER_R}R）— 停發新訊號，直到 ≥10 個交易日後且最近 3 筆淨 R ≥0`, state: n };
  }
  return { on: false, dd, txt: rs.length >= 10 ? `權益曲線回撤 ${dd}R（門檻 −${DD_BREAKER_R}R）` : `樣本累積中（${rs.length}/10）`, state: st };
}
function ddBreakerReset() { localStorage.setItem('dd-breaker', JSON.stringify({ on: false, resetAt: twClock().date })); showToast('已手動重置回撤斷路器', 'info'); try { renderLearningOverview(); renderEntrySignals(); } catch {} }

// 既有曝險：持倉＋追蹤中／待成交的系統訊號，按族群計數（推薦時的族群上限要把它們算進去）
function sectorExposureCounts() {
  const secCnt = {}, exposed = new Set();
  try {
    for (const h of getHoldings()) exposed.add(h.id);
    for (const t of getAiSignals()) if (t.status === 'open' || t.status === 'pending') exposed.add(t.id);
    const lst = getStockList();
    for (const id of exposed) {
      const sec = lst.find(x => x.id === id)?.sector || allStocks.find(x => x.id === id)?.sector;
      if (sec) secCnt[sec] = (secCnt[sec] || 0) + 1;
    }
  } catch {}
  return { secCnt, exposed };
}

// 結構站穩：近 5 日至少 3 日收在 EMA20 之上、且 EMA20 ≥ EMA50。
// 一根長紅碰到均線就推，是「訊號今天有、明天沒」的主因 —— 要的是站穩，不是碰到。
function structureSettled(s) {
  const a = s?.analysis; if (!a) return { ok: false, above: 0, txt: '無分析資料' };
  const cl5 = (s.ohlcv || []).slice(-5).map(b => b.close);
  const above = a.ema20 ? cl5.filter(c => c > a.ema20).length : cl5.length;
  const maOk = !(a.ema20 && a.ema50 && a.ema20 < a.ema50);
  const ok = above >= 3 && maOk;
  return { ok, above, maOk, txt: ok ? `近 5 日 ${above} 日收在 EMA20 之上、EMA20 在 EMA50 之上` : !maOk ? 'EMA20 仍在 EMA50 之下，中期結構未翻多' : `近 5 日僅 ${above} 日收在 EMA20 之上，尚未站穩` };
}

function marketHeadwind(threshold = -15) {
  const norm = Math.round(outlookData.norm ?? 0);
  return norm <= threshold ? { norm, threshold } : null;
}

// 進場品質因子的「看錯學習」：各因子在贏單 vs 輸單的平均得分比（pts/max）差距＝區分力
function factorAccuracy(regimeKind = null) {
  let done = getAiSignals().filter(t => ['win', 'loss'].includes(t.status) && t.ctx?.qf);
  // 盤性分組：同一個因子在趨勢盤與盤整盤的區分力差很多（例如「量能」在盤整盤幾乎無效）。
  // 該盤性樣本 ≥20 才用分組，否則退回全體 —— 不為了分組而用小樣本下結論
  if (regimeKind) { const sub = done.filter(t => t.ctx.regime === regimeKind); if (sub.length >= 20) done = sub; }
  done = done.slice(-60);
  const out = {};
  if (done.length < 20) return out;
  const wins = done.filter(t => t.status === 'win'), losses = done.filter(t => t.status === 'loss');
  if (wins.length < 5 || losses.length < 5) return out;
  const keys = new Set(); for (const t of done) for (const k of Object.keys(t.ctx.qf)) keys.add(k);
  for (const k of keys) {
    const mw = wins.reduce((a, t) => a + (t.ctx.qf[k] ?? 0), 0) / wins.length;
    const ml = losses.reduce((a, t) => a + (t.ctx.qf[k] ?? 0), 0) / losses.length;
    out[k] = { n: done.length, disc: +(mw - ml).toFixed(3) };
  }
  return out;
}
function factorWeightAdj(regimeKind = null) {
  const acc = factorAccuracy(regimeKind);
  const adj = {};
  for (const [k, a] of Object.entries(acc)) adj[k] = Math.abs(a.disc) < 0.05 ? 0.7 : a.disc > 0.2 ? 1.15 : 1;
  return adj;
}

// ── A 級門檻自我校準 ─────────────────────────────────────────────────────
// 75 分是設計值，不是實證值。用已結算訊號回答：剛過門檻（75~80）的單到底贏不贏？
// 若該區間 ≥10 筆且勝率 <45%、而 ≥80 分的單勝率高出 ≥15pp → 門檻上調 5 分（最高 85）。
// 反向：門檻上調後若 75~80 區間的樣本消失（本來就不會再發），校準自然維持；不做自動下調，
// 因為「放寬標準」永遠不該由演算法自己決定。
function qualityCutAdj() {
  const done = getAiSignals().filter(t => ['win', 'loss'].includes(t.status) && t.ctx?.qScore != null).slice(-80);
  const lo = done.filter(t => t.ctx.qScore >= 75 && t.ctx.qScore < 80);
  const hi = done.filter(t => t.ctx.qScore >= 80);
  const wr = arr => arr.length ? arr.filter(t => t.status === 'win').length / arr.length : null;
  const loW = wr(lo), hiW = wr(hi);
  if (lo.length >= 10 && hi.length >= 10 && loW < 0.45 && hiW - loW >= 0.15)
    return { adj: 5, txt: `A 級門檻上調至 80：75~80 分勝率僅 ${(loW * 100).toFixed(0)}%（n=${lo.length}），≥80 分為 ${(hiW * 100).toFixed(0)}%（n=${hi.length}）`, loN: lo.length, hiN: hi.length, loW, hiW };
  return { adj: 0, txt: done.length < 20 ? `樣本累積中（${done.length}/20）` : `維持 75：75~80 分勝率 ${loW != null ? (loW * 100).toFixed(0) + '%' : '--'}（n=${lo.length}）、≥80 分 ${hiW != null ? (hiW * 100).toFixed(0) + '%' : '--'}（n=${hi.length}）`, loN: lo.length, hiN: hi.length, loW, hiW };
}

// ── 進場環境（一次算好，全池共用）────────────────────────────────────────
function entryEnv() {
  const AF = (() => { try { return aiLearnedFilters(); } catch { return { headwind: -15, maxExt: 5, minAgr: 0.4, learned: [] }; } })();
  const mktNow = Math.round(outlookData.norm ?? 0);
  // 嚴格模式：大盤研判偏空或盤性轉換中 —— 出手標準隨環境升高（A 級 ≥80、風報比 ≥2.0），
  // 而不是同一把尺量所有天氣。有優勢的環境多做、沒優勢的環境少做，是勝率的來源之一。
  const strict = mktNow < 0 || outlookData.regime?.kind === 'transition';
  let heat = null; try { heat = portfolioHeat(); } catch {}
  let cooldown = null; try { cooldown = systemCooldown(); } catch {}
  let cutAdj = 0; try { cutAdj = qualityCutAdj().adj; const prevAdj = +(localStorage.getItem('cut-adj-last') || 0); if (prevAdj !== cutAdj) { localStorage.setItem('cut-adj-last', String(cutAdj)); if (prevAdj || cutAdj) learnLog('cut', cutAdj ? `A 級門檻上調 +${cutAdj}（75~80 分區間實績偏弱）` : 'A 級門檻校準解除（樣本變動）'); } } catch {}
  const vm = volumeModeParams();
  let adopt = {}; try { adopt = swingLabAdopted(); } catch {}
  let strategy = null; try { strategy = currentSwingStrategy(); } catch { strategy = { k: 'breakout', name: '突破追蹤', noEdge: false }; }
  let breaker = null; try { breaker = drawdownBreaker(); } catch { breaker = { on: false }; }
  return { AF, hw: marketHeadwind(AF.headwind), perfRules: signalPerfStats(), mktNow, mret: marketRet20(),
           strict, aCut: Math.max(65, Math.min(85, (strict ? 80 : 75) + cutAdj + vm.aCutAdj)), cutAdj, rrMin: Math.max(1.2, (strict ? 2 : 1.5) + vm.rrAdj), vm, heat, heatOver: !!heat?.over, cooldown, adopt,
           strategy, noEdge: !!strategy?.noEdge, breaker };
}

// ── 單檔進場評估：每道門檻都留下 ✓/✗ 與說明 ─────────────────────────────
// 回傳 { die, checks, pick }。個股頁用 checks 回答「為什麼這檔沒被推薦」——
// 推薦系統最不該有的就是黑箱：沒推的理由要和推的理由一樣清楚。
function evalEntry(s, env) {
  const { AF, hw, perfRules, mktNow, mret, strict, aCut, rrMin } = env;
  const checks = [];
  const ok = (k, txt) => { checks.push({ k, ok: true, txt }); };
  const fail = (k, txt) => { checks.push({ k, ok: false, txt }); return { die: k, checks, pick: null }; };
  const a = s.analysis;
  if (s._staleDays >= STALE_LIMIT) return fail('stale', `資料已 ${s._staleDays} 日未更新`);
  ok('stale', '資料為最新');
  // 組合風險總量已達上限 → 所有新倉暫緩（先前只警告，現在是門檻：額度用完就是用完）
  if (env.heatOver) return fail('heat', `組合風險 ${env.heat.heat}% 已達上限 ${env.heat.cap}% — 先把獲利中持倉的停損上移，額度騰出後再開新倉`);
  ok('heat', env.heat?.heat != null ? `組合風險 ${env.heat.heat}%／上限 ${env.heat.cap}%` : '組合風險未滿');
  // 回撤斷路器：系統自己的權益曲線回撤過深 → 停手，不是減半
  if (env.breaker?.on) return fail('breaker', env.breaker.txt);
  ok('breaker', env.breaker?.txt || '回撤斷路器未觸發');
  // 優勢閘門：四種策略在目前盤性的驗證段都沒有正期望值 → 不是門檻問題，是沒有優勢；沒優勢就不出手
  if (env.noEdge) return fail('noedge', `目前盤性（${KIND_NAME[env.strategy?.kind] || '不明'}）下，策略庫四種策略在驗證段皆無正期望值 — 停發新訊號，直到盤性改變或實驗更新`);
  ok('noedge', env.strategy?.k ? `採用「${env.strategy.name}」${env.strategy.stats ? `（驗證段 ${env.strategy.stats.avgR > 0 ? '+' : ''}${env.strategy.stats.avgR}R）` : ''}` : '尚未執行策略實驗，預設突破追蹤');
  const mode = env.strategy?.k || 'breakout';
  // 硬濾網①：大盤逆風暫停新多單；唯一例外：20 日跑贏大盤 ≥10pp 的極強勢股（資金避風港）
  const closes = s.ohlcv?.map(b => b.close);
  const r20 = closes?.length >= 21 ? (a.price - closes[closes.length - 21]) / closes[closes.length - 21] * 100 : null;
  if (hw) {
    if (mret == null || r20 == null || r20 - mret < 10) return fail('headwind', `大盤逆風（研判 ${hw.norm} ≤ ${hw.threshold}）且 20 日未跑贏大盤 10pp`);
    ok('headwind', `大盤逆風，但 20 日跑贏大盤 ${(r20 - mret).toFixed(1)}pp（資金避風港例外）`);
  } else ok('headwind', `大盤無逆風（研判 ${mktNow}${strict ? '，嚴格模式' : ''}）`);
  const m = buildManagerAnalysis(s);
  const dirMin = mode === 'meanrev' ? 0.5 : 3;   // 均值回歸買的是「趨勢中的短線超賣」，研判當下本來就不會很強
  if (!m || m.dir < dirMin) return fail('dir', `研判強度 ${m ? m.dir.toFixed(1) : '--'} 未達 ${dirMin}（${m?.stance || '無研判'}）`);
  ok('dir', `研判「${m.stance}」強度 ${m.dir.toFixed(1)}`);
  // 策略路由：不同策略的進場條件不同 —— 突破追蹤看動能、拉回買看位置、均值回歸看超賣止穩、動能續抱看突破
  {
    const ext0 = a.ema20 ? (a.price / a.ema20 - 1) * 100 : 0;
    const lo20 = s.ohlcv?.length >= 21 ? Math.min(...s.ohlcv.slice(-21, -1).map(b => b.low)) : null;
    const last = s.ohlcv?.[s.ohlcv.length - 1];
    if (mode === 'pullback' && !(a.rsi != null && a.rsi >= 45 && a.rsi <= 60 && ext0 <= 3)) return fail('strategy', `拉回買：需 RSI 45~60 且乖離 EMA20 ≤3%（現 RSI ${a.rsi?.toFixed(0) ?? '--'}、乖離 ${ext0.toFixed(1)}%）`);
    const prevBar = s.ohlcv?.[s.ohlcv.length - 2];
    if (mode === 'meanrev' && !(a.rsi != null && a.rsi < 42 && a.ema50 && a.price > a.ema50 && lo20 != null && a.price <= lo20 * 1.04 && last && last.close > last.open && prevBar && last.close > prevBar.high))
      return fail('strategy', `均值回歸：需 RSI<42、價在 EMA50 上、貼近 20 日低點（≤4%）、當日收紅且收復前一根高點（賣壓減弱≠買盤推升）（現 RSI ${a.rsi?.toFixed(0) ?? '--'}）`);
    if (mode === 'trail' && !(setupProfile(s).fresh != null && setupProfile(s).fresh <= 5)) return fail('strategy', '動能續抱：需在突破 20 日高點後 5 天內');
    // 調參採用：RSI 上限／ADX 下限成為硬門檻（參數來自訓練段找到、驗證段通過的組合）
    const TP = env.strategy?.tuned || null;
    if (TP?.rsiMax != null && a.rsi != null && a.rsi >= TP.rsiMax) return fail('strategy', `調參門檻：RSI ${a.rsi.toFixed(0)} ≥ ${TP.rsiMax}`);
    if (TP?.adxMin != null && !(a.adx >= TP.adxMin)) return fail('strategy', `調參門檻：ADX ${a.adx?.toFixed(0) ?? '--'} < ${TP.adxMin}`);
    ok('strategy', `符合「${SWING_STRATEGIES.find(x => x.k === mode)?.name || mode}」進場型態${TP ? '（含調參門檻）' : ''}`);
  }
  const p = buildEntryPlan(s, m, { mode, tuned: env.strategy?.tuned || null });
  if (!p?.ok) return fail('plan', p?.why || '無進場計畫');
  ok('plan', `進場區 ${p.lo}~${p.hi}、停損 ${p.stop}`);
  if (a.price > p.hi * 1.02) return fail('extended', `現價 ${a.price.toFixed(2)} 高於進場區上緣 ${p.hi} 逾 2% — 不追`);
  ok('extended', '現價仍在可掛單範圍');
  // 硬濾網②：風報比不足不推（1:1.2 的單要 55% 勝率才打平）；嚴格模式要 2.0
  if (!p.holdOn && p.rr != null && p.rr < rrMin) return fail('rr', `風報比 1:${p.rr.toFixed(1)} < ${rrMin}${strict ? '（嚴格模式）' : ''}`);
  ok('rr', p.holdOn ? '上方無壓力（續抱型，不受固定目標限制）' : `風報比 1:${p.rr?.toFixed(1) ?? '--'}`);
  // 硬濾網④：流動性
  if (p.liq?.ok === false || (AF.minTurnover && p.liq?.avgTurnover != null && p.liq.avgTurnover < AF.minTurnover))
    return fail('illiquid', `${p.liq.txt}${AF.minTurnover ? `（學習後門檻 ${(AF.minTurnover / 1e8).toFixed(0)} 億）` : ''}`);
  ok('illiquid', p.liq?.txt || '流動性資料不足（未擋）');
  // 硬濾網⑤：週線級別
  if (p.wk?.dir < 0 || (AF.needWeeklyUp && !(p.wk?.dir > 0))) return fail('weekly', `${p.wk?.txt}${AF.needWeeklyUp && !(p.wk?.dir < 0) ? '（學習後要求週線偏多）' : ''}`);
  ok('weekly', p.wk?.txt || '週線資料不足');
  // 硬濾網⑥：結構站穩
  const ss = structureSettled(s);
  if (mode !== 'meanrev' && !ss.ok) return fail('fresh', ss.txt);
  ok('fresh', mode === 'meanrev' ? '均值回歸不要求站穩 EMA20（買的是回到 EMA20 的過程）' : ss.txt);
  // 硬濾網⑦（學習後啟用）：事件視窗
  if (AF.noEventWindow && p.evt?.length) return fail('event', `${p.evt.map(e => e.txt.split(' —')[0]).join('；')}（學習後：事件 5 天內不進場）`);
  ok('event', p.evt?.length ? `${p.evt.map(e => e.txt.split(' —')[0]).join('；')}（扣分處理）` : '5 天內無除息／財報／營收事件');
  const d = scoreStockDimensions(s, mret ?? 0);
  if (!d || d.excluded) return fail('excluded', typeof d?.excluded === 'string' ? d.excluded : '命中排除條件');
  ok('excluded', '未命中排除條件');
  // 實績回饋（雙向）：命中「實證低勝率」情境每項 −6、「實證高勝率」情境每項 +4。
  // 先前加在五維度 d.total 上 —— 那個數字早已不是門檻，等於學到的東西沒改變任何選股。現在直接進品質分。
  const perfHits = [];
  if (perfRules.length) {
    const ctxNow = {
      rsi: a.rsi != null ? +a.rsi : null, pctile: a.pctile?.zone ?? null,
      agr: +m.agr.toFixed(2), mktNorm: mktNow, adx: a.adx != null ? +a.adx : null,
      ext20: a.ema20 ? +((a.price / a.ema20 - 1) * 100).toFixed(1) : null,
      trend: a.trend?.phase ?? null, maturity: a.trend?.maturity ?? null,
    };
    for (const r of perfRules) {
      let hit = false;
      try { hit = r.fn(ctxNow); } catch {}
      if (!hit) continue;
      perfHits.push(r);
      if (r.kind === 'bad') d.reasons.push(`實績回饋：「${r.label}」歷史勝率僅 ${r.winRate}%（n=${r.n}）→ 品質扣 6`);
      else d.reasons.push(`實績回饋：「${r.label}」歷史勝率 ${r.winRate}%（n=${r.n}）→ 品質加 4`);
    }
  }
  // 盤性適配：盤整盤裡的突破多為假，只接受貼近 EMA20 的拉回位且排除無量突破
  const ext = a.ema20 ? (a.price / a.ema20 - 1) * 100 : 0;
  if (outlookData.regime?.kind === 'range') {
    if (ext > 3) return fail('range', `盤整盤中乖離 EMA20 ${ext.toFixed(1)}% > 3%（盤整盤只買拉回位）`);
    if (a.brk?.type === 'breakout-novol' || a.brk?.type === 'breakout-weak') return fail('range', '盤整盤中的無量／弱勢突破多為假突破');
    ok('range', '盤整盤：位於拉回位且非無量突破');
  } else ok('range', `盤性${outlookData.regime?.kind === 'trend' ? '趨勢' : outlookData.regime?.kind === 'transition' ? '轉換中' : '不明'}，不套用盤整盤限制`);
  // 波段止損學習的成果：反覆失敗的情境在這裡被自動擋掉
  if (AF.noLate && a.trend?.maturity === 'late') return fail('learned', '學習門檻：末升段不進場');
  if (AF.noHighPctile && a.pctile?.zone === 'high') return fail('learned', '學習門檻：長期高位階不進場');
  if (ext > AF.maxExt) return fail('learned', `乖離 EMA20 ${ext.toFixed(1)}% > ${AF.maxExt}%`);
  if (m.agr < AF.minAgr) return fail('learned', `證據一致性 ${(m.agr * 100).toFixed(0)}% < ${AF.minAgr * 100}%`);
  if (AF.needVolConfirm && !['breakout-vol', 'accumulation'].includes(a.brk?.type)) return fail('learned', '學習門檻：需帶量突破或吸籌確認');
  if (AF.minRevYoy != null && s.rev?.yoy != null && s.rev.yoy < AF.minRevYoy) return fail('learned', `學習門檻：月營收年增 ${s.rev.yoy.toFixed(1)}% < ${AF.minRevYoy}%`);
  if (AF.noSectorOut) { let out = false; try { out = sectorStatsCached().find(g => g.sector === s.sector)?.rotation?.state === 'out'; } catch {} if (out) return fail('learned', '學習門檻：族群資金流出中不進場'); }
  if (AF.maxFresh != null) { const fr = setupProfile(s).fresh; if (fr != null && fr > AF.maxFresh) return fail('learned', `學習門檻：突破後已 ${fr} 天，超過 ${AF.maxFresh} 天不追`); }
  // 實驗室採用的改法：真實日 K 驗證有效後由使用者採用，成為硬門檻
  const AD = env.adopt || {};
  if (Object.keys(AD).length) {
    const prof = setupProfile(s);
    if (AD.pullbackRSI && !(a.rsi != null && a.rsi >= 45 && a.rsi <= 60 && ext <= 3)) return fail('lab', `實驗室改法：拉回進場需 RSI 45~60 且乖離 ≤3%（現 RSI ${a.rsi?.toFixed(0) ?? '--'}、乖離 ${ext.toFixed(1)}%）`);
    if (AD.fresh5 && !(prof.fresh != null && prof.fresh <= 5)) return fail('lab', `實驗室改法：只追突破後 ≤5 天（${prof.fresh == null ? '近 15 日無突破' : `已 ${prof.fresh} 天`}）`);
    if (AD.gap8 && prof.gapFreq != null && prof.gapFreq >= 0.08) return fail('lab', `實驗室改法：跳空頻率 ${(prof.gapFreq * 100).toFixed(0)}% ≥8% 不進場`);
    if (AD.rsMarket && mret != null && r20 != null && r20 < mret) return fail('lab', `實驗室改法：20 日報酬落後大盤 ${(mret - r20).toFixed(1)}pp 不進場`);
    if (AD.adx25 && !(a.adx >= 25)) return fail('lab', `實驗室改法：ADX ${a.adx?.toFixed(0) ?? '--'} < 25`);
    if (AD.weekly && !(p.wk?.dir > 0)) return fail('lab', `實驗室改法：週線需偏多（${p.wk?.txt || '—'}）`);
  }
  ok('lab', Object.keys(AD).length ? `通過 ${Object.keys(AD).length} 項實驗室採用改法` : '未採用實驗室改法');
  ok('learned', `乖離 ${ext.toFixed(1)}%、一致性 ${(m.agr * 100).toFixed(0)}%${AF.learned.length ? `，通過 ${AF.learned.length} 條學習門檻` : ''}`);
  // 利多已反映：追在人人都知道之後，沒有救
  if (p.cat?.pricedIn) return fail('pricedIn', p.cat.pricedInTxt || '利多已反映');
  ok('pricedIn', '利多尚未完全反映');
  // 主力誘多：識別不了時，少追高、慢一步
  if (p.trap?.verdict === 'trap') return fail('trap', p.trap.txt.split(' —')[0]);
  ok('trap', p.trap?.verdict === 'caution' ? '誘多警訊（扣分處理）' : p.trap?.verdict === 'washout' ? '較像洗盤而非出貨' : '無誘多跡象');
  // 基本面硬門檻：營收明顯衰退且（本業虧損或估值在自身歷史高檔）—— 技術面再漂亮也只是反彈，不列推薦
  {
    const yoy = s.rev?.yoy, nm = s._fin?.netMargin, pz = s._pePct?.zone;
    if (yoy != null && yoy <= -20 && (nm < 0 || pz === 'high')) return fail('fundbad', `月營收年減 ${Math.abs(yoy).toFixed(0)}% 且${nm < 0 ? '本業虧損' : '本益比在自身歷史高檔'} — 基本面不支撐，不追反彈`);
    if (nm != null && nm < 0 && yoy != null && yoy < 0) return fail('fundbad', `本業虧損（淨利率 ${nm.toFixed(1)}%）且營收年減 ${Math.abs(yoy).toFixed(0)}%`);
    const ftG = s._finTrend;
    if (ftG && !ftG.pending && (ftG.turnLoss || (ftG.epsYoY != null && ftG.epsYoY <= -50)) && yoy != null && yoy < 0) return fail('fundbad', `${ftG.turnLoss ? 'EPS 轉盈為虧' : `EPS 較去年同期 ${ftG.epsYoY}%`}且營收仍在衰退 — 獲利惡化中`);
    ok('fundbad', yoy != null || nm != null ? `基本面未衰退${yoy != null ? `（營收年增 ${yoy >= 0 ? '+' : ''}${yoy.toFixed(0)}%${nm != null ? `、淨利率 ${nm.toFixed(0)}%` : ''}）` : ''}` : '無基本面資料（未擋，品質分中性）');
  }
  // 進場品質：研判強（該不該買）之外，還要進場點好（現在買好不好）
  const q = entryQuality(s, m, p);
  q.penalties = [];
  // 籌碼反向扣分：法人連賣、融資大增（散戶追價）、外資持股下降、千張大戶減持 —— 推薦要有籌碼背書
  {
    const stN = instStreak(s.id);
    if (stN?.dir < 0 && stN.days >= 3) q.penalties.push({ k: `法人連 ${stN.days} 日賣超`, v: 10 });
    const lastV = (s.ohlcv?.[s.ohlcv.length - 1]?.volume || 0) / 1000;
    const dFin = m.oi?.dFin;
    if (dFin > 0 && lastV > 0 && dFin >= lastV * 0.08) q.penalties.push({ k: `融資大增 ${dFin.toLocaleString()} 張`, v: 6 });
    if (s._fgnTrend?.delta != null && s._fgnTrend.delta <= -0.3) q.penalties.push({ k: `外資持股比率 ${s._fgnTrend.delta}pp`, v: 5 });
    if (s._tdccTrend?.dir < 0 && Math.abs(s._tdccTrend.dBig ?? 0) >= 0.2) q.penalties.push({ k: '千張大戶減持', v: 5 });
  }
  if (p.scen?.asym) q.penalties.push({ k: '賠率不對稱', v: 15 });
  if (p.cat?.weak) q.penalties.push({ k: '說不出續漲動力', v: 15 });
  if (p.trap?.verdict === 'caution') q.penalties.push({ k: '誘多警訊', v: 10 });
  else if (p.cat?.n === 1) q.penalties.push({ k: '續漲動力單薄', v: 5 });
  // 事件視窗：除息缺口扭曲停損、財報截止前暴雷跳空、月營收公布前跳空 —— 勝算被事件稀釋
  for (const e of p.evt || []) q.penalties.push({ k: { exdiv: '除息在即', earn: '財報截止在即', rev: '月營收公布在即' }[e.k] || e.k, v: { exdiv: 8, earn: 5, rev: 3 }[e.k] || 3 });
  if (p.wk?.dir === 0) q.penalties.push({ k: '週線無趨勢', v: 5 });
  // 與既有持倉高相關：不同族群也可能是同一注（60 日報酬相關 ≥0.7）
  const corr = corrWithHoldings(s);
  if (corr.length) q.penalties.push({ k: `與持倉 ${corr[0].name} 高相關（${corr[0].c}）`, v: 10 });
  // 跳空頻繁：停損會被跳過，真實虧損比計畫大（學習後可直接排除）
  const prof = q.prof || setupProfile(s);
  if (AF.maxGapFreq != null && prof.gapFreq != null && prof.gapFreq >= AF.maxGapFreq) return fail('learned', `學習門檻：跳空頻率 ${(prof.gapFreq * 100).toFixed(0)}% ≥ ${(AF.maxGapFreq * 100).toFixed(0)}%（停損常被跳過）`);
  if (prof.gapFreq != null && prof.gapFreq >= 0.08) q.penalties.push({ k: `跳空頻繁（${(prof.gapFreq * 100).toFixed(0)}%）`, v: 8 });
  // 目標可達性：目標一距離超過 20 日期望波幅（ATR×√20）兩倍，多半等不到就到期
  const reach = p.holdOn || !p.t1 || !p.atr ? null : +(((p.t1 - p.lo) / (p.atr * Math.sqrt(20)))).toFixed(2);
  if (AF.maxReach != null && reach != null && reach > AF.maxReach) return fail('learned', `學習門檻：目標距離 ${reach}× 期望波幅 > ${AF.maxReach}×（等不到就到期）`);
  if (reach != null && reach > 2) q.penalties.push({ k: `目標偏遠（${reach}× 期望波幅）`, v: 5 });
  q.reach = reach;
  q.bonus = [];
  for (const r of perfHits) { if (r.kind === 'bad') q.penalties.push({ k: `實績：${r.label}（${r.winRate}%）`, v: 6 }); else q.bonus.push({ k: `實績：${r.label}（${r.winRate}%）`, v: 4 }); }
  for (const x of q.penalties) q.score -= x.v;
  for (const x of q.bonus) q.score += x.v;
  q.score = Math.max(0, Math.min(100, q.score));
  q.aCut = aCut;
  q.grade = q.score >= aCut ? 'A' : q.score >= 60 ? 'B' : 'C';
  q.gapToA = Math.max(0, aCut - q.score);
  q.weakest = [...q.factors].filter(x => x.max > 0).sort((x, y) => (x.pts / x.max) - (y.pts / y.max)).slice(0, 2).map(x => x.k);
  if (q.score < 55) return fail('quality', `進場品質 ${q.score} 分（C 級）— 最弱：${q.weakest.join('、')}${q.penalties.length ? `；扣分：${q.penalties.map(x => `${x.k} −${x.v}`).join('、')}` : ''}`);
  ok('quality', `進場品質 ${q.score} 分 ${q.grade} 級${q.penalties.length ? `（扣分：${q.penalties.map(x => `${x.k} −${x.v}`).join('、')}）` : ''}`);
  // 三根支柱（缺兩根就不是波段單，是賭）：籌碼支撐／基本面不拖後腿／題材討論度
  const pillars = [];
  const stX = instStreak(s.id);
  const lotsX = (s.ohlcv?.[s.ohlcv.length - 1]?.volume || 0) / 1000, netX = (s.foreign ?? 0) + (s.investment ?? 0);
  // 籌碼支柱：連買 ≥2 日、大戶增持、外資持股上升、大戶訊號，或「今天外資＋投信買超 ≥ 成交量 5%」（連買歷史還沒累積時也看得到）
  if ((stX?.dir > 0 && stX.days >= 2) || s._tdccTrend?.dir > 0 || s._fgnTrend?.delta > 0 || whaleFor(s.id) || (lotsX > 0 && netX / lotsX >= 0.05)) pillars.push('chips');
  const revOk = !(s.rev?.yoy != null && s.rev.yoy <= -10) && !(s._fin?.netMargin != null && s._fin.netMargin < 0);
  if (revOk && (s.rev?.yoy != null || s._fin?.grossMargin != null)) pillars.push('fund');
  const nsStk = _newsSignals?.stocks?.[s.id]?.score ?? 0;
  const nsSec = s.sector ? (_newsSignals?.sectors?.[s.sector]?.score ?? 0) : 0;
  if (nsStk > 0 || nsSec >= 2) pillars.push('buzz');
  const pillarTxt = ['chips', 'fund', 'buzz'].map(k => `${{ chips: '籌碼', fund: '基本面', buzz: '題材' }[k]}${pillars.includes(k) ? '✓' : '✗'}`).join(' ');
  if (pillars.length < (env.vm?.pillarsMin ?? 2)) return fail('pillars', `三支柱僅 ${pillars.length} 根（${pillarTxt}），需 ≥${env.vm?.pillarsMin ?? 2}`);
  ok('pillars', `三支柱 ${pillars.length} 根（${pillarTxt}）`);
  return { die: null, checks, pick: { s, m, p, d, q, pillars, corr } };
}

// 個股頁：這檔股票在推薦門檻上的完整體檢（含族群曝險狀態）
function entryGateReport(s) {
  const env = entryEnv();
  const r = evalEntry(s, env);
  let secNow = 0;
  try { const { secCnt, exposed } = sectorExposureCounts(); secNow = (secCnt[s.sector || '其他'] || 0) + (exposed.has(s.id) ? -1 : 0); } catch {}
  return { ...r, env, secNow: Math.max(0, secNow), secCap: 2 };
}

// ── 推薦管線快取 ─────────────────────────────────────────────────────────
// 量測（180 檔）：一次掃描後的畫面更新會把進場管線與當沖管線各重算 7 次，主執行緒卡 3~4 秒；
// 主機電腦更慢，就是「頁面卡住／分頁被瀏覽器砍掉」的來源之一。
// 改為：資料指紋（股數、價格、持倉、訊號、盤勢、設定）沒變就回傳同一份結果；最多沿用 30 秒。
let _dataVer = 0;
function bumpDataVer() { _dataVer++; }
function pipelineSig() {
  let px = 0, n = 0;
  for (const s of allStocks) { if (s.analysis) { n++; px += (s.analysis.price || 0) * ((n % 7) + 1); } }
  const ls = k => { try { const v = localStorage.getItem(k); return v ? v.length : 0; } catch { return 0; } };
  return [n, px.toFixed(3), _dataVer, ls('my-holdings'), ls('ai-signals'), ls('learn-state'), ls('swing-lab-result'), ls('dt-strategy-rank'), ls('dt-strategy-tuned'),
          Math.round(outlookData.norm ?? 0), outlookData.regime?.kind || '', twClock().date,
          localStorage.getItem('signal-volume') || '', localStorage.getItem('edge-gate') || '', localStorage.getItem('capital') || '', localStorage.getItem('max-accept-loss') || ''].join('|');
}
let _ceMemo = null, _dpMemo = null;
function invalidatePipelines() { _ceMemo = null; _dpMemo = null; }
function computeEntrySignals(opts = {}) {
  const sig = pipelineSig();
  if (!_ceMemo || _ceMemo.sig !== sig || Date.now() - _ceMemo.at > 30000) {
    const all = computeEntrySignalsRaw({ includeWatch: true });
    _ceMemo = { sig, at: Date.now(), all, funnel: _entryFunnel, last: _lastPicks };
  } else { _entryFunnel = _ceMemo.funnel; if (_ceMemo.last) _lastPicks = _ceMemo.last; }
  return opts.includeWatch ? _ceMemo.all : _ceMemo.all.filter(pk => pk.q.grade === 'A');
}
function computeEntrySignalsRaw(opts = {}) {
  const ready = allStocks.filter(s => s.analysis);
  if (ready.length < 5) return [];
  // 漏斗診斷：每道門檻各殺掉幾檔 —— 讓「一週只出一檔」有地方查是嚴格還是壞了
  const F = _entryFunnel = { total: ready.length };
  const die = k => { F[k] = (F[k] || 0) + 1; };
  const env = entryEnv();
  F.strict = env.strict;
  F.aCut = env.aCut; F.cutAdj = env.cutAdj;
  F.strategy = env.strategy?.name || null; F.noEdge = env.noEdge; F.breaker = env.breaker?.on ? env.breaker.txt : null;
  F.cooldown = env.cooldown?.on ? env.cooldown.txt : null;
  const picks = [];
  for (const s of ready) {
    const r = evalEntry(s, env);
    s._gate = r.die || (r.pick.q.grade === 'A' ? 'A' : 'B');
    s._qScore = r.pick?.q?.score ?? null;   // 排名表「門檻」標籤用
    if (r.die) { die(r.die); continue; }
    picks.push(r.pick);
  }
  // 依進場品質排序（品質同分再比五維度）
  picks.sort((a, b) => (b.q.score - a.q.score) || (b.d.total - a.d.total));
  // 族群分散：同族群最多 2 檔 — 三檔同族群等於同一注押三次。
  // 計數包含「已持有」與「追蹤中的系統訊號」：手上已有兩檔 PCB，第三檔再好也不推。
  const { secCnt, exposed } = sectorExposureCounts();
  const preCnt = { ...secCnt };
  const capN = env.vm?.sectorCap ?? 2;
  const out = picks.filter(pk => {
    const sec = pk.s.sector || '其他';
    if (exposed.has(pk.s.id)) return true;            // 已在部位中的股票不重複計數，也不因此被自己擋掉
    secCnt[sec] = (secCnt[sec] || 0) + 1;
    if (secCnt[sec] > capN) { die(preCnt[sec] ? 'exposure' : 'sectorCap'); return false; }
    return true;
  });
  F.watchB = out.filter(pk => pk.q.grade !== 'A').length;
  F.finalA = out.filter(pk => pk.q.grade === 'A').length;
  // 🆕 新訊號：今天的 A 級名單與上一個交易日比對，新出現的標記出來（交易員最想先看「今天多了誰」）
  try {
    const today = twClock().date;
    const prev = JSON.parse(localStorage.getItem('picks-prev') || '{}');
    const ids = out.filter(pk => pk.q.grade === 'A').map(pk => pk.s.id);
    if (prev.date !== today) localStorage.setItem('picks-prev', JSON.stringify({ date: today, ids, before: prev.date ? prev.ids : [] , beforeDate: prev.date || null }));
    else { prev.ids = ids; localStorage.setItem('picks-prev', JSON.stringify(prev)); }
    const beforeSet = new Set((JSON.parse(localStorage.getItem('picks-prev') || '{}').before) || []);
    for (const pk of out) pk.isNew = pk.q.grade === 'A' && !beforeSet.has(pk.s.id);
  } catch {}
  // 硬濾網③：分級 — 只有品質 A（黃金匯流）才是「進場訊號」；
  // B 級降為觀察名單（等回檔到更好位置），不推播、不建檔追蹤。
  // 勝率不理想時的正解是提高出手標準，不是換指標。
  _lastPicks = { at: Date.now(), list: out.filter(pk => pk.q.grade === 'A') };
  return opts.includeWatch ? out : _lastPicks.list;
}

// 每日一次：適合進場的個股訊號推送
function notifyEntrySignals() {
  if (!tgWants('sig')) return;
  const today = twClock().date;
  // 去重鍵用日曆日，理由同 notifyHoldingExits
  if (localStorage.getItem('tg-entry-date') === twClock().date) return;
  // 內容去重：盤前簡報等已列過的股票不再重推；濾完沒剩就整則不發
  const picks = computeEntrySignals().filter(({ s }) => !tgKeySent(`sig:${s.id}`));
  if (!picks.length) return;

  // 一檔一段，最重要的三個價位放第一行；理由用人話；警示只列真的會影響決策的
  const lines = picks.slice(0, 5).map(pk => {
    const { s, p, q } = pk;
    const ltWhy = classifyLongTerm(s);
    const tag = ltWhy ? '🏛 長期' : '📈 波段';
    const r1 = (p.lo * 2 - p.stop).toFixed(2);
    const warn = [];
    if (p.evt?.length) warn.push(...p.evt.map(e => e.txt.split(' —')[0].split('（')[0]));
    if (p.trap?.verdict === 'caution') warn.push('誘多警訊，別追高');
    if (p.scen?.asym) warn.push('賠率不對稱');
    if (p.cat?.pricedIn) warn.push('利多可能已反映');
    if (pk.corr?.length) warn.push(`與持倉 ${pk.corr[0].name} 高度連動`);
    const sizing = p.sizing ? (p.sizing.shares > 0 ? `${p.sizing.shares} 張` : `零股 ${p.sizing.oddLot} 股`) + (p.sizing.cooldown ? '（冷卻減半）' : '') : null;
    return `${tag}｜${s.name}(${s.id})　${q.grade} 級 ${q.score} 分\n` +
      `　🟦 掛買 ${p.lo}~${p.hi}　🟥 停損 ${p.stop}（−${p.riskPct.toFixed(1)}%）　🟩 ${p.holdOn ? '無壓力續抱' : `目標 ${p.t1}（+${p.rewardPct1.toFixed(1)}%）`}\n` +
      `　賠率 ${p.holdOn ? '續抱型' : `1:${p.rr.toFixed(1)}`}${sizing ? `｜部位 ${sizing}` : ''}｜+1R ${r1} 減半保本\n` +
      `　理由：${ltWhy ? ltWhy.slice(0, 2).join('・') : plainReason(pk)}` +
      (warn.length ? `\n　⚠ ${warn.slice(0, 3).join('・')}` : '');
  }).join('\n\n');

  // 當沖參考獨立列出（極高風險，僅日線資料篩選）
  // 當沖獨立成段：必須帶「可掛的價格」— 進場區（含通知緩衝）、停損、停利
  const days = computeDayTradePicks().filter(dp => !picks.some(pk => pk.s.id === dp.s.id)).slice(0, 3);
  const dayLines = days.length
    ? `\n\n⚡ 當沖標的（多空雙向・極高風險）\n` +
      days.map(({ s, side, plan, why }) => {
        const long = side !== 'short';
        const head = `${long ? '🟢 做多' : '🔴 做空'}｜${s.name}(${s.id})　現價 ${s.analysis.price.toFixed(2)}`;
        const px = plan
          ? `\n　🟦 ${long ? '掛買' : '掛賣'} ${plan.entryLo}~${plan.entryHi}（含緩衝 ±${plan.buf}，勿追市價）\n　🟥 停損 ${plan.stop}（−${plan.riskPct}%）　🟩 停利 ${plan.target}（+${plan.rewardPct}%，稅後 ${plan.netPct}%）` +
            `${plan.vwap != null ? `\n　VWAP ${plan.vwap}${plan.orb ? `｜開盤區間 ${plan.orb.lo}~${plan.orb.hi}` : ''}` : '\n　（開盤後依 ORB／VWAP 修正進場價）'}`
          : '\n　尚無可掛單價（等日內資料）';
        return `${head}${px}\n　理由：${why.slice(0, 2).map(w => w.split('（')[0]).join('・')}`;
      }).join('\n\n') +
      `\n\n⏰ 當沖鐵律：13:00 前未達停利即準備平倉，收盤前務必出清，絕不留倉`
    : '';

  const hw = heatWarning();
  const mode = (() => { try { const b = drawdownBreaker(); const cd = systemCooldown(); const st = _entryFunnel?.strict; return b.on ? '⛔ 回撤斷路器啟動' : cd.on ? '🧊 系統冷卻中（部位減半）' : st ? '⚠ 嚴格模式（A≥80、賠率≥2）' : '出手模式正常'; } catch { return ''; } })();
  const quick = picks.slice(0, 5).map(({ s, p }) => { const px = s.analysis?.price; const lots = lotsTxt(p); return px != null && px > p.hi ? `⏳ 等回檔 ${s.name}(${s.id})：回到 ${p.hi} 以下才買${lots ? ` ${lots}` : ''}｜停損 ${p.stop}` : `🟢 可以買 ${s.name}(${s.id})：限價 ${p.hi} 以下${lots ? ` ${lots}` : ''}｜停損 ${p.stop}｜停利 ${p.holdOn ? '續抱' : p.t1}`; }).join('\n');
  tgPush(`🎯 台股雷達 進場訊號\n${today}｜${mode}\n\n📌 現在要做什麼\n${quick}\n\n—— 每檔細節 ——\n\n${lines}${dayLines}${hw ? `\n\n${hw}` : ''}\n\n🟦 掛買區　🟥 停損　🟩 目標｜掛限價不追市價；跌破停損就走\n⚠ 僅供參考，非投資建議`);
  localStorage.setItem('tg-entry-date', twClock().date);
  tgMarkKeys([...picks.map(({ s }) => `sig:${s.id}`), ...days.map(d => `sig:${d.s.id}`)]);
}

// ── 交易總結頁 ─────────────────────────────────────────────────────────────
let journalPeriod = 'month';

function switchJournalTab(tab) {
  document.getElementById('journal-summary').style.display = tab === 'summary' ? '' : 'none';
  document.getElementById('journal-records').style.display = tab === 'records' ? '' : 'none';
  document.getElementById('jtab-summary')?.classList.toggle('active', tab === 'summary');
  document.getElementById('jtab-records')?.classList.toggle('active', tab === 'records');
}

function switchJournalPeriod(p) {
  journalPeriod = p;
  document.getElementById('jp-month')?.classList.toggle('active', p === 'month');
  document.getElementById('jp-year')?.classList.toggle('active', p === 'year');
  renderJournal();
}

// ── 系統期望值與風控學習 ───────────────────────────────────────────────────
// 專業交易只看一個數字：期望值（每承擔 1R 風險平均賺多少 R）。
// 勝率高但期望值負的系統照樣賠錢；這裡把 AI 訊號實績換算成 R 標準化統計，
// 並從「贏單的 MAE 分佈」反推停損距離、從實績勝率/賠率算半凱利部位。
function expectancyStats() {
  const done = getAiSignals().filter(t =>
    ['win', 'loss'].includes(t.status) && t.retPct != null && t.entry > 0 && t.stop != null && t.entry > t.stop);
  if (done.length < 5) return null;
  // R 以「淨報酬」計（v98 起有 netPct：已扣來回稅費）— 期望值要的是真的進口袋的數字
  const rs = done.map(t => {
    const riskPct = (t.entry - t.stop) / t.entry * 100;
    return { r: riskPct > 0 ? +((t.netPct ?? t.retPct) / riskPct).toFixed(2) : 0, t };
  });
  const wins = rs.filter(x => x.r > 0), losses = rs.filter(x => x.r <= 0);
  const W = wins.length / rs.length;
  const sumWin = wins.reduce((a, b) => a + b.r, 0);
  const sumLoss = Math.abs(losses.reduce((a, b) => a + b.r, 0));
  const avgWinR = wins.length ? sumWin / wins.length : 0;
  const avgLossR = losses.length ? sumLoss / losses.length : 0;
  const expectancy = +(W * avgWinR - (1 - W) * avgLossR).toFixed(2);
  const pf = sumLoss > 0 ? +(sumWin / sumLoss).toFixed(2) : null;
  let cur = 0, maxStreak = 0;
  for (const x of rs) { if (x.r <= 0) { cur++; maxStreak = Math.max(maxStreak, cur); } else cur = 0; }
  // 贏單 MAE 90 分位：九成贏單的最大回撤都沒超過這個值 → 停損的實證下限
  const winMae = wins.map(x => x.t.maePct).filter(v => v != null)
    .map(v => Math.abs(Math.min(0, v))).sort((a, b) => a - b);
  const mae90 = winMae.length >= 8 ? +winMae[Math.min(winMae.length - 1, Math.floor(winMae.length * 0.9))].toFixed(1) : null;
  const avgStopDist = +(done.reduce((a, t) => a + (t.entry - t.stop) / t.entry * 100, 0) / done.length).toFixed(1);
  // 半凱利（樣本 ≥30 才給；上限 2%、下限 0.5% — 凱利對參數誤差極敏感，全凱利必爆）
  let kelly = null;
  if (rs.length >= 30 && avgLossR > 0 && avgWinR > 0) {
    const f = W - (1 - W) / (avgWinR / avgLossR);
    kelly = f > 0 ? +Math.min(2, Math.max(0.5, f * 50)).toFixed(1) : 0.5;
  }
  // 出場效率：贏單平均只拿到 MFE（波段最高點）的幾成 — 停利太早/太晚的實證
  const winMfe = wins.filter(x => x.t.mfePct != null && x.t.mfePct > 0)
    .map(x => ({ got: x.r, max: x.t.mfePct / ((x.t.entry - x.t.stop) / x.t.entry * 100) }));
  let capture = null;
  if (winMfe.length >= 8) {
    const avgMax = winMfe.reduce((a, b) => a + b.max, 0) / winMfe.length;
    const avgGot = winMfe.reduce((a, b) => a + b.got, 0) / winMfe.length;
    if (avgMax > 0) capture = { ratio: +(avgGot / avgMax).toFixed(2), avgMaxR: +avgMax.toFixed(2), n: winMfe.length };
  }
  return { n: rs.length, W: +(W * 100).toFixed(0), avgWinR: +avgWinR.toFixed(2),
           avgLossR: +avgLossR.toFixed(2), expectancy, pf, maxStreak, mae90, avgStopDist, kelly,
           maeN: winMae.length, capture };
}

// 情境分組期望值：同一套系統在不同情境下的優勢差很多 —
// 「初升段賺、末升段賠」這種結論只有分組統計看得到。
function expectancyBySituation() {
  const done = getAiSignals().filter(t =>
    t.status !== 'open' && t.retPct != null && t.entry > 0 && t.stop != null && t.entry > t.stop && t.ctx);
  const groups = {};
  const add = (k, r) => { (groups[k] = groups[k] || []).push(r); };
  for (const t of done) {
    const r = t.retPct / ((t.entry - t.stop) / t.entry * 100);
    if (t.ctx.trend) add(`趨勢：${{ 'strong-up': '強勢上升', up: '上升', range: '盤整', down: '下降', 'strong-down': '強勢下降' }[t.ctx.trend] || t.ctx.trend}`, r);
    if (t.ctx.maturity) add(`階段：${{ early: '初段', mid: '主升段', late: '末段' }[t.ctx.maturity] || t.ctx.maturity}`, r);
    if (t.ctx.pctile) add(`位階：${{ high: '高檔', mid: '中檔', low: '低檔' }[t.ctx.pctile] || t.ctx.pctile}`, r);
    if (t.ctx.mktNorm != null) add(`大盤：${t.ctx.mktNorm >= 15 ? '偏多' : t.ctx.mktNorm <= -15 ? '偏空' : '中性'}`, r);
    // 籌碼／基本面／題材：這三個維度無法回測（沒有歷史快照），只能靠實盤訊號分組驗證「到底有沒有用」
    if (t.ctx.instDays != null) add(`籌碼：法人${t.ctx.instDays >= 3 ? '連買 ≥3 日' : t.ctx.instDays >= 1 ? '買超 1~2 日' : '未買超'}`, r);
    if (t.ctx.whale != null) add(`籌碼：大戶訊號${t.ctx.whale ? '有' : '無'}`, r);
    if (t.ctx.revYoy != null) add(`基本面：營收年增${t.ctx.revYoy >= 10 ? ' ≥10%' : t.ctx.revYoy >= 0 ? ' 0~10%' : '為負'}`, r);
    if (t.ctx.buzz != null) add(`題材：新聞討論度${t.ctx.buzz ? '有' : '無'}`, r);
    if (t.ctx.regime) add(`盤性：${{ trend: '趨勢', range: '盤整', transition: '轉換中' }[t.ctx.regime] || t.ctx.regime}`, r);
    if (t.ctx.strategy) add(`策略：${SWING_STRATEGIES.find(x => x.k === t.ctx.strategy)?.name || t.ctx.strategy}`, r);
    if (t.ctx.fresh != null) add(`型態：突破後${t.ctx.fresh <= 5 ? ' ≤5 天' : ' >5 天'}`, r);
  }
  return Object.entries(groups)
    .filter(([, rs]) => rs.length >= 5)
    .map(([k, rs]) => ({ k, n: rs.length, exp: +(rs.reduce((a, b) => a + b, 0) / rs.length).toFixed(2) }))
    .sort((a, b) => b.exp - a.exp);
}

// 風控學習建議（實證導向；樣本不足的建議誠實標示不給）
function riskLearnings(st) {
  if (!st) return [];
  const out = [];
  if (st.expectancy > 0.3) out.push(`✅ R 期望值 +${st.expectancy}：每承擔 1R 風險平均賺 ${st.expectancy}R — 系統有正優勢，重點是紀律執行而非挑訊號`);
  else if (st.expectancy > 0) out.push(`R 期望值 +${st.expectancy} 為正但偏薄 — 稅費滑價會吃掉一部分，只做品質 A 級進場點可拉高`);
  else out.push(`⚠ R 期望值 ${st.expectancy} 為負 — 系統目前無優勢，應降低頻率/部位，等實績回饋修正後再放大`);
  if (st.mae90 != null && st.avgStopDist > 0 && st.mae90 * 1.3 < st.avgStopDist)
    out.push(`📏 停損可收緊：九成贏單的最大回撤 ≤${st.mae90}%（樣本 ${st.maeN}），現行平均停損 ${st.avgStopDist}% 偏寬 — 收至 ~${(st.mae90 * 1.3).toFixed(1)}%（MAE90×1.3 緩衝）同風險可放大部位`);
  else if (st.mae90 != null)
    out.push(`📏 贏單 MAE90 ${st.mae90}% vs 平均停損 ${st.avgStopDist}% — 停損距離與實際波動相稱，不建議再收緊`);
  if (st.maxStreak >= 3)
    out.push(`🧊 歷史最大連虧 ${st.maxStreak} 筆 — 以單筆 2% 計連續回撤約 ${(st.maxStreak * 2).toFixed(0)}%，部位規模要以「連虧發生時扛得住」為準`);
  if (st.capture) {
    if (st.capture.ratio < 0.5)
      out.push(`⏳ 停利偏早：贏單平均衝到 +${st.capture.avgMaxR}R 只拿到 ${(st.capture.ratio * 100).toFixed(0)}%（樣本 ${st.capture.n}）— 建議 T1 只減半、剩餘改移動停利讓利潤跑`);
    else if (st.capture.ratio > 0.8)
      out.push(`✅ 出場效率 ${(st.capture.ratio * 100).toFixed(0)}% — 贏單大部分行情有拿到，停利設定與行情相稱`);
    else
      out.push(`出場效率 ${(st.capture.ratio * 100).toFixed(0)}%（贏單平均最高 +${st.capture.avgMaxR}R）— 中規中矩，維持現行分批出場`);
  }
  if (st.kelly != null)
    out.push(`📦 依實績半凱利：單筆風險 ${st.kelly}%（勝率 ${st.W}%、賠率 ${st.avgWinR}/${st.avgLossR}，樣本 ${st.n}）— 期望值為正時逐步靠近，為負時退回最小`);
  else out.push(`📦 半凱利部位建議需 ≥30 筆結算樣本（現有 ${st.n} 筆）— 樣本不足前維持固定 2% 風險`);
  return out;
}

function renderExpectancy() {
  const el = document.getElementById('expectancy-body');
  if (!el) return;
  const st = expectancyStats();
  if (!st) {
    el.innerHTML = '<p style="font-size:0.8rem;color:var(--text3)">已結算訊號不足 5 筆 — 系統會隨 AI 訊號自動結算累積，無需手動操作。</p>';
    return;
  }
  const eC = st.expectancy > 0.2 ? 'var(--bull)' : st.expectancy > 0 ? 'var(--yellow)' : 'var(--bear)';
  const cell = (lbl, val, c) => `<div style="padding:9px 10px;background:rgba(255,255,255,0.02);border-radius:8px">
    <div style="font-size:0.68rem;color:var(--text3)">${lbl}</div>
    <div style="font-family:var(--mono);font-weight:800;font-size:1rem;color:${c || 'var(--text1)'}">${val}</div></div>`;
  el.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px">
      ${cell('R 期望值', `${st.expectancy > 0 ? '+' : ''}${st.expectancy}R`, eC)}
      ${cell('獲利因子 PF', st.pf ?? '--', st.pf >= 1.5 ? 'var(--bull)' : st.pf >= 1 ? 'var(--yellow)' : 'var(--bear)')}
      ${cell('勝率', `${st.W}%`)}
      ${cell('平均賺/賠 (R)', `${st.avgWinR} / ${st.avgLossR}`)}
      ${cell('最大連虧', `${st.maxStreak} 筆`, st.maxStreak >= 4 ? 'var(--bear)' : 'var(--text1)')}
      ${cell('樣本數', `${st.n} 筆`)}
    </div>
    <div style="margin-top:10px;font-size:0.76rem;color:var(--text2);line-height:1.8">
      ${riskLearnings(st).map(x => `・${x}`).join('<br>')}
    </div>
    ${(() => {
      const sit = expectancyBySituation();
      if (!sit.length) return '';
      const row = x => `<div style="display:flex;justify-content:space-between;padding:3px 0;border-bottom:1px solid rgba(255,255,255,0.04);font-size:0.74rem">
        <span style="color:var(--text2)">${x.k}</span>
        <span style="font-family:var(--mono);color:${x.exp > 0.2 ? 'var(--bull)' : x.exp < 0 ? 'var(--bear)' : 'var(--yellow)'}">${x.exp > 0 ? '+' : ''}${x.exp}R <span style="color:var(--text3)">（n=${x.n}）</span></span></div>`;
      return `<div style="margin-top:12px">
        <div style="font-size:0.72rem;color:var(--text3);margin-bottom:5px">📂 情境分組期望值 — 系統在哪種環境有優勢、哪種環境該收手</div>
        ${sit.slice(0, 14).map(row).join('')}
      </div>`;
    })()}`;
}

// ── 系統學習總覽：所有會影響判斷的元件，各自的「看錯學習」狀態一次看完 ──
function renderLearningOverview() {
  const el = document.getElementById('learning-overview-body');
  if (!el) return;
  const row = (icon, name, body) => `<div style="padding:8px 11px;border-radius:8px;background:rgba(255,255,255,0.02);margin-bottom:6px">
    <div style="font-size:0.78rem;font-weight:700;color:var(--text2)">${icon} ${name}</div>
    <div style="font-size:0.73rem;color:var(--text3);line-height:1.7;margin-top:2px">${body}</div></div>`;
  const rulesTxt = L => L.insufficient ? `樣本累積中（止損 ${L.n} 筆，需 3 筆起）`
    : L.rules.map(r => `${r.txt.split(' —')[0]} ${r.n} 次${r.active ? '（已加嚴）' : ''}`).join('・');
  let day, swing, lt, fam, mkt, lab;
  try { day = rulesTxt(dayLossLearnings()); } catch { day = '—'; }
  try { swing = rulesTxt(aiLossLearnings()); } catch { swing = '—'; }
  try { const L = ltLearnings(); lt = L.insufficient ? `樣本累積中（剔除 ${L.n} 筆，需 3 筆起）` : L.rules.map(r => `${r.txt} ${r.n} 次${r.active ? '（已加嚴）' : ''}`).join('・'); } catch { lt = '—'; }
  try {
    const acc = familyAccuracy(), adj = familyCapAdj();
    const parts = Object.entries(acc).map(([f, a]) => `${FAMILY_NAME[f] || f} ${a.pct}%（${a.n}）${adj[f] ? ` ×${adj[f]}` : ''}`);
    fam = parts.length ? parts.join('・') + '<br><span style="font-size:0.68rem">樣本 ≥15 的家族才調整貢獻上限（0.6~1.25）；命中率低的家族自動降權</span>' : '尚無已結算交易的家族快照';
  } catch { fam = '—'; }
  try { const L = marketMissLearnings(); const acc = componentAccuracy();
    const comp = Object.entries(acc).map(([k, a]) => `${k} ${a.pct?.toFixed(0) ?? '--'}%（${a.n}）`).join('・');
    mkt = (L.insufficient ? `誤判原因：累積中（${L.n}/3）` : `誤判原因：${L.rules.map(r => `${r.txt.split(' —')[0]} ${r.n} 次${r.active ? '（已加嚴）' : ''}`).join('・')}`) + (comp ? `<br>成分命中率：${comp}` : '');
  } catch { mkt = '—'; }
  try { const r = getStrategyRank(); lab = r ? `現行前三：${r.top.map(x => x.name).join('、') || '無達標策略'}｜${r.at} 實驗（走動式驗證，${r.sameData ? '資料未更新未調參' : '已對訓練段調參並以驗證段把關'}）` : '尚未執行實驗'; } catch { lab = '—'; }
  el.innerHTML =
    row('⚡', '當沖止損學習（系統訊號）', day) +
    row('📈', '波段止損學習（系統訊號）', swing) +
    row('🏛', '長期剔除學習', lt) +
    row('🧬', '證據家族看錯校正（技術／量能／籌碼／基本面／環境）', fam) +
    row('🎯', '進場品質因子校正', (() => { try { const a = factorAccuracy(), adj = factorWeightAdj(); const ks = Object.keys(a); return ks.length ? ks.map(k => `${k} 區分力 ${a[k].disc > 0 ? '+' : ''}${a[k].disc}${adj[k] !== 1 ? ` ×${adj[k]}` : ''}`).join('・') + '<br><span style="font-size:0.68rem">區分力＝贏單與輸單的平均得分差；<0.05 降權 ×0.7、>0.2 升權 ×1.15（需 ≥20 筆且勝敗各 ≥5）</span>' : '樣本累積中（需 ≥20 筆已結算且勝敗各 ≥5）'; } catch { return '—'; } })()) +
    row('⛔', '回撤斷路器（權益曲線）', (() => { try { const b = drawdownBreaker(); return `${b.txt}${b.on ? ` <button class="btn-ghost" style="padding:1px 8px;font-size:0.66rem" onclick="ddBreakerReset()">手動重置</button>` : ''}<br><span style="font-size:0.68rem">最近 30 筆淨 R 的權益曲線由高點回撤 ≥${DD_BREAKER_R}R 即停發；冷卻是減半，斷路器是停手</span>`; } catch { return '—'; } })()) +
    row('🩺', '系統健康', (() => { try { const log = sysErrors(); const sc = typeof scanning !== 'undefined' && scanning; const gaps = hostGaps().slice(-3); return `${log.length ? `近 24 小時錯誤 ${log.length} 次，最近：${log[log.length - 1].t.slice(11, 16)} ${log[log.length - 1].m}` : '近 24 小時無錯誤'}｜掃描${sc ? '進行中' : '閒置'}｜運行 ${Math.round((Date.now() - _bootAt) / 60000)} 分鐘<br>${tgInboundStatusTxt()}${jsHeapMB() != null ? `｜JS 記憶體 ${jsHeapMB()}MB（本次最高 ${_memPeak || jsHeapMB()}MB，超過 ${MEM_SOFT_MB}MB 休市時自動重載）` : ''}${gaps.length ? `<br>⚠ 主機中斷紀錄：${gaps.map(g => `${g.at.slice(5, 16).replace('T', ' ')} 中斷 ${g.mins} 分${g.discarded ? '（分頁被瀏覽器丟棄）' : ''}`).join('；')} — 這是電腦休眠或瀏覽器記憶體節省造成，請到設定頁開啟「主機模式」並依說明設定瀏覽器例外` : ''}${_wakeLock ? '｜🔒 螢幕喚醒鎖已取得' : hostModeOn() ? '｜主機模式開啟（點一下頁面後會取得螢幕喚醒鎖）' : ''}`; } catch { return '—'; } })()) +
    row('🎚', 'A 級門檻自我校準', (() => { try { const c = qualityCutAdj(); return `${c.txt}<br><span style="font-size:0.68rem">75~80 分區間 ≥10 筆且勝率 <45%、≥80 分高出 ≥15pp 才上調；不自動下調</span>`; } catch { return '—'; } })()) +
    row('🌐', '大盤看法看錯學習', mkt) +
    row('🧪', '策略實驗室', lab) +
    `<div style="font-size:0.68rem;color:var(--text3);margin-top:4px">所有學習皆來自系統自己發出的交易與預測，不需使用者手動結案；每條加嚴規則都受安全閥保護（≥5 次且占 ≥30% 才啟用、20 筆後期望值未改善自動回退）。</div>`;
}

// ── 成效診斷報告：用本機數據回答「為什麼成效不好」，每一條都附具體原因與建議 ──
function effectivenessReport() {
  const out = [];
  const push = (k, level, title, txt, fix) => out.push({ k, level, title, txt, fix });
  const today = twClock().date;
  // ① 交易量
  try {
    const sigs = getAiSignals();
    const recent = sigs.filter(t => t.date && tradingDaysBetween(t.date, today) <= 20);
    const perWeek = +(recent.length / 4).toFixed(1);
    const F = _entryFunnel;
    const top = F ? Object.entries(F).filter(([k]) => FUNNEL_LABELS[k] && F[k] > 0).sort((a, b) => b[1] - a[1]).slice(0, 3) : [];
    const topTxt = top.length ? top.map(([k, n]) => `${FUNNEL_LABELS[k]} ${n} 檔`).join('、') : '尚無漏斗資料';
    const vm = volumeModeParams();
    if (!recent.length) push('vol', 'bad', '交易量：近 20 個交易日 0 筆訊號', `候選 ${F?.total ?? '--'} 檔主要卡在：${topTxt}。${F?.noedge ? '「無經驗證優勢」把全部擋下 — 代表目前盤性下策略庫沒有正期望值，這是正確的空手，不是壞掉。' : F?.breaker ? '回撤斷路器啟動中。' : ''}`, F?.noedge ? '等盤性改變或實驗室更新；或在設定頁關閉優勢閘門（會顯示訊號但標示無優勢）' : `若想要更多訊號，設定頁「訊號數量模式」改為平衡或積極（目前 ${vm.name}）；代價是勝率會下降`);
    else if (perWeek < 1) push('vol', 'warn', `交易量：每週約 ${perWeek} 筆`, `候選主要卡在：${topTxt}`, `門檻最嚴的三道就是上面三個；想增加訊號請改「訊號數量模式」（目前 ${vm.name}），不要手動放寬風控`);
    else push('vol', 'ok', `交易量：每週約 ${perWeek} 筆`, `近 20 個交易日 ${recent.length} 筆（${vm.name}模式）`, null);
  } catch {}
  // ② 勝率與期望值
  try {
    const st = expectancyStats();
    const done = getAiSignals().filter(t => ['win', 'loss'].includes(t.status));
    if (!st) push('win', 'warn', `勝率：樣本不足（已結算 ${done.length}／5）`, '少於 5 筆結算不做結論；任何系統前 20 筆都看不出好壞', '繼續累積，不要因為前幾筆就改規則');
    else {
      const unfilled = getAiSignals().filter(t => t.status === 'unfilled').length;
      if (st.expectancy > 0 && st.W < 50) push('win', 'ok', `勝率 ${st.W}%、期望值 +${st.expectancy}R`, '勝率低但期望值為正：順勢系統的正常樣貌（賺大賠小）。帳面會先負後正，看期望值不看勝率', null);
      else if (st.expectancy <= 0) {
        const L = aiLossLearnings();
        const why = L.insufficient ? `止損原因樣本 ${L.n}／3，還不能歸納` : `主要止損原因：${L.rules.slice(0, 2).map(r => `${r.txt.split(' —')[0]} ${r.n} 次`).join('、')}`;
        push('win', 'bad', `期望值 ${st.expectancy}R（勝率 ${st.W}%、賠率 ${st.avgWinR}/${st.avgLossR}）`, `${why}。${st.avgLossR > 1.05 ? '平均虧損超過 1R：跳空或滑價讓停損失效。' : ''}${st.avgWinR < 1 ? '平均獲利不到 1R：目標太近或太早減碼。' : ''}`, '到實驗室看策略庫在目前盤性有沒有正期望值；沒有就讓優勢閘門停發，有就採用冠軍與調參參數');
      } else push('win', 'ok', `勝率 ${st.W}%、期望值 +${st.expectancy}R`, `獲利因子 ${st.pf ?? '∞'}、最大連虧 ${st.maxStreak}${unfilled ? `、未成交 ${unfilled} 筆（跳空買不到，不計分）` : ''}`, null);
    }
  } catch {}
  // ②b 三類交易各自的成績：長期／短期／當沖分開看，問題才找得到位置
  try {
    const parts = [];
    const sw = getAiSignals().filter(t => ['win', 'loss'].includes(t.status));
    if (sw.length) { const w = sw.filter(t => t.status === 'win').length; const avg = sw.reduce((a, t) => a + (t.netPct ?? t.retPct ?? 0), 0) / sw.length; parts.push(`短期波段 ${sw.length} 筆：勝率 ${(w / sw.length * 100).toFixed(0)}%、平均淨 ${avg >= 0 ? '+' : ''}${avg.toFixed(2)}%`); } else parts.push('短期波段：尚無結算');
    const dt = getDayTrades().filter(t => ['win', 'loss', 'flat'].includes(t.status));
    if (dt.length) { const w = dt.filter(t => t.status === 'win').length; const avg = dt.reduce((a, t) => a + (t.netPct ?? 0), 0) / dt.length; parts.push(`當沖 ${dt.length} 筆：勝率 ${(w / dt.length * 100).toFixed(0)}%、平均淨 ${avg >= 0 ? '+' : ''}${avg.toFixed(2)}%`); } else parts.push('當沖：尚無結算');
    const lt = getLongTermList(); const tw = _twiiSeries?.length ? _twiiSeries[_twiiSeries.length - 1].close : null;
    const rows = lt.map(it => { const px = allStocks.find(x => x.id === it.id)?.analysis?.price; if (!px || !it.basePrice) return null; const ret = (px / it.basePrice - 1) * 100; return { ret, al: it.twiiBase && tw ? ret - (tw / it.twiiBase - 1) * 100 : null }; }).filter(Boolean);
    if (rows.length) { const avg = rows.reduce((a, r) => a + r.ret, 0) / rows.length; const als = rows.filter(r => r.al != null); parts.push(`長期名單 ${rows.length} 檔：平均 ${avg >= 0 ? '+' : ''}${avg.toFixed(1)}%${als.length ? `、贏大盤 ${(als.reduce((a, r) => a + r.al, 0) / als.length) >= 0 ? '+' : ''}${(als.reduce((a, r) => a + r.al, 0) / als.length).toFixed(1)}%` : ''}` + `${(() => { try { const L = ltLearnings(); return L.insufficient ? '' : `、剔除學習 ${L.n} 筆`; } catch { return ''; } })()}`); } else parts.push('長期名單：尚無成員');
    const bad = (dt.length >= 10 && dt.reduce((a, t) => a + (t.netPct ?? 0), 0) < 0) || (sw.length >= 10 && sw.reduce((a, t) => a + (t.netPct ?? t.retPct ?? 0), 0) < 0);
    push('kinds', bad ? 'bad' : 'ok', '三類交易成績', parts.join('；'), bad ? '哪一類平均為負就先停那一類：短期看策略庫冠軍、當沖看當沖實驗室冠軍是否更新、長期看是否貼近年線' : null);
  } catch {}
  // ③ 自動學習狀態
  try {
    const L = aiLossLearnings();
    const active = L.rules?.filter(r => r.active) || [];
    const st = ddBreakerState();
    if (L.insufficient) push('learn', 'warn', `自動學習：止損樣本 ${L.n}／3，尚未啟動`, '學習只從系統自己的止損單歸納；每條加嚴還要同一原因 ≥5 次且占 ≥30% 才啟用（安全閥）', '這是刻意的慢：兩筆就改規則是雜訊不是學習');
    else push('learn', active.length ? 'ok' : 'warn', `自動學習：歸納 ${L.rules.length} 類原因，${active.length} 條已加嚴`, L.rules.slice(0, 3).map(r => `${r.txt.split(' —')[0]} ${r.n} 次（${r.pct}%）${r.active ? '✓' : ''}`).join('、'), active.length ? null : '最常見原因尚未達 5 次或 30%，門檻未啟用；累積中');
    if (st.on) push('learn', 'bad', '回撤斷路器啟動中', `${st.at} 觸發，權益曲線回撤 ${st.dd}R`, '這段期間不發新訊號是設計；若已確認市況改變可手動重置');
  } catch {}
  // ④ 價格矯正
  try {
    const ready = allStocks.filter(s => s.analysis);
    const stale = ready.filter(s => s._staleDays >= STALE_LIMIT).length;
    const todayN = ready.filter(s => String(s.ohlcv?.[s.ohlcv.length - 1]?.time || '').slice(0, 10) === today).length;
    const live = Object.keys(_liveQuotes || {}).length;
    const th = (() => { try { return histThrottleStatus(); } catch { return { paused: false }; } })();
    if (stale > ready.length * 0.2) push('price', 'bad', `價格：${stale}／${ready.length} 檔資料過期`, `來源：${ohlcvFailReason[ready.find(s => s._staleDays >= STALE_LIMIT)?.id] || '不明'}${th.paused ? `；官方來源限流暫停 ${th.secondsLeft}s` : ''}`, '系統每 10 分鐘自動重抓；若持續過期，設定頁填 FinMind token 增加一條備援');
    else push('price', liveWindowTW() && !live ? 'warn' : 'ok', `價格：${todayN} 檔有今日 K、${live} 檔有即時報價${stale ? `、${stale} 檔過期` : ''}`, _liveStatus || '非交易時段', liveWindowTW() && !live ? `${liveWindowTW() === 'post' ? '盤後' : '盤中'}沒有報價：MIS 可能被擋（${lastQuoteFail || '未知'}），30 分鐘內自動重試直連；可填 FinMind token` : null);
  } catch {}
  // ⑤ 大盤預測
  try {
    const a = computePredAccuracy();
    const abst = getPredLog().filter(p => p.market && p.market.dir === 0).length, tot = getPredLog().filter(p => p.market).length;
    if (a.market.n < 10) push('pred', 'warn', `大盤預測：已驗證 ${a.market.n}／10 次`, `棄權（記中性）${abst}／${tot} 次 — 沒把握時不猜，是命中率的來源之一`, '每天自動累積一筆，10 次後開始有參考性');
    else push('pred', a.market.pct >= 55 ? 'ok' : 'warn', `大盤預測命中率 ${a.market.pct.toFixed(0)}%（${a.market.n} 次）`, `高信心命中 ${a.marketHiConf.pct != null ? a.marketHiConf.pct.toFixed(0) + '%' : '--'}（${a.marketHiConf.n} 次）、棄權 ${abst}／${tot}`, a.market.pct < 55 ? '看錯學習會依誤判原因自動加嚴（事件、低信心、盤性轉換）；方向機率模型 42~58% 棄權已啟用' : null);
  } catch {}
  // ⑥ 實驗室
  try {
    const lab = swingLabResult();
    if (!lab) push('lab', 'warn', '實驗室：尚未執行', '策略庫、改法驗證、調參都要先跑一次才有結果', '交易總結頁按「執行實驗」（電腦上執行，手機不自動跑）');
    else {
      const cs = currentSwingStrategy();
      const good = lab.rows.filter(r => r.verdict.k === 'good').length;
      const tunedOk = (lab.tuned || []).filter(t => t.best && t.best.val.trades >= 12 && t.best.val.avgR > 0).length;
      const age = tradingDaysBetween(lab.at, today);
      push('lab', cs.k ? 'ok' : 'bad', `實驗室：${lab.at}（${age} 個交易日前）`, `今日盤性 ${KIND_NAME[cs.kind] || '不明'} → ${cs.k ? `採用「${cs.name}」${cs.stats ? `（驗證段 ${cs.stats.avgR > 0 ? '+' : ''}${cs.stats.avgR}R、勝率 ${cs.stats.winRate}%）` : ''}` : '無任何策略在驗證段有正期望值'}；有效改法 ${good} 項、調參通過 ${tunedOk} 套`, !cs.k ? '這個盤性下系統沒有優勢：空手是對的；等盤性改變' : (good && !Object.keys(swingLabAdopted()).length) || (tunedOk && !Object.keys(tunedLive()).length) ? '有驗證有效的改法／參數尚未採用：到實驗室按「採用」' : null);
    }
  } catch {}
  return out;
}
function renderEffectiveness() {
  const el = document.getElementById('effect-body');
  if (!el) return;
  const rows = effectivenessReport();
  const c = { ok: 'var(--bull)', warn: 'var(--yellow)', bad: 'var(--bear)' };
  const ic = { ok: '✅', warn: '⚠️', bad: '🔴' };
  el.innerHTML = rows.map(r => `<div style="padding:8px 11px;border-radius:8px;background:${c[r.level]}0d;border-left:3px solid ${c[r.level]};margin-bottom:6px">
      <div style="font-size:0.78rem;font-weight:700;color:${c[r.level]}">${ic[r.level]} ${r.title}</div>
      <div style="font-size:0.73rem;color:var(--text2);line-height:1.6;margin-top:2px">${r.txt}</div>
      ${r.fix ? `<div style="font-size:0.72rem;color:var(--text1);margin-top:3px">→ ${r.fix}</div>` : ''}
    </div>`).join('') || '<div class="adv-loading">掃描完成後產生</div>';
}

// ── 準確度儀表板：一排數字看完系統現在準不準、樣本到哪裡 ─────────────────
function kpiHTML() {
  const tile = (lbl, val, sub, c) => `<div class="st" style="flex:1;min-width:110px"><div class="st-l">${lbl}</div><div class="st-v" style="color:${c || 'var(--text1)'};font-size:1rem">${val}</div><div class="st-s">${sub || ''}</div></div>`;
  const out = [];
  try { const st = expectancyStats(); const done = getAiSignals().filter(t => ['win', 'loss'].includes(t.status)).length;
    out.push(tile('波段勝率／期望值', st ? `${st.W}%／${st.expectancy >= 0 ? '+' : ''}${st.expectancy}R` : '--', st ? `${st.n} 筆・獲利因子 ${st.pf ?? '∞'}` : `結算 ${done}／5 筆起算`, st ? (st.expectancy > 0 ? 'var(--bull)' : 'var(--bear)') : 'var(--text3)')); } catch {}
  try { const dt = getDayTrades().filter(t => ['win', 'loss', 'flat'].includes(t.status)); const w = dt.filter(t => t.status === 'win').length; const avg = dt.length ? dt.reduce((a, t) => a + (t.netPct ?? 0), 0) / dt.length : null;
    out.push(tile('當沖勝率', dt.length ? `${(w / dt.length * 100).toFixed(0)}%` : '--', dt.length ? `${dt.length} 筆・平均淨 ${avg >= 0 ? '+' : ''}${avg.toFixed(2)}%` : '尚無結算', dt.length ? (avg > 0 ? 'var(--bull)' : 'var(--bear)') : 'var(--text3)')); } catch {}
  try { const lt = getLongTermList(); const tw = _twiiSeries?.length ? _twiiSeries[_twiiSeries.length - 1].close : null; const rows = lt.map(it => { const px = allStocks.find(x => x.id === it.id)?.analysis?.price; if (!px || !it.basePrice) return null; const ret = (px / it.basePrice - 1) * 100; return { ret, al: it.twiiBase && tw ? ret - (tw / it.twiiBase - 1) * 100 : null }; }).filter(Boolean);
    const avg = rows.length ? rows.reduce((a, r) => a + r.ret, 0) / rows.length : null; const als = rows.filter(r => r.al != null); const al = als.length ? als.reduce((a, r) => a + r.al, 0) / als.length : null;
    out.push(tile('長期名單', avg != null ? `${avg >= 0 ? '+' : ''}${avg.toFixed(1)}%` : '--', rows.length ? `${rows.length} 檔${al != null ? `・贏大盤 ${al >= 0 ? '+' : ''}${al.toFixed(1)}%` : ''}` : '尚無成員', avg != null ? (avg >= 0 ? 'var(--bull)' : 'var(--bear)') : 'var(--text3)')); } catch {}
  try { const a = computePredAccuracy(); out.push(tile('大盤方向命中', a.market.pct != null ? `${a.market.pct.toFixed(0)}%` : '--', `${a.market.n} 次已驗證${a.marketHiConf.n ? `・高信心 ${a.marketHiConf.pct.toFixed(0)}%` : ''}`, a.market.pct == null ? 'var(--text3)' : a.market.pct >= 55 ? 'var(--bull)' : 'var(--yellow)')); } catch {}
  try { const mm = marketModelTxt(); out.push(tile('歷史模型驗證', mm?.valAcc != null ? `${mm.valAcc}%` : '--', mm ? `${mm.calls} 次有把握・底率 ${mm.baseUp}%${mm.usable ? '' : '・未啟用'}` : '尚未訓練', mm?.valAcc == null ? 'var(--text3)' : mm.usable ? 'var(--bull)' : 'var(--yellow)')); } catch {}
  try { let n = 0; for (const L of [aiLossLearnings(), dayLossLearnings()]) n += (L.rules || []).filter(r => r.active).length; const b = drawdownBreaker(); const cd = systemCooldown();
    out.push(tile('學習與風控', `${n} 條已加嚴`, b.on ? '⛔ 斷路器啟動' : cd.on ? '🧊 冷卻中' : '風控正常', b.on ? 'var(--bear)' : cd.on ? 'var(--blue)' : 'var(--bull)')); } catch {}
  return `<div class="sig-strip" style="margin-bottom:8px">${out.join('')}</div>`;
}
function renderKpi() { const el = document.getElementById('kpi-body'); if (el) { try { el.innerHTML = kpiHTML(); } catch (e) { el.innerHTML = ''; } } }
// 權益曲線（累計淨 R）迷你圖：成績單上一眼看出是往上還是往下
function sparklineSVG(vals, w = 320, h = 60) {
  if (!vals || vals.length < 2) return '';
  const min = Math.min(0, ...vals), max = Math.max(0, ...vals), span = (max - min) || 1;
  const x = i => (i / (vals.length - 1) * (w - 4) + 2).toFixed(1), y = v => ((1 - (v - min) / span) * (h - 6) + 3).toFixed(1);
  const pts = vals.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  const last = vals[vals.length - 1];
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" preserveAspectRatio="none" style="display:block"><line x1="0" x2="${w}" y1="${y(0)}" y2="${y(0)}" stroke="rgba(255,255,255,0.15)" stroke-dasharray="3 3"/><polyline points="${pts}" fill="none" stroke="${last >= 0 ? '#22c55e' : '#ef4444'}" stroke-width="2"/></svg>`;
}

function renderJournal() {
  renderKpi();
  renderGrowth();
  renderEffectiveness();
  renderLearningOverview();
  renderExpectancy();
  renderJournalStats();
  renderEquityChart();
  renderJournalLessons();
  renderJournalRecords();
}

function renderJournalStats() {
  const el = document.getElementById('journal-stats-body');
  const title = document.getElementById('journal-period-title');
  if (!el) return;
  if (title) title.textContent = journalPeriod === 'month' ? '📊 每月報告' : '📊 年度報告';
  const trades = getJournal();
  if (!trades.length) { el.innerHTML = '<p style="font-size:0.8rem;color:var(--text3)">尚無已結案交易。持倉結案後（持有中頁的「📒 結案」）就會產生報告。</p>'; return; }

  const keyLen = journalPeriod === 'month' ? 7 : 4;
  const groups = {};
  trades.forEach(t => {
    const k = (t.exitDate || '').slice(0, keyLen);
    if (k) (groups[k] = groups[k] || []).push(t);
  });
  const keys = Object.keys(groups).sort().reverse();

  const wins = trades.filter(t => t.retPct > 0);
  const totalGrowth = trades.reduce((g, t) => g * (1 + t.retPct / 100), 1);
  el.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:12px">
      <div class="inst-card"><div class="inst-card-lbl">總交易次數</div><div class="inst-card-val">${trades.length}</div></div>
      <div class="inst-card"><div class="inst-card-lbl">總勝率</div><div class="inst-card-val" style="color:${wins.length / trades.length >= 0.5 ? 'var(--bull)' : 'var(--bear)'}">${(wins.length / trades.length * 100).toFixed(0)}%</div></div>
      <div class="inst-card"><div class="inst-card-lbl">累積報酬</div><div class="inst-card-val" style="color:${totalGrowth >= 1 ? 'var(--bull)' : 'var(--bear)'}">${totalGrowth >= 1 ? '+' : ''}${((totalGrowth - 1) * 100).toFixed(1)}%</div></div>
      <div class="inst-card"><div class="inst-card-lbl">平均每筆</div><div class="inst-card-val">${(trades.reduce((n, t) => n + t.retPct, 0) / trades.length).toFixed(2)}%</div></div>
    </div>
    <div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:0.78rem">
      <thead><tr style="color:var(--text3);font-size:0.68rem;text-align:left">
        <th style="padding:4px 6px">${journalPeriod === 'month' ? '月份' : '年度'}</th>
        <th style="padding:4px 6px;text-align:right">交易次數</th>
        <th style="padding:4px 6px;text-align:right">勝率</th>
        <th style="padding:4px 6px;text-align:right">期間報酬</th>
        <th style="padding:4px 6px;text-align:right">最佳 / 最差</th>
      </tr></thead>
      <tbody>${keys.map(k => {
        const g = groups[k];
        const w = g.filter(t => t.retPct > 0).length;
        const growth = (g.reduce((x, t) => x * (1 + t.retPct / 100), 1) - 1) * 100;
        const best = Math.max(...g.map(t => t.retPct)), worst = Math.min(...g.map(t => t.retPct));
        return `<tr>
          <td style="padding:5px 6px;font-family:var(--mono)">${k}</td>
          <td style="padding:5px 6px;text-align:right">${g.length}</td>
          <td style="padding:5px 6px;text-align:right;font-weight:700;color:${w / g.length >= 0.5 ? 'var(--bull)' : 'var(--bear)'}">${(w / g.length * 100).toFixed(0)}%</td>
          <td style="padding:5px 6px;text-align:right;font-family:var(--mono);color:${growth >= 0 ? 'var(--bull)' : 'var(--bear)'}">${growth >= 0 ? '+' : ''}${growth.toFixed(1)}%</td>
          <td style="padding:5px 6px;text-align:right;font-family:var(--mono);font-size:0.72rem"><span style="color:var(--bull)">+${best.toFixed(1)}%</span> / <span style="color:var(--bear)">${worst.toFixed(1)}%</span></td>
        </tr>`;
      }).join('')}</tbody>
    </table></div>`;
}

// 帳戶成長曲線（以逐筆複利計算，起點 100）
function renderEquityChart() {
  const box = document.getElementById('equity-chart');
  if (!box) return;
  const trades = [...getJournal()].sort((a, b) => (a.exitDate || '').localeCompare(b.exitDate || ''));
  if (trades.length < 2) {
    box.innerHTML = '<div class="adv-loading" style="padding-top:90px;text-align:center">至少需 2 筆已結案交易才能繪製成長曲線</div>';
    return;
  }
  const pts = [{ d: trades[0].entryDate || trades[0].exitDate, v: 100 }];
  let eq = 100;
  trades.forEach(t => { eq *= 1 + t.retPct / 100; pts.push({ d: t.exitDate, v: eq }); });

  box.innerHTML = '';
  const W = box.clientWidth || 600, H = box.clientHeight || 220;
  const dpr = window.devicePixelRatio || 1;
  const cv = document.createElement('canvas');
  cv.width = W * dpr; cv.height = H * dpr;
  cv.style.cssText = `width:${W}px;height:${H}px;display:block`;
  box.appendChild(cv);
  const ctx = cv.getContext('2d');
  ctx.scale(dpr, dpr);

  const padL = 8, padR = 52, padT = 14, padB = 22;
  const vs = pts.map(p => p.v);
  const hi = Math.max(...vs) * 1.02, lo = Math.min(...vs) * 0.98;
  const x = i => padL + i / (pts.length - 1) * (W - padL - padR);
  const y = v => padT + (hi - v) / (hi - lo || 1) * (H - padT - padB);

  ctx.font = '10px monospace';
  for (let g = 0; g <= 3; g++) {
    const v = hi - (hi - lo) * g / 3, gy = y(v);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(W - padR, gy); ctx.stroke();
    ctx.fillStyle = '#64748b'; ctx.fillText(v.toFixed(0), W - padR + 6, gy + 3);
  }
  // 基準線 100
  const by = y(100);
  ctx.strokeStyle = 'rgba(148,163,184,0.35)'; ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(padL, by); ctx.lineTo(W - padR, by); ctx.stroke(); ctx.setLineDash([]);

  const up = eq >= 100;
  const line = up ? '#22c55e' : '#ef4444';
  const grad = ctx.createLinearGradient(0, padT, 0, H - padB);
  grad.addColorStop(0, up ? 'rgba(34,197,94,0.25)' : 'rgba(239,68,68,0.25)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.beginPath();
  pts.forEach((p, i) => i ? ctx.lineTo(x(i), y(p.v)) : ctx.moveTo(x(i), y(p.v)));
  ctx.strokeStyle = line; ctx.lineWidth = 2; ctx.stroke();
  ctx.lineTo(x(pts.length - 1), H - padB); ctx.lineTo(x(0), H - padB); ctx.closePath();
  ctx.fillStyle = grad; ctx.fill();

  ctx.fillStyle = line; ctx.font = 'bold 12px monospace';
  ctx.fillText(`${eq >= 100 ? '+' : ''}${(eq - 100).toFixed(1)}%`, padL + 4, padT + 12);
  ctx.fillStyle = '#64748b'; ctx.font = '10px monospace';
  ctx.fillText(pts[0].d ?? '', padL, H - 6);
  const lastLbl = pts[pts.length - 1].d ?? '';
  ctx.fillText(lastLbl, W - padR - ctx.measureText(lastLbl).width, H - 6);
}

function renderJournalLessons() {
  const el = document.getElementById('journal-lessons-body');
  if (!el) return;
  const pat = journalInsights();
  const manual = getJournal().filter(t => t.lesson).slice(-5).reverse();
  if (!pat.length && !manual.length) {
    el.innerHTML = '<p style="font-size:0.8rem;color:var(--text3)">尚無可歸納的教訓。結案的虧損交易累積後，系統會自動找出重複犯的錯；你也可以在交易紀錄頁為每筆寫下心得。</p>';
    return;
  }
  el.innerHTML = `
    ${pat.map(p => `<div style="padding:9px 12px;border-radius:8px;background:${p.grade === 'firm' ? 'rgba(245,158,11,0.07)' : 'rgba(255,255,255,0.03)'};border-left:3px solid ${p.grade === 'firm' ? 'var(--yellow)' : 'var(--text3)'};margin-bottom:7px">
      <div style="font-size:0.8rem;font-weight:700;color:${p.grade === 'firm' ? 'var(--yellow)' : 'var(--text3)'}">${p.grade === 'firm' ? '⚠' : '👁'} ${p.label}（虧損 ${p.n} 筆${p.grade === 'firm' ? '' : '・觀察中'}）</div>
      <div style="font-size:0.76rem;color:var(--text2);margin-top:3px;line-height:1.6">${p.advice}<br>
        <span style="color:var(--text3);font-size:0.7rem">${p.grade === 'firm' ? '樣本已滿 5 筆 — 正式警告，相同情境再出現時進場建議會直接提醒' : `樣本僅 ${p.n} 筆，統計上不足以下結論 — 滿 5 筆升級為正式警告`}</span></div>
    </div>`).join('')}
    ${manual.map(t => `<div style="padding:8px 12px;border-radius:8px;background:rgba(255,255,255,0.02);margin-bottom:6px">
      <div style="font-size:0.74rem;color:var(--text3)">${t.name}（${t.retPct >= 0 ? '+' : ''}${t.retPct}%・${t.reason}）</div>
      <div style="font-size:0.79rem;color:var(--text1);margin-top:2px">✍️ ${t.lesson}</div>
    </div>`).join('')}`;
}

function renderJournalRecords() {
  const el = document.getElementById('journal-records-body');
  if (!el) return;
  const trades = getJournal();
  if (!trades.length) { el.innerHTML = '<p style="font-size:0.8rem;color:var(--text3)">尚無已結案交易。</p>'; return; }
  el.innerHTML = [...trades].reverse().map((t, ri) => {
    const idx = trades.length - 1 - ri;
    const win = t.retPct >= 0;
    const c = win ? 'var(--bull)' : 'var(--bear)';
    return `
    <div style="padding:11px 13px;border-radius:9px;background:${c}0a;border-left:3px solid ${c};margin-bottom:9px">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <strong style="font-size:0.86rem;cursor:pointer" onclick="openStock('${t.id}')">${t.name} <span style="color:var(--text3);font-size:0.72rem">${t.id}</span></strong>
        <span style="font-size:0.7rem;padding:1px 8px;border-radius:9px;background:${c}22;color:${c};font-weight:700">${t.reason}</span>
        ${t.src ? `<span style="font-size:0.62rem;padding:1px 7px;border-radius:8px;background:${t.src === 'manual' ? 'rgba(245,158,11,0.14)' : 'rgba(0,212,255,0.12)'};color:${t.src === 'manual' ? 'var(--yellow)' : 'var(--blue)'}">${t.src === 'manual' ? '自行購入' : 'AI 建議'}</span>` : ''}
        ${t.kind ? `<span style="font-size:0.62rem;padding:1px 7px;border-radius:8px;background:rgba(255,255,255,0.07);color:var(--text2)">${t.kind === 'day' ? '當沖單' : '長線單'}</span>` : ''}
        <span style="margin-left:auto;font-family:var(--mono);font-weight:800;color:${c}">${win ? '+' : ''}${t.retPct}%</span>
      </div>
      <div style="font-size:0.72rem;color:var(--text3);margin-top:4px;font-family:var(--mono)">
        ${t.entryDate} 進場 ${t.entry} → ${t.exitDate} 出場 ${t.exit}
        ${t.divAdj ? `　<span style="color:var(--blue)">含息 ${t.divAdj} 元還原</span>` : ''}
        ${t.stars ? `　<span style="color:var(--yellow);letter-spacing:1px">${'★'.repeat(t.stars)}${'☆'.repeat(5 - t.stars)}</span>` : ''}
      </div>
      ${t.stars && t.stars < 3 && t.review?.length ? `<div style="margin-top:6px;padding:8px 11px;border-radius:8px;background:rgba(245,158,11,0.07);border-left:3px solid var(--yellow)">
        <div style="font-size:0.7rem;font-weight:700;color:var(--yellow)">⚠ 評分低於 3 星 — 可改進重點</div>
        <div style="font-size:0.74rem;color:var(--text2);margin-top:3px;line-height:1.7">${t.review.map(n => `・${n}`).join('<br>')}</div>
      </div>` : ''}
      ${t.ctx ? `<div style="font-size:0.73rem;color:var(--text3);margin-top:5px;line-height:1.6">
        <span style="color:var(--text2)">進場時情境：</span>${t.ctx.stance ?? '--'}｜評分 ${t.ctx.score ?? '--'}｜RSI ${t.ctx.rsi ?? '--'}｜一致性 ${t.ctx.agr != null ? (t.ctx.agr * 100).toFixed(0) + '%' : '--'}｜大盤 ${t.ctx.mktNorm ?? '--'}
        ${t.ctx.reasons?.length ? `<br><span style="color:var(--bull)">當時看多：</span>${t.ctx.reasons.join('・')}` : ''}
        ${!win && t.ctx.warns?.length ? `<br><span style="color:var(--bear)">當時已有的警告：</span>${t.ctx.warns.join('・')} ← 檢討起點</span>` : ''}
      </div>` : ''}
      <div style="margin-top:7px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">
        <button class="btn-ghost" style="padding:3px 12px;font-size:0.72rem" onclick="setLesson(${idx})">✎ 教訓</button>
        ${t.lesson ? `<span style="font-size:0.76rem;color:var(--text1)">✍️ ${t.lesson}</span>` : '<span style="font-size:0.72rem;color:var(--text3)">（尚未寫下這筆學到什麼）</span>'}
      </div>
    </div>`;
  }).join('');
}

// ── AI 預測準確度追蹤 ───────────────────────────────────────────────────────
// 系統每天做多空預測與挑重點股，但過去從不記錄、也不驗證對錯。
// 這裡把每日預測存檔，7 天後自動比對實際結果並計分 → 準確度可被衡量。

const PRED_KEY = 'pred-log';
const PRED_HOLD_DAYS = 7; // 預測驗證期（日曆日，約 5 個交易日）

function getPredLog() {
  try { return JSON.parse(localStorage.getItem(PRED_KEY) || '[]'); } catch { return []; }
}
function savePredLog(log) {
  try { localStorage.setItem(PRED_KEY, JSON.stringify(log.slice(-400))); } catch {}
}

// 大盤近 20 日報酬（供相對強弱計算）
let _twiiSeries = null; // 由 fetchTWIIHistory 填入，供同步計算使用
function marketRet20() {
  const from = arr => arr.length >= 21
    ? (arr[arr.length-1] - arr[arr.length-21]) / arr[arr.length-21] * 100 : null;
  if (_twiiSeries?.length) {
    const r = from(_twiiSeries.map(b => b.close).filter(v => v > 0));
    if (r != null) return r;
  }
  try {
    const rows = cacheGet('cache:turnover', 24 * 60 * 60 * 1000);
    const r = from((rows || []).map(r => r.index).filter(v => v > 0));
    if (r != null) return r;
  } catch {}
  const t = outlookData.factors?.find(f => f.sym === '^TWII');
  return t?.chg5 != null ? t.chg5 * 2 : null; // 退而求其次：5 日報酬概估
}

function twiiLevel() {
  const f = outlookData.factors?.find(x => x.sym === '^TWII');
  return f?.price ?? null;
}

// ── 大盤方向機率模型：以自己的預測記錄做校準（單純貝氏）────────────────
// 特徵＝各成分當下的方向（+／−／0）與盤性；標籤＝7 日後大盤實際漲跌。
// 樣本少時自動退回底率（Laplace 平滑），不會因為 5 筆就喊 90%。
// 用途：機率落在 42%~58% 之間＝沒把握 → 當天方向預測記「中性」不計分（棄權比亂猜準）。
function marketDirProbability(comps, kind) {
  const log = getPredLog().filter(p => p.resolved && p.market && p.market.hit != null && p.comps && p.market.actualChg != null);
  const up = log.filter(p => p.market.actualChg > 0), dn = log.filter(p => p.market.actualChg <= 0);
  const n = log.length;
  if (n < 8 || !comps) return { prob: null, n, txt: `校準樣本累積中（${n}/8）` };
  const prior = (up.length + 1) / (n + 2);
  const sgn = v => v > 0.1 ? '+' : v < -0.1 ? '-' : '0';
  let logit = Math.log(prior / (1 - prior));
  const used = [];
  for (const [k, v] of Object.entries(comps)) {
    const f = sgn(v);
    const cu = up.filter(p => p.comps[k] != null && sgn(p.comps[k]) === f).length, cd = dn.filter(p => p.comps[k] != null && sgn(p.comps[k]) === f).length;
    const pu = (cu + 1) / (up.length + 3), pd = (cd + 1) / (dn.length + 3);   // Laplace（三類別）
    logit += Math.log(pu / pd); used.push(k);
  }
  if (kind) {
    const cu = up.filter(p => p.market.kind === kind).length, cd = dn.filter(p => p.market.kind === kind).length;
    logit += Math.log(((cu + 1) / (up.length + 3)) / ((cd + 1) / (dn.length + 3)));
  }
  // 單純貝氏會過度自信（特徵相關）→ 以 0.5 的溫度把 logit 壓回來
  const prob = 1 / (1 + Math.exp(-logit * 0.5));
  const pct = Math.round(prob * 100);
  const abstain = pct >= 42 && pct <= 58;
  return { prob: +prob.toFixed(3), pct, n, abstain, used: used.length,
           txt: `未來 7 日上漲機率 ${pct}%（依 ${n} 筆已驗證預測校準${abstain ? '；接近五五波，方向預測記中性' : ''}）` };
}

// ── 大盤歷史校準模型：拿 14 個月加權指數日線，回答「現在這種型態，未來 5 日漲的機率多少」 ──
// 預測記錄每天只有一筆、要累積好幾個月才有樣本；歷史日線一次就有 ~280 個樣本。
// 做法：每天算 7 個技術特徵（均線結構、5 日／20 日動能、RSI 區、乖離 EMA20、ADX 趨勢、波動位階、距 20 日高），
// 分箱後做單純貝氏（Laplace 平滑、溫度 0.5），前 70% 訓練、後 30% 驗證；驗證段命中率誠實顯示，
// 低於 52% 代表沒有優勢，就不拿它決定方向。
let _twiiLong = null;
const MKT_MODEL_KEY = 'mkt-hist-model';
function marketFeaturesAt(bars, i) {
  if (i < 60) return null;
  const c = bars.map(b => b.close), h = bars.map(b => b.high), l = bars.map(b => b.low);
  const e20 = btEMA(c.slice(0, i + 1), 20), e60 = btEMA(c.slice(0, i + 1), 60);
  const rsi = btRSI(c.slice(0, i + 1))[i];
  const adx = btADX(h.slice(0, i + 1), l.slice(0, i + 1), c.slice(0, i + 1))[i];
  const px = c[i];
  const ma = px > e20[i] && e20[i] > e60[i] ? 'bull' : px < e20[i] && e20[i] < e60[i] ? 'bear' : 'mixed';
  const r5 = (px - c[i - 5]) / c[i - 5] * 100, r20 = (px - c[i - 20]) / c[i - 20] * 100;
  const ext = (px / e20[i] - 1) * 100;
  const hi20 = Math.max(...h.slice(i - 19, i + 1)); const dHi = (px - hi20) / hi20 * 100;
  const tr = []; for (let k = i - 59; k <= i; k++) tr.push((h[k] - l[k]) / c[k]);
  const atr = tr.slice(-14).reduce((a, b) => a + b, 0) / 14, sorted = [...tr].sort((a, b) => a - b);
  const volP = sorted.findIndex(v => v >= atr) / sorted.length;
  return {
    ma, mom5: r5 > 1.5 ? 'up' : r5 < -1.5 ? 'dn' : 'flat', mom20: r20 > 4 ? 'up' : r20 < -4 ? 'dn' : 'flat',
    rsi: rsi == null ? 'mid' : rsi >= 65 ? 'hot' : rsi <= 35 ? 'cold' : 'mid',
    ext: ext > 3 ? 'far' : ext < -3 ? 'below' : 'near',
    adx: adx == null ? 'weak' : adx >= 25 ? 'trend' : 'weak',
    vol: volP >= 0.8 ? 'high' : volP <= 0.3 ? 'low' : 'mid',
    nearHi: dHi >= -1 ? 'athigh' : dHi <= -5 ? 'far' : 'mid',
  };
}
function nbTrain(samples) {
  const keys = Object.keys(samples[0].f);
  const up = samples.filter(x => x.y), dn = samples.filter(x => !x.y);
  const tab = {};
  for (const k of keys) { tab[k] = {}; for (const x of samples) { const v = x.f[k]; tab[k][v] = tab[k][v] || { u: 0, d: 0 }; tab[k][v][x.y ? 'u' : 'd']++; } }
  return { keys, nUp: up.length, nDn: dn.length, tab };
}
function nbProb(model, f) {
  const prior = (model.nUp + 1) / (model.nUp + model.nDn + 2);
  let logit = Math.log(prior / (1 - prior));
  for (const k of model.keys) {
    const cell = model.tab[k]?.[f[k]] || { u: 0, d: 0 };
    const nv = Object.keys(model.tab[k] || {}).length || 3;
    logit += Math.log(((cell.u + 1) / (model.nUp + nv)) / ((cell.d + 1) / (model.nDn + nv)));
  }
  return 1 / (1 + Math.exp(-logit * 0.5));
}
// ── 大盤擴充特徵模型 ─────────────────────────────────────────────────────
// 外資期貨、選擇權 P/C、全市場漲跌家數、國際連動、法人合計、成交量能 —— 網站每天都有抓，
// 卻只放在規則式研判裡，沒有進入會學習的模型（官方沒有這些的長歷史，只能自己每天記）。
// 累積 60 筆已結算預測後，以前 70% 訓練、後 30% 驗證；驗證段有把握時命中 ≥56%（≥10 次）才採用。
const MKT_EXT_MIN = 60;
function marketExtFeatures() {
  const o = {};
  const d = outlookData.derivs;
  const fn = d?.ftx?.net; o.fut = fn == null ? 'na' : fn >= 10000 ? 'long' : fn <= -10000 ? 'short' : 'flat';
  const pr = d?.pcr?.ratio; o.pcr = pr == null ? 'na' : pr >= 1.2 ? 'hi' : pr <= 0.8 ? 'lo' : 'mid';
  const mb = (() => { try { return marketBreadthAll(); } catch { return null; } })(); o.br = !mb ? 'na' : mb.ratio >= 0.6 ? 'up' : mb.ratio <= 0.4 ? 'dn' : 'mid';
  const ic = (outlookData.regime?.comps || []).find(c => c.k === '國際連動'); o.intl = !ic ? 'na' : ic.score > 0.2 ? 'up' : ic.score < -0.2 ? 'dn' : 'mid';
  const it = outlookData.instTotal; const net = it ? (it.foreign || 0) + (it.investment || 0) : null; o.inst = net == null ? 'na' : net > 5000 ? 'buy' : net < -5000 ? 'sell' : 'flat';
  const tv = outlookData.turnover?.ratio; o.tv = tv == null ? 'na' : tv >= 1.2 ? 'hi' : tv <= 0.8 ? 'lo' : 'mid';
  return Object.values(o).every(v => v === 'na') ? null : o;
}
function marketExtModel() {
  const S0 = getPredLog().filter(p => p.x && p.market?.actualChg != null && Math.abs(p.market.actualChg) >= 0.5)
    .sort((a, b) => String(a.date).localeCompare(String(b.date)))
    .map(p => ({ f: p.x, y: p.market.actualChg > 0 }));
  if (S0.length < MKT_EXT_MIN) return { n: S0.length, need: MKT_EXT_MIN, usable: false };
  const cut = Math.floor(S0.length * 0.7);
  const m1 = nbTrain(S0.slice(0, cut));
  let calls = 0, hit = 0;
  for (const x of S0.slice(cut)) { const p = nbProb(m1, x.f); if (p >= 0.58 || p <= 0.42) { calls++; if ((p > 0.5) === x.y) hit++; } }
  const valAcc = calls ? Math.round(hit / calls * 100) : null;
  const usable = calls >= 10 && valAcc >= 56;
  const mAll = nbTrain(S0);
  const fNow = (() => { try { return marketExtFeatures(); } catch { return null; } })();
  const probNow = fNow ? +nbProb(mAll, fNow).toFixed(3) : null;
  return { n: S0.length, calls, valAcc, usable, probNow };
}
function marketHistModel(retrain = false) {
  let cached = null; try { cached = JSON.parse(localStorage.getItem(MKT_MODEL_KEY) || 'null'); } catch {}
  const bars = _twiiLong;
  if (!bars || bars.length < 120) return cached;
  const today = twClock().date;
  if (!retrain && cached?.at && tradingDaysBetween(cached.at, today) < 5 && cached.model) return cached;
  const H = 5;
  const samples = [];
  for (let i = 60; i < bars.length - H; i++) {
    const f = marketFeaturesAt(bars, i); if (!f) continue;
    samples.push({ f, y: bars[i + H].close > bars[i].close, t: bars[i].time });
  }
  if (samples.length < 80) return cached;
  const cut = Math.floor(samples.length * 0.7);
  const train = samples.slice(0, cut), val = samples.slice(cut);
  const m = nbTrain(train);
  let hit = 0, calls = 0, hitAll = 0;
  for (const x of val) { const p = nbProb(m, x.f); if (p >= 0.55 || p <= 0.45) { calls++; if ((p >= 0.55) === x.y) hit++; } if ((p >= 0.5) === x.y) hitAll++; }
  const valAcc = calls ? +(hit / calls * 100).toFixed(1) : null;
  const valAccAll = +(hitAll / val.length * 100).toFixed(1);
  const baseUp = +(val.filter(x => x.y).length / val.length * 100).toFixed(1);
  // 特徵優勢：各特徵值的歷史上漲率（訓練段），供「為什麼這樣判」的說明
  const edges = [];
  for (const k of m.keys) for (const [v, c] of Object.entries(m.tab[k])) { const n = c.u + c.d; if (n >= 15) edges.push({ k, v, n, up: +(c.u / n * 100).toFixed(0) }); }
  const full = nbTrain(samples);   // 上線用全段資料（驗證段成績已另外算過）
  const fNow = marketFeaturesAt(bars, bars.length - 1);
  const prob = fNow ? +nbProb(full, fNow).toFixed(3) : null;
  const out = { at: today, n: samples.length, nVal: val.length, calls, valAcc, valAccAll, baseUp, edges, model: full, fNow, prob, pct: prob != null ? Math.round(prob * 100) : null, lastBar: bars[bars.length - 1].time };
  try { localStorage.setItem(MKT_MODEL_KEY, JSON.stringify(out)); } catch {}
  return out;
}
const FEAT_NAME = { ma: '均線結構', mom5: '5 日動能', mom20: '20 日動能', rsi: 'RSI 區', ext: '乖離 EMA20', adx: 'ADX', vol: '波動位階', nearHi: '距 20 日高' };
const FEAT_VAL = { bull: '多頭排列', bear: '空頭排列', mixed: '糾結', up: '向上', dn: '向下', flat: '持平', hot: '過熱', cold: '超賣', mid: '中性', far: '偏離', below: '跌破', near: '貼近', trend: '有趨勢', weak: '無趨勢', high: '高', low: '低', athigh: '在高點' };
function marketModelTxt() {
  const mm = marketHistModel();
  if (!mm?.model) return null;
  const usable = mm.valAcc != null && mm.calls >= 20 && mm.valAcc >= 52;
  const why = mm.fNow ? Object.entries(mm.fNow).map(([k, v]) => { const e = mm.edges.find(x => x.k === k && x.v === v); return `${FEAT_NAME[k]}${FEAT_VAL[v] || v}${e ? `（歷史上漲率 ${e.up}%）` : ''}`; }).slice(0, 4).join('、') : '';
  return { ...mm, usable, txt: `歷史校準：未來 5 日上漲機率 ${mm.pct}%（14 個月 ${mm.n} 筆訓練，驗證段有把握時命中 ${mm.valAcc ?? '--'}%／${mm.calls} 次，全部 ${mm.valAccAll}%，期間底率 ${mm.baseUp}%）${usable ? '' : ' — 驗證段無優勢，不用來決定方向'}`, why };
}
// 大盤走勢位置：距 20／60 日高低、最近支撐壓力 —— 給「現在在哪裡」而不只是「偏多偏空」
function marketPositionTxt() {
  const b = _twiiSeries; if (!b || b.length < 60) return null;
  const c = b.map(x => x.close), h = b.map(x => x.high), l = b.map(x => x.low);
  const px = c[c.length - 1];
  const hi20 = Math.max(...h.slice(-20)), lo20 = Math.min(...l.slice(-20)), hi60 = Math.max(...h.slice(-60)), lo60 = Math.min(...l.slice(-60));
  let sup = null, res = null; try { const sr = calcSR(b); sup = sr.supports?.[0]; res = sr.resistances?.find(v => v > px * 1.003); } catch {}
  return `指數位置：距 20 日高 ${((px - hi20) / hi20 * 100).toFixed(1)}%、距 20 日低 +${((px - lo20) / lo20 * 100).toFixed(1)}%；60 日區間 ${Math.round(lo60).toLocaleString()}～${Math.round(hi60).toLocaleString()}${sup ? `；支撐 ${Math.round(sup).toLocaleString()}` : ''}${res ? `／壓力 ${Math.round(res).toLocaleString()}` : ''}`;
}

// 機率校準表：模型說 60% 的那些天，實際有幾成真的漲？（校準好的模型，這兩個數字會接近）
function modelCalibration() {
  const rows = getPredLog().filter(p => p.resolved && p.market?.prob != null && p.market.actualChg != null);
  if (rows.length < 10) return { n: rows.length, buckets: [] };
  const def = [['≤40%', 0, 0.40], ['40~50%', 0.40, 0.50], ['50~60%', 0.50, 0.60], ['≥60%', 0.60, 1.01]];
  const buckets = def.map(([label, lo, hi]) => { const b = rows.filter(p => p.market.prob >= lo && p.market.prob < hi); const up = b.filter(p => p.market.actualChg > 0).length; return { label, n: b.length, up: b.length ? Math.round(up / b.length * 100) : null, avgProb: b.length ? Math.round(b.reduce((a, p) => a + p.market.prob, 0) / b.length * 100) : null }; });
  return { n: rows.length, buckets };
}
// 滾動成績：每 N 筆的勝率／命中率序列，看學習有沒有讓曲線往上
function rollingSeries(arr, isWin, win = 10) {
  const out = [];
  for (let i = win; i <= arr.length; i++) { const w = arr.slice(i - win, i); out.push(+(w.filter(isWin).length / win * 100).toFixed(0)); }
  return out;
}
// ── 學習迴路體檢：每條學習路徑現在有沒有接上、樣本多少、正在改什麼 ────────────
// 讓使用者看得到「學習」不是口號：哪條迴路在動、哪條還在等樣本、哪條回退過。
function learnLoopReport() {
  const L = [];
  const add = (k, name, state, n, effect, link) => L.push({ k, name, state, n, effect, link });
  // ① 波段止損原因 → 進場門檻
  try {
    const AF = aiLearnedFilters();
    const done = getAiSignals().filter(t => ['win', 'loss'].includes(t.status)).length;
    const rev = Object.entries(learnStateAll()).filter(([k, v]) => k.startsWith('swing:') && v.reverted).length;
    add('swing-learn', '波段止損原因 → 進場門檻', AF.learned.length ? 'on' : done >= 5 ? 'wait' : 'acc', `${done} 筆結算`,
      AF.learned.length ? `已加嚴 ${AF.learned.length} 條：${AF.learned.join('、')}${rev ? `；曾回退 ${rev} 條` : ''}` : '尚無情境達啟用門檻（40 筆內 ≥5 次且占 ≥30%）', 'evalEntry learned 門檻');
  } catch {}
  // ② 品質因子權重
  try {
    const adj = factorWeightAdj(outlookData.regime?.kind);
    const ch = Object.entries(adj).filter(([, v]) => v !== 1);
    add('factor', '進場品質因子權重校正', ch.length ? 'on' : 'acc', `${getAiSignals().filter(t => ['win', 'loss'].includes(t.status) && t.ctx?.q).length} 筆有因子快照`,
      ch.length ? ch.map(([k, v]) => `${k} ×${v}`).join('、') : '各因子區分力尚未達調整條件', 'entryQuality 因子加權');
  } catch {}
  // ③ A 級門檻校準
  try { const c = qualityCutAdj(); add('cut', 'A 級門檻自我校準', c.adj ? 'on' : 'acc', `${c.loN + c.hiN} 筆`, c.txt, 'entryEnv aCut'); } catch {}
  // ④ 證據家族校正（實倉＋日評）
  try {
    const acc = familyAccuracy(), daily = familyAccuracyDaily(), adj = familyCapAdj();
    const tradeN = Object.values(acc).reduce((a, b) => Math.max(a, b.n), 0), dailyN = Object.values(daily).reduce((a, b) => Math.max(a, b.n), 0);
    const parts = Object.entries(adj).map(([f, v]) => `${FAMILY_NAME[f] || f} ×${v}`);
    const accTxt = Object.entries(daily).filter(([, v]) => v.n >= 60).sort((a, b) => b[1].pct - a[1].pct).map(([f, v]) => `${FAMILY_NAME[f] || f} ${v.pct}%`).join('、');
    add('family', '證據家族命中率 → 研判權重（籌碼／技術／量能／動能／基本面／新聞）', parts.length ? 'on' : 'acc', `實倉 ${tradeN} 筆、日評 ${dailyN} 股日`,
      (parts.length ? `上限校正：${parts.join('、')}` : '樣本累積中（實倉 ≥15 或日評 ≥60）') + (accTxt ? `｜日評命中率：${accTxt}` : ''), 'buildManagerAnalysis 家族上限');
  } catch {}
  // ④b 推薦門檻實證
  try {
    const G = gateEffectiveness(); const judged = G.gates.filter(g => g.verdict !== 'acc' && g.verdict !== 'sys');
    const loose = judged.filter(g => g.verdict === 'loose').map(g => g.name);
    add('gates', '推薦門檻實證（被擋掉的股票之後表現）', judged.length ? (loose.length ? 'warn' : 'on') : 'acc', `${G.rows} 股日`,
      judged.length ? `已判定 ${judged.length} 道：有效 ${judged.filter(g => g.verdict === 'good').length}、可能多餘 ${loose.length}${loose.length ? `（${loose.join('、')}）` : ''}` : `每道需 ${GATE_MIN_N} 筆樣本才判定`, '只報告，放寬由人決定');
  } catch {}
  // ④c A 級門檻階梯（A 實單＋B 對照組）
  try {
    const L2 = qualityLadder(); const tot = L2.reduce((a, b) => a + b.n, 0);
    add('ladder', 'A 級門檻階梯（B 級對照組同規則模擬）', tot >= 20 ? 'on' : 'acc', `${tot} 筆結算`, L2.map(b => `${b.label} 分：${b.n ? `勝 ${b.win}%／平均 ${b.avg}%（n=${b.n}）` : '—'}`).join('｜'), 'qualityCutAdj 參考');
  } catch {}
  // ④d 停利到達率
  try { const RS = reachStats(); add('reach', '停利到達率 → 第一目標校準', RS.n >= 15 ? 'on' : 'acc', `${RS.n} 筆結算`, RS.n >= 15 ? `中位數最大有利波動 ${RS.q(0.5)?.toFixed(2)}R；1R 到達 ${Math.round(RS.prob(1) * 100)}%、2R 到達 ${Math.round(RS.prob(2) * 100)}%；目標到達率 <35% 時自動拉近` : '需 15 筆結算才校準', 'buildEntryPlan 目標'); } catch {}
  // ④e 大盤擴充特徵模型
  try { const em = marketExtModel(); add('mktx', '大盤擴充特徵模型（期貨／P/C／全市場寬度／國際／法人／量能）', em.n < MKT_EXT_MIN ? 'acc' : em.usable ? 'on' : 'warn', `${em.n}/${MKT_EXT_MIN} 筆`, em.n < MKT_EXT_MIN ? '每天記錄特徵，累積 60 筆已結算預測後開始訓練' : `驗證段命中 ${em.valAcc ?? '--'}%（${em.calls} 次）${em.usable ? `，參與方向判定；目前上漲機率 ${Math.round((em.probNow ?? 0.5) * 100)}%` : '，無優勢不採用'}`, 'recordPredictions'); } catch {}
  // ⑤ 支撐壓力命中率 → 停損緩衝
  try { const st = srStats(); add('sr', '支撐／壓力命中率 → 停損緩衝', st.supN >= 30 ? 'on' : 'acc', `支撐測試 ${st.supN} 次、壓力測試 ${st.resN} 次`, st.supN ? `支撐守住 ${st.supPct}%、壓力守住 ${st.resPct ?? '--'}%${st.supN >= 30 && st.supPct < 50 ? '（偏低 → 停損多留 1%）' : ''}` : '尚無被測試的支撐壓力樣本', 'buildEntryPlan 停損'); } catch {}
  // ⑥ 波段實驗室
  try {
    const r = swingLabResult(); const cs = currentSwingStrategy();
    add('swinglab', '波段實驗室 → 盤性冠軍策略與調參', r ? (cs?.noEdge ? 'warn' : 'on') : 'acc', r ? `${r.universe} 檔日 K，${r.at}` : '尚未執行',
      r ? `現用「${cs?.name || '--'}」${cs?.tuned ? `（調參：停損 ${cs.tuned.stopATR ?? '--'}×ATR、目標 ${cs.tuned.targetR ?? '--'}R）` : ''}${cs?.noEdge ? '｜目前盤性無經驗證優勢，停發' : ''}` : '掃描後自動排程（桌機、非盤中）', 'entryEnv strategy');
  } catch {}
  // ⑦ 當沖實驗室與勝率參數
  try {
    const r = getStrategyRank(); const ap = activeStrategyParams();
    const g = r?.all?.filter(x => x.grid?.adopted) || [];
    add('daylab', '當沖實驗室 → 現行策略與勝率最高參數', r ? 'on' : 'acc', r ? `${r.universe} 檔，${r.at}` : '尚未執行',
      r ? `現行「${ap.name}」停損 ${ap.stopPct}%、停利 ${ap.tgtR}R、量 ${ap.volX}×${g.length ? `｜勝率參數已採用 ${g.length} 組` : '｜勝率參數未達採用條件'}` : '掃描後自動排程', 'computeDayTradePicks SP');
  } catch {}
  // ⑧ 當沖止損學習
  try { const L2 = dayLossLearnings(); const f = dayLearnedFilters(); const on = Object.entries(f).filter(([k, v]) => v === true || (k === 'minAtr' && v > 1.8) || (k === 'minTurnover' && v > 2e8) || (k === 'minIrs' && v > 0)).map(([k]) => k);
    add('daylearn', '當沖止損原因 → 候選門檻', on.length ? 'on' : L2.insufficient ? 'acc' : 'wait', `${L2.total} 筆結算、${L2.n} 筆止損`, on.length ? `已加嚴：${on.join('、')}` : L2.insufficient ? '需 3 筆止損才開始歸納' : '有歸納但未達啟用門檻', 'computeDayTradePicks LF'); } catch {}
  // ⑨ 大盤模型與校準
  try { const mm = marketModelTxt(); const cal = modelCalibration(); add('mkt', '大盤歷史模型 → 方向預測', mm ? (mm.usable ? 'on' : 'warn') : 'acc', mm ? `${mm.n} 筆訓練、${cal.n} 筆校準` : '尚無 14 個月大盤資料', mm ? `${mm.usable ? '驗證段有優勢，參與方向判定' : '驗證段無優勢，不用來決定方向'}（命中 ${mm.valAcc ?? '--'}%）` : '等 TWII 長歷史載入', 'recordPredictions'); } catch {}
  // ⑩ 回撤控制
  try { const cd = systemCooldown(), br = drawdownBreaker(); add('dd', '回撤控制（冷卻→斷路器→移動停損）', br?.on ? 'warn' : cd?.on ? 'warn' : 'on', '—', br?.on ? br.txt : cd?.on ? `冷卻中：新倉減半（${cd.txt || ''}）` : '未觸發，正常出手', 'entryEnv／buildEntryPlan sizing'); } catch {}
  // ⑪ 資料來源健檢
  try { const a = getSourceAudit(); add('src', '資料來源健檢 → 來源順序', a ? (a.bad?.length ? 'warn' : 'on') : 'acc', a ? `${a.okCount}/${a.total} 條正常` : '尚未健檢', a ? (a.bad?.length ? `${a.bad.length} 條無資料，已改用其他來源：${a.bad.join('、')}` : '全部類別皆有來源供應') : '掃描後自動執行', 'ohlcvSourceOrder'); } catch {}
  return L;
}
function learnLoopHTML() {
  const L = learnLoopReport();
  if (!L.length) return '';
  const col = { on: 'var(--bull)', warn: 'var(--yellow)', wait: 'var(--yellow)', acc: 'var(--text3)' };
  const lbl = { on: '✓ 運作中', warn: '⚠ 注意', wait: '⏳ 等門檻', acc: '… 累積中' };
  const onN = L.filter(x => x.state === 'on').length;
  return `<div style="padding:8px 10px;border-radius:8px;background:rgba(255,255,255,0.02);margin-bottom:8px">
    <div style="font-size:0.72rem;font-weight:700;color:var(--text1);margin-bottom:4px">🔗 學習迴路體檢 <span style="font-size:0.64rem;color:var(--text3);font-weight:400">${onN}/${L.length} 條已接回決策；每條都寫明樣本、現在改了什麼、接在哪裡</span></div>
    ${L.map(x => `<div style="display:flex;gap:8px;align-items:flex-start;padding:4px 0;border-top:1px solid rgba(255,255,255,0.04);font-size:0.7rem;line-height:1.5"><span style="flex:none;width:68px;color:${col[x.state]};font-weight:700">${lbl[x.state]}</span><div style="flex:1;color:var(--text2)"><b style="color:var(--text1)">${x.name}</b>　<span style="color:var(--text3)">${x.n}</span><br>${x.effect}<span style="color:var(--text3)">　→ ${x.link}</span></div></div>`).join('')}
  </div>`;
}

function growthHTML() {
  const sig = getAiSignals().filter(t => ['win', 'loss'].includes(t.status)).sort((a, b) => String(a.exitDate).localeCompare(String(b.exitDate)));
  const sw = rollingSeries(sig, t => t.status === 'win', 10);
  const preds = getPredLog().filter(p => p.resolved && p.market && p.market.hit != null);
  const mk = rollingSeries(preds, p => p.market.hit === true, 10);
  const cal = modelCalibration();
  const log = getLearnLog().slice(-12).reverse();
  const line = (lbl, series, sub) => series.length >= 2
    ? `<div style="flex:1;min-width:220px;padding:8px 10px;border-radius:8px;background:rgba(255,255,255,0.02)"><div style="font-size:0.68rem;color:var(--text3)">${lbl}（最近 10 筆滾動，${series.length} 點）：目前 <b style="color:${series[series.length - 1] >= 50 ? 'var(--bull)' : 'var(--bear)'}">${series[series.length - 1]}%</b>${series.length >= 4 ? `，較起點 ${series[series.length - 1] - series[0] >= 0 ? '+' : ''}${series[series.length - 1] - series[0]}pp` : ''}</div>${sparklineSVG(series.map(v => v - 50), 300, 46)}<div style="font-size:0.62rem;color:var(--text3)">${sub}</div></div>`
    : `<div style="flex:1;min-width:220px;padding:8px 10px;border-radius:8px;background:rgba(255,255,255,0.02);font-size:0.68rem;color:var(--text3)">${lbl}：樣本累積中（需 ≥12 筆才有曲線）</div>`;
  return `${(() => { try { return learnLoopHTML(); } catch { return ''; } })()}${(() => { try { return gateEffectHTML(); } catch { return ''; } })()}<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px">
      ${line('📈 波段訊號滾動勝率', sw, '虛線＝50%；曲線往上代表學習與校準有效')}
      ${line('🌐 大盤方向滾動命中', mk, '只計有給方向的預測；棄權不計')}
    </div>
    ${cal.buckets.length ? `<div style="padding:8px 10px;border-radius:8px;background:rgba(255,255,255,0.02);margin-bottom:8px;font-size:0.72rem;color:var(--text2)"><div style="font-size:0.68rem;color:var(--text3);margin-bottom:3px">📐 模型機率校準（${cal.n} 筆）：模型說幾成 → 實際漲幾成；兩者接近代表機率可信</div>${cal.buckets.filter(b => b.n).map(b => `<span style="display:inline-block;margin-right:12px">${b.label}：實際漲 <b style="color:${b.up != null && Math.abs(b.up - b.avgProb) <= 15 ? 'var(--bull)' : 'var(--yellow)'}">${b.up}%</b>（n=${b.n}，模型均值 ${b.avgProb}%）</span>`).join('')}</div>` : ''}
    <div style="padding:8px 10px;border-radius:8px;background:rgba(255,255,255,0.02);font-size:0.72rem;color:var(--text2)">
      <div style="font-size:0.72rem;font-weight:700;color:var(--text1);margin-bottom:4px">📓 學習日誌 <span style="font-size:0.64rem;color:var(--text3);font-weight:400">系統每一次改變自己都在這裡（最近 12 筆）</span></div>
      ${log.length ? log.map(e => `<div style="padding:2px 0;border-bottom:1px solid rgba(255,255,255,0.04)"><span style="color:var(--text3);font-family:var(--mono);font-size:0.66rem">${e.date}</span>　${LEARN_KIND[e.kind] || e.kind}　${e.txt}</div>`).join('') : '<div style="color:var(--text3)">尚無學習事件：規則加嚴、策略冠軍切換、門檻校準、調參採用、斷路器觸發時會自動記錄</div>'}
    </div>`;
}
function renderGrowth() { const el = document.getElementById('growth-body'); if (el) { try { el.innerHTML = growthHTML(); } catch (e) { el.innerHTML = `<div style="font-size:0.72rem;color:var(--text3)">成長曲線產生失敗：${e?.message || e}</div>`; } } }

// 每日記錄一次預測快照（掃描完成後呼叫）
function recordPredictions() {
  const ready = allStocks.filter(s => s.analysis);
  if (ready.length < 5) return;                 // 資料不足不記錄，避免污染統計
  const twii = twiiLevel();
  // 台北日期：先前用 UTC，台北 00:00~08:00 記錄的預測會掛在前一天，
  // 結算時拿同一個收盤價比對 → 漲跌 0、命中率統計被污染
  const today = twClock().date;
  const log = getPredLog();
  if (log.some(p => p.date === today)) return;  // 每日只記一次

  const norm = outlookData.norm ?? 0;
  const conf = outlookData.regime?.confidence ?? null;
  const focus = computeFocusStocks().daily.slice(0, 5)
    .map(f => ({ id: f.s.id, name: f.s.name, price: f.s.analysis.price }))
    .filter(f => f.price > 0);
  const bullN = ready.filter(s => verdictScore(s) >= getThreshold('bull')).length;

  log.push({
    date: today,
    // 只有「分數夠強 且 成分方向一致」才算方向預測；分歧時記為中性（不計分）
    // — 過去無論信心度多低都硬給方向，是命中率偏低的主因之一
    // 記錄當時 5 日內的重大事件與各成分方向 → 誤判時能回答「為什麼看錯」
    evts: (() => { try { return imminentEvents(5).map(e => e.name).slice(0, 4); } catch { return []; } })(),
    market: twii ? { norm, conf, kind: outlookData.regime?.kind ?? null,
                     prob: (() => { try { const mm = marketModelTxt(); return mm?.prob ?? null; } catch { return null; } })(),
                     dir: (() => {
                       const MR = (() => { try { return marketLearnedRules(); } catch { return { minConf: 0.35 }; } })();
                       if (conf != null && conf < MR.minConf) return 0;
                       if (MR.noTransition && outlookData.regime?.kind === 'transition') return 0;
                       if (MR.noEvent) { try { if (imminentEvents(5).some(e => /FOMC|結算|央行|CPI|非農/.test(e.name))) return 0; } catch {} }
                       if (MR.neutralOnDiv) { const c = outlookData.regime?.comps || []; const t = c.find(x => x.k === '大盤技術結構'), b = c.find(x => x.k === '市場寬度'); if (t && b && Math.sign(t.score) * Math.sign(b.score) < 0) return 0; }
                       // 校準機率接近五五波 → 棄權（樣本 ≥15 才啟用）
                       try { const cm = {}; for (const c of (outlookData.regime?.comps || [])) cm[c.k] = c.score; const mp = marketDirProbability(cm, outlookData.regime?.kind); if (mp.prob != null && mp.n >= 15 && mp.abstain) return 0; } catch {}
                       // 擴充特徵模型（籌碼／期權／寬度／國際）驗證有優勢時，明顯反向就棄權
                       try { const em = marketExtModel(); if (em?.usable && em.probNow != null) { if (norm >= 15 && em.probNow <= 0.42) return 0; if (norm <= -15 && em.probNow >= 0.58) return 0; } } catch {}
                       // 歷史校準模型有驗證優勢時，方向要兩邊同意：分數偏多且模型 ≥55% 才記多；偏空且 ≤45% 才記空
                       try { const mm = marketModelTxt(); if (mm?.usable && mm.prob != null) { if (norm >= 15 && mm.prob >= 0.55) return 1; if (norm <= -15 && mm.prob <= 0.45) return -1; if (Math.abs(norm) >= 15) return 0; } } catch {}
                       return norm >= 15 ? 1 : norm <= -15 ? -1 : 0;
                     })(),
                     twii } : null,
    breadth: ready.length ? +(bullN / ready.length).toFixed(3) : null,
    x: (() => { try { return marketExtFeatures(); } catch { return null; } })(),   // 擴充特徵（籌碼／期權／寬度／國際），供學習模型累積
    // 各成分當下方向快照 → 結算後可回推「哪個成分真的準」，供權重自我校正
    comps: (() => {
      const o = {};
      for (const c of (outlookData.regime?.comps || [])) o[c.k] = +c.score.toFixed(2);
      return Object.keys(o).length ? o : null;
    })(),
    focus: focus.length ? focus : null,
    resolved: false,
  });
  savePredLog(log);
}

// 結算已到期的預測（每次掃描檢查）
function resolvePredictions() {
  const log = getPredLog();
  const now = Date.now();
  const twiiNow = twiiLevel();
  let changed = false;

  for (const p of log) {
    if (p.resolved) continue;
    const age = (now - new Date(p.date + 'T00:00:00').getTime()) / 86400000;
    if (age < PRED_HOLD_DAYS) continue;

    // 市場方向：預測偏多/偏空 vs 大盤實際漲跌（中性預測不計分）
    if (p.market && twiiNow) {
      const chg = (twiiNow - p.market.twii) / p.market.twii * 100;
      p.market.actualChg = +chg.toFixed(2);
      if (p.market.dir !== 0) {
        // 漲跌幅小於 0.5% 視為持平，不算命中也不算失誤
        p.market.hit = Math.abs(chg) < 0.5 ? null : (chg > 0) === (p.market.dir > 0);
        if (p.market.hit === false) Object.assign(p.market, classifyMarketMiss(p, chg));   // 看錯要能說出為什麼
      } else {
        p.market.hit = null;
      }
    }

    // 重點股：平均報酬是否跑贏大盤（這才是選股能力的真正檢驗）
    if (p.focus && twiiNow && p.market?.twii) {
      const rets = p.focus.map(f => {
        const s = allStocks.find(x => x.id === f.id);
        const now2 = s?.analysis?.price;
        return now2 > 0 ? (now2 - f.price) / f.price * 100 : null;
      }).filter(v => v != null);
      if (rets.length) {
        const avg = rets.reduce((a, b) => a + b, 0) / rets.length;
        const mkt = (twiiNow - p.market.twii) / p.market.twii * 100;
        p.focusAvgRet = +avg.toFixed(2);
        p.focusExcess = +(avg - mkt).toFixed(2);
        p.focusBeat = avg > mkt;
        p.focusN = rets.length;
      }
    }

    p.resolved = true;
    changed = true;
  }
  if (changed) savePredLog(log);
}

// ── 大盤看法的看錯學習 ──────────────────────────────────────────────────
const MARKET_MISS_RULES = [
  { k: 'event',        txt: '事件衝擊 — 預測窗口內有重大事件（FOMC/結算/財報等），方向被事件改寫',
    hit: p => (p.evts || []).some(n => /FOMC|結算|央行|CPI|非農|法說|營收/.test(n)) },
  { k: 'low-conf',     txt: '低信心仍給方向 — 成分分歧（信心 <50%）時的方向預測本來就接近擲硬幣',
    hit: p => p.market.conf != null && p.market.conf < 0.5 },
  { k: 'regime-shift', txt: '盤性轉換 — 預測時的盤性與結算時不同（趨勢↔盤整），舊邏輯失效',
    hit: p => p.market.kind && outlookData.regime?.kind && p.market.kind !== outlookData.regime.kind },
  { k: 'breadth-div',  txt: '寬度背離被忽略 — 預測時技術結構與市場寬度方向相反',
    hit: p => p.comps && p.comps['大盤技術結構'] != null && p.comps['市場寬度'] != null && Math.sign(p.comps['大盤技術結構']) * Math.sign(p.comps['市場寬度']) < 0 },
  { k: 'intl-reverse', txt: '國際連動反向 — 預測方向跟著國際指數，但台股走自己的',
    hit: (p, chg) => p.comps && p.comps['國際連動'] != null && Math.sign(p.comps['國際連動']) !== Math.sign(chg) && Math.abs(p.comps['國際連動']) >= 0.3 },
];
function classifyMarketMiss(p, chg) {
  for (const r of MARKET_MISS_RULES) { let h = false; try { h = r.hit(p, chg); } catch {} if (h) return { missCause: r.k, missCauseTxt: r.txt }; }
  return { missCause: 'other', missCauseTxt: '無單一主因 — 屬正常機率內的誤判' };
}
function marketMissLearnings() {
  const done = getPredLog().filter(p => p.resolved && p.market && (p.market.hit === true || p.market.hit === false)).slice(-LEARN_WINDOW);
  const miss = done.filter(p => p.market.hit === false && p.market.missCause);
  if (miss.length < 3) return { n: miss.length, total: done.length, rules: [], insufficient: true };
  const by = {};
  for (const p of miss) (by[p.market.missCause] = by[p.market.missCause] || []).push(p);
  const fix = { 'low-conf': '→ 已加嚴：方向預測的信心門檻由 35% 提高到 50%',
                'regime-shift': '→ 已加嚴：盤性「轉換中」時不給方向預測',
                'event': '→ 已加嚴：5 日內有重大事件時不給方向預測',
                'breadth-div': '→ 已加嚴：技術結構與寬度相反時降為中性',
                'intl-reverse': '→ 已調整：國際連動成分權重再降 20%' };
  const rules = Object.entries(by).map(([k, arr]) => ({
    k, n: arr.length, pct: Math.round(arr.length / miss.length * 100),
    txt: MARKET_MISS_RULES.find(r => r.k === k)?.txt || '其他', fix: fix[k] || '',
    active: learnState('mkt', k).on, status: learnStatusTxt('mkt', k),
  })).sort((a, b) => b.n - a.n);
  return { n: miss.length, total: done.length, rules, insufficient: false };
}
// 學到的大盤預測門檻（透過安全閥啟用/回退；期望值＝近期命中率）
function marketLearnedRules() {
  const r = { minConf: 0.35, noTransition: false, noEvent: false, neutralOnDiv: false, intlMult: 1 };
  const L = marketMissLearnings();
  if (L.insufficient) return r;
  const done = getPredLog().filter(p => p.resolved && p.market && (p.market.hit === true || p.market.hit === false));
  const win = done.slice(-LEARN_WINDOW);
  const hitRate = win.length ? win.filter(p => p.market.hit).length / win.length : null;
  for (const x of L.rules) {
    if (!learnGate('mkt', x.k, x.n, x.pct / 100, hitRate, done.length)) continue;
    if (x.k === 'low-conf') r.minConf = 0.5;
    if (x.k === 'regime-shift') r.noTransition = true;
    if (x.k === 'event') r.noEvent = true;
    if (x.k === 'breadth-div') r.neutralOnDiv = true;
    if (x.k === 'intl-reverse') r.intlMult = 0.8;
  }
  return r;
}

function computePredAccuracy() {
  const done = getPredLog().filter(p => p.resolved);

  const mkt = done.filter(p => p.market?.hit === true || p.market?.hit === false);
  const mktHit = mkt.filter(p => p.market.hit).length;

  const foc = done.filter(p => p.focusBeat != null);
  const focBeat = foc.filter(p => p.focusBeat).length;
  const focExcess = foc.length ? foc.reduce((s, p) => s + p.focusExcess, 0) / foc.length : 0;
  const focRet = foc.length ? foc.reduce((s, p) => s + p.focusAvgRet, 0) / foc.length : 0;

  // 高信心樣本另計：若高信心命中率明顯較佳，代表信心度閘門有效
  const hi = mkt.filter(p => (p.market.conf ?? 0) >= 0.6);
  const hiHit = hi.filter(p => p.market.hit).length;

  return {
    market: { n: mkt.length, hit: mktHit, pct: mkt.length ? mktHit / mkt.length * 100 : null },
    marketHiConf: { n: hi.length, hit: hiHit, pct: hi.length ? hiHit / hi.length * 100 : null },
    focus:  { n: foc.length, beat: focBeat, pct: foc.length ? focBeat / foc.length * 100 : null,
              avgExcess: focExcess, avgRet: focRet },
    pending: getPredLog().filter(p => !p.resolved).length,
  };
}

function renderPredAccuracy() {
  const el = document.getElementById('pred-acc-body');
  if (!el) return;
  const a = computePredAccuracy();
  const col = pct => pct == null ? 'var(--text3)' : pct >= 60 ? 'var(--bull)' : pct >= 45 ? 'var(--yellow)' : 'var(--bear)';
  const card = (title, sub, pct, n, extra) => `
    <div class="inst-card" style="text-align:left">
      <div class="inst-card-lbl">${title}</div>
      <div style="font-size:1.5rem;font-weight:800;color:${col(pct)};font-family:var(--mono)">${pct != null ? pct.toFixed(0) + '%' : '--'}</div>
      <div style="font-size:0.7rem;color:var(--text3);margin-top:2px">${n > 0 ? `${n} 次已驗證` : '尚無樣本'}${extra || ''}</div>
      <div style="font-size:0.68rem;color:var(--text3);margin-top:3px">${sub}</div>
    </div>`;

  const mm = (() => { try { return marketModelTxt(); } catch { return null; } })();
  const enough = a.market.n >= 10 || a.focus.n >= 10;
  el.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      ${card('大盤多空預測命中率', '預測偏多/偏空後 7 日，大盤實際方向是否相符（中性與 ±0.5% 內不計分）',
             a.market.pct, a.market.n)}
      ${card('重點股跑贏大盤比率', '每日 5 檔重點股 7 日平均報酬是否勝過加權指數',
             a.focus.pct, a.focus.n,
             a.focus.n ? `　平均超額 ${a.focus.avgExcess >= 0 ? '+' : ''}${a.focus.avgExcess.toFixed(2)}%` : '')}
    </div>
    ${mm ? `<div style="margin-top:8px;padding:8px 11px;border-radius:7px;background:rgba(255,255,255,0.02);font-size:0.75rem;color:var(--text2);line-height:1.7">
      📐 <strong>大盤歷史校準模型</strong>（走動式：前 70% 訓練、後 30% 驗證，每 5 個交易日重訓）<br>
      ${mm.txt}<br>
      <span style="color:var(--text3);font-size:0.7rem">訓練段各型態的歷史上漲率：${mm.edges.sort((x, y) => Math.abs(y.up - 50) - Math.abs(x.up - 50)).slice(0, 6).map(e => `${FEAT_NAME[e.k]}${FEAT_VAL[e.v] || e.v} ${e.up}%（n=${e.n}）`).join('・')}</span><br>
      <span style="color:var(--text3);font-size:0.7rem">方向預測改為「分數與模型兩邊同意」才記方向：分數偏多且模型 ≥55% 記多、偏空且 ≤45% 記空，其餘記中性不計分。命中率提升的來源是少猜，不是多猜。</span>
    </div>` : ''}
    ${a.marketHiConf.n >= 3 ? `<div style="margin-top:8px;padding:7px 11px;border-radius:7px;background:rgba(255,255,255,0.02);font-size:0.75rem;color:var(--text2)">
      🎯 高信心預測（成分一致性 ≥60%）命中率 <strong style="color:${col(a.marketHiConf.pct)}">${a.marketHiConf.pct.toFixed(0)}%</strong>（${a.marketHiConf.n} 次）
      ${a.market.pct != null && a.marketHiConf.pct > a.market.pct ? `— 高於整體 ${a.market.pct.toFixed(0)}%，信心度閘門有效：低信心時觀望才是對的` : ''}
    </div>` : ''}
    ${(() => { const L = marketMissLearnings(); return `<div style="margin-top:8px;padding:8px 11px;border-radius:7px;background:rgba(0,212,255,0.05);border-left:3px solid var(--blue);font-size:0.75rem;color:var(--text2);line-height:1.8">
      <div style="font-weight:700;color:var(--blue)">🎓 大盤看錯學習</div>
      ${L.insufficient ? `已驗證 ${L.total} 次、誤判 ${L.n} 次 — 需累積 3 次誤判才開始歸納原因`
        : L.rules.map(r => `・<strong>${r.txt.split(' —')[0]}</strong>　${r.n} 次（${r.pct}%）${r.active ? `<span style="color:var(--bull)">${r.fix}</span>` : ''}<br><span style="font-size:0.7rem;color:var(--text3)">　${r.status}</span>`).join('<br>')}
    </div>`; })()}
    <div style="margin-top:10px;font-size:0.78rem;color:var(--text3);line-height:1.7">
      ${a.pending > 0 ? `目前有 <strong style="color:var(--blue)">${a.pending}</strong> 筆預測驗證中（滿 ${PRED_HOLD_DAYS} 天自動結算）。` : ''}
      ${enough
        ? `樣本已具參考性。${a.focus.n >= 10 ? `重點股 7 日平均報酬 <strong style="color:${a.focus.avgRet >= 0 ? 'var(--bull)' : 'var(--bear)'}">${a.focus.avgRet >= 0 ? '+' : ''}${a.focus.avgRet.toFixed(2)}%</strong>。` : ''}`
        : '樣本數不足 10 次，準確度僅供初步參考 — 系統每日自動累積，請持續觀察。'}
      <br><span style="color:var(--text3);font-size:0.72rem">此為系統對自身預測的誠實記分：每日預測存檔後 ${PRED_HOLD_DAYS} 天回頭比對實際結果，無法事後修改。</span>
    </div>`;
}

// ── 每日 / 每週重點關注股 ──────────────────────────────────────────────────

// ── 推薦 AI：五維度綜合評分 ────────────────────────────────────────────────
// 過去只用「評分＋量能＋漲幅」的單一熱度公式，等於純技術面追強勢股，
// 完全忽略基本面、籌碼與量價背離 → 容易在財報轉差或主力出貨時追高。
// 改為五個獨立維度各自 0~100 分後加權，並套用排除條件與扣分項。
const REC_WEIGHTS = { tech: 0.30, momentum: 0.20, chips: 0.20, fundamental: 0.20, volume: 0.10 };

function scoreStockDimensions(s, mktRet20 = 0) {
  const a = s.analysis;
  if (!a || !s.ohlcv?.length) return null;
  const closes = s.ohlcv.map(d => d.close);
  const volR = a.volMA ? a.lastVol / a.volMA : 1;
  const clamp = v => Math.max(0, Math.min(100, v));
  const reasons = [], warnings = [];

  // ① 技術面：趨勢結構與指標一致性
  let tech = a.score;
  if (a.ema20 > a.ema50 && a.price > a.ema20) { tech += 8; reasons.push('均線多頭排列'); }
  if (a.ema200 && a.price > a.ema200) tech += 5;
  if (a.macd?.macd > a.macd?.signal && a.macd?.hist > 0) { tech += 5; reasons.push('MACD 金叉擴張'); }
  if (a.adx >= 30) { tech += 6; reasons.push(`ADX ${a.adx.toFixed(0)} 強趨勢`); }
  else if (a.adx != null && a.adx < 18) { tech -= 8; warnings.push('無明確趨勢'); }
  if (a.rsi >= 80) { tech -= 12; warnings.push(`RSI ${a.rsi.toFixed(0)} 嚴重超買`); }
  tech = clamp(tech);

  // ② 動能：中期報酬 + 相對大盤強弱（選股的核心是「贏過大盤」）
  const ret20 = closes.length >= 21 ? (a.price - closes[closes.length-21]) / closes[closes.length-21] * 100 : 0;
  const ret5  = closes.length >= 6  ? (a.price - closes[closes.length-6])  / closes[closes.length-6]  * 100 : 0;
  const rs = ret20 - mktRet20;
  let momentum = 50 + Math.max(-20, Math.min(ret20, 25)) * 1.2 + Math.max(-15, Math.min(rs, 20)) * 1.0;
  if (rs > 5) reasons.push(`20日超越大盤 +${rs.toFixed(1)}%`);
  else if (rs < -8) warnings.push(`落後大盤 ${rs.toFixed(1)}%`);
  momentum = clamp(momentum);

  // ③ 籌碼面：法人動向（連續性比單日更重要）
  let chips = 50;
  const streak = instStreak(s.id);
  if (streak?.days >= 3) {
    if (streak.dir > 0) { chips += 20; reasons.push(`法人連 ${streak.days} 日買超`); }
    else { chips -= 20; warnings.push(`法人連 ${streak.days} 日賣超`); }
  }
  if (s.foreign != null) {
    if (s.foreign > 2000) { chips += 18; reasons.push(`外資買超 ${s.foreign.toLocaleString()} 張`); }
    else if (s.foreign > 300) chips += 8;
    else if (s.foreign < -2000) { chips -= 18; warnings.push('外資大幅賣超'); }
    else if (s.foreign < -300) chips -= 8;
  }
  const oi = s._oi;
  if (oi) {
    if (oi.shortFinRatio >= 30) { chips += 6; reasons.push(`券資比 ${oi.shortFinRatio.toFixed(0)}% 具軋空題材`); }
    if (oi.dFin > 0 && s.foreign != null && s.foreign < -500) { chips -= 10; warnings.push('散戶融資加碼但外資賣超'); }
  }
  chips = clamp(chips);

  // ④ 基本面：營收成長與獲利品質（沒有官方資料時給中性 50，不臆測）
  let fundamental = 50, hasFund = false;
  const rev = s.rev, fin = s._fin;
  if (rev?.yoy != null) {
    hasFund = true;
    if (rev.yoy >= 30) { fundamental += 25; reasons.push(`月營收年增 +${rev.yoy.toFixed(0)}%`); }
    else if (rev.yoy >= 10) { fundamental += 14; reasons.push(`月營收年增 +${rev.yoy.toFixed(0)}%`); }
    else if (rev.yoy <= -20) { fundamental -= 28; warnings.push(`月營收年減 ${rev.yoy.toFixed(0)}%`); }
    else if (rev.yoy <= -5) { fundamental -= 12; warnings.push(`月營收衰退 ${rev.yoy.toFixed(0)}%`); }
  }
  if (fin) {
    hasFund = true;
    if (fin.netMargin != null && fin.netMargin < 0) { fundamental -= 25; warnings.push('本業虧損'); }
    else if (fin.grossMargin >= 35 && fin.netMargin >= 10) { fundamental += 15; reasons.push(`高獲利品質（毛利 ${fin.grossMargin.toFixed(0)}%）`); }
    else if (fin.grossMargin != null && fin.grossMargin < 10) fundamental -= 8;
  }
  const pe = s._fd?.pe;
  if (pe != null && pe > 0) {
    if (pe < 12) fundamental += 6;
    else if (pe > 40) { fundamental -= 10; warnings.push(`本益比 ${pe.toFixed(0)}x 偏高`); }
  }
  fundamental = clamp(fundamental);

  // ⑤ 量價：量能配合度與背離（識破無量假突破）
  let volume = 50;
  if (volR >= 1.3 && volR <= 3 && ret5 > 0) { volume += 22; reasons.push(`量增價漲 ${volR.toFixed(1)}倍`); }
  else if (volR > 3.5) { volume -= 12; warnings.push('爆量，慎防出貨'); }
  else if (volR < 0.6) { volume -= 15; warnings.push('量能萎縮'); }
  if (a.diverg?.type === 'bear') { volume -= 30; warnings.push('量價頂背離'); }
  else if (a.diverg?.type === 'confirm') { volume += 15; reasons.push('量價同步確認'); }
  else if (a.diverg?.type === 'bull') { volume += 10; reasons.push('量價底背離'); }
  volume = clamp(volume);

  const total = tech * REC_WEIGHTS.tech + momentum * REC_WEIGHTS.momentum
              + chips * REC_WEIGHTS.chips + fundamental * REC_WEIGHTS.fundamental
              + volume * REC_WEIGHTS.volume;

  // 排除條件：任一觸發即不推薦（風險明顯大於機會）
  const excluded = s._alert?.level === 'punish' ? '處置股（分盤交易）'
    : (a.diverg?.type === 'bear' && ret20 > 10) ? '量價頂背離且已大漲'
    : (rev?.yoy != null && rev.yoy <= -25) ? '營收嚴重衰退'
    : (fin?.netMargin != null && fin.netMargin < -5) ? '本業明顯虧損'
    : (a.rsi >= 85) ? 'RSI 極度超買'
    : null;

  return {
    tech: Math.round(tech), momentum: Math.round(momentum), chips: Math.round(chips),
    fundamental: Math.round(fundamental), volume: Math.round(volume),
    total: Math.round(total), hasFund, excluded,
    reasons: reasons.slice(0, 4), warnings: warnings.slice(0, 3),
    ret20, ret5, rs,
  };
}

function computeFocusStocks() {
  const valid = allStocks.filter(s => s.analysis && s.ohlcv?.length >= 21);
  if (!valid.length) return { daily: [], weekly: [] };

  const mktRet20 = marketRet20() ?? 0;
  const all = valid.map(s => ({ s, d: scoreStockDimensions(s, mktRet20) })).filter(x => x.d);
  let scored = all.filter(x => !x.d.excluded);
  // 全市場過熱或普遍轉弱時可能全被排除 → 改列排除項中相對最佳者並標明風險，
  // 不讓面板空白（空白無法區分「沒機會」與「系統故障」）
  if (scored.length < 3) {
    const fallback = all.filter(x => x.d.excluded)
      .sort((p, q) => q.d.total - p.d.total)
      .slice(0, 5 - scored.length)
      .map(x => ({ ...x, d: { ...x.d, warnings: [x.d.excluded, ...x.d.warnings].slice(0, 3) } }));
    scored = [...scored, ...fallback];
  }

  // 短線推薦：綜合分數為主，額外看重當日動能與量價
  const daily = scored.map(x => {
    const a = x.s.analysis;
    const chg1 = a.prevClose ? (a.price - a.prevClose) / a.prevClose * 100 : 0;
    const heat = x.d.total + Math.max(-5, Math.min(chg1, 5)) * 1.5 + (x.d.volume - 50) * 0.15;
    return { s: x.s, d: x.d, heat, reasons: x.d.reasons, warnings: x.d.warnings, chg1 };
  }).sort((p, q) => q.heat - p.heat).slice(0, 5);

  // 中線推薦：綜合分數為主，額外看重趨勢延續與基本面
  const weekly = scored.map(x => {
    const a = x.s.analysis;
    const longAligned = a.ema50 && a.ema200 && a.ema50 > a.ema200 && a.price > a.ema50;
    const heat = x.d.total + (longAligned ? 8 : 0) + (x.d.fundamental - 50) * 0.2 + Math.min(x.d.ret20, 20) * 0.3;
    return { s: x.s, d: x.d, heat, reasons: x.d.reasons, warnings: x.d.warnings, ret20: x.d.ret20 };
  }).sort((p, q) => q.heat - p.heat).slice(0, 5);

  return { daily, weekly };
}

function renderFocusStocks() {
  const el = document.getElementById('focus-body');
  if (!el) return;
  const { daily, weekly } = computeFocusStocks();
  if (!daily.length) {
    const ready = allStocks.filter(s => s.analysis).length;
    el.innerHTML = `<div class="adv-loading">${scanning
      ? `掃描中... 已分析 ${ready}/${allStocks.length} 檔，重點股即時產生中`
      : ready === 0
        ? '尚無可用資料 — 請至設定頁執行「🩺 資料源診斷」查看資料源狀態'
        : '資料不足，等待下輪掃描補齊'}</div>`;
    return;
  }

  const dimBar = (lbl, v) => {
    const c = v >= 70 ? 'var(--bull)' : v >= 50 ? 'var(--blue)' : v >= 35 ? 'var(--yellow)' : 'var(--bear)';
    return `<span style="display:inline-flex;align-items:center;gap:3px;font-size:0.6rem;color:var(--text3)" title="${lbl} ${v}/100">
      ${lbl}<span style="display:inline-block;width:22px;height:3px;border-radius:2px;background:var(--border)"><span style="display:block;width:${v}%;height:100%;border-radius:2px;background:${c}"></span></span></span>`;
  };
  const item = (f, chgTxt) => `
    <div class="event-row" style="cursor:pointer;align-items:flex-start" onclick="openStock('${f.s.id}')">
      <div class="event-countdown" style="min-width:56px">${f.s.id}</div>
      <div style="flex:1;min-width:0">
        <div class="event-name">${f.s.name}
          <span class="trend-badge trend-${signalClass(verdictSignal(f.s))}" style="font-size:0.62rem;padding:1px 7px;margin-left:4px">${verdictSignal(f.s)}</span>
          ${f.d ? `<span style="font-size:0.62rem;padding:1px 7px;border-radius:8px;background:rgba(0,212,255,0.12);color:var(--blue);font-weight:700;margin-left:3px">綜合 ${f.d.total}</span>` : ''}
        </div>
        <div class="event-date">${f.reasons.join('・') || '綜合動能領先'}</div>
        ${f.d ? `<div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:3px">
          ${dimBar('技', f.d.tech)}${dimBar('動', f.d.momentum)}${dimBar('籌', f.d.chips)}${dimBar('基', f.d.fundamental)}${dimBar('量', f.d.volume)}
        </div>` : ''}
        ${f.warnings?.length ? `<div style="font-size:0.66rem;color:var(--yellow);margin-top:3px">⚠ ${f.warnings.join('・')}</div>` : ''}
      </div>
      <span style="font-family:var(--mono);font-size:0.8rem;font-weight:700;color:${chgTxt.v >= 0 ? 'var(--bull)' : 'var(--bear)'}">${chgTxt.v >= 0 ? '+' : ''}${chgTxt.v.toFixed(1)}%<span style="font-size:0.62rem;color:var(--text3);font-weight:400"> ${chgTxt.l}</span></span>
    </div>`;

  el.innerHTML = `
    <h3 style="font-size:0.88rem;font-weight:600;color:var(--text2);margin-bottom:4px">⭐ 重點關注股</h3>
    <span style="font-size:0.7rem;color:var(--text3)">AI 五維度綜合篩選：技術面・動能・籌碼・基本面・量價，並排除背離與衰退股</span>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:10px" class="focus-2col">
      <div>
        <div style="font-size:0.72rem;font-weight:700;color:var(--blue);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.05em">📅 今日必看（短線動能）</div>
        ${daily.map(f => item(f, { v: f.chg1, l: '今日' })).join('')}
      </div>
      <div>
        <div style="font-size:0.72rem;font-weight:700;color:var(--bull);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.05em">🗓 本週追蹤（中期趨勢）</div>
        ${weekly.map(f => item(f, { v: f.ret20, l: '20日' })).join('')}
      </div>
    </div>`;
}

// ── 本週重點財經新聞 ────────────────────────────────────────────────────────


// ── 新聞指向解析：辨識每則新聞針對的產業/公司，彙整多空傾向 ────────────────
let _newsSignals = null;
let _newsRaw = null;

const SECTOR_NEWS_KW = {
  '半導體': /半導體|晶圓|晶片|先進製程|晶圓代工/,
  'IC設計': /IC設計|晶片設計/,
  '記憶體': /記憶體|DRAM|NAND|快閃/,
  '封測': /封測|封裝測試|CoWoS/,
  '伺服器': /伺服器|資料中心|輝達|NVIDIA|GPU|AI ?算力/,
  '面板': /面板|LCD|OLED/,
  'PCB': /PCB|載板|銅箔基板/,
  '被動元件': /被動元件|MLCC/,
  '網通': /網通|交換器/,
  '電腦': /筆電|PC市場/,
  '光學': /光學鏡頭|鏡頭廠/,
  '航運': /航運|貨櫃|運價|海運|散裝/,
  '航空': /航空|客運需求/,
  '金融': /金控|銀行股|壽險|升息|降息|利差|聯準會|Fed/,
  '電信': /電信/,
  '塑化': /塑化|油價|乙烯/,
  '鋼鐵': /鋼鐵|鋼價|不鏽鋼/,
  '水泥': /水泥/,
  '汽車': /車市|電動車/,
  '生技': /生技|新藥|藥證|臨床/,
  '遊戲': /遊戲股|手遊/,
  '電子紙': /電子紙/,
  '紡織': /紡織|成衣/,
  '製鞋': /製鞋|運動鞋代工/,
};

function buildNewsSignals(news) {
  if (!news?.length) { _newsSignals = null; return; }
  const sig = { stocks: {}, sectors: {} };
  const list = getStockList();
  for (const n of news) {
    const d = n.cls === 'bull' ? 1 : n.cls === 'bear' ? -1 : 0;
    // 個股指向：標題直接點名股票名稱
    for (const st of list) {
      if (st.name.length >= 2 && n.headline.includes(st.name)) {
        const o = sig.stocks[st.id] = sig.stocks[st.id] || { name: st.name, score: 0, items: [] };
        o.score += d;
        o.items.push(n.headline.slice(0, 32));
      }
    }
    // 產業指向：關鍵字對應到掃描清單的族群
    for (const [sec, re] of Object.entries(SECTOR_NEWS_KW)) {
      if (re.test(n.headline)) {
        const o = sig.sectors[sec] = sig.sectors[sec] || { score: 0, n: 0, items: [] };
        o.score += d;
        o.n++;
        if (o.items.length < 3) o.items.push({ h: n.headline.slice(0, 40), d });  // 留標題供論點佐證
      }
    }
  }
  _newsSignals = sig;
}

async function renderWeeklyNews() {
  const el = document.getElementById('weekly-news-body');
  if (!el) return;

  // 只用真實新聞（Google News RSS 台股 近 7 日）；多抓幾則提高產業覆蓋
  const news = (await fetchNewsRSS('台股 股市', 12).catch(() => null) || [])
    .map(n => ({ impact: n.source || '台股', ...n }));
  _newsRaw = news;                 // 供盤前簡報篩「假日期間發布」的新聞
  buildNewsSignals(news);
  if (!news.length) {
    el.innerHTML = `<h3 style="font-size:0.88rem;font-weight:600;color:var(--text2);margin-bottom:4px">📰 本週重點財經新聞</h3>
      <p style="font-size:0.8rem;color:var(--text3);margin-top:8px">新聞來源暫時無法取得，稍後自動重試</p>`;
    return;
  }
  const isLive = true;

  const bullCount = news.filter(n => n.cls === 'bull').length;
  const bearCount = news.filter(n => n.cls === 'bear').length;
  const overall = bullCount > bearCount + 1 ? { t: '本週新聞面整體偏多', c: 'var(--bull)' }
                : bearCount > bullCount ? { t: '本週新聞面整體偏空', c: 'var(--bear)' }
                : { t: '本週新聞面多空拉鋸', c: 'var(--yellow)' };

  el.innerHTML = `
    <h3 style="font-size:0.88rem;font-weight:600;color:var(--text2);margin-bottom:4px">📰 本週重點財經新聞 ${isLive ? '<span style="font-size:0.62rem;padding:1px 7px;border-radius:10px;background:rgba(34,197,94,0.15);color:var(--bull);vertical-align:2px">● 即時</span>' : ''}</h3>
    <span style="font-size:0.7rem;color:var(--text3)">近 7 日影響台股的關鍵訊息 + AI 多空判讀${isLive ? '（Google News 即時來源）' : ''}</span>
    <div style="margin-top:10px">
      ${news.map(n => `
        <div class="event-row" ${n.link ? `style="cursor:pointer" onclick="window.open('${n.link}','_blank')"` : ''}>
          <div class="event-countdown" style="min-width:44px">${n.date}</div>
          <div style="flex:1">
            <div class="event-name">${n.headline}</div>
            <div class="event-date">來源：${n.impact}</div>
          </div>
          <span class="news-tag ${n.cls}" style="flex-shrink:0">${n.dir}</span>
        </div>`).join('')}
    </div>
    <div style="margin-top:10px;padding:10px 12px;border-radius:8px;background:rgba(255,255,255,0.02);font-size:0.82rem;font-weight:600;color:${overall.c}">
      AI 週判讀：${overall.t}（利多 ${bullCount} 則 / 利空 ${bearCount} 則）
    </div>
    ${(() => {
      // 🧭 新聞解讀大綱：這週新聞點名了哪些產業/公司、各自偏多偏空
      if (!_newsSignals) return '';
      const secs = Object.entries(_newsSignals.sectors)
        .filter(([, v]) => v.score !== 0)
        .sort((a, b) => Math.abs(b[1].score) - Math.abs(a[1].score))
        .slice(0, 6);
      const stks = Object.entries(_newsSignals.stocks)
        .filter(([, v]) => v.score !== 0)
        .sort((a, b) => Math.abs(b[1].score) - Math.abs(a[1].score))
        .slice(0, 6);
      if (!secs.length && !stks.length) return '';
      const chip = (label, sc) => `<span style="font-size:0.72rem;padding:2px 9px;border-radius:10px;background:${sc > 0 ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)'};color:${sc > 0 ? 'var(--bull)' : 'var(--bear)'};margin:0 6px 6px 0;display:inline-block">${label} ${sc > 0 ? '偏多' : '偏空'}</span>`;
      return `<div style="margin-top:10px;padding:10px 12px;border-radius:8px;background:rgba(0,212,255,0.04);border:1px solid rgba(0,212,255,0.12)">
        <div style="font-size:0.78rem;font-weight:700;color:var(--text2);margin-bottom:6px">🧭 新聞指向解讀（已納入個股研判）</div>
        ${secs.length ? `<div style="margin-bottom:2px"><span style="font-size:0.7rem;color:var(--text3)">產業：</span>${secs.map(([sec, v]) => chip(`${sec}（${v.n} 則）`, v.score)).join('')}</div>` : ''}
        ${stks.length ? `<div><span style="font-size:0.7rem;color:var(--text3)">個股：</span>${stks.map(([id, v]) => chip(`${v.name}(${id})`, v.score)).join('')}</div>` : ''}
        <div style="font-size:0.66rem;color:var(--text3);margin-top:4px">被點名的個股以小權重（±1.2）注入研判、族群偏向需 ≥2 則同向才注入（±0.6）— 關鍵字判讀非語意理解，僅作佐證不主導方向</div>
      </div>`;
    })()}`;
}

// ── Telegram Notification ──────────────────────────────────────────────────

// 本裝置是否為訊號主機（多裝置時只有主機發通知/建單，避免重複）
function isSignalMaster() {
  return localStorage.getItem('signal-master') !== 'false';
}

// Telegram 憑證單一來源：優先讀輸入框（使用者剛填但還沒儲存也能用），
// 其次讀已儲存值。先前測試功能讀輸入框、其他功能只讀 localStorage，
// 導致「測試成功但每日簡報說未設置 Bot」。
function tgCreds() {
  const el = id => document.getElementById(id)?.value?.trim() || '';
  return {
    token: el('s-tg-token') || localStorage.getItem('tg-token') || '',
    chatId: el('s-tg-chatid') || localStorage.getItem('tg-chatid') || '',
    enabled: document.getElementById('s-tg-toggle')?.checked ?? (localStorage.getItem('tg-enabled') === 'true'),
  };
}

// 說明目前缺什麼，而不是籠統的「未設置」
function tgMissingReason() {
  const c = tgCreds();
  if (!c.token && !c.chatId) return '尚未填寫 Bot Token 與 Chat ID';
  if (!c.token) return '尚未填寫 Bot Token';
  if (!c.chatId) return '尚未填寫 Chat ID';
  if (!c.enabled) return 'Telegram 通知開關未啟用（請在設定頁開啟）';
  return null;
}

// 檢查某類推送是否開啟（主機 + Telegram 開關 + 分類開關 + 憑證齊全）
function tgWants(kind) {
  if (!isSignalMaster()) return false;
  const c = tgCreds();
  if (!c.enabled || !c.token || !c.chatId) return false;
  return localStorage.getItem(`tg-${kind}`) !== 'false';
}

function tgPush(text) {
  const { token, chatId } = tgCreds();
  if (token && chatId) return sendTelegram(token, chatId, text);
}

// ── Telegram 指令：在手機上打字就能記錄持倉與結案 ───────────────────────────
// 網站沒有後端，由主機瀏覽器每 30 秒向 Bot API 拉 getUpdates（只接受設定頁那個 Chat ID 的訊息），
// 解析成指令後直接寫進持倉／交易紀錄，再回覆確認。只有「訊號主機」會拉，避免多台裝置重複處理。
// 支援格式（代號或中文名皆可、順序不拘、全形半形空白皆可）：
//   買 2330 890 2        → 以 890 記錄長線持倉 2 張（張數可省略）
//   當沖買 2330 890 2    → 當沖單
//   買 台積電 890 停損 870 → 指定停損
//   賣 2330 940          → 以 940 結案（出 / 結案 / sell 同義）
//   停損 2330 870        → 改停損；   停利 2330 960 → 改目標
//   持倉 / 查             → 列出持倉；  刪 2330 → 移除不記錄；  幫助 → 說明
// 確保某檔有日 K 與分析（不在掃描清單的股票臨時抓一次）
async function ensureStockLoaded(id, name) {
  let s = allStocks.find(x => x.id === id);
  if (s?.analysis && !(s._staleDays >= STALE_LIMIT)) return s;
  const ohlcv = await fetchStockOHLCV(id, '1d', '6mo').catch(() => []);
  if (!(ohlcv?.length >= 20)) return s || null;
  if (!s) { const meta = getStockList().find(x => x.id === id) || { id, name: name || id, sector: '自訂' }; s = { ...meta, ohlcv }; allStocks.push(s); }
  else s.ohlcv = ohlcv;
  s.analysis = calculateScore(ohlcv);
  try { s.reversal = detectReversal(ohlcv, s.analysis); } catch {}
  delete s._verdict; delete s._staleDays;
  return s;
}
const tgEsc = t => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// 單檔交易看法（Telegram 用純文字）：研判、多空證據、誘多判別、交易建議（三價位／部位／理由或卡在哪一道）、持倉狀態
function stockViewText(s) {
  const a = s.analysis, m = buildManagerAnalysis(s), v = getVerdict(s);
  const chg = a.prevClose ? (a.price - a.prevClose) / a.prevClose * 100 : null;
  const L = [];
  L.push(`📊 ${s.name}(${s.id})　現價 ${a.price.toFixed(2)}${chg != null ? `（${chg >= 0 ? '+' : ''}${chg.toFixed(2)}%）` : ''}${s._quoteTime ? `　${s._quoteTime.slice(0, 5)}` : ''}${s._staleDays >= STALE_LIMIT ? '　⚠ 資料過期' : ''}`);
  L.push(`研判：${v?.signal || '--'}／${m?.stance || '--'}（強度 ${m ? (m.dir >= 0 ? '+' : '') + m.dir.toFixed(1) : '--'}、一致性 ${m ? (m.agr * 100).toFixed(0) : '--'}%、信心 ${m ? Math.round(m.conf) : '--'}%）`);
  L.push(`數據：${dataLine(s)}`);
  try { const pl = profileLine(s.analysis?.prof); if (pl) L.push(`量價分佈：${pl}`); } catch {}
  if (m?.bull?.length) L.push(`多方：${m.bull.slice(0, 3).map(x => x.split('（')[0]).join('・')}`);
  if (m?.bear?.length) L.push(`空方：${m.bear.slice(0, 2).map(x => x.split('（')[0]).join('・')}`);
  try { const tp = trapAnalysis(s); if (tp && tp.verdict !== 'none') L.push(`🪤 ${tp.txt.split(' —')[0]}`); } catch {}
  // 交易建議：沿用網站的門檻體檢
  try {
    const R = entryGateReport(s);
    if (R.die) {
      const last = R.checks[R.checks.length - 1];
      L.push(`🎯 交易建議：⏳ 未列入推薦 — 卡在「${FUNNEL_LABELS[R.die] || R.die}」：${last?.txt || ''}`);
      const p = buildEntryPlan(s, m, { mode: currentSwingStrategy().k || 'breakout', tuned: currentSwingStrategy().tuned || null });
      if (p?.ok) L.push(`　若日後通過門檻，參考計畫：🟦 掛買 ${p.lo}~${p.hi}　🟥 停損 ${p.stop}（−${p.riskPct.toFixed(1)}%）　🟩 ${p.holdOn ? '無壓力續抱' : `目標 ${p.t1}（+${p.rewardPct1.toFixed(1)}%）`}`);
    } else {
      const pk = R.pick, p = pk.p, q = pk.q;
      const isA = q.grade === 'A';
      L.push(`🎯 交易建議：${isA ? '✅ 可進場' : '⏳ 先觀察'} ${q.grade} 級 ${q.score} 分（策略：${SWING_STRATEGIES.find(x => x.k === p.mode)?.name || '突破追蹤'}）`);
      L.push(`　🟦 掛買 ${p.lo}~${p.hi}　🟥 停損 ${p.stop}（−${p.riskPct.toFixed(1)}%）　🟩 ${p.holdOn ? '無壓力續抱' : `目標 ${p.t1}（+${p.rewardPct1.toFixed(1)}%）`}${p.rr ? `　賠率 1:${p.rr.toFixed(1)}` : ''}`);
      L.push(`　${p.sizing ? `部位 ${p.sizing.shares > 0 ? `${p.sizing.shares} 張` : `零股 ${p.sizing.oddLot} 股`}｜` : ''}+1R ${(p.lo * 2 - p.stop).toFixed(2)} 減半保本`);
      L.push(`　理由：${plainReason(pk)}`);
      const warn = [];
      if (p.evt?.length) warn.push(...p.evt.map(e => e.txt.split(' —')[0].split('（')[0]));
      if (p.trap?.verdict === 'caution') warn.push('誘多警訊');
      if (p.scen?.asym) warn.push('賠率不對稱');
      if (!isA) warn.push(`距 A 級差 ${q.gapToA} 分（最弱：${(q.weakest || []).join('、')}）`);
      if (warn.length) L.push(`　⚠ ${warn.join('・')}`);
      if (R.secNow >= R.secCap) L.push(`　族群曝險已滿（${R.secNow}／${R.secCap}），本輪不推`);
    }
  } catch (e) { L.push(`🎯 交易建議：目前無法評估（${e?.message || e}）`); }
  // 持倉狀態
  try {
    const h = getHoldings().find(x => x.id === s.id);
    if (h) {
      const r = checkHoldingExit(h);
      if (r) L.push(`📌 持倉：成本 ${h.entry}｜${r.retPct >= 0 ? '+' : ''}${r.retPct.toFixed(2)}%｜${{ exit: '🔴 建議出場', watch: '🟡 留意', hold: '🟢 續抱' }[r.level]}｜停損 ${h.stop}${h.t1 ? `｜目標 ${h.t1}` : ''}\n　下一步：${r.reasons[0]}`);
    }
  } catch {}
  L.push('⚠ 僅供參考，非投資建議');
  return L.join('\n');   // Telegram 已改純文字，不再需要跳脫
}
const TG_HELP = `🤖 可用指令（代號或中文名皆可）
買 2330 890 2　→ 記錄長線持倉（張數可省）
當沖買 2330 890　→ 記錄當沖單
買 2330 890 停損 870　→ 指定停損
賣 2330 940　→ 以 940 結案（出／結案 同義）
停損 2330 870　→ 改停損
停利 2330 960　→ 改目標
持倉　→ 列出目前持倉
刪 2330　→ 移除（不記錄）
清零　→ 以當下價格結算全部持倉並回傳結果
今日　→ 今日可交易清單（掛買區、停損、停利、張數）
2330 或 台積電　→ 回傳這檔的交易看法與建議`;
function tgInboundOn() { return localStorage.getItem('tg-inbound') !== 'false'; }
function parseTgCommand(text) {
  let t = String(text || '').trim().replace(/[，,]/g, ' ').replace(/\s+/g, ' ');
  // 群組「隱私模式」下機器人只收得到以 / 開頭的訊息 → 「/買 2330 890」「/持倉」「/cmd@botname」都接受
  if (/^\/(?!start$)/.test(t)) t = t.replace(/^\/([^\s@]+)(@\S+)?/, '$1');
  if (!t) return null;
  if (/^(\/start|幫助|help|說明|\?)$/i.test(t)) return { cmd: 'help' };
  if (/^(今日|今天|訊號|可交易|今日訊號|今日可交易)$/.test(t)) return { cmd: 'today' };
  if (/^(持倉|列表|查|list|持股)$/i.test(t)) return { cmd: 'list' };
  if (/^(清零|清空|全部出清|closeall)$/i.test(t)) return { cmd: 'closeall' };
  // 單獨一個代號或中文名（或「看 2330」）→ 回傳這檔的交易看法
  { const mv = t.match(/^(?:看|查看|分析|view)?\s*(\d{4,6}[A-Z]?|[\u4e00-\u9fff]{2,8}(?:-KY)?)$/i); if (mv && !/^(持倉|列表|持股|幫助|說明|清零|清空)$/.test(mv[1])) return { cmd: 'view', stock: mv[1] }; }
  const toks = t.split(' ');
  let cmd = null, kind = 'long';
  const verbs = [
    [/^(當沖買|沖買|當沖)$/i, () => { cmd = 'buy'; kind = 'day'; }],
    [/^(買|買進|buy|進|進場)$/i, () => { cmd = 'buy'; }],
    [/^(賣|賣出|出|出場|結案|sell|close)$/i, () => { cmd = 'sell'; }],
    [/^(停損|止損|stop)$/i, () => { cmd = cmd || 'stop'; }],
    [/^(停利|止盈|目標|target)$/i, () => { cmd = cmd || 'target'; }],
    [/^(刪|刪除|移除|remove|del)$/i, () => { cmd = 'remove'; }],
  ];
  const rest = [];
  let stopVal = null, targetVal = null, pendingKey = null;
  for (const tok of toks) {
    const v = verbs.find(([re]) => re.test(tok));
    if (v) {
      if (/^(停損|止損|stop)$/i.test(tok) && cmd === 'buy') { pendingKey = 'stop'; continue; }
      if (/^(停利|止盈|目標|target)$/i.test(tok) && cmd === 'buy') { pendingKey = 'target'; continue; }
      v[1](); continue;
    }
    if (pendingKey && /^\d+(\.\d+)?$/.test(tok)) { if (pendingKey === 'stop') stopVal = +tok; else targetVal = +tok; pendingKey = null; continue; }
    if (/^(張|股)$/.test(tok)) continue;
    rest.push(tok.replace(/張$/, ''));
  }
  if (!cmd) {
    // 「2330 890 2」沒有動詞 → 視為買；「2330 940 賣」已由上面處理
    if (rest.length >= 2 && rest.some(x => /^\d{4,6}[A-Z]?$/.test(x)) && rest.some(x => /^\d+(\.\d+)?$/.test(x) && !/^\d{4,6}$/.test(x))) cmd = 'buy';
    else return null;
  }
  const stockTok = rest.find(x => /^\d{4,6}[A-Z]?$/.test(x)) ?? rest.find(x => /[\u4e00-\u9fff]/.test(x)) ?? null;
  const nums = rest.filter(x => x !== stockTok && /^\d+(\.\d+)?$/.test(x)).map(Number);
  return { cmd, kind, stock: stockTok, price: nums[0] ?? null, qty: nums[1] ?? null, stop: stopVal, target: targetVal };
}
async function execTgCommand(c) {
  if (!c) return '看不懂這則訊息。輸入「幫助」查看指令格式。';
  if (c.cmd === 'help') return TG_HELP;
  if (c.cmd === 'today') {
    if (allStocks.filter(s => s.analysis).length < 5) return '掃描尚未完成，稍後再查。';
    const ab = actionBlockLines({ tomorrow: twClock().hour >= 14 });
    return `📋 ${twClock().date} ${String(twClock().hour).padStart(2, '0')}:${String(twClock().minute).padStart(2, '0')}\n\n${ab.lines.join('\n')}\n\n⚠ 規則化分析，僅供參考，非投資建議`;
  }
  if (c.cmd === 'list') {
    const hs = getHoldings();
    if (!hs.length) return '目前沒有持倉。';
    return '📌 目前持倉\n' + hs.map(h => { const s = allStocks.find(x => x.id === h.id); const px = s?.analysis?.price; const ret = px ? ((px - h.entry) / h.entry * 100) : null; return `${h.name}(${h.id}) 成本 ${h.entry}｜停損 ${h.stop}${h.t1 ? `｜目標 ${h.t1}` : ''}${h.qty ? `｜${h.qty} 張` : ''}${ret != null ? `｜${ret >= 0 ? '+' : ''}${ret.toFixed(2)}%` : ''}`; }).join('\n');
  }
  if (c.cmd === 'closeall') {
    const hs = getHoldings();
    if (!hs.length) return '目前沒有持倉，沒有東西可清。';
    const lines = []; let sum = 0, n = 0, skipped = [];
    for (const h of [...hs]) {
      const s = allStocks.find(x => x.id === h.id);
      const px = s?.analysis?.price;
      if (!(px > 0)) { skipped.push(`${h.name}(${h.id})`); continue; }
      const res = closeHoldingAt(h.id, px, { quiet: true, noTg: true });
      if (!res) { skipped.push(`${h.name}(${h.id})`); continue; }
      n++; sum += res.retPct;
      lines.push(`${res.retPct >= 0 ? '🟢' : '🔴'} ${res.name}(${res.id}) ${res.entry} → ${res.exit}　${res.retPct >= 0 ? '+' : ''}${res.retPct}%（${res.reason}）`);
    }
    return `🧹 清零完成：以當下價格結算 ${n} 筆${skipped.length ? `，${skipped.length} 筆無現價未結算（${skipped.join('、')}），稍後再傳一次「清零」` : ''}\n${lines.join('\n')}${n ? `\n平均報酬 ${sum / n >= 0 ? '+' : ''}${(sum / n).toFixed(2)}%，已全部寫入交易紀錄。` : ''}`;
  }
  if (c.cmd === 'view') {
    const r = await resolveStock(c.stock);
    if (r?.ambiguous) return `找到多檔符合「${c.stock}」：${r.ambiguous.join('、')}，請用代號。`;
    if (!r) return `找不到「${c.stock}」。`;
    const s = await ensureStockLoaded(r.id, r.name);
    if (!s?.analysis) return `${r.name}(${r.id}) 目前抓不到日 K（資料來源限流或代號無官方日 K），稍後再試。`;
    return stockViewText(s);
  }
  if (!c.stock) return '缺少股票代號或名稱。例：買 2330 890 2';
  const r = await resolveStock(c.stock);
  if (r?.ambiguous) return `找到多檔符合「${c.stock}」：${r.ambiguous.join('、')}，請用代號。`;
  if (!r) return `找不到「${c.stock}」，請確認代號或名稱。`;
  if (c.cmd === 'buy') {
    if (!(c.price > 0)) return `缺少進場價。例：買 ${r.id} 890 2`;
    const res = addHoldingRecord({ id: r.id, name: r.name, entry: c.price, qty: c.qty, kind: c.kind, src: 'manual', stop: c.stop });
    if (!res.ok) return `❌ ${res.msg}`;
    if (c.target > 0) { const hs = getHoldings(); const h = hs.find(x => x.id === r.id); if (h) { h.t1 = +c.target.toFixed(2); saveHoldings(hs); } }
    try { renderHoldings(); } catch {}
    return `✅ 已記錄${c.kind === 'day' ? '當沖' : '長線'}持倉：${res.name}(${res.id})\n進場 ${(+c.price).toFixed(2)}${c.qty ? `｜${c.qty} 張` : ''}\n停損 ${res.stop}${c.target > 0 ? `｜目標 ${(+c.target).toFixed(2)}` : res.t1 ? `｜目標 ${res.t1}` : ''}${res.addedToList ? '\n（已加入自選掃描清單，下輪掃描後有 AI 看法）' : ''}\n網站持倉頁每日自動檢查出場訊號。`;
  }
  if (c.cmd === 'sell') {
    if (!(c.price > 0)) return `缺少出場價。例：賣 ${r.id} 940`;
    const res = closeHoldingAt(r.id, c.price, { quiet: true, noTg: true });
    if (!res) return `❌ ${r.name}(${r.id}) 不在持倉中。`;
    return `📒 已結案：${res.name}(${res.id})\n進場 ${res.entry} → 出場 ${res.exit}\n報酬 ${res.retPct >= 0 ? '+' : ''}${res.retPct}%（${res.reason}）評分 ${'★'.repeat(res.stars)}${'☆'.repeat(5 - res.stars)}\n已寫入交易紀錄。`;
  }
  if (c.cmd === 'stop' || c.cmd === 'target') {
    if (!(c.price > 0)) return '缺少價格。';
    const hs = getHoldings(); const h = hs.find(x => x.id === r.id);
    if (!h) return `❌ ${r.name}(${r.id}) 不在持倉中。`;
    if (c.cmd === 'stop') { h.stop = +c.price.toFixed(2); h.trailNote = `Telegram 手動設定停損 ${h.stop}`; } else h.t1 = +c.price.toFixed(2);
    saveHoldings(hs); try { renderHoldings(); } catch {}
    return `✅ ${h.name}(${h.id}) ${c.cmd === 'stop' ? '停損' : '目標'}已改為 ${(+c.price).toFixed(2)}`;
  }
  if (c.cmd === 'remove') {
    const hs = getHoldings(); const h = hs.find(x => x.id === r.id);
    if (!h) return `❌ ${r.name}(${r.id}) 不在持倉中。`;
    saveHoldings(hs.filter(x => x.id !== r.id)); try { renderHoldings(); } catch {}
    return `🗑 已移除 ${h.name}(${h.id})（不記錄）`;
  }
  return TG_HELP;
}
let _tgPollBusy = false, _tgPollFail = 0, _tgWebhookFixed = false;
// 指令讀取狀態：最後讀取時間、累計處理筆數、最近錯誤 —— 讓使用者看得出「有沒有在動」
function tgInboundStatus() { try { return JSON.parse(localStorage.getItem('tg-inbound-status') || '{}'); } catch { return {}; } }
function tgInboundStamp({ handled = 0, error = null, foreign = null } = {}) {
  const st = tgInboundStatus();
  if (foreign) { st.foreign = foreign; st.foreignAt = new Date().toISOString(); try { localStorage.setItem('tg-inbound-status', JSON.stringify(st)); } catch {} return; }
  st.at = new Date().toISOString();
  st.total = (st.total || 0) + handled;
  if (handled) st.lastHandledAt = st.at;
  st.error = error;
  try { localStorage.setItem('tg-inbound-status', JSON.stringify(st)); } catch {}
}
function tgInboundStatusTxt() {
  const st = tgInboundStatus();
  if (!tgInboundOn()) return 'Telegram 指令：已關閉';
  if (!isSignalMaster()) return 'Telegram 指令：此裝置非訊號主機，不讀取';
  if (!st.at) return 'Telegram 指令：尚未讀取過（主機啟動 5 秒後開始，每 30 秒一次）';
  const ago = Math.round((Date.now() - new Date(st.at).getTime()) / 60000);
  return `Telegram 指令：${ago} 分鐘前讀取${st.error ? `（錯誤：${st.error}）` : '正常'}｜累計處理 ${st.total || 0} 則${st.lastHandledAt ? `，最近 ${st.lastHandledAt.slice(5, 16).replace('T', ' ')}` : ''}${st.foreign ? `｜⚠ 曾收到來自其他聊天室 ${st.foreign} 的訊息被忽略 — 若那是你，請把設定頁 Chat ID 改成它` : ''}`;
}
async function tgPollUpdates() {
  if (_tgPollBusy || !tgInboundOn() || !isSignalMaster()) return 0;
  const { token, chatId } = tgCreds();
  if (!token || !chatId) return 0;
  _tgPollBusy = true;
  try {
    const offset = +(localStorage.getItem('tg-update-offset') || 0);
    const res = await fetch(`https://api.telegram.org/bot${token}/getUpdates?offset=${offset}&timeout=0&allowed_updates=%5B%22message%22%5D`, { signal: AbortSignal.timeout(10000) });
    const data = await res.json();
    if (!data?.ok) {
      _tgPollFail++;
      const desc = data?.description || `HTTP ${res.status}`;
      // 409／webhook：機器人先前被設定過 webhook，getUpdates 會被拒 → 自動刪 webhook 一次再試
      if (/webhook|409|conflict/i.test(desc) && !_tgWebhookFixed) {
        _tgWebhookFixed = true;
        try { await fetch(`https://api.telegram.org/bot${token}/deleteWebhook?drop_pending_updates=false`, { signal: AbortSignal.timeout(8000) }); logSysError('Telegram：偵測到 webhook 衝突，已自動移除 webhook'); } catch {}
      }
      tgInboundStamp({ error: desc });
      if (_tgPollFail === 3) logSysError(`Telegram 指令拉取失敗：${desc}`);
      return 0;
    }
    _tgPollFail = 0;
    let handled = 0, maxId = offset - 1;
    for (const u of data.result || []) {
      maxId = Math.max(maxId, u.update_id);
      const msg = u.message; if (!msg?.text) continue;
      if (String(msg.chat?.id) !== String(chatId)) { tgInboundStamp({ foreign: `${msg.chat?.id}（${msg.chat?.title || msg.chat?.first_name || msg.chat?.type || '未知'}）` }); continue; }   // 只接受設定頁那個聊天室，其他的記下來供診斷
      if (msg.date && Date.now() / 1000 - msg.date > 24 * 3600) continue;   // 太舊的不處理（主機離線期間的積壓）
      let reply;
      try { reply = await execTgCommand(parseTgCommand(msg.text)); } catch (e) { reply = `處理失敗：${e?.message || e}`; }
      await sendTelegram(token, chatId, reply, { quiet: true });
      handled++;
    }
    if (maxId >= offset) localStorage.setItem('tg-update-offset', String(maxId + 1));
    tgInboundStamp({ handled });
    return handled;
  } catch (e) { _tgPollFail++; tgInboundStamp({ error: e?.message || String(e) }); return 0; }
  finally { _tgPollBusy = false; }
}
function startTgInbound() {
  setInterval(() => { tgPollUpdates().catch(() => {}); }, 30 * 1000);
  setTimeout(() => { tgPollUpdates().catch(() => {}); }, 5000);
}

// ── 當日已推內容登記表：跨訊息類型的內容去重 ────────────────────────────────
// 問題：同一檔股票一天會被「強勢多頭」「進場訊號」「重點關注」「簡報推薦」
// 各推一次 — 每則訊息各自有每日一次的限制，但彼此不知道對方推過什麼。
// 這裡登記「今天已推過哪些內容鍵」（如 sig:2330、hold:2330:watch），
// 各推播先濾掉已推過的，濾完沒剩就整則不發。
function tgSentKeys() {
  const d = twClock().date;
  try {
    const o = JSON.parse(localStorage.getItem('tg-sent-keys') || '{}');
    return o.date === d && Array.isArray(o.keys) ? o : { date: d, keys: [] };
  } catch { return { date: d, keys: [] }; }
}
function tgKeySent(k) { return tgSentKeys().keys.includes(k); }
function tgMarkKeys(keys) {
  const o = tgSentKeys();
  for (const k of keys) if (k && !o.keys.includes(k)) o.keys.push(k);
  try { localStorage.setItem('tg-sent-keys', JSON.stringify(o)); } catch {}
}

async function testTelegramNotif() {
  const { token, chatId } = tgCreds();
  if (!token || !chatId) { showToast('請先填寫 Bot Token 和 Chat ID', 'error'); return; }
  const ok = await sendTelegram(token, chatId, '✅ 台股雷達測試訊息\n掃描器運作正常！');
  if (!ok) return;
  // 測試成功即自動儲存並啟用，否則使用者會遇到「測試成功但其他推送說未設置」
  localStorage.setItem('tg-token', token);
  localStorage.setItem('tg-chatid', chatId);
  localStorage.setItem('tg-enabled', 'true');
  const tgl = document.getElementById('s-tg-toggle');
  if (tgl) tgl.checked = true;
  showToast('✅ 測試成功，Telegram 設定已自動儲存並啟用', 'success');
}

async function sendTelegram(token, chatId, text, opts = {}) {
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      // 純文字：先前用 HTML 模式，訊息裡只要出現 & 或 <（新聞「S&P 500」「AT&T」）就整則被拒收、靜靜漏掉
      body: JSON.stringify({ chat_id: chatId, text: String(text ?? '').slice(0, 4096), disable_web_page_preview: true }),
      signal: AbortSignal.timeout(8000),
    });
    const data = await res.json();
    try { localStorage.setItem('tg-last', JSON.stringify({ at: Date.now(), ok: !!data.ok, err: data.ok ? null : String(data.description || 'unknown').slice(0, 120) })); } catch {}
    if (data.ok) { if (!opts.quiet) showToast('Telegram 傳送成功！', 'success'); return true; }
    else { if (!opts.quiet) showToast('Telegram 錯誤: ' + (data.description || 'unknown'), 'error'); return false; }
  } catch (e) {
    try { localStorage.setItem('tg-last', JSON.stringify({ at: Date.now(), ok: false, err: '連線失敗（網路或 Telegram 被擋）' })); } catch {}
    if (!opts.quiet) showToast('Telegram 連線失敗', 'error'); return false;
  }
}

// ── 大盤 頂/底反轉可能性（儀表板）───────────────────────────────────────────

function calcReversalProb(ohlcv) {
  if (!ohlcv || ohlcv.length < 40) return null;
  const closes = ohlcv.map(d => d.close);
  const vols = ohlcv.map(d => d.volume);
  const price = closes[closes.length - 1];
  const rsi = calcRSI(closes);
  const boll = calcBollinger(closes);
  const hi20 = Math.max(...ohlcv.slice(-20).map(d => d.high));
  const lo20 = Math.min(...ohlcv.slice(-20).map(d => d.low));
  const volMA = calcVolumeMA(vols, 20);
  const volR = volMA ? vols[vols.length - 1] / volMA : 1;

  // 連續漲/跌天數
  let upStreak = 0, dnStreak = 0;
  for (let i = closes.length - 1; i > 0; i--) {
    if (closes[i] > closes[i - 1]) { if (dnStreak) break; upStreak++; }
    else if (closes[i] < closes[i - 1]) { if (upStreak) break; dnStreak++; }
    else break;
  }

  let top = 0, bottom = 0;
  const topWhy = [], botWhy = [];
  if (rsi >= 75) { top += 30; topWhy.push(`RSI ${rsi.toFixed(0)} 嚴重超買`); }
  else if (rsi >= 68) { top += 18; topWhy.push(`RSI ${rsi.toFixed(0)} 偏高`); }
  if (price >= hi20 * 0.995) { top += 20; topWhy.push('貼近 20 日高點'); }
  if (upStreak >= 5) { top += 20; topWhy.push(`連漲 ${upStreak} 天`); }
  else if (upStreak >= 3) { top += 10; topWhy.push(`連漲 ${upStreak} 天`); }
  if (boll && price > boll.upper) { top += 18; topWhy.push('突破布林上軌'); }
  if (volR > 2 && upStreak >= 2) { top += 12; topWhy.push('高檔爆量'); }

  if (rsi <= 25) { bottom += 30; botWhy.push(`RSI ${rsi.toFixed(0)} 嚴重超賣`); }
  else if (rsi <= 33) { bottom += 18; botWhy.push(`RSI ${rsi.toFixed(0)} 偏低`); }
  if (price <= lo20 * 1.005) { bottom += 20; botWhy.push('貼近 20 日低點'); }
  if (dnStreak >= 5) { bottom += 20; botWhy.push(`連跌 ${dnStreak} 天`); }
  else if (dnStreak >= 3) { bottom += 10; botWhy.push(`連跌 ${dnStreak} 天`); }
  if (boll && price < boll.lower) { bottom += 18; botWhy.push('跌破布林下軌'); }
  if (volR > 2 && dnStreak >= 2) { bottom += 12; botWhy.push('低檔爆量（可能止跌換手）'); }

  return { price, top: Math.min(top, 95), bottom: Math.min(bottom, 95), topWhy, botWhy };
}

async function renderTopBottomReversal() {
  const el = document.getElementById('er-dashboard-body');
  if (!el) return;
  // 改用官方來源：Yahoo 對雲端 IP 限流，走 Yahoo 會讓整個面板開天窗
  const results = await Promise.all([
    fetchTWIIOHLC(6).then(b => ({ label: '加權指數 TWII', r: calcReversalProb(b) })).catch(() => ({ label: '加權指數 TWII', r: null })),
    fetchStockOHLCV('0050', '1d', '6mo').then(b => ({ label: '元大台灣50 (0050)', r: calcReversalProb(b) })).catch(() => ({ label: '元大台灣50 (0050)', r: null })),
  ]);
  const valid = results.filter(x => x.r);
  if (!valid.length) { el.innerHTML = '<div class="adv-loading">大盤數據暫時無法取得</div>'; return; }

  el.innerHTML = `
    <h3 style="font-size:0.88rem;font-weight:600;color:var(--text2);margin-bottom:4px">🔄 大盤 頂/底反轉可能性</h3>
    <span style="font-size:0.7rem;color:var(--text3)">依 RSI 極值・連漲跌天數・布林通道・量能綜合評估</span>
    <div class="er-grid" style="margin-top:12px">
      ${valid.map(({ label, r }) => {
        const main = r.top >= r.bottom
          ? { t: '見頂風險', p: r.top, c: 'var(--bear)', why: r.topWhy }
          : { t: '見底機會', p: r.bottom, c: 'var(--bull)', why: r.botWhy };
        const verdict = main.p >= 60 ? '高' : main.p >= 35 ? '中' : '低';
        return `
        <div class="er-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <strong style="font-size:0.85rem">${label}</strong>
            <span style="font-family:var(--mono);font-size:0.8rem;color:var(--text2)">${r.price.toLocaleString()}</span>
          </div>
          <div style="display:flex;gap:12px;margin-bottom:8px">
            <div style="flex:1">
              <div style="display:flex;justify-content:space-between;font-size:0.7rem;margin-bottom:3px"><span style="color:var(--bear)">見頂 ${r.top}%</span></div>
              <div class="er-bar-track"><div class="er-bar-fill" style="width:${r.top}%;background:var(--bear)"></div></div>
            </div>
            <div style="flex:1">
              <div style="display:flex;justify-content:space-between;font-size:0.7rem;margin-bottom:3px"><span style="color:var(--bull)">見底 ${r.bottom}%</span></div>
              <div class="er-bar-track"><div class="er-bar-fill" style="width:${r.bottom}%;background:var(--bull)"></div></div>
            </div>
          </div>
          <div style="font-size:0.74rem;color:${main.c};font-weight:600">${main.t}：${verdict}${main.why.length ? '｜' + main.why.join('・') : '（無明顯極端訊號）'}</div>
        </div>`;
      }).join('')}
    </div>`;
}

// ── AI 機會實驗室 ───────────────────────────────────────────────────────────













// ── 局勢重點（個股頁）───────────────────────────────────────────────────────

function renderSituation(s, inst) {
  const el = document.getElementById('situation-body');
  if (!el || !s.analysis) return;
  const a = s.analysis;
  const sr = calcSR(s.ohlcv);
  const norm = outlookData.norm ?? 0;
  const volR = a.volMA ? a.lastVol / a.volMA : 1;

  const rows = [
    { icon: '📈', name: '趨勢', txt: a.ema20 > a.ema50 && a.price > a.ema20 ? '多頭排列，價格站上均線，順勢偏多' : a.ema20 < a.ema50 && a.price < a.ema20 ? '空頭排列，價格壓在均線下，避免逆勢' : '均線糾結，方向未明，等待表態',
      c: a.ema20 > a.ema50 && a.price > a.ema20 ? 'var(--bull)' : a.ema20 < a.ema50 && a.price < a.ema20 ? 'var(--bear)' : 'var(--yellow)' },
    { icon: '⚡', name: '動能', txt: `RSI ${a.rsi?.toFixed(0)}・MACD ${a.macd?.macd > a.macd?.signal ? '金叉' : '死叉'}・量比 ${volR.toFixed(1)}x — ${a.rsi > 60 && a.macd?.macd > a.macd?.signal ? '動能強勁' : a.rsi < 40 ? '動能疲弱' : '動能中性'}`,
      c: a.rsi > 60 && a.macd?.macd > a.macd?.signal ? 'var(--bull)' : a.rsi < 40 ? 'var(--bear)' : 'var(--text2)' },
    { icon: '🏦', name: '籌碼', txt: inst ? `外資 ${inst.foreign >= 0 ? '+' : ''}${inst.foreign} 張・投信 ${inst.investment >= 0 ? '+' : ''}${inst.investment} 張 — ${inst.total >= 0 ? '法人站買方' : '法人站賣方'}` : '法人資料載入中（TWSE 收盤後更新）',
      c: inst ? (inst.total >= 0 ? 'var(--bull)' : 'var(--bear)') : 'var(--text3)' },
    { icon: '🌡', name: '情緒', txt: `大盤多空總覽 ${norm >= 0 ? '+' : ''}${Math.round(norm)} 分 — ${norm >= 15 ? '市場偏多，順風環境' : norm <= -15 ? '市場偏空，做多逆風' : '市場中性，個股表現分化'}`,
      c: norm >= 15 ? 'var(--bull)' : norm <= -15 ? 'var(--bear)' : 'var(--yellow)' },
    { icon: '🎯', name: '關鍵位', txt: `支撐 ${sr.supports[0]?.toFixed(2) ?? '--'}｜壓力 ${sr.resistances[0]?.toFixed(2) ?? '--'}｜${sr.resistances[0] ? '突破壓力看多、' : ''}${sr.supports[0] ? '跌破支撐立即避險' : ''}`,
      c: 'var(--blue)' },
  ];
  el.innerHTML = rows.map(r => `
    <div style="display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.04)">
      <span style="font-size:1rem">${r.icon}</span>
      <div style="flex:1">
        <span style="font-size:0.72rem;font-weight:700;color:var(--text3);margin-right:8px">${r.name}</span>
        <span style="font-size:0.82rem;color:${r.c};line-height:1.6">${r.txt}</span>
      </div>
    </div>`).join('');
}

// ── 買賣壓力分析（訂單流台股版）─────────────────────────────────────────────

function renderOrderFlow(s) {
  const el = document.getElementById('of-body');
  if (!el || !s.ohlcv?.length) return;
  const bars = s.ohlcv.slice(-20);

  // 每日買賣壓：收盤在當日區間的位置 × 成交量（收在高檔=買方主導）
  let buyVol = 0, sellVol = 0;
  const daily = bars.slice(-5).map(b => {
    const range = b.high - b.low || 1;
    const buyRatio = (b.close - b.low) / range;
    return { time: b.time.slice(5), delta: Math.round(b.volume * (buyRatio * 2 - 1)), vol: b.volume };
  });
  for (const b of bars) {
    const range = b.high - b.low || 1;
    const br = (b.close - b.low) / range;
    buyVol += b.volume * br;
    sellVol += b.volume * (1 - br);
  }
  const buyPct = Math.round(buyVol / (buyVol + sellVol) * 100);
  const cumDelta = daily.reduce((s2, d) => s2 + d.delta, 0);
  const maxD = Math.max(...daily.map(d => Math.abs(d.delta)), 1);

  const verdict = buyPct >= 58 ? { t: '🟢 買方明顯主導 — 20 日內買壓持續強於賣壓，籌碼趨於安定', c: 'var(--bull)' }
                : buyPct <= 42 ? { t: '🔴 賣方明顯主導 — 賣壓沉重，反彈易遭調節，不宜接刀', c: 'var(--bear)' }
                : { t: '🟡 買賣力道均衡 — 多空拉鋸，跟隨關鍵位操作', c: 'var(--yellow)' };

  // 盤中真實五檔委託簿（MIS）— 有就顯示；掛單可撤，僅供參考不當成交
  const bk = s._book;
  const bookFresh = bk && Date.now() - bk.at <= 3 * 60 * 1000;
  const bookHtml = bookFresh && bk.bidP?.length ? (() => {
    const maxV = Math.max(...(bk.bidV || [0]), ...(bk.askV || [0]), 1);
    const row = (p, v, side) => p > 0 ? `
      <div style="display:flex;align-items:center;gap:6px">
        <span style="font-size:0.7rem;font-family:var(--mono);width:52px;color:${side === 'bid' ? 'var(--bull)' : 'var(--bear)'}">${p}</span>
        <div style="flex:1;height:7px;background:rgba(255,255,255,0.04);border-radius:4px;overflow:hidden">
          <div style="height:100%;width:${Math.min(100, (v || 0) / maxV * 100)}%;background:${side === 'bid' ? 'var(--bull)' : 'var(--bear)'};opacity:0.7"></div>
        </div>
        <span style="font-size:0.68rem;font-family:var(--mono);width:44px;text-align:right;color:var(--text3)">${(v || 0).toLocaleString()}</span>
      </div>` : '';
    const asks = (bk.askP || []).map((p, i) => row(p, bk.askV?.[i], 'ask')).reverse().join('');
    const bids = (bk.bidP || []).map((p, i) => row(p, bk.bidV?.[i], 'bid')).join('');
    const rc = bk.ratio >= 2 ? 'var(--bull)' : bk.ratio != null && bk.ratio <= 0.5 ? 'var(--bear)' : 'var(--text2)';
    return `
    <div style="margin-bottom:12px">
      <div class="fund-block-ttl">盤中五檔委託簿（MIS 即時）</div>
      <div style="display:flex;flex-direction:column;gap:3px;margin-top:6px">${asks}
        <div style="border-top:1px dashed rgba(255,255,255,0.15);margin:2px 0"></div>${bids}</div>
      <div style="font-size:0.7rem;margin-top:5px;color:${rc}">委買 ${bk.bid.toLocaleString()}／委賣 ${bk.ask.toLocaleString()} 張${bk.ratio != null ? `（買賣比 ${bk.ratio.toFixed(2)}）` : ''}
        <span style="color:var(--text3)">— 掛單可隨時撤，僅供參考</span></div>
    </div>`;
  })() : '';

  // 盤中真實 order flow（由即時報價逐筆推算：主動買賣量、CVD、VWAP、大單、委託簿失衡趨勢）
  const of = (() => { try { return orderFlowSummary(s); } catch { return null; } })();
  const ofHtml = of ? (() => {
    const col = of.dir > 0 ? 'var(--bull)' : of.dir < 0 ? 'var(--bear)' : 'var(--yellow)';
    const verdictOf = of.dir > 0 ? '🟢 主動買盤主導' : of.dir < 0 ? '🔴 主動賣盤主導' : '🟡 主動買賣拉鋸';
    const prints = of.prints.slice(-6).reverse().map(p => `<span style="font-family:var(--mono);font-size:0.68rem;color:${p.side > 0 ? 'var(--bull)' : 'var(--bear)'}">${p.t} ${p.side > 0 ? '買' : '賣'} ${p.v.toLocaleString()} 張 @${p.px}</span>`).join('<span style="color:var(--text3)">　</span>');
    const bookT = of.bookNow != null ? `委託簿失衡 ${(of.bookNow * 100).toFixed(0)}%${Math.abs(of.bookTrend) >= 0.1 ? `（${of.bookTrend > 0 ? '買方掛單增加中' : '賣方掛單增加中'}）` : ''}` : '';
    return `
    <div style="margin-bottom:12px;padding:10px 12px;border-radius:8px;background:rgba(255,255,255,0.02);border-left:3px solid ${col}">
      <div class="fund-block-ttl">盤中 Order Flow（即時成交逐筆推算・${of.ticks} 筆／${of.vol.toLocaleString()} 張）</div>
      <div style="font-size:0.82rem;font-weight:700;color:${col};margin-top:4px">${verdictOf}${of.patTxt ? `　— ${of.patTxt}` : ''}</div>
      <div style="display:flex;justify-content:space-between;font-size:0.72rem;margin-top:6px">
        <span style="color:var(--bull)">主動買 ${of.buyPct}%（${of.buy.toLocaleString()} 張）</span>
        <span style="color:var(--bear)">主動賣 ${100 - of.buyPct}%（${of.sell.toLocaleString()} 張）</span>
      </div>
      <div style="height:8px;border-radius:4px;overflow:hidden;display:flex;margin-top:3px"><div style="width:${of.buyPct}%;background:var(--bull);opacity:0.85"></div><div style="flex:1;background:var(--bear);opacity:0.85"></div></div>
      <div style="font-size:0.7rem;color:var(--text3);margin-top:6px">CVD（累積主動買賣差）走勢</div>
      ${sparklineSVG(of.hist.map(h => h.cvd), 320, 44)}
      <div style="font-size:0.7rem;color:var(--text2);margin-top:4px">${of.vwap != null ? `VWAP ${of.vwap}（現價${of.aboveVwap ? '之上' : '之下'}）` : ''}${bookT ? `・${bookT}` : ''}・大單買 ${of.bigBuy} 筆／賣 ${of.bigSell} 筆</div>
      ${prints ? `<div style="display:flex;flex-wrap:wrap;gap:4px 0;margin-top:4px">${prints}</div>` : ''}
      <div style="font-size:0.66rem;color:var(--text3);margin-top:5px">依每 15 秒報價的成交量增量與價格方向推算（tick rule），是估算非逐筆明細；當沖訊號會用它確認突破有沒有買盤接手</div>
    </div>`;
  })() : (isMarketOpenTW() ? `<div style="font-size:0.72rem;color:var(--text3);margin-bottom:10px">盤中 order flow：即時成交樣本累積中（需約 2 分鐘、100 張以上成交）</div>` : '');
  el.innerHTML = `
    ${ofHtml}
    ${bookHtml}
    <div style="margin-bottom:12px">
      <div style="display:flex;justify-content:space-between;font-size:0.75rem;margin-bottom:5px">
        <span style="color:var(--bull);font-weight:700">買方 ${buyPct}%</span>
        <span style="color:var(--bear);font-weight:700">賣方 ${100 - buyPct}%</span>
      </div>
      <div style="height:12px;border-radius:6px;overflow:hidden;display:flex">
        <div style="width:${buyPct}%;background:var(--bull);opacity:0.85"></div>
        <div style="flex:1;background:var(--bear);opacity:0.85"></div>
      </div>
      <div style="font-size:0.68rem;color:var(--text3);margin-top:4px">依近 20 日收盤位置 × 成交量估算內外盤力道</div>
    </div>
    <div class="fund-block-ttl">近 5 日 Delta（買賣壓差）</div>
    <div style="display:flex;flex-direction:column;gap:5px;margin-top:6px;margin-bottom:12px">
      ${daily.map(d => `
        <div style="display:flex;align-items:center;gap:8px">
          <span style="font-size:0.68rem;color:var(--text3);width:38px;font-family:var(--mono)">${d.time}</span>
          <div style="flex:1;height:8px;background:rgba(255,255,255,0.05);border-radius:4px;position:relative;overflow:hidden">
            <div style="position:absolute;top:0;height:100%;${d.delta >= 0 ? 'left:50%' : 'right:50%'};width:${Math.abs(d.delta) / maxD * 48}%;background:${d.delta >= 0 ? 'var(--bull)' : 'var(--bear)'};border-radius:4px"></div>
          </div>
          <span style="font-size:0.68rem;font-family:var(--mono);width:64px;text-align:right;color:${d.delta >= 0 ? 'var(--bull)' : 'var(--bear)'}">${d.delta >= 0 ? '+' : ''}${fmtVol(Math.abs(d.delta))}</span>
        </div>`).join('')}
    </div>
    <div style="padding:10px 14px;border-radius:8px;background:rgba(255,255,255,0.02);font-size:0.83rem;font-weight:600;color:${verdict.c}">
      ${verdict.t}｜5 日累計 Delta ${cumDelta >= 0 ? '+' : ''}${fmtVol(Math.abs(cumDelta))}
    </div>`;
}

// ── 籌碼分佈 Volume Profile（個股頁）────────────────────────────────────────

function renderVolumeProfile(s) {
  const el = document.getElementById('vp-body');
  if (!el || !s.ohlcv?.length) return;
  const pf = s.analysis?.prof || (() => { try { return profileStudy(s.ohlcv); } catch { return null; } })();
  if (pf) { el.innerHTML = profileHTML(s, pf); return; }
  const ohlcv = s.ohlcv;
  const price = s.analysis?.price ?? ohlcv[ohlcv.length - 1].close;
  const lo = Math.min(...ohlcv.map(d => d.low));
  const hi = Math.max(...ohlcv.map(d => d.high));
  const N = 12;
  const step = (hi - lo) / N || 1;
  const bins = Array.from({ length: N }, (_, i) => ({ lo: lo + i * step, hi: lo + (i + 1) * step, vol: 0 }));
  for (const b of ohlcv) {
    const mid = (b.high + b.low) / 2;
    bins[Math.min(N - 1, Math.max(0, Math.floor((mid - lo) / step)))].vol += b.volume;
  }
  const maxVol = Math.max(...bins.map(b => b.vol), 1);
  const poc = bins.reduce((best, b) => b.vol > best.vol ? b : best, bins[0]);
  const pocMid = (poc.lo + poc.hi) / 2;
  const analysis = price > poc.hi
    ? { t: `股價位於 POC（${pocMid.toFixed(1)}）之上 — 下方密集成交帶轉為支撐，回踩 ${poc.hi.toFixed(1)} 附近有承接力`, c: 'var(--bull)' }
    : price < poc.lo
    ? { t: `股價位於 POC（${pocMid.toFixed(1)}）之下 — 上方密集帶是大量套牢區，反彈至 ${poc.lo.toFixed(1)} 附近賣壓沉重`, c: 'var(--bear)' }
    : { t: `股價正處於 POC 密集帶內（${poc.lo.toFixed(1)}~${poc.hi.toFixed(1)}）— 多空換手激烈，突破方向將決定下一段行情`, c: 'var(--yellow)' };

  el.innerHTML = `
    <div style="display:flex;flex-direction:column-reverse;gap:3px;margin-bottom:12px">
      ${bins.map(b => {
        const isPoc = b === poc;
        const inBar = price >= b.lo && price < b.hi;
        return `
        <div style="display:flex;align-items:center;gap:8px">
          <span style="font-size:0.65rem;font-family:var(--mono);color:${inBar ? 'var(--blue)' : 'var(--text3)'};width:56px;text-align:right;${inBar ? 'font-weight:700' : ''}">${b.lo.toFixed(1)}${inBar ? ' ◀' : ''}</span>
          <div style="flex:1;height:12px;background:rgba(255,255,255,0.03);border-radius:3px;overflow:hidden">
            <div style="height:100%;width:${(b.vol / maxVol * 100).toFixed(0)}%;background:${isPoc ? 'var(--blue)' : 'rgba(0,212,255,0.3)'};border-radius:3px"></div>
          </div>
          <span style="font-size:0.62rem;color:var(--text3);width:52px">${isPoc ? 'POC ★' : fmtVol(b.vol)}</span>
        </div>`;
      }).join('')}
    </div>
    <div style="padding:10px 14px;border-radius:8px;background:rgba(255,255,255,0.02);font-size:0.82rem;font-weight:600;color:${analysis.c};line-height:1.6">${analysis.t}</div>`;
}

function profileHTML(s, pf) {
  const price = s.analysis?.price ?? s.ohlcv[s.ohlcv.length - 1].close;
  const maxV = Math.max(...pf.bins.map(b => b.v), 1);
  const rows = [...pf.bins].reverse().map(b => {
    const here = price >= b.lo && price < b.hi;
    // 只標最近的上下各一個裸 POC：多頭趨勢裡每週都會留下一個，全標反而看不出重點
    const nk = [pf.nakedAbove, pf.nakedBelow].filter(Boolean);
    const mark = [b.poc ? 'POC' : '', b.lvn ? 'LVN' : '', nk.some(n => n.price >= b.lo && n.price < b.hi) ? '裸POC' : ''].filter(Boolean).join('・');
    const col = b.poc ? 'var(--blue)' : b.va ? 'rgba(0,212,255,0.45)' : 'rgba(255,255,255,0.18)';
    return `<div style="display:flex;align-items:center;gap:6px;height:11px">
      <span style="font-size:0.6rem;font-family:var(--mono);width:52px;text-align:right;color:${here ? 'var(--yellow)' : 'var(--text3)'};${here ? 'font-weight:700' : ''}">${b.lo.toFixed(1)}${here ? '◀' : ''}</span>
      <div style="flex:1;height:9px;background:rgba(255,255,255,0.03);border-radius:2px;overflow:hidden"><div style="height:100%;width:${(b.v / maxV * 100).toFixed(0)}%;background:${col}"></div></div>
      <span style="font-size:0.58rem;color:${b.lvn ? 'var(--yellow)' : 'var(--text3)'};width:58px">${mark}</span></div>`;
  }).join('');
  const sec = (t, items, none) => `<div style="margin-top:8px"><div style="font-size:0.72rem;font-weight:700;color:var(--text1)">${t}</div>${items.filter(Boolean).length ? items.filter(Boolean).map(x => `<div style="font-size:0.7rem;color:var(--text2);line-height:1.6">・${x}</div>`).join('') : `<div style="font-size:0.7rem;color:var(--text3)">・${none}</div>`}</div>`;
  const pos = pf.position === 'above' ? '價格在價值區之上（換手結構偏多）' : pf.position === 'below' ? '價格在價值區之下（換手結構偏空）' : '價格在價值區內（區間）';
  return `<div style="display:flex;gap:14px;flex-wrap:wrap">
    <div style="flex:1;min-width:240px;display:flex;flex-direction:column;gap:2px">${rows}
      <div style="font-size:0.6rem;color:var(--text3);margin-top:4px">近 60 日依價格統計成交量（深藍＝POC、淺藍＝價值區 70%、LVN＝低量斷層）。日 K 近似，盤中結構見當沖頁</div></div>
    <div style="flex:1;min-width:240px">
      ${sec('① 分布形態', [pf.shapeTxt], '資料不足')}
      ${sec('② 價格運動', [pf.pocMig ? `POC ${pf.pocMig.dir > 0 ? '上移' : pf.pocMig.dir < 0 ? '下移' : '持平'}：${pf.pocMig.from} → ${pf.pocMig.to}（${pf.pocMig.pct >= 0 ? '+' : ''}${pf.pocMig.pct}%）${pf.pocMig.dir > 0 ? ' — 價值區往上搬，買方主導' : pf.pocMig.dir < 0 ? ' — 價值區往下搬，賣方主導' : ''}` : null], '資料不足 40 日，無法比較 POC 遷移')}
      ${sec('③ 關鍵價位', [`POC ${pf.poc}・價值區 ${pf.val}~${pf.vah}・${pos}`,
                          pf.lvnAbove ? `上方低量斷層 ${pf.lvnAbove} — 突破後常快速穿越到下一個密集區` : null,
                          pf.lvnBelow ? `下方低量斷層 ${pf.lvnBelow} — 跌破後常快速下墜，停損放它下方較乾淨` : null], '—')}
      ${sec('④ 留下的痕跡', [pf.nakedAbove ? `上方裸 POC ${pf.nakedAbove.price}（${pf.nakedAbove.week} 週，尚未回測）— 常被拉回測試，潛在目標` : null,
                            pf.nakedBelow ? `下方裸 POC ${pf.nakedBelow.price}（${pf.nakedBelow.week} 週）— 回檔磁吸位` : null,
                            pf.poorHigh ? `平頂前高 ${pf.poorHigh.price}（${pf.poorHigh.n} 根同價、無上影）— 拍賣未完成，常被再測或突破` : null,
                            pf.poorLow ? `平底前低 ${pf.poorLow.price} — 常被回測，停損別放在正上方` : null,
                            pf.tail ? `${pf.tail.type === 'buy' ? '下影' : '上影'}尾部 ${pf.tail.price}（${String(pf.tail.time).slice(5)}）— ${pf.tail.type === 'buy' ? '買方拒絕更低價，支撐' : '賣方拒絕更高價，壓力'}` : null], '目前沒有裸 POC、平頂平底或尾部')}
    </div></div>`;
}

// 一句話版（Telegram 個股看法、數據列用）
function profileLine(pf) {
  if (!pf) return null;
  const p = [{ P: 'P 形', b: 'b 形', D: 'D 形平衡', thin: '細長趨勢', double: '雙重分布' }[pf.shape] || pf.shape];
  if (pf.pocMig?.dir) p.push(`POC ${pf.pocMig.dir > 0 ? '上移' : '下移'} ${pf.pocMig.pct}%`);
  p.push(`價值區 ${pf.val}~${pf.vah}`);
  if (pf.nakedAbove) p.push(`上方裸 POC ${pf.nakedAbove.price}`);
  if (pf.poorHigh) p.push(`平頂 ${pf.poorHigh.price}`);
  if (pf.tail) p.push(`${pf.tail.type === 'buy' ? '下影尾部' : '上影尾部'} ${pf.tail.price}`);
  return p.join('・');
}

// ── 10 因子 AI 風險評估（個股頁）────────────────────────────────────────────

function renderFullRisk(s, inst) {
  const el = document.getElementById('full-risk-body');
  if (!el || !s.analysis) return;
  const a = s.analysis;
  const closes = s.ohlcv.map(d => d.close);
  const volR = a.volMA ? a.lastVol / a.volMA : 1;
  const norm = outlookData.norm ?? 0;
  // ATR%（14日平均振幅）
  const tr14 = s.ohlcv.slice(-14).map(d => (d.high - d.low) / d.close * 100);
  const atrPct = tr14.reduce((x, y) => x + y, 0) / tr14.length;
  const dev20 = a.ema20 ? Math.abs(a.price - a.ema20) / a.ema20 * 100 : 0;
  const hi60 = Math.max(...s.ohlcv.slice(-60).map(d => d.high));
  const lo60 = Math.min(...s.ohlcv.slice(-60).map(d => d.low));
  const posIn60 = (a.price - lo60) / (hi60 - lo60 || 1);
  const turnover = a.price * a.lastVol;

  const factors = [
    { n: '趨勢方向', r: a.ema20 > a.ema50 && a.price > a.ema20 ? 2 : a.ema20 < a.ema50 && a.price < a.ema20 ? 8 : 5, note: a.ema20 > a.ema50 ? '多頭排列' : '均線壓制' },
    { n: 'RSI 位置', r: a.rsi >= 50 && a.rsi < 68 ? 2 : a.rsi >= 78 || a.rsi < 25 ? 9 : a.rsi >= 68 || a.rsi < 35 ? 6 : 4, note: `RSI ${a.rsi?.toFixed(0)}` },
    { n: '波動率', r: atrPct < 2 ? 2 : atrPct < 3.5 ? 5 : 8, note: `日均振幅 ${atrPct.toFixed(1)}%` },
    { n: '量能異常', r: volR > 3 ? 8 : volR > 1.5 ? 4 : volR < 0.5 ? 6 : 3, note: `量比 ${volR.toFixed(1)}x` },
    { n: '均線乖離', r: dev20 < 3 ? 2 : dev20 < 6 ? 5 : 8, note: `距 EMA20 ${dev20.toFixed(1)}%` },
    { n: '大盤環境', r: norm >= 15 ? 2 : norm >= -15 ? 5 : 9, note: `多空總覽 ${Math.round(norm)}` },
    { n: '法人動向', r: inst ? (inst.total > 0 ? 3 : 7) : 5, note: inst ? (inst.total > 0 ? '法人買超' : '法人賣超') : '待更新' },
    { n: '流動性', r: turnover > 1e9 ? 2 : turnover > 2e8 ? 4 : 7, note: `日成交值 ${fmtVol(turnover)}` },
    { n: '位置風險', r: posIn60 > 0.9 ? 7 : posIn60 < 0.15 ? 6 : posIn60 > 0.6 ? 4 : 3, note: `60日區間 ${(posIn60 * 100).toFixed(0)}% 位置` },
    { n: '訊號一致性', r: a.score >= 70 || a.score <= 30 ? 3 : 6, note: a.score >= 70 || a.score <= 30 ? '指標方向一致' : '指標分歧' },
  ];
  const avg = factors.reduce((x, f) => x + f.r, 0) / factors.length;
  const overall = avg <= 3.5 ? { t: '整體風險：低', c: 'var(--bull)' } : avg <= 5.5 ? { t: '整體風險：中', c: 'var(--yellow)' } : { t: '整體風險：高', c: 'var(--bear)' };

  el.innerHTML = `
    <div class="adv-section">
      <div class="adv-section-hdr">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        10 因子 AI 風險評估
        <span style="margin-left:auto;font-size:0.78rem;font-weight:700;color:${overall.c}">${overall.t}（${avg.toFixed(1)}/10）</span>
      </div>
      <div class="adv-section-body">
        <div class="risk10-grid">
          ${factors.map(f => {
            const c = f.r <= 3 ? 'var(--bull)' : f.r <= 5 ? 'var(--yellow)' : 'var(--bear)';
            return `
            <div class="risk10-item">
              <div style="display:flex;justify-content:space-between;font-size:0.73rem;margin-bottom:4px">
                <span style="color:var(--text2)">${f.n}</span>
                <span style="color:${c};font-family:var(--mono);font-weight:700">${f.r}/10</span>
              </div>
              <div style="height:5px;background:rgba(255,255,255,0.05);border-radius:3px;overflow:hidden">
                <div style="height:100%;width:${f.r * 10}%;background:${c};border-radius:3px"></div>
              </div>
              <div style="font-size:0.66rem;color:var(--text3);margin-top:3px">${f.note}</div>
            </div>`;
          }).join('')}
        </div>
      </div>
    </div>`;
}

// ── 每日市場簡報（手動觸發 Telegram）────────────────────────────────────────

function manualSendDailyBriefing(silent = false) {
  const miss = tgMissingReason();
  if (miss) {
    if (!silent) showToast(`無法發送：${miss}`, 'error');
    return false;
  }
  if (!allStocks.some(s => s.analysis)) {
    if (!silent) showToast('請先等掃描完成', 'error');
    return false;
  }
  // 手動觸發一律送「當下最完整的那一份」：盤前時段送盤前簡報，其餘送每日簡報。
  // 先前手動版是另一套較簡略的格式，與排程版並存造成兩種樣貌 —— 已統一。
  const t = twClock();
  const mins = t.hour * 60 + t.minute;
  const preOpenSlot = mins < 9 * 60;
  const b = preOpenSlot ? buildPreOpen() : buildDailyBrief();
  if (!b) { if (!silent) showToast('資料尚未就緒，請稍候再試', 'error'); return false; }
  // 清掉今日去重鍵讓它真的送出（手動＝使用者明確要求）
  localStorage.removeItem(preOpenSlot ? 'tg-preopen' : 'tg-daily-brief');
  if (preOpenSlot) notifyPreOpenSend(b, true);
  else notifyDailyBriefSend(b, true);
  if (!silent) showToast('已發送市場簡報', 'success');
  return true;
}

// ── 排程推播的唯一入口（每分鐘檢查）─────────────────────────────────────
// 先前所有排程報告都掛在「掃描完成」的回呼裡 —— 掃描每 5 分鐘一輪，
// 只有剛好完成在 08:30~08:59 的那輪才會發盤前簡報，錯過就整天沒有。
// （舊的 09:00 簡報因為自己有 setInterval 每分鐘檢查，所以只有它準時發，
//   使用者因此只收得到 09:00 那則 —— 這是「只剩九點」的真正原因。）
// 統一改為每分鐘檢查：各報自己判斷時段與去重，資料未就緒時下一分鐘再試。
function runScheduledNotifications() {
  try { notifyAfterClose(); } catch {}          // 16:30~21:00 盤後總結
  if (!inNotifyWindow()) return;                // 其餘只在可下單時段
  try { notifyPreOpen(); } catch {}             // 08:30~08:59 盤前簡報
  try { notifyDailyBrief(); } catch {}          // 09:00 起（盤前已發則跳過）
  try { notifyEntrySignals(); } catch {}        // 事件型：新進場訊號
  try { notifyHoldingExits(); } catch {}        // 事件型：持倉等級變化
  try { notifyWeeklyBrief(); } catch {}         // 週一 09:30 本週佈局
  try { notifyPostOpen(); } catch {}            // 09:30 開盤後追蹤
  try { notifyDayCloseout(); } catch {}         // 12:50 當沖平倉提醒
}

// 排程時刻表：到點時「先掃描一次、再用最新資料推送」。
// 每分鐘的檢查只是看時鐘（不打 API）；真正的掃描只發生在這些時刻各一次。
const NOTIFY_SLOTS = [
  { k: 'preopen',    h: 8,  m: 30, sent: () => localStorage.getItem('tg-preopen') === twClock().date },
  { k: 'daily',      h: 9,  m: 0,  sent: () => localStorage.getItem('tg-daily-brief') === twClock().date
                                            || localStorage.getItem('tg-preopen') === twClock().date },
  { k: 'postopen',   h: 9,  m: 30, sent: () => localStorage.getItem('tg-postopen') === twClock().date },
  { k: 'afterclose', h: 16, m: 30, sent: () => localStorage.getItem('tg-afterclose') === twClock().date },
];

// 到點且今日尚未發送 → 回傳該時段（容許 20 分鐘的補發窗口：
// 網頁晚開或掃描較慢時仍會補上，不會整天沒訊息）
function dueNotifySlot() {
  const t = twClock();
  if (!isTradingDayTW()) return null;
  const now = t.hour * 60 + t.minute;
  for (const s of NOTIFY_SLOTS) {
    const at = s.h * 60 + s.m;
    if (now >= at && now < at + 20 && !s.sent()) return s;
  }
  return null;
}

let _slotScanBusy = false;
// ── 部署新版自動套用 ──────────────────────────────────────────────────────
// Service Worker 偵測到新版並接管後呼叫：不在掃描中就 3 秒後重整，掃描中則掃完再重整。
// 狀態都在 localStorage，重整不會掉資料；不重整的話主機會一直跑舊程式。
let _reloadAfterScan = false;
function onAppUpdated() {
  try { logSysError('偵測到網站新版本，自動重新載入以套用更新'); } catch {}
  if (scanning) { _reloadAfterScan = true; return; }
  setTimeout(() => { try { location.reload(); } catch {} }, 3000);
}
function reloadIfUpdated() {
  if (!_reloadAfterScan) return;
  _reloadAfterScan = false;
  setTimeout(() => { try { location.reload(); } catch {} }, 3000);
}
async function scheduledTick() {
  // 先用現有資料檢查一次（事件型推播如停損、當沖觸發不必等掃描）
  runScheduledNotifications();
  // 到了排程時刻且今日未發 → 觸發一次掃描，掃完再推送最新內容
  const slot = dueNotifySlot();
  if (!slot || _slotScanBusy || scanning) return;
  _slotScanBusy = true;
  try {
    await startScan();               // 掃描完成的回呼本身也會呼叫 runScheduledNotifications
    runScheduledNotifications();     // 保險：確保掃完立即嘗試發送
  } catch (e) {
    console.warn('排程掃描失敗:', e);
    runScheduledNotifications();     // 掃描失敗也用現有資料試一次，總比沒訊息好
  } finally { _slotScanBusy = false; }
}

// ── 長時間運行保護 ────────────────────────────────────────────────────────
// 單頁應用開著好幾天，瀏覽器累積的記憶體、DOM 與計時器總會把頁面壓垮（手機尤其）。
// 與其等它崩潰要人手動重新整理，不如在「沒人看、也沒在交易」的時候自己重整一次：
//   ・連續運行 ≥6 小時且（休市 或 分頁在背景）→ 重新載入
//   ・分頁從背景回到前景時，若已在背景 ≥2 小時 → 重新載入（iOS 背景分頁常被系統清掉一半狀態）
const _bootAt = Date.now();
let _hiddenAt = null;
function shouldAutoReload(uptimeMs, marketOpen, hidden, hiddenMs) {
  if (hiddenMs != null && hiddenMs >= 2 * 60 * 60 * 1000) return 'background';
  if (uptimeMs >= 6 * 60 * 60 * 1000 && (!marketOpen || hidden)) return 'uptime';
  return null;
}
// ── 主機心跳：每分鐘記一次「我還活著」。重新載入時若上次心跳距今 >30 分鐘，
// 代表這段時間頁面被瀏覽器丟棄／電腦休眠／分頁被關 —— 記成系統事件，讓使用者看得到中斷了多久。
function startHeartbeat() {
  try {
    const last = +(localStorage.getItem('host-heartbeat') || 0);
    if (last && Date.now() - last > 30 * 60 * 1000) {
      const mins = Math.round((Date.now() - last) / 60000);
      logSysError(`主機曾中斷 ${mins} 分鐘（上次心跳 ${new Date(last).toLocaleString('zh-TW', { hour12: false })}）${document.wasDiscarded ? '；分頁曾被瀏覽器丟棄（記憶體節省）' : ''}`);
      const hist = JSON.parse(localStorage.getItem('host-gaps') || '[]');
      hist.push({ at: new Date().toISOString(), mins, discarded: !!document.wasDiscarded });
      localStorage.setItem('host-gaps', JSON.stringify(hist.slice(-20)));
    }
    const beat = () => { try { localStorage.setItem('host-heartbeat', String(Date.now())); } catch {} };
    beat(); setInterval(beat, 60 * 1000);
  } catch {}
}
function hostGaps() { try { return JSON.parse(localStorage.getItem('host-gaps') || '[]'); } catch { return []; } }
// 主機模式：盡量讓瀏覽器不要把這個分頁丟棄或讓電腦休眠
//   ・Screen Wake Lock：有使用者互動後申請，防止螢幕休眠連帶讓分頁進入節流（需使用者手勢，失敗就算了）
//   ・Chrome「記憶體節省」會丟棄背景分頁 —— 程式擋不住，設定頁提供一鍵說明如何加入例外
let _wakeLock = null;
async function requestWakeLock() {
  try {
    if (!('wakeLock' in navigator)) return false;
    _wakeLock = await navigator.wakeLock.request('screen');
    _wakeLock.addEventListener?.('release', () => { _wakeLock = null; });
    return true;
  } catch { return false; }
}
function hostModeOn() { return localStorage.getItem('host-mode') === 'true'; }
function startHostMode() {
  if (!hostModeOn()) return;
  const tryLock = () => { if (!_wakeLock && !document.hidden) requestWakeLock(); };
  ['click', 'keydown', 'touchstart'].forEach(ev => document.addEventListener(ev, tryLock, { passive: true }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tryLock(); });
  tryLock();
}

// ── 記憶體監看（Chrome 提供 performance.memory）──────────────────────────
// Windows 錯誤 0xc000012d（分頁檔太小／記憶體承諾額度用完）會把整個 Chrome 砍掉，
// 不是網頁自己能擋的；網頁能做的是把自己的堆疊壓低、在變大前就自我重載。
const MEM_SOFT_MB = 350, MEM_HARD_MB = 700;
function jsHeapMB() { try { const m = performance?.memory; return m?.usedJSHeapSize ? Math.round(m.usedJSHeapSize / 1048576) : null; } catch { return null; } }
function memoryVerdict(mb, scanning, marketOpen, hidden) {
  if (mb == null) return null;
  if (mb >= MEM_HARD_MB && !scanning) return 'hard';
  if (mb >= MEM_SOFT_MB && !scanning && (!marketOpen || hidden)) return 'soft';
  return null;
}
let _memPeak = 0;
function memoryTick() {
  const mb = jsHeapMB(); if (mb == null) return;
  _memPeak = Math.max(_memPeak, mb);
  try { localStorage.setItem('mem-peak', String(Math.max(_memPeak, +(localStorage.getItem('mem-peak') || 0)))); } catch {}
  const v = memoryVerdict(mb, typeof scanning !== 'undefined' && scanning, isMarketOpenTW(), document.hidden);
  if (v) { logSysError(`記憶體 ${mb}MB 超過${v === 'hard' ? '硬' : '軟'}上限，自動重新載入釋放`); location.reload(); }
}

function startUptimeGuard() {
  try {
    setInterval(memoryTick, 2 * 60 * 1000);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { _hiddenAt = Date.now(); return; }
      const why = shouldAutoReload(Date.now() - _bootAt, isMarketOpenTW(), false, _hiddenAt ? Date.now() - _hiddenAt : null);
      _hiddenAt = null;
      if (why && !scanning) { logSysError(`自動重新載入（${why}）`); location.reload(); }
    });
    setInterval(() => {
      const why = shouldAutoReload(Date.now() - _bootAt, isMarketOpenTW(), document.hidden, null);
      if (why && !scanning) { logSysError(`自動重新載入（${why}）`); location.reload(); }
    }, 5 * 60 * 1000);
  } catch {}
}

function startNotificationScheduler() {
  scheduledTick();
  setInterval(scheduledTick, 60 * 1000);
  // 過期資料背景自動重抓：每 10 分鐘一次（掃描中不重疊）
  setInterval(() => { if (!scanning) refetchStaleStocks({ silent: true }).catch(() => {}); }, 10 * 60 * 1000);
}

// ── 策略歷史回測 ────────────────────────────────────────────────────────────



// ── 價格警報系統 ────────────────────────────────────────────────────────────

function getAlerts() {
  try { return JSON.parse(localStorage.getItem('price-alerts') || '[]'); } catch { return []; }
}
function saveAlerts(a) { localStorage.setItem('price-alerts', JSON.stringify(a)); }

function addAlert() {
  if (!currentStockId) return;
  const above = parseFloat(document.getElementById('alert-above').value);
  const below = parseFloat(document.getElementById('alert-below').value);
  if (!above && !below) { showToast('請輸入至少一個提醒價', 'error'); return; }

  const meta = getStockList().find(s => s.id === currentStockId) || { name: currentStockId };
  const alerts = getAlerts();
  if (above) alerts.push({ uid: Date.now() + '-a', id: currentStockId, name: meta.name, type: 'above', price: above });
  if (below) alerts.push({ uid: Date.now() + '-b', id: currentStockId, name: meta.name, type: 'below', price: below });
  saveAlerts(alerts);
  document.getElementById('alert-above').value = '';
  document.getElementById('alert-below').value = '';
  renderAlertList();
  showToast('警報已設定，觸價時將通知', 'success');

  // 申請瀏覽器通知權限
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
  }
}

function removeAlert(uid) {
  saveAlerts(getAlerts().filter(a => a.uid !== uid));
  renderAlertList();
}

function renderAlertList() {
  const el = document.getElementById('alert-list');
  if (!el) return;
  const alerts = getAlerts();
  if (!alerts.length) { el.innerHTML = '<p style="font-size:0.78rem;color:var(--text3)">尚未設定任何警報</p>'; return; }
  el.innerHTML = alerts.map(a => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:7px 10px;background:rgba(255,255,255,0.02);border-radius:8px;margin-bottom:6px">
      <span style="font-size:0.8rem;cursor:pointer" onclick="openStock('${a.id}')">
        ${a.name}(${a.id})
        <span style="color:${a.type === 'above' ? 'var(--bull)' : 'var(--bear)'};font-family:var(--mono);margin-left:6px">${a.type === 'above' ? '漲破' : '跌破'} ${a.price}</span>
      </span>
      <button class="del-trade-btn" onclick="removeAlert('${a.uid}')" title="刪除">×</button>
    </div>`).join('');
}

// 掃描後檢查觸價（觸發即推送並移除，一次性警報）
function checkAlerts() {
  const alerts = getAlerts();
  if (!alerts.length) return;
  const remaining = [];
  for (const a of alerts) {
    const s = allStocks.find(x => x.id === a.id);
    const price = s?.analysis?.price;
    if (price == null) { remaining.push(a); continue; }
    const hit = (a.type === 'above' && price >= a.price) || (a.type === 'below' && price <= a.price);
    if (!hit) { remaining.push(a); continue; }

    const msg = `🔔 價格警報觸發\n${a.name}(${a.id}) 現價 ${price}\n已${a.type === 'above' ? '漲破' : '跌破'}警報價 ${a.price}`;
    showToast(msg.replace(/\n/g, ' '), a.type === 'above' ? 'success' : 'error');
    if (localStorage.getItem('tg-enabled') === 'true') tgPush(msg);
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('台股雷達 價格警報', { body: `${a.name}(${a.id}) 現價 ${price}，已${a.type === 'above' ? '漲破' : '跌破'} ${a.price}` });
    }
  }
  saveAlerts(remaining);
  renderAlertList();
}

// ── UI Helpers ─────────────────────────────────────────────────────────────

function showScanBar(show) {
  document.getElementById('scan-bar').style.display = show ? '' : 'none';
}

function setScanProgress(pct, text) {
  document.getElementById('scan-bar-fill').style.width = pct + '%';
  document.getElementById('scan-bar-txt').textContent = text;
}

function showToast(msg, type = 'info') {
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `<span>${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span> ${msg}`;
  document.getElementById('toast-container').appendChild(el);
  setTimeout(() => { el.classList.add('hide'); setTimeout(() => el.remove(), 300); }, 3500);
}

function hideLoader() {
  const overlay = document.getElementById('loading-overlay');
  const bar     = document.getElementById('loading-bar');
  bar.style.width = '100%';
  setTimeout(() => overlay.classList.add('hidden'), 500);
}

function updateLoadingText(txt) {
  const el = document.getElementById('loading-text');
  if (el) el.textContent = txt;
}

function animateBar() {
  const bar = document.getElementById('loading-bar');
  let w = 0;
  const iv = setInterval(() => {
    w += 2;
    bar.style.width = Math.min(w, 85) + '%';
    if (w >= 85) clearInterval(iv);
  }, 80);
}

// ── Color / Class Helpers ──────────────────────────────────────────────────

function signalClass(sig) {
  if (sig === '強勢多頭') return 'sbull';
  if (sig === '多頭') return 'bull';
  if (sig === '強勢空頭') return 'sbear';
  if (sig === '空頭') return 'bear';
  return 'neutral';
}

function signalColor(sig) {
  if (sig === '強勢多頭' || sig === '多頭') return 'var(--bull)';
  if (sig === '強勢空頭' || sig === '空頭') return 'var(--bear)';
  return 'var(--neutral)';
}

function scoreToColor(score) {
  if (score >= 70) return 'var(--bull)';
  if (score >= 55) return '#86efac';
  if (score >= 45) return 'var(--neutral)';
  if (score >= 30) return '#fca5a5';
  return 'var(--bear)';
}

function rsiClass(rsi) {
  if (!rsi) return '';
  if (rsi >= 70) return 'change-dn';
  if (rsi >= 50) return 'change-up';
  if (rsi <= 30) return '';
  return '';
}

// ── Boot ───────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  animateBar();
  renderSignalLog();   // 流水帳存在 localStorage，掃描完成前就能看到今天已發過的訊號
  setTimeout(initApp, 600);
});

// ══════════════════════════════════════════════════════════════════════════
// 當沖頁面：訊號追蹤、止損學習、策略實驗室
// ══════════════════════════════════════════════════════════════════════════
// 設計原則：
//   ・每個發出的當沖訊號都自動變成一筆「紙上交易」，用即時價結算 —
//     系統必須對自己的訊號誠實記分，不能只推薦不追蹤。
//   ・止損時記錄「為什麼失敗」並分類，累積成規則回饋到之後的選股。
//   ・詳細交易保留 30 筆（從最舊刪細項），但止損原因與學習統計永久保留。

const DT_DETAIL_MAX = 30;

function getDayTrades() {
  try { return JSON.parse(localStorage.getItem('dt-trades') || '[]'); } catch { return []; }
}
function saveDayTrades(list) {
  // 保留最近 DT_DETAIL_MAX 筆的「細項」；更舊的只留骨架（結果與止損原因），
  // 因為止損學習的統計來源不能被刪，被刪的只有佔空間的當時證據明細。
  const trimmed = list.map((t, i) => {
    if (i >= list.length - DT_DETAIL_MAX) return t;
    if (t._slim) return t;
    return { id: t.id, name: t.name, date: t.date, side: t.side, status: t.status,
             r: t.r, retPct: t.retPct, exitReason: t.exitReason,
             lossCause: t.lossCause, lossCauseTxt: t.lossCauseTxt, strategy: t.strategy, _slim: true };
  });
  try { localStorage.setItem('dt-trades', JSON.stringify(trimmed.slice(-300))); } catch {}
}

// 訊號發出 → 建檔追蹤（每檔每日一次）
function recordDayTradeSignals() {
  if (!isMarketOpenTW()) return;
  const list = getDayTrades();
  const today = twClock().date;
  let changed = false;
  for (const d of computeDayTradePicks()) {
    if (!d.plan) continue;
    if (list.some(t => t.id === d.s.id && t.date === today)) continue;
    list.push({
      id: d.s.id, name: d.s.name, date: today, side: d.side,
      entry: d.plan.entryRef, entryLo: d.plan.entryLo, entryHi: d.plan.entryHi,
      stop: d.plan.stop, target: d.plan.target,
      cost: d.plan.cost, feeCost: d.plan.feeCost, spCost: d.plan.spCost,
      status: 'pending', simVer: 97, openedAt: `${twClock().hour}:${String(twClock().minute).padStart(2, '0')}`,
      strategy: d.stratP?.name || currentStrategyNames()[0] || 'default',
      // 進場當下的情境快照 —— 止損學習要靠它回答「為什麼失敗」
      ctx: {
        mktNorm: Math.round(outlookData.norm ?? 0),
        mktConf: outlookData.regime?.confidence ?? null,
        irs: d.irs?.rs ?? null,
        wk: d.wk?.dir ?? 0,
        atrPct: +d.atrPct.toFixed(2),
        orb: d.plan.orb?.state ?? null,
        vwapSide: d.plan.vwap != null ? (d.s.analysis.price >= d.plan.vwap ? 1 : -1) : null,
        turnoverY: +(d.turnoverVal / 1e8).toFixed(1),
        chips: d.hasChips,
        flow: d.of?.buyPct ?? null,
        flowDir: d.of?.dir ?? null,
      },
      why: d.why.slice(0, 4),
      fams: famSnapshot(d.m),
    });
    changed = true;
  }
  if (changed) saveDayTrades(list);
}
function dayFamOutcome(tr) {   // 多單獲利 +1／虧損 -1；空單相反
  if (!['win', 'loss'].includes(tr.status)) return 0;
  const w = tr.status === 'win' ? 1 : -1;
  return tr.side === 'short' ? -w : w;
}

// 盤中結算：觸及止盈／止損／收盤前平倉
function settleDayTrades() {
  const list = getDayTrades();
  const today = twClock().date;
  const t = twClock();
  const mins = t.hour * 60 + t.minute;
  let changed = false;
  for (const tr of list) {
    if (tr.status !== 'open' && tr.status !== 'pending') continue;
    const s = allStocks.find(x => x.id === tr.id);
    const px = s?.analysis?.price;
    if (tr.date !== today) {                       // 跨日未結算 → 以最後價收掉（當沖不留倉）
      tr.status = tr.status === 'pending' ? 'unfilled' : 'expired';
      tr.exitReason = tr.status === 'unfilled' ? '當日未進入掛單區（未成交）' : '跨日未結算（當沖不留倉）';
      changed = true; continue;
    }
    if (!(px > 0)) continue;
    const long = tr.side !== 'short';
    // ── 待成交：限價掛在 [entryLo, entryHi]；即時價進入區間才成交（以即時價成交）。
    //    12:30 後仍未成交 → 未成交（太晚不開新倉）
    if (tr.status === 'pending') {
      const inZone = px >= tr.entryLo && px <= tr.entryHi;
      const better = long ? px < tr.entryLo : px > tr.entryHi;   // 比掛單更有利的價位也算成交
      if (inZone || better) { tr.entry = +px.toFixed(2); tr.status = 'open'; tr.filledAt = `${t.hour}:${String(t.minute).padStart(2, '0')}`; changed = true; }
      else if (mins >= 12 * 60 + 30) { tr.status = 'unfilled'; tr.exitReason = '12:30 前未進入掛單區（未成交）'; changed = true; }
      continue;   // 成交這一輪不立刻檢查停損停利
    }
    const risk = Math.abs(tr.entry - tr.stop) || 1;
    const hitStop = long ? px <= tr.stop : px >= tr.stop;
    const hitTgt = long ? px >= tr.target : px <= tr.target;
    if (hitStop) {
      tr.status = 'loss'; tr.exit = tr.stop; tr.exitReason = '觸及止損';
      tr.r = -1; tr.retPct = +(((long ? tr.stop - tr.entry : tr.entry - tr.stop) / tr.entry * 100) - tr.cost).toFixed(2);
      Object.assign(tr, classifyDayLoss(tr, s));   // 止損學習：分類失敗原因
      tr.famHits = famHits(tr.fams, dayFamOutcome(tr));
      logSignal('exit', `${tr.name}（${tr.id}）當沖止損`, `${tr.lossCauseTxt}｜淨 ${tr.retPct}%`,
        { id: tr.id, dir: -1, dedupKey: `dtstop-${tr.id}` });
      changed = true;
    } else if (hitTgt) {
      tr.status = 'win'; tr.exit = tr.target; tr.exitReason = '觸及止盈';
      tr.r = +(Math.abs(tr.target - tr.entry) / risk).toFixed(2);
      tr.retPct = +((Math.abs(tr.target - tr.entry) / tr.entry * 100) - tr.cost).toFixed(2);
      tr.famHits = famHits(tr.fams, dayFamOutcome(tr));
      changed = true;
    } else if (mins >= 13 * 60 + 25) {             // 收盤前一律平倉
      tr.status = px === tr.entry ? 'flat' : ((long ? px > tr.entry : px < tr.entry) ? 'win' : 'loss');
      tr.exit = +px.toFixed(2); tr.exitReason = '收盤前平倉';
      tr.r = +(((long ? px - tr.entry : tr.entry - px)) / risk).toFixed(2);
      tr.retPct = +((((long ? px - tr.entry : tr.entry - px)) / tr.entry * 100) - tr.cost).toFixed(2);
      if (tr.status === 'loss') Object.assign(tr, classifyDayLoss(tr, s));
      tr.famHits = famHits(tr.fams, dayFamOutcome(tr));
      changed = true;
    }
  }
  if (changed) saveDayTrades(list);
}

// ── 止損原因分類（學習的核心）─────────────────────────────────────────────
// 不是只記「賠了」，而是回答「這次為什麼賠」。分類後才能統計出
// 「哪一種情境反覆失敗」，進而在選股階段就避開。
const DT_LOSS_RULES = [
  { k: 'mkt-flip', txt: '大盤同時轉弱 — 個股再強也扛不住系統性回落',
    hit: (tr, s) => { const now = Math.round(outlookData.norm ?? 0);
      return tr.ctx?.mktNorm != null && now - tr.ctx.mktNorm <= -15; } },
  { k: 'irs-flip', txt: '日內相對強度反轉 — 進場時領先大盤，之後被大盤拖著走',
    hit: (tr, s) => { const r = intradayRS(s); return tr.ctx?.irs != null && r &&
      ((tr.side !== 'short' && r.rs < tr.ctx.irs - 1) || (tr.side === 'short' && r.rs > tr.ctx.irs + 1)); } },
  { k: 'false-break', txt: '假突破 — 站上開盤區間後迅速拉回，突破未獲量能確認',
    hit: (tr, s) => { const o = orbStatus(s);
      return tr.ctx?.orb === 'break-up' && o && o.state !== 'break-up'; } },
  { k: 'vwap-lost', txt: '跌破日內 VWAP — 日內多空分界失守，買方接手意願消失',
    hit: (tr, s) => { const p = s?.analysis?.price; const bars = getIntradayBars(tr.id, 5)
        .filter(b => b.time.slice(0, 10) === tr.date);
      if (!p || bars.length < 3) return false;
      let pv = 0, vv = 0; for (const b of bars) { const t2 = (b.high + b.low + b.close) / 3; pv += t2 * (b.volume || 1); vv += (b.volume || 1); }
      const vw = vv > 0 ? pv / vv : null;
      return vw != null && (tr.side !== 'short' ? p < vw : p > vw); } },
  { k: 'low-vol', txt: '波動不足以覆蓋成本 — 進場後陷入窄幅整理，被稅費與價差磨掉',
    hit: (tr) => tr.ctx?.atrPct != null && tr.ctx.atrPct < 2.2 },
  { k: 'no-chips', txt: '缺乏法人籌碼支撐 — 拉抬無人接手，量縮即回落',
    hit: (tr) => tr.ctx?.chips === 0 },
  { k: 'thin', txt: '流動性偏薄 — 成交量不足，滑價與掛單失衡放大虧損',
    hit: (tr) => tr.ctx?.turnoverY != null && tr.ctx.turnoverY < 3 },
  { k: 'flow-flip', txt: '主動買賣盤反轉 — 進場時 order flow 偏向本單，之後主動買盤（或賣盤）明顯退場',
    hit: (tr, s) => { const of = orderFlowSummary(s); if (!of || tr.ctx?.flow == null) return false;
      return tr.side !== 'short' ? of.buyPct <= tr.ctx.flow - 12 : of.buyPct >= tr.ctx.flow + 12; } },
];

function classifyDayLoss(tr, s) {
  for (const r of DT_LOSS_RULES) {
    let hit = false;
    try { hit = r.hit(tr, s); } catch {}
    if (hit) return { lossCause: r.k, lossCauseTxt: r.txt };
  }
  return { lossCause: 'other', lossCauseTxt: '無單一主因 — 屬正常機率內的虧損（任何策略都會有）' };
}

// 止損學習統計 → 回饋到選股（樣本足夠時提高對應條件的門檻）
function dayLossLearnings() {
  const all = getDayTrades().filter(t => ['win', 'loss', 'flat'].includes(t.status)).slice(-LEARN_WINDOW);   // 衰減窗
  const done = all.filter(t => t.status === 'loss' && t.lossCause);
  if (done.length < 3) return { n: done.length, total: all.length, rules: [], insufficient: true };
  const by = {};
  for (const t of done) (by[t.lossCause] = by[t.lossCause] || []).push(t);
  const rules = Object.entries(by).map(([k, arr]) => {
    const meta = DT_LOSS_RULES.find(r => r.k === k);
    return { k, n: arr.length, pct: Math.round(arr.length / done.length * 100),
             txt: meta?.txt || '其他',
             fix: { 'mkt-flip': '→ 已提高：大盤信心度不足時不開新倉',
                    'irs-flip': '→ 已提高：日內相對強度領先幅度需 ≥1pp 才進場',
                    'false-break': '→ 已提高：突破需伴隨量能放大才視為有效',
                    'vwap-lost': '→ 已提高：進場價須在 VWAP 正確側',
                    'low-vol': '→ 已提高：ATR 門檻由 1.8% 拉高至 2.2%',
                    'no-chips': '→ 已提高：無法人籌碼者不列入訊號',
                    'thin': '→ 已提高：成交金額門檻由 2 億拉高至 3 億',
                    'flow-flip': '→ 已提高：盤中 order flow 與本單方向相反即不進場' }[k] || '',
             active: learnState('day', k).on, status: learnStatusTxt('day', k) };
  }).sort((a, b) => b.n - a.n);
  return { n: done.length, total: all.length, rules, insufficient: false };
}

// 學習結果轉成「當前生效的加嚴條件」，供 computeDayTradePicks 使用
function dayLearnedFilters() {
  const L = dayLossLearnings();
  const f = { minAtr: 1.8, minTurnover: 2e8, needChips: false, minIrs: -0.5, needVwapSide: false, needFlowSide: false };
  if (L.insufficient) return f;
  const settled = getDayTrades().filter(t => ['win', 'loss', 'flat'].includes(t.status));
  const win = settled.slice(-LEARN_WINDOW);
  const expNow = win.length ? win.reduce((a, b) => a + (b.retPct || 0), 0) / win.length : null;
  for (const r of L.rules) {
    if (!learnGate('day', r.k, r.n, r.pct / 100, expNow, settled.length)) continue;
    if (r.k === 'low-vol') f.minAtr = 2.2;
    if (r.k === 'thin') f.minTurnover = 3e8;
    if (r.k === 'no-chips') f.needChips = true;
    if (r.k === 'irs-flip') f.minIrs = 1;
    if (r.k === 'vwap-lost') f.needVwapSide = true;
    if (r.k === 'flow-flip') f.needFlowSide = true;
  }
  return f;
}

// ── 策略實驗室：10 組當沖策略同池競賽，前三名成為現行策略 ─────────────────
// 單一固定策略必然會在某種盤性下失效；讓多組策略持續競賽、以實績決定誰上場，
// 才能跟著盤性自動換檔。每組策略只是同一套回測引擎的不同參數與條件組合。
const DT_STRATEGIES = [
  { k: 'momo-vol',   name: '放量動能',     desc: '前日放量收紅 + 強收盤，隔日開盤順勢',
    p: { volX: 1.3, closePos: 0.7, minAtr: 1.8, chgLo: 0.5, chgHi: 8, stopPct: 1.5, tgtR: 1.5, gapLo: -0.5, gapHi: 2 } },
  { k: 'momo-strict', name: '嚴格動能',    desc: '量能與收盤位置門檻更高，出手更少但更準',
    p: { volX: 2.0, closePos: 0.85, minAtr: 2.2, chgLo: 1.5, chgHi: 6, stopPct: 1.2, tgtR: 2, gapLo: -0.3, gapHi: 1.5 } },
  { k: 'gap-fade',   name: '開高不追',     desc: '只做小幅開低或平開，避開開高走低',
    p: { volX: 1.3, closePos: 0.6, minAtr: 1.8, chgLo: 0.5, chgHi: 8, stopPct: 1.5, tgtR: 1.5, gapLo: -0.8, gapHi: 0.5 } },
  { k: 'high-vola',  name: '高波動',       desc: '只做 ATR 大的標的，價差空間充足',
    p: { volX: 1.5, closePos: 0.7, minAtr: 3.0, chgLo: 0.5, chgHi: 9, stopPct: 2.0, tgtR: 1.5, gapLo: -0.5, gapHi: 2 } },
  { k: 'tight-stop', name: '緊停損',       desc: '停損 1%，錯了就走、對了讓利潤跑',
    p: { volX: 1.3, closePos: 0.7, minAtr: 1.8, chgLo: 0.5, chgHi: 8, stopPct: 1.0, tgtR: 2.5, gapLo: -0.5, gapHi: 2 } },
  { k: 'wide-stop',  name: '寬停損',       desc: '停損 2%，容忍震盪換取較高勝率',
    p: { volX: 1.3, closePos: 0.7, minAtr: 2.0, chgLo: 0.5, chgHi: 8, stopPct: 2.0, tgtR: 1.2, gapLo: -0.5, gapHi: 2 } },
  { k: 'trend-only', name: '順大盤',       desc: '只在大盤站上 50 日均線時進場',
    p: { volX: 1.3, closePos: 0.7, minAtr: 1.8, chgLo: 0.5, chgHi: 8, stopPct: 1.5, tgtR: 1.5, gapLo: -0.5, gapHi: 2, regime: true } },
  { k: 'mild-move',  name: '溫和上漲',     desc: '避開單日暴漲（追高風險），只做溫和續強',
    p: { volX: 1.3, closePos: 0.7, minAtr: 1.8, chgLo: 0.3, chgHi: 3.5, stopPct: 1.5, tgtR: 1.5, gapLo: -0.5, gapHi: 1.5 } },
  { k: 'big-liq',    name: '大流動性',     desc: '只做日成交 1 萬張以上，滑價最小',
    p: { volX: 1.3, closePos: 0.7, minAtr: 1.8, chgLo: 0.5, chgHi: 8, stopPct: 1.5, tgtR: 1.5, gapLo: -0.5, gapHi: 2, minLots: 10000 } },
  { k: 'quick-tgt',  name: '快進快出',     desc: '目標僅 1R，高頻小賺累積',
    p: { volX: 1.3, closePos: 0.65, minAtr: 1.8, chgLo: 0.5, chgHi: 8, stopPct: 1.2, tgtR: 1.0, gapLo: -0.5, gapHi: 2 } },
];

// 單一策略的回測（同一引擎、不同參數；成本一律含買賣價差）
function backtestStrategy(s, p, regimeFn, range = null) {
  const bars = s.ohlcv;
  if (!bars || bars.length < 40) return [];
  const closes = bars.map(b => b.close), highs = bars.map(b => b.high), lows = bars.map(b => b.low);
  const atr = btATR(highs, lows, closes);
  const trades = [];
  // range = { from, to }（0~1 比例）：走動式驗證用 —— 訓練段與驗證段分開
  const i0 = Math.max(21, range ? Math.floor(bars.length * range.from) : 21);
  const i1 = range ? Math.min(bars.length - 1, Math.floor(bars.length * range.to)) : bars.length - 1;
  for (let i = i0; i < i1; i++) {
    const b = bars[i];
    if (p.regime && regimeFn && !regimeFn(b.time)) continue;
    const n = Math.min(20, i);
    const avgV = bars.slice(i - n, i).reduce((x, y) => x + y.volume, 0) / n;
    if (!(avgV > 0 && b.volume >= avgV * p.volX && b.close > b.open)) continue;
    const lots = b.volume / 1000;
    if (lots < (p.minLots || 3000)) continue;
    const chg = (b.close - closes[i - 1]) / closes[i - 1] * 100;
    if (chg < p.chgLo || chg > p.chgHi) continue;
    if (!atr[i] || atr[i] / b.close * 100 < p.minAtr) continue;
    const rng = b.high - b.low;
    if (rng > 0 && (b.close - b.low) / rng < p.closePos) continue;
    const d = bars[i + 1];
    if (d.exDiv) continue;
    const entry = d.open;
    const gap = (entry - b.close) / b.close * 100;
    if (gap < p.gapLo || gap > p.gapHi) continue;
    const stop = entry * (1 - p.stopPct / 100);
    const risk = entry - stop;
    const target = entry + risk * p.tgtR;
    let exit, why;
    if (d.low <= stop) { exit = stop; why = 'stop'; }            // 保守：同日觸停損先判輸
    else if (d.high >= target) { exit = target; why = 'target'; }
    else { exit = d.close; why = 'eod'; }
    const costPct = allInCostPct(entry, 'day');
    const grossPct = (exit - entry) / entry * 100;
    const netPct = grossPct - costPct;                            // 全成本後淨報酬
    trades.push({ id: s.id, time: d.time, why, r: +((exit - entry) / risk).toFixed(2),
                  netPct: +netPct.toFixed(2), win: netPct > 0,
                  maeR: +((d.low - entry) / risk).toFixed(2), mfeR: +((d.high - entry) / risk).toFixed(2) });
  }
  return trades;
}

// 實驗室的學習：每組策略從自己的回測失敗型態調整參數（有界、逐步、留紀錄）。
// 規則：
//  ・贏單 MAE90 遠小於停損 → 停損收緊（被噪音掃出的機率低，同風險可放大）
//  ・停損出場占比過高且贏單曾深回撤 → 停損放寬（被震出後才走）
//  ・收盤虧損占比高 → 進場太弱：拉高量能與收盤位門檻
//  ・達標率極低 → 停利太遠：下修 R；達標率很高 → 停利太近：上修 R
function labTune(st, p, trades, commit = true) {
  const n = trades.length;
  if (n < 20) return null;
  const wins = trades.filter(t => t.win), losses = trades.filter(t => !t.win);
  const stopShare = trades.filter(t => t.why === 'stop').length / n;
  const tgtShare = trades.filter(t => t.why === 'target').length / n;
  const eodLossShare = losses.filter(t => t.why === 'eod').length / n;
  const winMae = wins.map(t => Math.abs(Math.min(0, t.maeR))).sort((a, b) => a - b);
  const mae90 = winMae.length >= 8 ? winMae[Math.floor(winMae.length * 0.9)] : null;
  const next = { ...p };
  const changes = [];
  if (mae90 != null && mae90 < 0.5 && stopShare < 0.5) {
    next.stopPct = +(p.stopPct * 0.85).toFixed(2);
    changes.push(`停損 ${p.stopPct}%→${next.stopPct}%（贏單 MAE90 僅 ${mae90.toFixed(2)}R）`);
  } else if (stopShare >= 0.5 && (mae90 == null || mae90 >= 0.8)) {
    next.stopPct = +(p.stopPct * 1.15).toFixed(2);
    changes.push(`停損 ${p.stopPct}%→${next.stopPct}%（停損出場占 ${(stopShare * 100).toFixed(0)}%，被震出居多）`);
  }
  if (eodLossShare >= 0.4) {
    next.closePos = +Math.min(0.9, p.closePos + 0.05).toFixed(2);
    next.volX = +Math.min(2.5, p.volX + 0.2).toFixed(2);
    changes.push(`進場加嚴：收盤位 ${p.closePos}→${next.closePos}、量 ${p.volX}→${next.volX}×（收盤虧損占 ${(eodLossShare * 100).toFixed(0)}%）`);
  }
  if (tgtShare < 0.15 && p.tgtR > 1.0) {
    next.tgtR = +Math.max(1.0, p.tgtR - 0.25).toFixed(2);
    changes.push(`停利 ${p.tgtR}R→${next.tgtR}R（達標率僅 ${(tgtShare * 100).toFixed(0)}%）`);
  } else if (tgtShare > 0.5 && p.tgtR < 3.0) {
    next.tgtR = +Math.min(3.0, p.tgtR + 0.25).toFixed(2);
    changes.push(`停利 ${p.tgtR}R→${next.tgtR}R（達標率 ${(tgtShare * 100).toFixed(0)}%，可要更多）`);
  }
  if (!changes.length) return { changes: [], next, txt: '參數與失敗型態相稱，本輪不調整' };
  if (!commit) return { changes, next, txt: changes.join('；') };
  // 寫入下一輪生效（有界由 effectiveStrategyParams 保證）
  try {
    const all = JSON.parse(localStorage.getItem('dt-strategy-tuned') || '{}');
    const hist = (all[st.k]?.hist || []).slice(-10);
    hist.push({ at: twClock().date, changes });
    all[st.k] = { p: { stopPct: next.stopPct, tgtR: next.tgtR, closePos: next.closePos, volX: next.volX }, hist };
    localStorage.setItem('dt-strategy-tuned', JSON.stringify(all));
  } catch {}
  return { changes, next, txt: changes.join('；') };
}
// 寫入已驗證通過的調參
function labCommitTune(st, next, changes, note) {
  try {
    const all = JSON.parse(localStorage.getItem('dt-strategy-tuned') || '{}');
    const hist = (all[st.k]?.hist || []).slice(-10);
    hist.push({ at: twClock().date, changes, note });
    all[st.k] = { p: { stopPct: next.stopPct, tgtR: next.tgtR, closePos: next.closePos, volX: next.volX, ...(next.gapHi != null ? { gapHi: next.gapHi } : {}) }, hist };
    localStorage.setItem('dt-strategy-tuned', JSON.stringify(all));
  } catch {}
}

// 每個交易日的盤性（效率比 ER：淨位移 ÷ 逐日位移總和；≥0.35 趨勢、≤0.2 盤整）
// 讓實驗室能回答「這個策略在趨勢盤好還是盤整盤好」，而不是一份全域排名
function regimeKindMap(twiiBars) {
  const map = {};
  if (!twiiBars?.length) return map;
  const c = twiiBars.map(b => b.close);
  for (let i = 20; i < twiiBars.length; i++) {
    let sum = 0; for (let k = i - 19; k <= i; k++) sum += Math.abs(c[k] - c[k - 1]);
    const er = sum > 0 ? Math.abs(c[i] - c[i - 20]) / sum : 0;
    map[twiiBars[i].time] = er >= 0.35 ? 'trend' : er <= 0.2 ? 'range' : 'transition';
  }
  return map;
}

function summarizeStrategy(trades) {
  const n = trades.length;
  if (!n) return { n: 0 };
  const wins = trades.filter(t => t.win), losses = trades.filter(t => !t.win);
  const sumW = wins.reduce((a, b) => a + b.netPct, 0);
  const sumL = Math.abs(losses.reduce((a, b) => a + b.netPct, 0));
  const avgNet = trades.reduce((a, b) => a + b.netPct, 0) / n;
  let cur = 0, maxDD = 0;
  for (const t of trades) { cur = Math.min(0, cur + t.netPct); maxDD = Math.min(maxDD, cur); }
  return {
    n, winRate: +(wins.length / n * 100).toFixed(1),
    avgNet: +avgNet.toFixed(3),
    pf: sumL > 0 ? +(sumW / sumL).toFixed(2) : (sumW > 0 ? 99 : 0),
    maxDD: +maxDD.toFixed(1),
    // 綜合分：期望值為主（含成本），樣本太少打折 —— 避免 3 筆全贏就奪冠
    score: +((avgNet * Math.min(1, n / 30)) * 100).toFixed(1),
  };
}

function getStrategyRank() {
  try { return JSON.parse(localStorage.getItem('dt-strategy-rank') || 'null'); } catch { return null; }
}
// 現行策略參數：實驗室第一名（含自動調參）；無排名時用預設「放量動能」。
// 先前只把冠軍名字記在交易上，live 選股根本沒用它的參數 —— 那不叫「替換現行策略」。
function activeStrategyParams() {
  const r = getStrategyRank();
  // 依當日盤性選策略：趨勢盤用趨勢盤冠軍、盤整盤用盤整盤冠軍；無分盤性排名時退回全域冠軍
  const kind = outlookData.regime?.kind;
  const kk = (kind === 'trend' || kind === 'range') ? kind : null;
  const k = (kk && r?.topByKind?.[kk]?.[0]?.k) || r?.top?.[0]?.k;
  const st = DT_STRATEGIES.find(x => x.k === k) || DT_STRATEGIES[0];
  return { k: st.k, name: st.name + (kk && r?.topByKind?.[kk]?.[0]?.k ? `（${kk === 'trend' ? '趨勢盤' : '盤整盤'}冠軍）` : ''), ...effectiveStrategyParams(st) };
}
// 自動調參後的有效參數（有界，不會漂到離譜）
function effectiveStrategyParams(st) {
  let tuned = null;
  try { tuned = JSON.parse(localStorage.getItem('dt-strategy-tuned') || '{}')[st.k] || null; } catch {}
  const p = { ...st.p, ...(tuned?.p || {}) };
  p.stopPct = Math.max(0.8, Math.min(2.5, p.stopPct));
  p.tgtR = Math.max(1.0, Math.min(3.0, p.tgtR));
  p.closePos = Math.max(0.5, Math.min(0.9, p.closePos));
  p.volX = Math.max(1.1, Math.min(2.5, p.volX));
  if (p.gapHi != null) p.gapHi = Math.max(0.3, Math.min(3, p.gapHi));
  return p;
}
function currentStrategyNames() {
  const r = getStrategyRank();
  return r?.top?.map(x => x.name) || ['放量動能'];
}

// ── 當沖「勝率最高參數」搜尋：每個策略在訓練段掃參數格，找出守住底線下勝率最高的組合，驗證段打分 ──
// 底線：訓練段 n≥20、期望值 >0（已扣全成本）、回撤 ≥−8%。只追勝率不管期望值的參數會被排除。
// 採用：驗證段 n≥10 且期望值 ≥ 現行參數的驗證段期望值、勝率高 ≥3pp → 寫入 dt-strategy-tuned（實盤 activeStrategyParams 直接讀）。
const DT_GRID = { stopPct: [1.0, 1.5, 2.0], tgtR: [1.0, 1.5, 2.0], closePos: [0.6, 0.75], volX: [1.3, 1.8], gapHi: [1.0, 2.0] };
const DT_GRID_TARGET = { minN: 20, minAvgNet: 0, maxDD: -8 };
async function dtGridTune(st, eff, ready, regimeFn, TRAIN, TEST, onProgress = null) {
  const combos = gridCombos(DT_GRID);
  let best = null, feasible = 0;
  for (let ci = 0; ci < combos.length; ci++) {
    const p = { ...eff, ...combos[ci] };
    const train = [];
    for (const s of ready) { try { train.push(...backtestStrategy(s, p, regimeFn, TRAIN)); } catch {} }
    const tr = summarizeStrategy(train);
    const ok = tr.n >= DT_GRID_TARGET.minN && tr.avgNet > DT_GRID_TARGET.minAvgNet && tr.maxDD >= DT_GRID_TARGET.maxDD;
    if (ok) { feasible++; const score = tr.winRate + tr.avgNet * 20; if (!best || score > best.score) best = { params: combos[ci], train: tr, score }; }
    if (ci % 6 === 5) { if (onProgress) onProgress(ci + 1, combos.length); await new Promise(r => setTimeout(r, 0)); }
  }
  if (!best) return { tried: combos.length, feasible: 0, best: null };
  const test = [];
  for (const s of ready) { try { test.push(...backtestStrategy(s, { ...eff, ...best.params }, regimeFn, TEST)); } catch {} }
  best.test = summarizeStrategy(test);
  return { tried: combos.length, feasible, best };
}
async function runStrategyLab() {
  const el = document.getElementById('dt-lab-body');
  if (!el) return;
  const ready = allStocks.filter(s => s.ohlcv?.length >= 60);
  if (ready.length < 5) { el.innerHTML = '<p style="font-size:0.8rem;color:var(--text3)">歷史資料尚未就緒，請等掃描完成後再執行。</p>'; return; }
  el.innerHTML = '<div class="adv-loading">實驗進行中...</div>';
  let regimeFn = null, kindMap = {};
  try { const tw = await fetchTWIIOHLC(14); regimeFn = makeRegimeFn(tw); kindMap = regimeKindMap(tw); } catch {}

  // 走動式驗證：前 70% 為訓練段（調參用）、後 30% 為驗證段（排名用）。
  // 同一份資料只調一次 —— 反覆在同一份資料上調參＝曲線擬合，只會越來越會解釋過去。
  const lastBar = ready.map(s => s.ohlcv[s.ohlcv.length - 1]?.time).filter(Boolean).sort().pop();
  const prev0 = getStrategyRank();
  const sameData = prev0?.lastBar === lastBar;
  const TRAIN = { from: 0, to: 0.7 }, TEST = { from: 0.7, to: 1 };
  const results = [];
  for (let k = 0; k < DT_STRATEGIES.length; k++) {
    const st = DT_STRATEGIES[k];
    const eff = effectiveStrategyParams(st);
    const train = [], test = [];
    for (const s of ready) {
      try { train.push(...backtestStrategy(s, eff, regimeFn, TRAIN)); test.push(...backtestStrategy(s, eff, regimeFn, TEST)); } catch {}
    }
    let tune = null;
    if (!sameData) {
      const cand = labTune(st, eff, train, false);      // 只用訓練段算候選參數
      if (cand?.changes?.length) {
        const testCand = [];
        for (const s of ready) { try { testCand.push(...backtestStrategy(s, { ...eff, ...cand.next }, regimeFn, TEST)); } catch {} }
        const before = summarizeStrategy(test), after = summarizeStrategy(testCand);
        if (after.n >= 10 && after.avgNet > before.avgNet) {
          labCommitTune(st, cand.next, cand.changes, `樣本外期望值 ${before.avgNet}%→${after.avgNet}%`);
          tune = { changes: cand.changes, txt: `${cand.txt}（樣本外驗證通過：${before.avgNet}%→${after.avgNet}%，下輪生效）`, adopted: true };
        } else tune = { changes: [], txt: `候選調整未通過樣本外驗證（${before.avgNet}%→${after.avgNet ?? '--'}%），不採用`, adopted: false };
      } else tune = { changes: [], txt: cand?.txt || '訓練段樣本不足，不調整', adopted: false };
    } else tune = { changes: [], txt: '資料未更新（同一份資料只調一次），沿用上次參數', adopted: false };
    // 依盤性拆開的驗證段成績（趨勢／盤整各自看）
    const byKind = {};
    for (const k of ['trend', 'range']) byKind[k] = summarizeStrategy(test.filter(x => kindMap[x.time] === k));
    results.push({ ...st, p: eff, ...summarizeStrategy(test), inSample: summarizeStrategy(train), tune, byKind });
    el.innerHTML = `<div class="adv-loading">實驗進行中... ${k + 1}/${DT_STRATEGIES.length}（${st.name}）</div>`;
    await new Promise(r => setTimeout(r, 0));
  }
  // 排名：以「驗證段」成績排名，樣本 ≥15 筆才有資格上榜
  const eligible = results.filter(r => r.n >= 15).sort((a, b) => b.score - a.score);
  const top = eligible.slice(0, 3).map(r => ({ k: r.k, name: r.name, score: r.score, winRate: r.winRate, avgNet: r.avgNet, n: r.n }));
  // 分盤性前三（驗證段該盤性樣本 ≥10 才有資格）
  const topByKind = {};
  for (const k of ['trend', 'range']) {
    topByKind[k] = results.filter(r => r.byKind?.[k]?.n >= 10)
      .sort((a, b) => b.byKind[k].score - a.byKind[k].score).slice(0, 3)
      .map(r => ({ k: r.k, name: r.name, score: r.byKind[k].score, winRate: r.byKind[k].winRate, avgNet: r.byKind[k].avgNet, n: r.byKind[k].n }));
  }
  // 勝率最高參數搜尋：只對前三名（含分盤性冠軍）做，避免把主機跑滿
  const gridKs = [...new Set([...top.map(x => x.k), ...(topByKind.trend || []).slice(0, 1).map(x => x.k), ...(topByKind.range || []).slice(0, 1).map(x => x.k)])];
  for (const k of gridKs) {
    const r0 = results.find(x => x.k === k); if (!r0) continue;
    const st = DT_STRATEGIES.find(x => x.k === k);
    try {
      const g = await dtGridTune(st, r0.p, ready, regimeFn, TRAIN, TEST, (i, n) => { el.innerHTML = `<div class="adv-loading">勝率最高參數搜尋... ${st.name} ${i}/${n}</div>`; });
      r0.grid = g;
      if (g.best?.test && g.best.test.n >= 10 && g.best.test.avgNet >= (r0.avgNet ?? 0) && g.best.test.winRate >= (r0.winRate ?? 0) + 3) {
        labCommitTune(st, { ...r0.p, ...g.best.params }, [`勝率最高參數：${Object.entries(g.best.params).map(([a, b]) => `${a}=${b}`).join('、')}`], `驗證段勝率 ${r0.winRate}%→${g.best.test.winRate}%、期望值 ${r0.avgNet}%→${g.best.test.avgNet}%`);
        g.adopted = true;
        learnLog('tune', `當沖「${st.name}」採用勝率最高參數（驗證段勝率 ${r0.winRate}%→${g.best.test.winRate}%、期望值 ${r0.avgNet}%→${g.best.test.avgNet}%）`);
      } else g.adopted = false;
    } catch (e) { r0.grid = { error: e?.message || String(e) }; }
  }
  const prev = getStrategyRank();
  const changed = !prev || JSON.stringify(prev.top?.map(x => x.k)) !== JSON.stringify(top.map(x => x.k));
  try {
    localStorage.setItem('dt-strategy-rank', JSON.stringify({
      at: twClock().date, universe: ready.length, all: results, top, topByKind, lastBar, sameData,
      prevTop: prev?.top?.map(x => x.name) || null, changed,
    }));
  } catch {}
  if (changed && top.length)
    logSignal('brief', '當沖現行策略已更換', `新前三名：${top.map(x => x.name).join('、')}`, { dedupKey: `strat-${top.map(x => x.k).join('-')}` });
  renderStrategyLab();
}

function renderStrategyLab() {
  const el = document.getElementById('dt-lab-body');
  if (!el) return;
  const r = getStrategyRank();
  if (!r) { el.innerHTML = `<p style="font-size:0.8rem;color:var(--text3)">尚未執行實驗 — 按「執行實驗」開始，或等收盤後自動排程。10 組策略會用你掃描池的歷史資料同池競賽。</p><div style="font-size:0.68rem;color:var(--text3)">${labScheduleTxt()}</div>`; return; }
  const rows = [...r.all].sort((a, b) => (b.n >= 15 ? b.score : -999) - (a.n >= 15 ? a.score : -999));
  const isTop = k => r.top.some(x => x.k === k);
  el.innerHTML = `
    <div style="padding:9px 12px;border-radius:8px;background:rgba(34,197,94,0.06);border-left:3px solid var(--bull);margin-bottom:10px">
      <div style="font-size:0.78rem;font-weight:700;color:var(--bull)">🏆 現行策略（前三名，自動採用）</div>
      <div style="font-size:0.76rem;color:var(--text2);margin-top:3px;line-height:1.7">
        ${r.top.length ? r.top.map((x, i) => `${i + 1}. <strong>${x.name}</strong>　期望值 ${x.avgNet > 0 ? '+' : ''}${x.avgNet}%／筆・勝率 ${x.winRate}%・樣本 ${x.n}`).join('<br>')
          : '無策略達到上榜門檻（樣本 ≥15 筆）— 資料累積後再試'}
      </div>
      ${r.changed && r.prevTop ? `<div style="font-size:0.72rem;color:var(--yellow);margin-top:4px">🔄 本次已更換（原：${r.prevTop.join('、')}）</div>` : ''}
      ${r.topByKind ? `<div style="font-size:0.72rem;color:var(--text2);margin-top:6px;line-height:1.7">
        📈 趨勢盤前三：${r.topByKind.trend?.length ? r.topByKind.trend.map(x => `${x.name}（${x.avgNet > 0 ? '+' : ''}${x.avgNet}%，${x.n}）`).join('、') : '樣本不足'}<br>
        📉 盤整盤前三：${r.topByKind.range?.length ? r.topByKind.range.map(x => `${x.name}（${x.avgNet > 0 ? '+' : ''}${x.avgNet}%，${x.n}）`).join('、') : '樣本不足'}<br>
        <span style="font-size:0.68rem;color:var(--text3)">live 當沖依當日盤性自動選用對應冠軍；當日盤性不明時用全域冠軍</span></div>` : ''}
    </div>
    <div class="tbl-scroll"><table class="data-table" style="font-size:0.76rem">
      <thead><tr><th>策略</th><th>驗證段樣本</th><th>勝率</th><th>期望值/筆（樣本外）</th><th>獲利因子</th><th>最大回撤</th><th>綜合分</th></tr></thead>
      <tbody>${rows.map(x => `
        <tr style="${isTop(x.k) ? 'background:rgba(34,197,94,0.06)' : ''}">
          <td><strong>${isTop(x.k) ? '🏆 ' : ''}${x.name}</strong><br><span style="font-size:0.68rem;color:var(--text3)">${x.desc}${x.inSample?.n ? `｜訓練段 ${x.inSample.n} 筆 ${x.inSample.avgNet > 0 ? '+' : ''}${x.inSample.avgNet}%` : ''}</span></td>
          <td style="font-family:var(--mono)">${x.n || 0}</td>
          <td style="font-family:var(--mono)">${x.n ? x.winRate + '%' : '--'}</td>
          <td style="font-family:var(--mono);color:${x.avgNet > 0 ? 'var(--bull)' : 'var(--bear)'}">${x.n ? (x.avgNet > 0 ? '+' : '') + x.avgNet + '%' : '--'}</td>
          <td style="font-family:var(--mono)">${x.n ? x.pf : '--'}</td>
          <td style="font-family:var(--mono);color:var(--bear)">${x.n ? x.maxDD + '%' : '--'}</td>
          <td style="font-family:var(--mono);font-weight:700">${x.n >= 15 ? x.score : '樣本不足'}</td>
        </tr>
        ${x.tune?.changes?.length ? `<tr><td colspan="7" style="font-size:0.68rem;color:var(--yellow);padding:2px 8px 8px">🎓 自動調參（下輪生效）：${x.tune.txt}</td></tr>` : ''}
        ${x.grid ? `<tr><td colspan="7" style="font-size:0.68rem;padding:2px 8px 8px;color:${x.grid.adopted ? 'var(--bull)' : 'var(--text3)'}">🎯 勝率最高參數（試 ${x.grid.tried} 組、${x.grid.feasible} 組守住底線）：${x.grid.best ? `停損 ${x.grid.best.params.stopPct}%・停利 ${x.grid.best.params.tgtR}R・收盤位 ≥${x.grid.best.params.closePos}・量 ≥${x.grid.best.params.volX}×・開高上限 ${x.grid.best.params.gapHi}% → 訓練段勝率 ${x.grid.best.train.winRate}%／${x.grid.best.train.avgNet > 0 ? '+' : ''}${x.grid.best.train.avgNet}%，驗證段 ${x.grid.best.test?.n ? `${x.grid.best.test.winRate}%／${x.grid.best.test.avgNet > 0 ? '+' : ''}${x.grid.best.test.avgNet}%（n=${x.grid.best.test.n}）` : '無交易'}${x.grid.adopted ? ' ✅ 已採用，實盤當沖下輪生效' : '（驗證段未優於現行，不採用）'}` : x.grid.error ? `失敗：${x.grid.error}` : '沒有參數同時守住 n≥20、期望值>0、回撤≥−8% — 此策略在這個池子沒有可用參數'}</td></tr>` : ''}`).join('')}</tbody>
    </table></div>
    <div style="font-size:0.7rem;color:var(--text3);margin-top:8px;line-height:1.7">
      ${r.at} 實驗｜掃描池 ${r.universe} 檔｜報酬皆已扣除全成本（手續費＋交易稅＋買賣價差）<br>
      走動式驗證：前 70% 資料調參、後 30% 驗證，排名與上榜只看驗證段（樣本外）；調參只有在樣本外期望值改善時才採用，且同一份資料只調一次${r.sameData ? '（本次資料未更新，未重新調參）' : ''}。<br>
      上榜門檻為驗證段樣本 ≥15 筆；綜合分＝期望值×樣本折扣，避免少樣本僥倖奪冠。<br>
      <span style="color:var(--yellow)">誠實界限：回測用日 K 近似日內（隔日開盤進場、觸價出場、收盤平倉），無免費分鐘級歷史資料 — 實際日內走勢會有差異，排名用於相對比較而非絕對報酬預期。</span>
    </div>`;
}

// ── 當沖頁面渲染 ───────────────────────────────────────────────────────────
let dayTab = 'lab';
function switchDayTab(tab) {
  dayTab = tab;
  const lab = document.getElementById('dt-tab-lab'), log = document.getElementById('dt-tab-log');
  if (lab) lab.style.display = tab === 'lab' ? '' : 'none';
  if (log) log.style.display = tab === 'log' ? '' : 'none';
  document.getElementById('dtab-lab')?.classList.toggle('active', tab === 'lab');
  document.getElementById('dtab-log')?.classList.toggle('active', tab === 'log');
  if (tab === 'lab') renderStrategyLab(); else renderDayLog();
}

function renderDayTradePage() {
  renderDaySignals();
  renderDayOpen();
  if (dayTab === 'lab') renderStrategyLab(); else renderDayLog();
}

function renderDaySignals() {
  const el = document.getElementById('dt-signals-body');
  if (!el) return;
  if (allStocks.filter(s => s.analysis).length < 5) { el.innerHTML = '<div class="adv-loading">等待掃描完成...</div>'; return; }
  const picks = computeDayTradePicks();
  const inH = new Set(getHoldings().map(h => h.id));
  const LF = dayLearnedFilters();
  const SPn = (() => { try { return activeStrategyParams(); } catch { return null; } })();
  const spNote = SPn ? `<div style="font-size:0.7rem;color:var(--text2);margin-bottom:4px">🧪 現行當沖策略：<b>${SPn.name}</b>｜停損 ${SPn.stopPct}%・停利 ${SPn.tgtR}R・收盤位 ≥${SPn.closePos}・量 ≥${SPn.volX}×・開高上限 ${SPn.gapHi}%${SPn.regime ? '・順大盤' : ''}<span style="color:var(--text3)">（由實驗室冠軍與勝率最高參數自動帶入）</span></div>` : '';
  const lfNote = spNote + `<div style="font-size:0.7rem;color:var(--text3);margin-bottom:8px">目前生效門檻：波動 ≥${LF.minAtr}%・成交金額 ≥${(LF.minTurnover / 1e8).toFixed(0)} 億・日內相對強度 ≥${Math.abs(LF.minIrs)}pp${LF.needChips ? '・必須有法人籌碼' : ''}${LF.needVwapSide ? '・必須站在 VWAP 正確側' : ''}　<span style="color:var(--text3)">（由止損學習自動調整）</span></div>`;
  if (!picks.length) {
    el.innerHTML = lfNote + '<p style="font-size:0.8rem;color:var(--text3)">今日無符合條件的當沖標的 — 條件包含流動性、波動足以覆蓋全成本、日線與週線同邊、大盤方向、日內相對強度。寧可空手也不硬給訊號。</p>';
    return;
  }
  // 與「今日推薦交易」同一套直觀卡（三個價位＋價位尺＋一句話理由），全成本併入詳細
  el.innerHTML = lfNote + picks.map(d => {
    const p = d.plan;
    const why = p ? [...d.why, `全成本 ${p.cost}%＝稅費 ${p.feeCost}%＋價差 ${p.spCost}%（tick ${p.tick} 元）`] : d.why;
    return dayCardHTML({ ...d, why }, inH);
  }).join('');
}

function renderDayOpen() {
  const el = document.getElementById('dt-open-body');
  if (!el) return;
  const today = twClock().date;
  const open = getDayTrades().filter(t => (t.status === 'open' || t.status === 'pending') && t.date === today);
  const doneToday = getDayTrades().filter(t => t.date === today && t.status !== 'open');
  if (!open.length && !doneToday.length) {
    el.innerHTML = '<p style="font-size:0.8rem;color:var(--text3)">今日尚無追蹤中的當沖訊號。訊號發出後系統會自動以即時價追蹤到止盈／止損／收盤，成為學習樣本。</p>';
    return;
  }
  const row = t => {
    const s = allStocks.find(x => x.id === t.id);
    const px = s?.analysis?.price;
    const long = t.side !== 'short';
    const cur = px != null && t.entry ? ((long ? px - t.entry : t.entry - px) / t.entry * 100) : null;
    const stCol = { pending: 'var(--yellow)', open: 'var(--blue)', win: 'var(--bull)', loss: 'var(--bear)', flat: 'var(--text3)', expired: 'var(--text3)', unfilled: 'var(--text3)' }[t.status];
    const stTxt = { pending: '⏳ 待成交（等價格進掛單區）', open: '追蹤中', win: '✅ 止盈', loss: '🔴 止損', flat: '持平', expired: '未結算', unfilled: '未成交（不計分）' }[t.status];
    return `<div style="padding:8px 11px;border-radius:8px;background:rgba(255,255,255,0.02);margin-bottom:6px">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:0.8rem">
        <strong>${t.name}(${t.id})</strong>
        <span style="font-size:0.66rem;color:${long ? 'var(--bull)' : 'var(--bear)'}">${long ? '多' : '空'}</span>
        <span style="font-size:0.7rem;font-weight:700;color:${stCol}">${stTxt}</span>
        <span style="margin-left:auto;font-family:var(--mono);color:${(t.retPct ?? cur ?? 0) >= 0 ? 'var(--bull)' : 'var(--bear)'}">${t.retPct != null ? `${t.retPct >= 0 ? '+' : ''}${t.retPct}%（淨）` : cur != null ? `${cur >= 0 ? '+' : ''}${cur.toFixed(2)}%（未扣成本）` : '--'}</span>
      </div>
      <div style="font-size:0.71rem;color:var(--text3);font-family:var(--mono);margin-top:3px">
        進場 ${t.entry}｜止損 ${t.stop}｜止盈 ${t.target}${px != null ? `｜現價 ${px.toFixed(2)}` : ''}${t.openedAt ? `｜${t.openedAt} 發出` : ''}
      </div>
      ${t.lossCauseTxt ? `<div style="font-size:0.71rem;color:var(--yellow);margin-top:3px">🎓 止損原因：${t.lossCauseTxt}</div>` : ''}
    </div>`;
  };
  el.innerHTML = (open.length ? open.map(row).join('') : '') +
    (doneToday.length ? `<div style="font-size:0.72rem;color:var(--text3);margin:8px 0 4px">今日已結算</div>` + doneToday.map(row).join('') : '');
}

function renderDayLog() {
  const el = document.getElementById('dt-log-body');
  if (!el) return;
  const all = getDayTrades();
  const done = all.filter(t => ['win', 'loss', 'flat'].includes(t.status));
  const L = dayLossLearnings();

  const learn = `
    <div style="padding:10px 12px;border-radius:8px;background:rgba(0,212,255,0.05);border-left:3px solid var(--blue);margin-bottom:10px">
      <div style="font-size:0.78rem;font-weight:700;color:var(--blue)">🎓 止損學習（永久保留，不隨細項刪除）</div>
      ${L.insufficient
        ? `<div style="font-size:0.75rem;color:var(--text3);margin-top:4px">已結算 ${L.total} 筆、止損 ${L.n} 筆 — 需累積 3 筆止損才開始歸納原因。系統會誠實等樣本，不憑空給結論。</div>`
        : `<div style="font-size:0.75rem;color:var(--text2);margin-top:4px;line-height:1.8">
            共 ${L.n} 筆止損（總結算 ${L.total} 筆）：<br>
            ${L.rules.map(r => `・<strong>${r.txt.split(' —')[0]}</strong>　${r.n} 次（${r.pct}%）${r.active ? `<span style="color:var(--bull)">${r.fix}</span>` : ''}<br><span style="font-size:0.7rem;color:var(--text3)">　${r.status}</span>`).join('<br>')}
           </div>`}
    </div>`;

  if (!done.length) { el.innerHTML = learn + '<p style="font-size:0.8rem;color:var(--text3)">尚無已結算的當沖交易。</p>'; return; }

  const wins = done.filter(t => t.status === 'win').length;
  const net = done.reduce((a, b) => a + (b.retPct || 0), 0);
  const detail = done.slice(-DT_DETAIL_MAX).reverse();
  const slim = done.length - detail.length;

  el.innerHTML = learn + `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:8px;margin-bottom:10px">
      <div style="padding:8px 10px;background:rgba(255,255,255,0.02);border-radius:7px">
        <div style="font-size:0.66rem;color:var(--text3)">已結算</div>
        <div style="font-family:var(--mono);font-weight:800">${done.length} 筆</div></div>
      <div style="padding:8px 10px;background:rgba(255,255,255,0.02);border-radius:7px">
        <div style="font-size:0.66rem;color:var(--text3)">勝率</div>
        <div style="font-family:var(--mono);font-weight:800;color:${wins / done.length >= 0.5 ? 'var(--bull)' : 'var(--bear)'}">${(wins / done.length * 100).toFixed(0)}%</div></div>
      <div style="padding:8px 10px;background:rgba(255,255,255,0.02);border-radius:7px">
        <div style="font-size:0.66rem;color:var(--text3)">累積淨報酬</div>
        <div style="font-family:var(--mono);font-weight:800;color:${net >= 0 ? 'var(--bull)' : 'var(--bear)'}">${net >= 0 ? '+' : ''}${net.toFixed(2)}%</div></div>
    </div>
    ${slim > 0 ? `<div style="font-size:0.7rem;color:var(--text3);margin-bottom:6px">另有 ${slim} 筆較早的交易已精簡（僅保留結果與止損原因，明細已刪除以節省空間）</div>` : ''}
    ${detail.map(t => {
      const long = t.side !== 'short';
      const col = t.status === 'win' ? 'var(--bull)' : t.status === 'loss' ? 'var(--bear)' : 'var(--text3)';
      return `<div style="padding:9px 11px;border-radius:8px;background:${col}0d;border-left:3px solid ${col};margin-bottom:6px">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:0.79rem">
          <strong>${t.name}(${t.id})</strong>
          <span style="font-size:0.66rem;color:${long ? 'var(--bull)' : 'var(--bear)'}">${long ? '多' : '空'}</span>
          <span style="font-size:0.68rem;color:var(--text3)">${t.date}${t.strategy ? `・${t.strategy}` : ''}</span>
          <span style="margin-left:auto;font-family:var(--mono);font-weight:700;color:${(t.retPct ?? 0) >= 0 ? 'var(--bull)' : 'var(--bear)'}">${(t.retPct ?? 0) >= 0 ? '+' : ''}${t.retPct}%</span>
        </div>
        <div style="font-size:0.71rem;color:var(--text3);font-family:var(--mono);margin-top:3px">
          進場 ${t.entry}｜止損 ${t.stop}｜止盈 ${t.target}｜出場 ${t.exit ?? '--'}（${t.exitReason || '--'}）
        </div>
        ${t.lossCauseTxt ? `<div style="font-size:0.72rem;color:var(--yellow);margin-top:3px">🎓 ${t.lossCauseTxt}</div>` : ''}
        ${t.why?.length ? `<div style="font-size:0.7rem;color:var(--text3);margin-top:3px;line-height:1.6">當時依據：${t.why.slice(0, 2).join('・')}</div>` : ''}
      </div>`;
    }).join('')}`;
}
