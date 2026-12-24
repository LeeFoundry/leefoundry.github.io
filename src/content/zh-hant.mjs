export default {
  ui: {
    skip: '跳到主要內容', language: '語言', home: '首頁', privacy: '隱私權政策', support: '支援',
    sitePrivacy: '網站隱私說明', appStore: '在 App Store 下載', updated: '生效日期',
    undated: '草稿，尚未生效', contents: '本頁內容',
    draft: '這是預覽草稿，內容尚未確認。',
    demo: '互動示意，不是 App 的實際畫面',
    about: '介紹',
  },
  home: {
    title: 'LeeFoundry：製作 iPhone 工具的工作室',
    description: 'LeeFoundry 是製作 iPhone 工具的工作室。每個工具專注做好一件事，不用帳號，沒有廣告和追蹤。',
    statement: '我們製作 iPhone 工具，每個工具專注做好一件事。',
    why: '對一張帳單、核對幾個數字，這類小事常常要在幾個 App 之間來回切換。我們想省下這些步驟，讓你在同一個畫面完成。',
    beliefsTitle: '我們的原則',
    beliefs: [
      ['不用帳號', '開啟即可使用。我們沒有伺服器，App 也不會將你的照片或內容傳送給我們。'],
      ['沒有廣告和追蹤', 'App 裡沒有廣告，也沒有分析或追蹤工具。'],
      ['一次買斷', '基本功能免費。Pro 為一次性購買，無須訂閱。'],
    ],
    worksTitle: '作品',
  },
  policyCommon: [
    ['兒童', ['App 不會刻意收集兒童的個人資料。如果你認為兒童曾寫信提供個人資料，請告訴我們，我們會刪除。']],
    ['政策更新', ['政策有變動時，我們會更新這個頁面和生效日期。']],
  ],
  policyContact: ['聯絡我們', '對這份政策有疑問，請寄信到'],
  appleLink: ['Apple 隱私權政策', 'https://www.apple.com/tw/legal/privacy/'],
  support: {
    lead: '請先參閱常見問題。若仍需協助，歡迎來信。',
    faqTitle: '常見問題', contactTitle: '聯絡支援',
    contact: '請說明問題狀況、機型和 iOS 版本。附上截圖前，請先遮蓋卡號等個人資料。',
    subject: (name) => `${name} 支援`,
  },
  site: {
    title: '網站隱私說明',
    lead: '這個網站沒有廣告、分析工具或表單，也不使用 Cookie。',
    sections: [
      ['語言設定', ['手動切換語言時，網站會把你的選擇存在這個瀏覽器裡，方便下次使用。清除瀏覽器的網站資料就會刪除。']],
      ['網站代管', ['網站由 GitHub Pages 代管。GitHub 會基於安全理由記錄訪客的 IP 位址，處理方式請見 GitHub 的隱私權聲明。我們不會取得這些紀錄。']],
    ],
    link: ['GitHub 隱私權聲明', 'https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement'],
  },
};
