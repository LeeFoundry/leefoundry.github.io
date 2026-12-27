# LeeFoundry 網站

LeeFoundry 的公開網站：首頁、各 App 介紹、隱私權政策和支援。純靜態網頁，沒有第三方套件、分析工具或 Cookie。

## 修改和預覽

需要 Node 20 以上。

```bash
npm run check
```

```bash
npm run preview
```

預覽網址是 http://127.0.0.1:4173 。`src/` 是原始內容，`docs/` 是產生的網站，請不要直接改 `docs/`。

| 要改什麼 | 檔案 |
| :--- | :--- |
| 首頁和共用文字 | `src/content/<語言>.mjs` |
| 單一 App 的介紹、政策、支援、信箱、App Store 連結 | `src/apps/<id>.mjs` |
| App 順序、草稿開關 | `src/config.mjs` |
| 版面 | `build.mjs`、`src/static/assets/site.css` |

**加一個 App**：複製 `src/apps/floatcalc.mjs` 改內容，把圖示 `icon-<id>.png` 和畫面截圖放進 `src/static/assets/img/`，再加到 `src/config.mjs` 的 `apps`。首頁作品區、次頁、政策、支援和固定網址會自動產生。App 專用的配色（`site.css` 的 `[data-theme]`）和互動示意（`build.mjs` 的 `demos`）可以不做。

**加一種語言**：複製 `src/content/en.mjs` 翻譯，在 `src/apps/<id>.mjs` 加上該語言的內容（沒有加的 App 不會出現在該語言），再到 `src/config.mjs` 的 `locales` 加一行。簡體中文要排在繁體中文前面，並用 `match: ['zh-hans', 'zh-cn', 'zh-sg']`。

## 固定網址

這些網址會放進 App 和 App Store，不可以改名。它們會依使用者的語言轉到對應頁面。

- `/floatsight/privacy/`、`/floatsight/support/`
- `/floatcalc/privacy/`、`/floatcalc/support/`
- `/cleansnap/privacy/`、`/cleansnap/support/`

直接指定語言時，在前面加 `/zh-hant`、`/en` 或 `/ja`（日文目前有浮映和浮點）。

## 語言怎麼決定

沒有語言的網址會先用使用者手動選過的語言，沒有才看瀏覽器語言，都不符合就用英文。已經帶語言的網址不會自動跳轉。

## 發布

1. 確認政策內容，在 `src/config.mjs` 把 `draft` 改成 `false`，並在各 App 的檔案填好 `policyDate`。
2. 執行 `npm run check`，提交 `src/` 和 `docs/`。
3. GitHub Pages 設定為從 `main` 分支的 `/docs` 發布。

App 的資料處理方式改變時（例如新增權限、連網或備份方式），要同時更新隱私權政策。

手寫字標「浮點」和「浮映」以辰宇落雁體（SIL Open Font License 1.1）的字形製作。
