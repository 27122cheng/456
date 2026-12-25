# 台股雷達 Pro — 功能規格總表

這份規格描述「網站現在是什麼」。它的用途有兩個：讓新的 Claude Code 工作階段理解既有設計；以及萬一需要在別處重建時，作為功能清單（重建出來的程式碼不會與現在逐字相同，但功能與架構會一致）。

## 1. 技術基礎
- 純靜態：HTML + 原生 JS + CSS，無框架、無打包、無 npm 相依。`package.json` 僅標示 `type: module`。
- 部署：Vercel。`vercel.json` 把非 `/api/` 路徑重寫到 `index.html`。`api/proxy.js` 為唯一 Serverless 函式：白名單代理、MIS 需帶 cookie／Referer、即時報價不快取、其他 CDN 快取 2 分鐘。
- PWA：`manifest.json` 與 `sw.js`（網路優先、失敗用快取；`CACHE` 版本每次出貨 +1）。
- 狀態：全部在 `localStorage`；設定頁可匯出／匯入（`SYNC_KEYS`）。

## 2. 資料來源與穩健性（js/api.js）
- 日 K：Yahoo v8 chart（6mo）→ 落後 ≥3 個交易日或無資料時走官方：上市 `STOCK_DAY`、上櫃 `tradingStock` 按月抓 14 個月，由新到舊排隊；兩邊合併（`mergeBars`）；官方仍補不齊且有 FinMind token 時走 `TaiwanStockPrice`。
- 官方月線經**節流佇列**（最多 3 並行、150ms 間隔、429 全體暫停 20s 起退避）；月快取帶 `complete` 旗標（當月抓的資料進入下月視為不完整）；查無資料記負快取。
- 過期資料自動重抓：掃描後全部、開個股頁、每 10 分鐘背景；橫幅顯示各來源狀態（`ohlcvFailReason`）。
- 即時報價：證交所 MIS 批次（含五檔）；備援 FinMind（需 token，5 分鐘冷卻）、Yahoo（2 分鐘冷卻）。
- 其他：全市場當日行情（OpenAPI，支援 CORS）、三大法人 T86、融資券、集保股權分散（TDCC）、外資持股、除權息預告（TWT48U）、期貨籌碼（taifex PCR／外資台指期）、月營收、財報、Google News RSS（10 分鐘 TTL）、證交所 OpenAPI 額外資料集（`OAPI_AUTO` 依重要性自動載入，預算 8 項）。
- 熔斷器：代理連續失敗 2 次冷卻 5 分鐘；來源級 `srcMarkDead` 10 分鐘；全部持久化。

## 3. 技術分析（js/indicators.js）
- `calculateScore(ohlcv)`：EMA20/50/200、RSI、MACD、ADX、ATR、布林、量能比、位階百分位、趨勢引擎（phase／maturity／legs／persist／chop）、假突破（Upthrust）、`detectBreakout`（帶量突破／無量突破／出貨／吸籌／突破失敗）、訂單塊（未回補 OB）、量價分佈（POC／VAH／VAL）、Dow 結構、多時框對齊。
- `detectReversal`、`classifyTrend`、`calcSR`。

## 4. 個股研判（app.js `buildManagerAnalysis`）
- 證據加權：技術（趨勢／動能）、量能、籌碼（法人連買賣、外資持股、集保大戶、股東人數、融資券、軋空、五檔、法人買不動／賣不跌背離）、基本面（營收、毛利、本益比歷史）、環境（大盤、族群輪動）、新聞（題材）、風險。
- 證據家族化：每家族貢獻設上限（`FAMILY_CAP`，可由 `familyCapAdj` 依命中率校正）；方向＝家族貢獻和；一致性在家族間計算；信心＝一致性 × 家族數／5。
- 主力誘多／洗盤判別 `trapAnalysis`：位置、量價、假突破、情緒、籌碼、後續六面向，輸出誘多／留意／洗盤／無。

