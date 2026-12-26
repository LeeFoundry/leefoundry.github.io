import floatsight from './apps/floatsight.mjs';
import floatcalc from './apps/floatcalc.mjs';
import cleansnap from './apps/cleansnap.mjs';

// 全站設定。發布前要確認的項目都在這裡。
export default {
  origin: 'https://leefoundry.github.io',
  studio: 'LeeFoundry',

  // true：每頁顯示「草稿」橫幅並要求搜尋引擎不要收錄。正式發布時改成 false。
  draft: false,

  // 第一個是找不到相符語言時的預設。要加語言：新增 src/content/<dir>.mjs，再在這裡加一行。
  // match：瀏覽器語言的開頭，愈前面的項目愈優先。
  locales: [
    { dir: 'en', tag: 'en', name: 'English', match: ['en'] },
    { dir: 'zh-hant', tag: 'zh-Hant', name: '繁體中文', match: ['zh'] },
    // appsOnly：只有 App 的頁面，還沒有首頁和網站隱私說明；這兩處的連結會改用不含語言的固定網址。
    { dir: 'ja', tag: 'ja', name: '日本語', match: ['ja'], appsOnly: true },
  ],

  // 依顯示順序排列。要加 App：新增 src/apps/<id>.mjs 和圖檔，再加到這裡。
  // App 檔案裡沒有某個語言的內容時，該語言就不列出這個 App。
  apps: [floatsight, floatcalc, cleansnap],
};
