/**
 * 拾光留言板：Google Apps Script 後端
 * 留言存進 Google 試算表「拾光留言板」，網站（GitHub Pages）從同一個網址讀回來顯示。
 *
 * 部署步驟：
 * 1. 打開你原本的 Apps Script 專案（目前 message.html 裡 DRIVE_URL 指向的那一個），
 *    把 Code.gs 的內容換成這個檔案。
 * 2. 左側「專案設定」→「指令碼屬性」→ 新增屬性 ADMIN_KEY，值填一組只有你知道的管理密碼。
 * 3. 右上「部署」→「管理部署作業」→ 編輯（鉛筆）→ 版本選「新版本」→ 部署。
 *    執行身分：我；誰可以存取：所有人。這樣網址不會變，message.html 不用改。
 * 4. 第一次執行會要求授權（試算表），按允許即可。試算表會自動建立在你的雲端硬碟。
 *
 * 管理（移除紙條）：在網站留言板網址後面加上 ?admin=你的管理密碼 開一次，
 * 這台瀏覽器就會記住並顯示「移除這張紙條」。移除只是標記，資料仍留在試算表的「已移除」欄。
 * Email 只存在試算表裡，不會出現在網站上。
 */
const SHEET_NAME = '留言';
const HEAD = ['id', '時間', '稱呼', '類型', '留言', 'Email', '已移除'];

function getSS_() {
  const p = PropertiesService.getScriptProperties();
  const id = p.getProperty('SHEET_ID');
  if (id) { try { return SpreadsheetApp.openById(id); } catch (e) {} }
  const ss = SpreadsheetApp.create('拾光留言板');
  p.setProperty('SHEET_ID', ss.getId());
  return ss;
}
function sheet_() {
  const ss = getSS_();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) { sh = ss.insertSheet(SHEET_NAME); sh.appendRow(HEAD); sh.setFrozenRows(1); }
  return sh;
}
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
// 避免留言被試算表當成公式
function safe_(v, n) {
  v = String(v == null ? '' : v).trim().slice(0, n);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

// 讀取：回傳未移除的留言（不含 Email），新的在前
function doGet() {
  const rows = sheet_().getDataRange().getValues().slice(1);
  const items = rows
    .filter(r => r[0] && !r[6])
    .map(r => ({ id: String(r[0]), at: Number(r[1]) || new Date(r[1]).getTime(), name: String(r[2]), type: String(r[3]), text: String(r[4]) }))
    .sort((a, b) => b.at - a.at)
    .slice(0, 300);
  return json_({ ok: true, items });
}

// 寫入：新增留言，或 action:'delete' 移除（需管理密碼）
function doPost(e) {
  try {
    const d = JSON.parse((e.postData && e.postData.contents) || '{}');
    const sh = sheet_();
    if (d.action === 'delete') {
      const key = PropertiesService.getScriptProperties().getProperty('ADMIN_KEY');
      if (!key || d.key !== key) return json_({ ok: false, error: 'forbidden' });
      const n = sh.getLastRow() - 1;
      if (n < 1) return json_({ ok: false, error: 'not_found' });
      const ids = sh.getRange(2, 1, n, 1).getValues();
      for (let i = 0; i < ids.length; i++) {
        if (String(ids[i][0]) === String(d.id)) { sh.getRange(i + 2, 7).setValue(true); return json_({ ok: true }); }
      }
      return json_({ ok: false, error: 'not_found' });
    }
    const name = safe_(d.name, 40), text = safe_(d.text, 600), type = safe_(d.type || '其他', 20), email = safe_(d.email, 120);
    if (!name || !text) return json_({ ok: false, error: 'empty' });
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6), at = Date.now();
      sh.appendRow([id, at, name, type, text, email, '']);
      return json_({ ok: true, id, at });
    } finally { lock.releaseLock(); }
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}