## 4b. 量價分佈型態（Volume / Market Profile）
- `profileStudy(ohlcv)`（indicators.js，`calculateScore` 產出 `a.prof`）：以 60 日日 K、24 桶、成交量平均攤在當日高低區間（與 `volumeProfile` 同一份計算，價位取到 0.01）。
  - ① 分布形態 `shape`：`double`（兩個成交峰相隔 ≥ 1/4 區間、中間有深谷，`sepLvn` 為斷層價）、`thin`（分布平均且 60 日淨走幅 ≥ 區間 70%＝單邊趨勢）、`P`（POC 在上 38%、上半部量 ≥58%）、`b`（相反）、其餘 `D`（平衡）。
  - ② `pocMig`：近 20 日 POC 對前 20 日 POC，±2% 以上判上移／下移。
  - ③ `lvn`／`hvn`（平滑後的谷／峰，含邊界桶）、`lvnAbove`／`lvnBelow`。
  - ④ `naked`：最近 12 個完整週的週 POC，之後沒有任何 K 棒觸及者（`nakedAbove`／`nakedBelow` 取最近）；`poorHigh`／`poorLow`：近 20 日極值有 ≥2 根 K 幾乎同價且無影線（拍賣未完成）；`tail`：近 5 根在 20 日高低點附近、振幅 ≥1.1×均幅且影線 ≥ 一半。
- 研判證據（量能家族，命中率由家族校正自動調整份量）：P／b／雙重分布配合現價位置、POC 遷移、尾部給分；D 形、細長、裸 POC、平頂平底寫入註記。
- 進場計畫：裸 POC 與平頂前高加入目標候選；停損依據寫出尾部低點／VAL，停損貼近 POC 或在平底正上方時警示。
- 當沖：`dayValueContext(s)` 用累積的昨日 5 分 K 算價值區（`intradayValueArea`），今天站在價值區上方（最近 3 根至少 2 根收在外）做多加分、跌在下方不做多（做空反之），寫入理由。
- 個股頁 `profileHTML()` 依四大類解說（只標最近的裸 POC），Telegram 個股看法加一行 `profileLine()`。日 K 是近似，真正的 Market Profile 需盤中逐筆。

## 5. 大盤看法與預測
- `marketRegime()` 五成分：大盤技術結構 30%、國際連動 25%、市場寬度 20%（含寬度背離）、法人籌碼 15%（含期貨）、大盤量能 10%；`componentAccuracy()` 依歷史命中率調權重。
- 盤性：趨勢／盤整／轉換（ADX＋Choppiness），**遲滯**：原判連 2 個交易日相同才切換；波動位階。
- 預測記錄 `recordPredictions`／`resolvePredictions`（7 日後對答案）、看錯學習 `MARKET_MISS_RULES`、`marketDirProbability()`（單純貝氏校準的 7 日上漲機率，42%~58% 棄權）。
- 資金潮汐／事件行事曆（`getCapitalFlowEvents`、`imminentEvents`）提前 5 天納入簡報與分析。

## 5b. 資料來源健檢與日 K 來源順序
- `SOURCE_CATALOG`（app.js）：每類資料（日 K 歷史、當日收盤、即時報價、法人、估值、月營收、季報、融資券、集保大戶、加權指數）列出全部來源，前三順位一律免費（官方證交所／櫃買、Yahoo、FinMind 免費 token；日 K 另有第四條 Stooq）。`runSourceAudit()` 逐一實測並存 `src-audit`（date／cats／serving／bad）；`sourceAuditMaybe()` 每日掃描後自動跑一次（盤中不跑）；`renderSourceAudit()` 填儀表板 `data-src-body` 與設定頁 `src-audit-body`。探測不到就寫「無資料」，不以舊快取假裝正常。
- `ohlcvSourceOrder(interval)`（api.js）：`ohlcv-src` 設定 auto／official／yahoo。auto 下 Yahoo 熔斷或健檢列為壞 → 官方優先。`fetchStockOHLCV` 改為依順序逐條補到不過期為止（`stepYahoo／stepOfficial／stepFinMind／stepStooq`），`ohlcvSrcUsed[id]` 記錄實際供應來源。`fetchStooqHistory(stockId)` 解析 Stooq CSV（經代理，白名單已含 stooq）。

