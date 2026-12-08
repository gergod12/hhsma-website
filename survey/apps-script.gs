/**
 * 全人健康自主管理推廣協會 線上問卷 後端（doPost）
 * 加在「協會線上簽到」Apps Script 專案裡，另開一個檔案 survey.gs 貼上；
 * 簽到用 doGet、問卷用 doPost，互不影響。貼完後：部署 → 管理部署作業 → 編輯 → 新版本 → 部署。
 * 回覆寫進獨立的試算表「協會線上問卷回覆」（第一次有人送出時自動建立，ID 存在指令碼屬性）。
 */
var SURVEY_TZ = "Asia/Taipei";
var SURVEY_SS_PROP = "SURVEY_SPREADSHEET_ID";
var SURVEY_SS_NAME = "協會線上問卷回覆";
var SURVEY_DEFS = {
  "50plus-2026": {
    sheet: "50+生活調查",
    fields: ["age", "gender", "focus", "body", "relation", "mind", "first", "tried", "result", "why", "wish"],
    header: ["年齡", "性別", "生活重心", "身體", "家人朋友角色", "心裡", "最想先處理", "試過什麼", "結果", "沒持續原因", "最希望不一樣"],
    required: ["age", "focus", "first"]
  }
};

function doPost(e) {
  var out;
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    out = surveySubmit_(body);
  } catch (err) {
    out = { ok: false, error: String(err && err.message || err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function surveySubmit_(body) {
  var def = SURVEY_DEFS[String(body.survey || "")];
  if (!def) return { ok: false, error: "問卷不存在" };
  if (body.website) return { ok: true };            // 蜜罐欄位：機器人填了就假裝成功
  var a = body.answers || {};
  var row = [new Date(), surveyClean_(body.src, 40)];
  for (var i = 0; i < def.fields.length; i++) {
    var v = a[def.fields[i]];
    if (Object.prototype.toString.call(v) === "[object Array]") v = v.join("、");
    row.push(surveyClean_(v, 600));
  }
  for (var j = 0; j < def.required.length; j++) {
    if (!row[2 + def.fields.indexOf(def.required[j])]) return { ok: false, error: "有必填題沒有作答" };
  }
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    surveySheet_(def).appendRow(row);
  } finally {
    lock.releaseLock();
  }
  return { ok: true };
}

// 去頭尾空白、限長；開頭是 = + - @ 的字串前面加單引號，避免被試算表當成公式
function surveyClean_(v, max) {
  var s = String(v == null ? "" : v).replace(/[\u0000-\u001f]+/g, " ").trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function surveySheet_(def) {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty(SURVEY_SS_PROP);
  var ss;
  if (id) {
    ss = SpreadsheetApp.openById(id);
  } else {
    ss = SpreadsheetApp.create(SURVEY_SS_NAME);
    ss.setSpreadsheetTimeZone(SURVEY_TZ);
    props.setProperty(SURVEY_SS_PROP, ss.getId());
  }
  var sh = ss.getSheetByName(def.sheet);
  if (!sh) {
    sh = ss.insertSheet(def.sheet);
    var header = ["送出時間", "來源"].concat(def.header);
    sh.appendRow(header);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, header.length).setFontWeight("bold");
    sh.getRange(1, 2, sh.getMaxRows(), header.length - 1).setNumberFormat("@");
    var blank = ss.getSheetByName("工作表1") || ss.getSheetByName("Sheet1");
    if (blank && ss.getSheets().length > 1) ss.deleteSheet(blank);
  }
  return sh;
}
