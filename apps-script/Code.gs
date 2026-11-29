/**
 * 拾光留言 → Word 檔（.docx）存到 Google 雲端硬碟
 * 網站 message.html 在「沒有填 Email」時，會把留言 POST 到這支程式。
 * 部署步驟見同資料夾的 README.md。
 */
const FOLDER_ID = '1mfAy2C0QQyYT2EJsGt4UDQ2Ctbs_RAEk';
const TZ = 'Asia/Taipei';

function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const name = clean(d.name, 40) || '匿名';
    const type = clean(d.type, 20) || '其他';
    const text = clean(d.text, 600);
    if (!text) return out({ ok: false, error: 'empty' });

    const now = new Date();
    const title = '拾光留言_' + Utilities.formatDate(now, TZ, 'yyyyMMdd-HHmmss') + '_' + name.replace(/[\\/:*?"<>|]/g, '');

    // 1. 先建立暫存的 Google 文件
    const doc = DocumentApp.create(title);
    const body = doc.getBody();
    body.clear();
    body.appendParagraph('拾光留言').setHeading(DocumentApp.ParagraphHeading.HEADING1);
    body.appendParagraph('稱呼：' + name);
    body.appendParagraph('類型：' + type);
    body.appendParagraph('時間：' + Utilities.formatDate(now, TZ, 'yyyy/MM/dd HH:mm'));
    body.appendParagraph('');
    text.split('\n').forEach(function (line) { body.appendParagraph(line); });
    doc.saveAndClose();

    // 2. 匯出成 .docx，存進指定資料夾
    const blob = UrlFetchApp.fetch(
      'https://docs.google.com/document/d/' + doc.getId() + '/export?format=docx',
      { headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() } }
    ).getBlob().setName(title + '.docx');
    DriveApp.getFolderById(FOLDER_ID).createFile(blob);

    // 3. 刪掉暫存的 Google 文件（移到垃圾桶）
    DriveApp.getFileById(doc.getId()).setTrashed(true);

    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}

function doGet() {
  return out({ ok: true, msg: '拾光留言服務運作中' });
}

function clean(v, max) {
  return String(v == null ? '' : v).replace(/\r/g, '').trim().slice(0, max);
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/** 第一次部署前可在編輯器裡按「執行」跑這個，用來授權並測試能否寫入資料夾 */
function testSave() {
  const r = doPost({ postData: { contents: JSON.stringify({ name: '測試', type: '建議', text: '這是一則測試留言' }) } });
  Logger.log(r.getContent());
}