## 5c. 掃描母體、資料更新度與候選股新聞
- **掃描速度與不掉股**：`runScan` 依 `scanPriorityIds()`（正在看／持倉／追蹤中訊號）→ 內建清單 → 法人追蹤 → 成交熱門排序；官方日線月數分級（核心 14、法人追蹤 9、成交熱門 7，`fetchStockOHLCV(..., { months })`）；成交熱門超過 `SCAN_LEADER_BUDGET_MS`（4 分鐘）或官方節流暫停中就略過、且不重試；抓不到的股票沿用上一輪資料（`_carried`，過期照樣被 stale 門檻擋下），成交熱門抓不到又無舊資料則這輪不列。`scan-stats` 記錄耗時／失敗／略過／沿用，`adaptiveLeadersN()` 依此調整下一輪成交熱門檔數（初始 30、慢或失敗多 −20、順 +10、上限 50）。
- `universeMode()`：auto（桌機 wide、低效能 base）／wide／base。wide 時 `runScan` 以官方當日行情取全市場成交金額前 50 檔普通股（`turnoverLeaders`，排除 00 開頭 ETF 與非四碼代號、已在清單者；產業別取自公司基本資料，沒有就標「成交熱門」）加入掃描；法人自動追蹤上限 10 → 30。`_universeInfo` 記錄母體組成。
- `dataFreshness()`／`dataFreshnessHTML()`：日 K（今日 K 覆蓋率）、即時報價時間、法人資料日、月營收年月、季報季別、集保週報日、新聞抓取時間（大盤與候選股）、來源健檢日；`forceRefreshAll()` 清快取與熔斷後重掃。顯示於儀表板資料來源卡最上方。法人買賣超明寫為盤後資料，盤中籌碼以 order flow 估算代理。
- `refreshCandidateNews()`：掃描後與盤中每 10 分鐘，對持倉／推薦（含觀察）／當沖候選／正在看的股票（≤15 檔）另抓個股新聞，合併進 `_newsSignals.stocks`（分數夾 ±3、標題去重），並使研判快取失效。

## 5d. 基本面、財報、大戶動向與盤面寬度
- **季報口徑與 ROE**：`loadFundamentalsAll()` 在掃描時合併損益表、資產負債表、月營收。`detectFinBasis()` 以全市場「季報營收 ÷（最新月營收×3）」中位數推定官方季報是累計還是單季（容許千元／元差），存 `fin-basis`；ROE 年化倍數 `finAnnualFactor()`：累計 4/Q、單季 4、未知以累計保守計。損益與權益期別不同不算 ROE。個股頁同一套口徑。
- **財報趨勢**：`recordFinHistAll()` 為全部掃描股記錄逐季（最多 8 季，`fin-hist`），`finTrend()` 比較今年這一期與去年同期（同口徑）：EPS 年增、轉虧為盈／轉盈為虧、毛利率變化 pp。有 FinMind token 時 `backfillFinHistFinMind()` 補去年同期（FinMind 單季值依口徑加總；先比對今年這一期與官方 EPS 相差 ≤15% 才採用）。進入研判證據、品質分基本面因子、`fundbad` 門檻（EPS 大幅衰退且營收衰退）。
- **營收加速度**：`revenueMomentum()` 沒有兩個月歷史時，以「本月年增 − 今年累計年增」≥10pp 判加速、≤−10pp 判減速。
- **本益比歷史補齊**：`backfillPeHist()` 非盤中每輪以 `fetchPEByDate()`（證交所 BWIBBU_d，一日一請求涵蓋全上市）補 8 天、最多 120 個交易日；`pe-hist` 改存 `[YYMMDD, pe]`（相容舊格式）、每檔 160 筆、只留掃描與持倉股。上櫃股仍靠每日累積。
- **法人連買**：`instStreak(id, { who })` 預設外資＋投信（自營商多為權證避險不計），依 `inst-days`（有完整資料的市場日）逐日往回數，兩個資料日之間有未知交易日就停（`gapStop`），休市日記在 `inst-nodata`；`backfillInstHist()` 每輪以 `fetchT86ByDate()` 補最多 4 個缺漏日。個股紀錄保留 20 日。`lsJSON()` 解析快取避免重複 parse。
- **按公司大小換算**：`fetchCompanyInfo()` 解析實收資本額與面額得流通張數（`_capLots`，上市＋上櫃），`capPct()` 把法人張數換成佔股本 %。研判證據權重依佔股本放大／縮小；投信連買 ≥3 日且佔股本 ≥0.2%（無股本時 ≥3,000 張）為「投信認養」證據與品質分加分。
- **全市場寬度**：`marketBreadthAll()` 以官方當日行情（約 1,800 檔普通股）算漲跌家數與漲跌停家數，納入大盤研判的寬度元件（漲跌比 ≥0.65 加分、≤0.35 扣分、跌停家數偏多扣分）與推播「籌碼與量能」段；漲跌欄無正負號時不給數字。

