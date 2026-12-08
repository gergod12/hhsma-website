# 線上問卷頁 `survey/`

網址：`https://healthselfmanage.org.tw/survey/`（轉發時可加 `?src=管道代號` 記錄來源，例如 `?src=line1`）

做法和線上簽到相同：頁面是靜態檔，送出後由 Apps Script 寫進 Google 試算表。

- 題目：全部在 `config.js`。改題目、改說明文字只動這個檔。
- 後端：`apps-script.gs` 的內容貼在 Apps Script 專案「協會線上簽到」的程式碼最後面（簽到用 doGet、問卷用 doPost）。
  改了之後：Apps Script 編輯器 → 部署 → 管理部署作業 → 編輯 → 版本選「建立新版本」→ 部署。網址不變。
- 回覆：試算表「協會線上問卷回覆」（gergod12 帳號的雲端硬碟），每份問卷一個工作表。
  https://docs.google.com/spreadsheets/d/1vBogKJx9lChlVG4jIBbx71nWM9QVkk0iBUJtpA2sO18/edit
- 改題目的欄位（增刪題、改 id）時，`config.js` 的題目 id 與 `apps-script.gs` 的 `fields`、`header` 要一起改，並重新部署。
- 截止：`config.js` 的 `closesAt` 填時間（例 `"2026-12-28T23:59:59+08:00"`），過了就顯示已截止。
- 新增另一份問卷：目前一個網址一份。要第二份時，複製 `survey/` 成新資料夾、換 `id`，並在 `apps-script.gs` 的 `SURVEY_DEFS` 加一筆。

## 現行問卷

`50plus-2026`「五十歲以後的日子，您最在意什麼？」：2026-12-08 上線，11 題，不記名。
