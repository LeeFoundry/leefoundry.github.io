// 全站設定。發布前要確認的項目都在這裡。
export default {
  origin: 'https://leefoundry.github.io',
  studio: 'LeeFoundry',

  // true：每頁顯示「草稿」橫幅並要求搜尋引擎不要收錄。正式發布時改成 false。
  draft: false,

  // 政策生效日（YYYY-MM-DD）。草稿階段留空。
  policyDate: '2026-12-24',

  // 第一個是找不到相符語言時的預設。要加語言：新增 src/content/<dir>.mjs，再在這裡加一行。
  // match：瀏覽器語言的開頭，愈前面的項目愈優先。
  locales: [
    { dir: 'en', tag: 'en', name: 'English', match: ['en'] },
    { dir: 'zh-hant', tag: 'zh-Hant', name: '繁體中文', match: ['zh'] },
  ],

  apps: [
    { id: 'floatcalc', name: 'FloatCalc', email: 'leefoundry2026+floatcalc@gmail.com', appStore: '' },
  ],
};