## 6. 進場推薦管線（`entryEnv` → `evalEntry` → `computeEntrySignals`）
- **基本面與籌碌納入進場判斷**：`entryQuality` 新增「基本面」因子 15 分（營收年增／獲利品質／本益比自身歷史位階／負債比；無資料給 6 分中性），「籌碼」因子加入外資持股比率上升與千張大戶增持。`evalEntry` 新增硬門檻 `fundbad`（營收年減 ≥20% 且本業虧損或本益比在歷史高檔；或本業虧損且營收衰退 → 不列推薦），並對法人連賣 ≥3 日（−10）、融資大增（−6）、外資持股下降（−5）、千張大戶減持（−5）扣品質分。
- **三個價位都有證據**：`planEvidenceHTML(p, q)` 在推薦卡顯示進場依據（`p.support`）、停損依據（`p.stopBasis`）、目標依據（`p.targetNote`／移動停利）與基本面、籌碼得分；詳細展開另列「🎯 目標依據／📚 基本面／🧾 籌碼」。
- **實倉跟單表**：`orderSheetItems()` 彙整持倉出場／留意／續抱、A 級新倉（含依資金算出的張數、停損、目標、依據）、當沖候選；`orderSheetHTML()`／`renderOrderSheet()` 填持有中頁最上方 `order-sheet-body`，表頭顯示資金、單筆可接受虧損、組合風險、冷卻／斷路器狀態。出場列優先於新倉列。
門檻順序：資料過期 → 組合風險已滿 → 回撤斷路器 → 無經驗證優勢 → 大盤逆風（跑贏大盤 ≥10pp 例外）→ 研判強度（均值回歸 0.5、其餘 3）→ 策略型態（含調參門檻）→ 進場計畫 → 已追高 → 風報比（嚴格模式 2.0）→ 流動性（日均成交 ≥3,000 萬）→ 週線逆勢 → 結構站穩（5 日 3 日在 EMA20 上且 EMA20≥EMA50）→ 事件視窗（學習後）→ 排除條件 → 盤整盤位置 → 學習門檻 → 實驗室採用改法 → 利多已反映 → 主力誘多 → 進場品質（含扣分／加分）→ 三支柱缺二 → 族群上限（含持倉與追蹤中訊號，最多 2 檔）。
- 進場品質八因子（位置、趨勢階段、量能、相對大盤、族群內強弱、型態新鮮度、族群輪動、籌碼、一致性、風報比）正規化 100 分；因子權重依贏輸區分力校正（分盤性）；A 級門檻 75（嚴格模式 80）且可自我校準上調。
- 扣分：賠率不對稱、續漲動力薄弱、誘多警訊、除息／財報／月營收視窗、週線無趨勢、與持倉高相關、跳空頻繁、目標偏遠、實績低勝率情境；加分：實績高勝率情境。
- 嚴格模式：大盤偏空或盤性轉換。
- 進場計畫 `buildEntryPlan(s, m, {mode, tuned})`：掛買區、停損（結構／ATR／實證 MAE 收緊／跳空風險註記）、目標（真實壓力區；無壓力續抱）、三情境、續漲動力鏈、部位（停損法／災難法／流動性上限／零股／冷卻／Beta）、分批計畫、事件、週線、流動性；策略覆寫（均值回歸：回 EMA20 即走；動能續抱：吊燈停損；調參：固定 R 目標與停損上限）。

