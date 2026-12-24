// 固定網址（例如 /floatcalc/privacy/）轉到使用者的語言：手動選過的優先，否則看瀏覽器語言。
(() => {
  const { path, langs: json } = document.currentScript.dataset;
  const langs = JSON.parse(json);
  let dir = null;
  try { dir = localStorage.getItem('lang'); } catch {}
  if (!langs.some((l) => l.dir === dir)) {
    dir = langs[0].dir;
    const wanted = (navigator.languages?.length ? navigator.languages : [navigator.language || '']).map((w) => w.toLowerCase());
    outer: for (const w of wanted) {
      for (const l of langs) {
        if (l.match.some((m) => w === m || w.startsWith(m + '-'))) { dir = l.dir; break outer; }
      }
    }
  }
  location.replace(`/${dir}/${path}${location.search}${location.hash}`);
})();
