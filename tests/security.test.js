// ── 前端安全：新聞消毒、Telegram 純文字、備份不含金鑰、匯入消毒、自選代號驗證 ─────
(async () => {
  localStorage.clear();
  // 1) 新聞標題／來源／連結消毒
  const bad = { headline: 'S&P 500 大漲 <img src=x onerror=alert(1)> "引號" \'單引號\'', source: '<b>媒體</b>', link: "javascript:alert(1)" };
  const c = cleanNewsItem(bad);
  T('headline has no HTML-significant chars', !/[<>"'&]/.test(c.headline) && /S＆P 500/.test(c.headline), c.headline);
  T('source cleaned', !/[<>]/.test(c.source));
  T('non-https link dropped', c.link === '');
  T('https link with quote dropped', cleanLink("https://a.com/x'onclick") === '' && cleanLink('https://news.google.com/rss/articles/AB12?oc=5') === 'https://news.google.com/rss/articles/AB12?oc=5');
  // 舊快取也消毒
  localStorage.setItem('cache:news:測試', JSON.stringify({ t: Date.now(), data: [bad] }));
  const got = await fetchNewsRSS('測試', 3);
  T('cached news sanitized on read', got && got[0] && !/[<>]/.test(got[0].headline) && got[0].link === '', got && got[0]);
  // 2) Telegram 純文字（不再用 HTML 模式）
  let body = null; const of = fetch;
  globalThis.fetch = async (u, o) => { body = JSON.parse(o.body); return { json: async () => ({ ok: true }) }; };
  await sendTelegram('tok', '1', 'S&P 500 <漲>', { quiet: true });
  T('telegram sent without parse_mode and text intact', body && body.parse_mode === undefined && body.text === 'S&P 500 <漲>', body);
  globalThis.fetch = of;
  allStocks = [mkStock('2330', '台積電', '半導體', synthBars(150, { seed: 3, volume: 3e6 }))];
  T('stock view not HTML-escaped anymore', !/&amp;|&lt;/.test(stockViewText(allStocks[0])));
  // 3) 匯出預設不含金鑰
  localStorage.setItem('tg-token', 'SECRET'); localStorage.setItem('finmind-token', 'FM'); localStorage.setItem('my-holdings', '[]');
  let blobText = null; const oBlob = global.Blob, oURL = global.URL;
  global.Blob = function (parts) { blobText = parts.join(''); };
  global.URL = { createObjectURL: () => 'blob:x', revokeObjectURL: () => {} };
  const oConfirm = global.confirm; global.confirm = () => false;
  exportSettings();
  T('export excludes secrets by default', blobText && !/SECRET|"finmind-token"/.test(blobText) && /my-holdings/.test(blobText), blobText && blobText.slice(0, 120));
  global.confirm = () => true; exportSettings();
  T('export includes secrets only when confirmed', /SECRET/.test(blobText));
  global.confirm = oConfirm; global.Blob = oBlob; global.URL = oURL;
  // 4) 匯入消毒
  const payload = JSON.stringify({ data: { 'custom-stocks': JSON.stringify([{ id: '2330', name: '台積電<img src=x onerror=alert(1)>' }, { id: '<script>', name: 'x' }]), 'evil-key': 'x', 'tg-chatid': 123 } });
  const oFR = global.FileReader;
  global.FileReader = function () { this.readAsText = () => this.onload({ target: { result: payload } }); };
  importSettings({ target: { files: [{}], value: '' } });
  global.FileReader = oFR;
  const cs = JSON.parse(localStorage.getItem('custom-stocks'));
  T('import keeps only valid ids and cleans names', cs.length === 1 && cs[0].id === '2330' && !/[<>]/.test(cs[0].name), cs);
  T('import ignores unknown keys and non-string values', localStorage.getItem('evil-key') === null && localStorage.getItem('tg-chatid') === null);
  // 5) 自選代號驗證
  const inp = { value: '<img onerror=x>' }; const og = document.getElementById;
  document.getElementById = id => id === 'add-stock-input' ? inp : og(id);
  localStorage.removeItem('custom-stocks');
  addCustomStock();
  T('invalid custom stock id rejected', !localStorage.getItem('custom-stocks'));
  inp.value = '1234'; addCustomStock();
  T('valid custom stock id accepted', JSON.parse(localStorage.getItem('custom-stocks') || '[]').some(x => x.id === '1234'));
  document.getElementById = og;
  localStorage.clear();
  done('前端安全');
  process.exit(process.exitCode || 0);
})();