## 7. 紙上交易與學習
- **證據家族日評**：`famDailyTrack()` 每日掃描後對全部有今日 K 的股票記錄各家族貢獻方向、價格、最近支撐／壓力（`fam-daily`），5 個交易日後對答案（|報酬|<0.5% 不計）寫入 `fam-daily-res`（最多 1500 股日）。`familyAccuracyDaily()` 給各家族（籌碼／技術趨勢／動能／量能／基本面／新聞／環境）命中率；`srStats()` 給支撐／壓力被測試時守住的比例。
- **家族校正合併**：`familyCapAdj()` 以實倉命中（≥15 筆）與日評命中（≥60 股日）合併（實倉權重 ×3），倍數 = 1 + (命中率 − 50%) × 2.5，夾 0.6~1.25（50% 命中＝沒有資訊＝×1.0；舊公式在 50% 給 ×1.25 已修正）；倍數變動 ≥0.1 記入學習日誌。支撐守住率 <50%（樣本 ≥30）時 `buildEntryPlan` 停損多留 1% 緩衝並寫明依據。
- **學習迴路體檢**：`learnLoopReport()`／`learnLoopHTML()` 在交易總結「學習成長」最上方列出 11 條迴路（波段止損→門檻、品質因子權重、A 級門檻校準、家族校正、支撐壓力命中、波段實驗室、當沖實驗室與勝率參數、當沖止損學習、大盤模型、回撤控制、資料來源健檢）：狀態（運作中／等門檻／累積中／注意）、樣本數、現在改了什麼、接在哪個函式。
- `recordAiSignals`／`updateAiSignals`（simVer 98）：限價進場區、成交前破停損記未成交、成交當日破停損記停損、+1R 減半保本、續抱型移動停利、固定目標 20 日／續抱 40 日到期、跳空以開盤價成交、淨報酬扣稅費。
- 止損學習：波段 `SWING_LOSS_RULES`（含事件跳空、週線無趨勢、流動性偏薄、跳空跳過停損、目標偏遠、追老化突破）、當沖 `DT_LOSS_RULES`、長期剔除學習；全部經 `learnGate` 安全閥。
- 期望值統計 `expectancyStats`（淨 R、MAE90、半凱利）、情境分組 `expectancyBySituation`（含籌碼／基本面／題材／盤性／策略）。
- 系統冷卻（連虧 3 或最近 20 筆淨 R 為負 → 減半）、回撤斷路器（最近 30 筆權益回撤 ≥6R → 停手，10 日後且最近 3 筆回正自動解除）。

## 7b. 勝率與準確度的實證迴路
- **推薦門檻實證**：日評快照每檔多記 `g`（第一個沒過的門檻，或 A／B）與 `q`（品質分），5 個交易日後以 `[YYMMDD, g, 5 日報酬, q]` 存入 `gate-res`（最多 6,000 筆，約 30 個交易日；證據家族紀錄 `fam-daily-res` 只收有家族或支撐壓力內容的列）。`gateEffectiveness()` 以「個股 5 日報酬 − 同一天全部記錄股票平均」的超額報酬比較被擋者與通過全部門檻者（A＋B）：超額差 ≤ −0.5pp 或跑贏當日平均比例低 ≥5pp 為「有效」；兩者都不差為「可能多餘」；需 ≥40 筆且跨 ≥5 個交易日才判定。全池層級門檻（heat、breaker、noedge、stale）只列出不判定。只報告，不自動放寬（放寬由人決定）。
- **B 級對照組**：`recordAiSignalsB()` 把 B 級（60~75 分）用同一套成交模擬記到 `ai-signals-b`（`updateAiSignals('ai-signals-b')`），不進勝率、KPI、斷路器與學習加嚴。`qualityLadder()` 依品質分 60~70／70~75／75~80／80+ 顯示實際勝率與平均淨報酬，供判斷 A 級線畫得對不對。
- **停利到達率**：`reachStats()`（A 實單＋B 對照組已結算單的最大有利波動，以 R 計；紀錄不變則快取）。`buildEntryPlan` 在樣本 ≥15 筆、原目標到達率 <35% 時，把第一目標拉近到約 45% 的單到得了的距離（至少 1R，不超過原目標），原目標改為第二目標，`p.reach` 記錄到達率；模擬單使用同一個目標。調參、均值回歸、動能續抱覆寫目標時 `reach` 清為 null。推薦卡證據列顯示「過去約 N% 的單到得了」。
- **大盤擴充特徵模型**：`recordPredictions` 每天在預測紀錄存 `x = marketExtFeatures()`（外資期貨淨部位、選擇權 P/C、全市場漲跌比、國際連動、法人合計、量能，各自分桶）。`marketExtModel()` 在 ≥60 筆已結算預測後以前 70% 訓練、後 30% 驗證（樸素貝氏），有把握時命中 ≥56%（≥10 次）才採用；採用後只做否決：分數偏多但模型上漲機率 ≤42%（或偏空但 ≥58%）時改為不給方向。
- 以上四項列在學習迴路體檢（`gates`／`ladder`／`reach`／`mktx`）。

