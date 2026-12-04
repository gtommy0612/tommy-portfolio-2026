// 作品資料：services 網站所有作品卡都從這裡產生（作品牆、服務總覽 #work、B 頁 #work），
// 卡片 HTML 由 assets/js/work-cards.js 統一輸出，所以三個地方長得一樣。
//
// 新增一件作品：
//   1. 在下面陣列加一筆（作品牆依陣列順序顯示，新的放最前面）。
//   2. 複製 services/work/_template.html 成 services/work/<slug>.html 並填內容。
//   3. 圖片放 assets/work/<slug>/，來源記到 assets/home/SOURCES.md。
//   4. 要出現在服務總覽或 B 頁，把 slug 加進該頁 data-works。
//
// 卡片順序：圖 → 產業 · 年份 → 客戶｜標題 → 類型 tag → 一句說明 → 看作品（每張卡都一樣，不加別的區塊）
//
// 欄位（路徑都相對於網站根目錄，不要自己加 ?from=，卡片會依所在頁面補上）：
//   slug      英文小寫、連字號，對應內頁檔名與圖片資料夾
//   industry  產業（作品牆的篩選選項）：政府、醫療、教育、製造⋯
//   client    客戶或產品，用讀者看得懂的說法（卡片標題會寫成 client｜title）
//   year      年份字串，例如 '2024–2025'
//   title     專案價值：做了什麼／解決什麼，不寫客戶名（卡片會自動加在前面）
//   tags      類型，只能用 WORK_TAGS 裡的詞，1–2 個，主要類型放第一個
//   summary   一句話：做了什麼＋擔任的角色（只寫履歷可證實的內容）。成果數字可用 <strong class="proof">，其他不放標記
//   media     { screen, phone? } 卡片會自動套上筆電＋手機外框（見 DESIGN.md Work card）。
//             screen = 16:10 桌機截圖（至少 1440 寬，只放 after 畫面）；phone = 9:19.5 手機截圖，沒有就省略（只顯示筆電）
//             外框照圖片比例顯示、不裁切，所以圖要先裁成剛好的比例：navbar 完整，邊緣不能有半個元素或多一條線
//             外框照圖片比例顯示、不裁切，所以圖要先裁成剛好的比例：navbar 完整，邊緣不能有半個元素或多一條線
//   href      內頁
//   lang      'en' = 內頁是英文，按鈕會寫「看作品（英文）」
//   concept   true = 概念／重製作品，卡片加「2026 視覺重製」tag，必須用虛構公司名

// 類型 tag 的固定詞表（作品牆「類型」篩選照這個順序）。新增詞要同時更新 DESIGN.md。
// 每件都有的能力（例如 RWD）不當 tag，tag 只放能區分作品的類型；RWD 由官網卡的手機截圖呈現。
//   官網        形象或資訊型網站
//   系統改版    既有產品／系統的流程與介面改版
//   產品原型    可以實際點過一遍的原型（提案、驗證用）
//   無障礙      通過或依循 WCAG
window.WORK_TAGS = ['官網', '系統改版', '產品原型', '無障礙'];

window.WORKS_ZH = [
  {
    slug: 'ace-dental',
    industry: '醫療',
    client: '才緻牙科中心（香港）',
    year: '2024',
    title: '服務、門診時間與分店，一眼找到',
    tags: ['官網'],
    summary: '兩家分店的中文官網，手機上隨時用 WhatsApp 預約。負責 UI/UX 設計。',
    media: { screen: 'assets/work/ace-dental/card.jpg', phone: 'assets/work/ace-dental/card-phone.jpg' },
    href: 'services/work/ace-dental.html'
  },
  {
    slug: 'cuhk-innoport',
    industry: '教育',
    client: '香港中文大學 InnoPort',
    year: '2024',
    title: '活動、場地與創業資源，從首頁找得到',
    tags: ['官網'],
    summary: '中大創新創業基地的英文官網，四條路分給學生、創業團隊與合作單位。負責 UI/UX 設計。',
    media: { screen: 'assets/work/cuhk-innoport/cover.jpg', phone: 'assets/work/cuhk-innoport/mobile.jpg' },
    href: 'services/work/cuhk-innoport.html'
  },
  {
    slug: 'bford-school',
    industry: '教育',
    client: '福德學校（香港小學）',
    year: '2024',
    title: '通告、入學資訊與 eClass，一進首頁就有',
    tags: ['官網'],
    summary: '天主教小學的中文官網，家長看通告、學生登入 eClass 放在同一屏。負責 UI/UX 設計。',
    media: { screen: 'assets/work/bford-school/cover.jpg', phone: 'assets/work/bford-school/card-phone.jpg' },
    href: 'services/work/bford-school.html'
  },
  {
    slug: 'us-state-gov-ai-bid-prototype',
    industry: '政府',
    client: '美國州政府標案',
    year: '2026',
    title: '48 小時把機關文件做成可點擊原型',
    tags: ['產品原型'],
    summary: '交一份四種角色都能點的 HTML 原型，拿下 <strong class="proof">US$1.6M+</strong> 標案，<strong class="proof">11 週</strong>上線。擔任產品設計師暨 PM。',
    media: { mockup: 'assets/us-state-gov-ai-bid-prototype/hero.png', wide: true, screen: 'assets/us-state-gov-ai-bid-prototype/card-desktop.jpg' },
    href: 'services/work/us-state-gov-ai-bid-prototype.html'
  },
  {
    slug: 'us-state-gov-public-records-redesign',
    industry: '政府',
    client: '美國州政府紀錄查詢網站',
    year: '2024–2025',
    title: '付費查詢從 6 頁縮到 3 頁',
    tags: ['系統改版', '無障礙'],
    summary: '確認和付款併成一頁，整站通過 <strong class="proof">WCAG 2.2 AA</strong> 驗收。擔任產品設計師暨 PM。',
    media: { mockup: 'assets/us-state-gov-public-records-redesign/card-mockup.webp', screen: 'assets/us-state-gov-public-records-redesign/card-desktop.jpg', phone: 'assets/us-state-gov-public-records-redesign/card-phone.jpg' },
    href: 'services/work/us-state-gov-public-records-redesign.html'
  }
];
