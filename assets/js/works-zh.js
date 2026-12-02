// 作品牆資料（services/work/works.html）。作品牆只讀這個檔。
//
// 新增一件作品：
//   1. 在下面陣列加一筆（新的放最前面，作品牆依陣列順序顯示）。
//   2. 複製 services/work/_template.html 成 services/work/<slug>.html 並填內容。
//   3. 圖片放 assets/work/<slug>/，來源記到 assets/home/SOURCES.md。
//
// 欄位（路徑都相對於網站根目錄，作品牆會自己補上 ../../）：
//   slug      英文小寫、連字號，對應內頁檔名與圖片資料夾
//   title     卡片標題
//   type      類型：官網｜政府標案｜App｜Dashboard（篩選選項由資料自動產生）
//   industry  產業：例如 政府、製造、電商、B2B SaaS
//   year      年份字串，例如 '2024–2025'
//   summary   一句話說明（只寫履歷可證實的內容）
//   cover     封面圖
//   href      內頁。精簡內頁用 'services/work/<slug>.html'；
//             完整 case study 用 '<case-study>.html?from=services-zh'
//   concept   true = 概念／重製作品，卡片會標「2026 視覺重製」，必須用虛構公司名
window.WORKS_ZH = [
  {
    slug: 'ace-dental',
    title: '才緻牙科中心官網：服務、門診時間與分店一眼找到',
    type: '官網',
    industry: '醫療',
    year: '2024',
    summary: '香港兩家分店的牙科診所中文官網，手機上隨時用 WhatsApp 預約。與 Flowtura 合作，負責 UI/UX 設計。',
    cover: 'assets/work/ace-dental/cover.jpg',
    href: 'services/work/ace-dental.html',
    concept: false
  },
  {
    slug: 'cuhk-innoport',
    title: '香港中文大學 InnoPort 官網：活動、場地與創業資源從首頁找得到',
    type: '官網',
    industry: '教育',
    year: '2024',
    summary: '中大創新創業基地的英文官網，四條路分給學生、創業團隊與合作單位。負責 UI/UX 設計。',
    cover: 'assets/work/cuhk-innoport/cover.jpg',
    href: 'services/work/cuhk-innoport.html',
    concept: false
  },
  {
    slug: 'bford-school',
    title: '福德學校官網：通告、入學資訊與 eClass 一進首頁就有',
    type: '官網',
    industry: '教育',
    year: '2024',
    summary: '香港天主教小學的中文官網，家長看通告、學生登入 eClass 放在同一屏。負責 UI/UX 設計。',
    cover: 'assets/work/bford-school/cover.jpg',
    href: 'services/work/bford-school.html',
    concept: false
  },
  {
    slug: 'us-state-gov-ai-bid-prototype',
    title: '48 小時 AI 加速原型，協助拿下 160 萬美元以上的美國州政府標案',
    type: '政府標案',
    industry: '政府',
    year: '2026',
    summary: '用 Claude Code 在 48 小時內做出可點擊的 HTML 原型，概念時間從 5 天縮短到 2 天。',
    cover: 'assets/us-state-gov-ai-bid-prototype/hero.png',
    href: 'us-state-gov-ai-bid-prototype.html?from=services-zh',
    concept: false
  },
  {
    slug: 'us-state-gov-public-records-redesign',
    title: '重建老舊的州政府紀錄入口網站：結帳從 6 頁縮減為 3 頁',
    type: '政府標案',
    industry: '政府',
    year: '2024–2025',
    summary: '通過客戶的 WCAG 2.2 AA 驗收，登入模組前端開發時間縮短 67%。',
    cover: 'assets/us-state-gov-public-records-redesign/cover.png',
    href: 'us-state-gov-public-records-redesign.html?from=services-zh',
    concept: false
  }
];