## 8. 策略實驗室（交易總結頁）
- 波段改法實驗室 `runSwingLab()`：13 個改法各自套回全池真實日 K，70/30 時間切分，只看驗證段判定；疊加有效改法再驗；一鍵採用成硬門檻；每 5 個交易日自動重跑。
- 策略庫 `SWING_STRATEGIES` 分盤性冠軍 `pickChampions`；`currentSwingStrategy()` 依今日盤性切換；優勢閘門（設定頁可關）。
- 目標導向調參 `tuneStrategy`：訓練段在「n≥25、期望值 ≥+0.1R、回撤 ≥−4R」內找最高勝率參數，驗證段打分；MAE／MFE 實證距離；採用後接進實盤。
- 當沖實驗室：`DT_STRATEGIES` 10 策略走動式驗證、分盤性冠軍、自動調參（有界）。
- 技術訊號歷史回測 `runBacktest`、`backtestLessons`。

## 9. 持倉管理
- `checkHoldingExit`：停損、研判轉空、均線雙破、頂背離、外資賣超、營收轉差、目標達成、財報截止、除息預告、時間停損（40／120 日）、誘多 vs 洗盤、買進理由檢查 `thesisCheck`、健康度 `holdingHealth`。
- `updateTrailingStops`：+1R 成本、+2R 結構位、動能續抱吊燈停損、時間衰減（10 日仍在 ±0.5R → 收至 −0.5R）。
- 組合風險 `portfolioHeat`（總停損額上限 6%／盤整轉換 4%、族群集中、60 日相關）。
- 盤中停損逼近／觸發推播 `checkStopProximity`。

## 10. 當沖
- `computeDayTradePicks` 多空雙向：流動性、波動覆蓋全成本（稅費＋tick 價差）、日線與週線同邊、法人籌碼、大盤方向、日內相對強度、ORB／VWAP 進出場、掛單價含通知緩衝；紙上追蹤 `dt-trades`、13:00 平倉提醒、收盤前出清。
- **盤中 order flow（量化）**：`ofRecord(s, q, today)` 在每次即時報價（`applyLiveQuote`）用「累積成交量增量 × tick rule（價升＝主動買、價跌＝主動賣、平價看成交落在委賣或委買側）」推算主動買賣量、CVD、真實 VWAP、大單（≥50 張且 ≥ 平均增量 5 倍）與委託簿失衡趨勢；`orderFlowSummary(s)` 回傳 `buyPct／dir／strong／pattern`（價漲量不跟、低接吸籌、賣壓被吸收、買盤被消化）。用途：研判低權重證據（`chip` 家族，僅盤中）、當沖候選方向確認（強烈反向不做、同向加分）、ORB 觸發推播前確認（反向不推）、止損原因 `flow-flip` → 學習門檻 `needFlowSide`、個股頁 Order Flow 區塊（主動買賣條、CVD 走勢、大單列表）。這是估算非逐筆明細，不進回測（歷史沒有 tick 資料），只做盤中確認。
- **量化多因子**：`quantFactors(s)` 把 20／60 日動能、低波動、量能擴張、法人買超佔量、營收成長放在本次掃描母體做百分位排名，綜合 ≥80% 加分、≤20% 扣分（`ctx` 家族），研究摘要與數據列顯示「量化排名 N%」。

## 11. 介面
- 推薦交易頁：行動摘要條（可進場／觀察／當沖／長期／大盤／波段策略／出手模式）、直觀訊號卡（等級圓章、🟥停損・🟦掛買・🟩目標、價位尺、一句話理由、紀律、警示、升級條件、詳細收合）、篩選漏斗收合。
- 持倉卡：狀態圓章、報酬大字、三價位、現價標記價位尺、「下一步」一句話。
- 個股頁：研判、進場建議（三價位＋價位尺＋紀律＋門檻體檢）、型態／誘多卡、籌碼、基本面、多時框、風險。
- 交易總結頁：學習總覽（含斷路器、系統健康、門檻校準）、期望值、AI 成績單、止損學習、回測、波段改法實驗室、大盤預測準確度、教訓學習、交易紀錄。
- 設定頁：資金、可接受最大虧損、優勢閘門、Telegram、FinMind token、OpenAPI 資料目錄、匯出匯入。

