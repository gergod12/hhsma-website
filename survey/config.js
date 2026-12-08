/* ============================================
   協會線上問卷 設定檔
   題目全部寫在這裡；改題目只改這個檔案。
   scriptUrl 與線上簽到共用同一個 Apps Script 專案（doPost 收問卷）。
   欄位順序（questions 的 id）要和 survey/apps-script.gs 的 FIELDS 一致。
   ============================================ */
window.SURVEY_CONFIG = {
  scriptUrl: "https://script.google.com/macros/s/AKfycbxEQBbPnnEVnwCqVjKDP4DZ6_iNWwAeQV927tgpmJEiddSru34hj_00liLtncaOSTfh/exec",
  id: "50plus-2026",
  title: "五十歲以後的日子，您最在意什麼？",
  intro: [
    "我是全人健康自主管理推廣協會秘書長張晏淋。協會正在編寫《健康自主管理操作手冊》，想先知道五十歲以後的日子裡，每天真正讓您在意的是什麼。",
    "不記名，不用留電話，大約三分鐘。回答只做整體統計，用於手冊編寫與協會的推廣內容，不會個別公開。",
    "身邊有五十歲以上的朋友，也請幫我們轉給他們。"
  ],
  thanks: "謝謝您。我們會把大家的回答整理成一份簡單的結果，放在協會官網。",
  closesAt: "",   // 例："2026-12-28T23:59:59+08:00"；留空＝不關閉
  questions: [
    { id: "age", type: "single", required: true, title: "您的年齡",
      options: ["49 以下", "50–54", "55–59", "60–64", "65–69", "70 以上"] },
    { id: "gender", type: "single", title: "您的性別",
      options: ["女", "男", "不方便說"] },
    { id: "focus", type: "single", required: true, other: true, title: "您現在的生活重心",
      options: ["全職工作", "兼職或半退休", "已退休", "照顧家人為主"] },
    { id: "body", type: "multi", max: 3, other: true, none: "都沒有",
      title: "身體這一面，最近一個月常遇到哪些事？",
      options: ["睡滿了還是累", "半夜醒來就很難再睡", "肩頸、腰或膝蓋常痠緊", "下午就沒電", "吃完容易脹", "小毛病好得比以前慢", "體力不如兩三年前"] },
    { id: "relation", type: "multi", max: 3, other: true, none: "都沒有",
      title: "家人、朋友和角色這一面，最近常遇到哪些事？",
      options: ["家裡的事多半落在我身上", "掛心父母", "掛心孩子", "和另一半能聊的變少了", "朋友越來越少見面", "退休了或快退休，還在找自己的位置", "沒有屬於自己的時間"] },
    { id: "mind", type: "multi", max: 3, other: true, none: "都沒有",
      title: "心裡這一面，最近常想到哪些事？",
      options: ["晚上躺下來，還在想事情", "在想接下來的日子要怎麼安排", "希望以後凡事都能自己來", "希望腦袋一直清楚好用", "希望每天過得更有滋味", "想學新東西，還沒找到從哪裡開始", "想少看一點手機"] },
    { id: "first", type: "text", required: true, title: "上面這些裡，您最想先處理的是哪一件？",
      placeholder: "請用自己的話寫" },
    { id: "tried", type: "multi", other: true, title: "為了這件事，您試過什麼？",
      help: "可複選。",
      options: ["看醫生", "保健食品", "運動", "按摩、推拿", "出門旅行", "上課或聽講座", "靜坐、宗教活動", "還沒特別做什麼"] },
    { id: "result", type: "single", title: "試了之後，結果是？",
      options: ["有用，現在還在做", "當下有用，但沒持續", "沒什麼感覺", "還沒試過"] },
    { id: "why", type: "multi", other: true, title: "沒能持續的話，主要是什麼原因？",
      help: "可複選。",
      options: ["沒時間", "沒有人一起", "不確定有沒有效", "花費太高", "太累", "常常忘記", "不適用"] },
    { id: "wish", type: "text", title: "用一句話說：現在的生活裡，您最希望哪一件事可以不一樣？",
      placeholder: "請用自己的話寫" }
  ]
};
