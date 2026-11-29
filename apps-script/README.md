# 留言存成 Word 檔到 Google 雲端硬碟

在 GitHub Pages 上，訪客**沒有填 Email** 送出留言時，網站會把留言送到這支 Google Apps Script，
由它在你的雲端硬碟資料夾建立一個 Word 檔（`.docx`），檔名像 `拾光留言_20261130-015200_帥哥餅乾.docx`。
有填 Email 的留言，仍會開啟郵件程式寄給 aaaaaaa070605@gmail.com。

## 部署（只要做一次，約 5 分鐘）

1. 用擁有資料夾的 Google 帳號打開 <https://script.google.com>，按「新專案」。
2. 把 `Code.gs` 的內容整個貼上，取代原本的程式碼，按儲存。
3. 上方函式選單選 `testSave`，按「執行」→ 依指示授權（會看到「Google 尚未驗證這個應用程式」，按「進階」→「前往（不安全）」，這是你自己的程式）。
   完成後到資料夾看看有沒有出現一個「測試」Word 檔。
4. 右上角「部署」→「新增部署作業」→ 類型選「網頁應用程式」：
   - 執行身分：**我**
   - 誰可以存取：**所有人**
   按「部署」，複製「網頁應用程式網址」（`https://script.google.com/macros/s/…/exec`）。
5. 把網址貼到 `message.html` 裡的 `const DRIVE_URL='';` 引號中間，存檔並推送到 GitHub。

之後修改程式要重新部署時，用「管理部署作業」→ 編輯 → 版本選「新版本」，網址就不會變。

## 注意
- 這個網址任何人都能送資料進來，程式已限制每則最多 600 字。若遇到垃圾留言，可以到「管理部署作業」暫時封存。
- Word 檔存在資料夾 ID `1mfAy2C0QQyYT2EJsGt4UDQ2Ctbs_RAEk`，要換資料夾就改 `Code.gs` 最上面的 `FOLDER_ID`。