## 12. Telegram
- **直白動作區**：`actionBlockLines({ tomorrow })` 放在盤前、09:30、盤後、進場訊號每則最上方，以及「今日」指令回覆：🔴 賣出 → 🟡 到停利賣一半（剩餘停損移成本）→ 👀 留意（跌破 X 就賣）→ 🟢 可以買（現價在掛買區內，限價 X 以下買 N 張）／⏳ 等回檔（回到 X 以下才買）→ ⚡ 當沖；沒有動作時寫「今天不用動作」與主要卡在哪道門檻。其餘大盤與籌碼資訊放在「—— 參考資訊 ——」之下。
- **盤中即時提醒**（隨即時報價 tick，每檔每日一次）：`checkEntryZoneHits()` A 級標的現價進入掛買區 → 「🟢 現在可以買」；`checkTargetHits()` 持倉到停利 → 「🎯 到停利了，先賣一半、停損移到成本」。A 級名單取自 `_lastPicks`（30 分鐘內有效），不在每個 tick 重算整個管線。
- **09:30 今日可交易清單**：`tradableListLines()` 彙整 A 級波段（名稱、代碼、等級分數、現價、掛買區、停損含 %、停利或續抱移動停利、依資金算出的張數、兩句依據；現價高於區間上緣 2% 標「不追」）與當沖候選（掛單區、停損、停利含稅後），併入 `notifyPostOpen` 的 09:30 推播；已持有者不列；無 A 級時說明卡在哪道門檻。Telegram 指令「今日／訊號／今日訊號」可隨時重發同一份。
- 三報：08:30 盤前（昨收、夜盤、新聞、數據、事件、開盤研判）、09:30 開盤後、16:30 盤後總結；進場訊號（結構化三價位）、持倉檢查、當沖觸發與平倉提醒、停損逼近；全部日曆日去重。

## 12b. 效能與資料完整性
- **推薦管線快取**：`computeEntrySignals()`／`computeDayTradePicks()` 是快取外殼，實際計算在 `computeEntrySignalsRaw()`／`computeDayTradePicksRaw()`。指紋 `pipelineSig()`（有分析的股數、價格加權和、`_dataVer`、持倉／紙上訊號／學習狀態／實驗室結果字串長度、盤勢、日期、訊號量／優勢閘門／資金設定）不變就回傳同一份結果，最多沿用 30 秒（當沖 15 秒，另含 dt-trades）。`recomputeAnalysis`、掃描收尾、候選股新聞合併會 `bumpDataVer()`；需要強制重算時呼叫 `invalidatePipelines()`。量測 180 檔：掃描後一輪畫面更新由約 3.6 秒降到 10 毫秒以內。
- **台北日期**：紙上訊號建檔、持倉 addedAt、預測紀錄、法人追蹤到期、實驗室結果日期一律 `twClock().date`（UTC 在台北 00:00~08:00 是前一天，曾讓深夜記錄的大盤預測拿同一收盤價結算、污染命中率）。
- **儲存空間保護**：`guardStorage()` 包住 `Storage.prototype.setItem`，非快取鍵寫入失敗時先淘汰快取再重試，仍失敗記系統事件；資料更新度列顯示 `storageUsage()`（總量／學習與設定／快取）。
- **證據家族日評清理**：已離開掃描清單且超過 8 個交易日的列直接結案，不再永遠掛著占空間。

## 12d. 使用條件體檢與缺資料中性計分
- `setupCheck()`／`setupCheckHTML()`／`renderSetupCheck()`：設定頁最上方逐項檢查訊號主機、主機模式、主機中斷紀錄、Telegram 推播（`sendTelegram` 每次寫 `tg-last` 記錄成敗）、指令接收、資金與單筆可接受虧損、掃描（`scan-stats`）、過期資料、來源健檢、FinMind、訊號模式、實驗室、自動更新、儲存空間；每項 ok／warn／bad／info 並寫出修法。`bad` 項目（例如沒填資金、Telegram 最近一次傳送失敗）放在今日待辦最前面。開啟設定頁與每輪掃描後更新。
- **缺資料＝中性**（`entryQuality`）：籌碼因子在完全沒有法人歷史（<2 筆）、無外資持股與大戶趨勢、今天也沒有賣超時給 5/15 中性分；今天外資＋投信買超 ≥ 成交量 5% 給 3 分；有歷史但沒買盤仍是 0。基本面因子依「有資料的項目」滿分換算（營收 5、獲利 4、本益比 4 或 3、EPS 趨勢 3、負債比 2），不再把缺項當 0 分。三支柱的籌碼支柱也接受「今天外資＋投信買超 ≥ 5% 成交量」。修正前在模擬盤中籌碼因子 27/27 檔都是 0 分，A 級幾乎不可能出現。
- `tests/e2e.test.js`：模擬 35 個交易日，確認推薦 → A 實單與 B 對照組 → 結算（含 MFE／MAE、止損原因）→ 日評、門檻實證、預測紀錄 → 學習迴路（家族、門檻、到達率、支撐壓力）→ 回饋到下一次計畫，全程無例外。

## 12c. 安全
- **代理（api/proxy.js）**：網址必須是字串且符合白名單；轉址改 `redirect: 'manual'`，只跟隨目的地仍在白名單內的轉址（最多 3 次，Google News 連結會轉址到任意網站）；回應一律 `X-Content-Type-Options: nosniff`、`Content-Security-Policy: default-src 'none'; sandbox`，上游若是 HTML／JS／SVG 一律降為 text/plain（避免外部網頁以本站網域執行、讀走 localStorage 的金鑰）；帶 Origin 的請求只接受本站與 localhost（避免他站借用代理打 Yahoo、把共用 IP 打到限流）。`tests/proxy.test.mjs` 涵蓋。
- **外部文字**：新聞標題、來源在 `fetchNewsRSS` 進站時以 `cleanText()` 把 `< > " ' \` & 換成全形，連結以 `cleanLink()` 只收 https 且不含引號等字元（舊快取讀取時也消毒）。
- **Telegram 純文字**：`sendTelegram` 不再用 HTML 模式（先前訊息只要含 & 或 <，例如「S&P 500」，就整則被拒收）；`stockViewText` 不再跳脫。
- **備份與匯入**：`exportSettings` 預設不含 `SECRET_KEYS`（Telegram Token／Chat ID、FinMind token），需確認才放入；`importSettings` 只收白名單鍵與字串值，股票清單類只收合法代號並清掉名稱中的網頁語法；`addCustomStock` 只收 4~6 位代號。
- **當沖跨日**：`checkHoldingExit` 對 `kind === 'day'` 且建立日早於今天的持倉一律 `exit`（當沖不留倉），持倉卡、待辦、跟單表、Telegram 一致。

## 13. 測試框架（Node，無相依）
**真實瀏覽器檢查**：`bash tests/browser.sh` 先跑 `browser_check.cjs`（空狀態，桌機＋iPhone），再跑 `browser_flows.cjs`（塞入持倉、模擬單、當沖單、預測紀錄後，跑全部 render、持倉詳情、推薦卡、三份 Telegram 報告與盤中提醒、13 個 Telegram 指令、儲存設定、匯出、個股頁）。兩支都以本機靜態伺服器＋Chromium 載入網站，攔截自家代理的 Yahoo 日 K 請求回傳產生的價格序列，完整掃描後逐頁切換（桌機與 iPhone 視窗），任何未捕捉錯誤或 console.error 即失敗。單元測試抓不到的畫面層錯誤（例如個股頁面板在無本益比時拋錯）靠這支抓。
**已收進倉庫**：`bash tests/run_all.sh` 會先 `node --check` 三支 JS，再逐一跑 `tests/*.test.js`（`tests/run_ob.cjs` 為框架；package.json 是 ES module，所以框架用 .cjs）。新增測試就在 `tests/` 放一個 `xxx.test.js`。`.vercelignore` 排除 tests/ 與 docs/，不會部署出去。
建立 `run_ob.js`：以 Proxy 模擬 `localStorage`（`Object.keys` 需回傳已存鍵）、`document.getElementById` 回傳空元素、`fetch` 拒絕、`setInterval` 無作用；讀取三支 JS 與測試檔串成一個字串 `eval`，提供 `T(name, cond)`／`done(label)`／`synthBars()`／`mkStock()`。測試以 `inner_*.js` 分主題（冒煙、進場門檻、歷史抓取、訊號卡、持倉卡、準確度、實驗室、策略庫、風控、調參）。
