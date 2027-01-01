// 把 src/ 產生成 docs/（GitHub Pages 直接發布這個資料夾）。只用 Node 內建功能。
import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import config from './src/config.mjs';
import { keepPhrases } from './src/breaks.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'docs');
const content = Object.fromEntries(await Promise.all(
  config.locales.map(async (l) => [l.dir, (await import(`./src/content/${l.dir}.mjs`)).default]),
));

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const mail = (app, subject) =>
  `mailto:${app.email.replace('+', '%2B')}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self'; style-src 'self'; script-src 'self'; base-uri 'none'; form-action 'none'">`;
for (const a of config.apps) {
  if (!config.draft && !/^\d{4}-\d{2}-\d{2}$/.test(a.policyDate)) throw new Error(`正式版要先填好 ${a.id} 的 policyDate`);
}
const robots = config.draft ? '<meta name="robots" content="noindex">' : '';

// 某個語言有哪些 App；某一頁有哪些語言。
const appsIn = (l) => config.apps.filter((a) => a[l.dir]);
const localesFor = (path) => {
  const app = config.apps.find((a) => path.startsWith(`${a.id}/`));
  return config.locales.filter((l) => !app || app[l.dir]);
};

// ---- 共用外框 ----
function page({ locale, path, title, description, theme = 'studio', app, body }) {
  const t = content[locale.dir];
  const url = (dir, p = path) => `/${dir}/${p}`;
  const link = (p, label) => `<a href="${url(locale.dir, p)}"${p === path ? ' aria-current="page"' : ''}>${esc(label)}</a>`;
  const html = `<!doctype html>
<html lang="${locale.tag}" data-theme="${theme}">
<head>
<meta charset="utf-8">
${csp}
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="dark light">
${robots}
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${config.origin}${url(locale.dir)}">
${localesFor(path).map((l) => `<link rel="alternate" hreflang="${l.tag}" href="${config.origin}${url(l.dir)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${config.origin}/${path}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${config.origin}${url(locale.dir)}">
<meta property="og:type" content="website">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/site.css">
<script src="/assets/site.js" defer></script>
</head>
<body>
<a class="skip" href="#main">${esc(t.ui.skip)}</a>
${config.draft ? `<p class="draft">${esc(t.ui.draft)}</p>` : ''}
<header class="top wrap">
${path ? `<a class="wordmark" href="/${locale.dir}/">${config.studio}</a>` : ''}
<nav><a href="/${locale.dir}/#works">${esc(t.home.worksTitle)}</a></nav>
<details class="lang">
<summary><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.5"/><path d="M2.5 10h15M10 2.5c2.4 2.3 3.3 4.8 3.3 7.5s-.9 5.2-3.3 7.5C7.6 15.2 6.7 12.7 6.7 10S7.6 4.8 10 2.5"/></svg><span class="vh">${esc(t.ui.language)}: </span>${esc(locale.name)}</summary>
<ul>${localesFor(path).map((l) => `<li><a href="${url(l.dir)}" lang="${l.tag}" hreflang="${l.tag}" data-lang="${l.dir}"${l === locale ? ' aria-current="true"' : ''}>${esc(l.name)}</a></li>`).join('')}</ul>
</details>
</header>
<main id="main" tabindex="-1">
${body}
</main>
<footer class="wrap">
<div>${app ? `<section><h2>${esc(app[locale.dir].page.name)}</h2><ul><li>${link(`${app.id}/`, t.ui.about)}</li><li>${link(`${app.id}/privacy/`, t.ui.privacy)}</li><li>${link(`${app.id}/support/`, t.ui.support)}</li></ul></section>` : ''}
<section><h2>${config.studio}</h2><ul><li>${link('', t.ui.home)}</li><li><a href="/${locale.dir}/#works">${esc(t.home.worksTitle)}</a></li><li>${link('website-privacy/', t.ui.sitePrivacy)}</li></ul></section></div>
</footer>
</body>
</html>
`;
  if (!app?.keepPhrases) return html;
  const at = html.indexOf('<main');
  return html.slice(0, at) + keepPhrases(html.slice(at), locale.dir);
}

const logo = (app, locale) => app.logoIn?.includes(locale.dir)
  ? `<h1 class="logo"><img src="/assets/img/logo-${app.id}.svg" alt="${esc(app[locale.dir].page.name)}"><span>${app.name}</span></h1>`
  : `<h1 class="logo"><span class="latin">${esc(app[locale.dir].page.name)}</span></h1>`;
const icon = (app) => `/assets/img/icon-${app.id}.png`;
const status = (app, t) => app.appStore
  ? `<a class="store" href="${esc(app.appStore)}">${esc(t.ui.appStore)}</a>`
  : '';

// ---- 首頁 ----
function home(locale) {
  const t = content[locale.dir];
  const body = `<section class="hero wrap">
<h1 aria-label="${config.studio}"><picture aria-hidden="true"><source srcset="/assets/img/wordmark-l-light.svg" media="(prefers-color-scheme: light)"><img src="/assets/img/wordmark-l-dark.svg" alt="" width="57" height="74"></picture><span aria-hidden="true">${config.studio.slice(1)}</span></h1>
<div class="intro"><p class="statement">${esc(t.home.statement)}</p><p class="why">${esc(t.home.why)}</p></div>
</section>
<section class="wrap split beliefs"><h2>${esc(t.home.beliefsTitle)}</h2><dl>${t.home.beliefs.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl></section>
<section class="wrap split works" id="works"><h2>${esc(t.home.worksTitle)}</h2><ul>${appsIn(locale).map((a) => { const x = a[locale.dir].page; return `<li><a href="/${locale.dir}/${a.id}/"><img src="${icon(a)}" alt="" width="256" height="256"><span><b>${esc(x.name)}${x.name === a.name ? '' : ` <small>${a.name}</small>`}</b><span>${esc(x.tagline)}</span></span></a></li>`; }).join('')}</ul></section>`;
  return { path: '', title: t.home.title, description: t.home.description, body };
}

// ---- App 頁 ----
const demos = {
  floatsight: (x, t) => `<figure class="demo demo-sight">
<div class="stage" role="img" aria-label="${esc(x.demoLabel)}">
<div class="list"><b>${esc(x.demoTitle)}</b>${x.demoItems.map((i) => `<span>${esc(i)}</span>`).join('')}<span class="typing"></span></div>
<div class="card" data-drag><b>${esc(x.cardTitle)}</b>${x.cardRows.map(([a, b]) => `<span><i>${esc(a)}</i><i>${esc(b)}</i></span>`).join('')}</div>
</div>
<figcaption><b class="js-only">${esc(x.demoHint)}</b>${esc(t.ui.demo)}</figcaption></figure>`,
  floatcalc: (x, t) => `<figure class="demo demo-calc">
<div class="stage" role="group" aria-label="${esc(x.demoLabel)}">
<div class="receipt"><b>${esc(x.demoTitle)}</b>${x.demoItems.map(([n, v], i) => `<button type="button" data-amount="${v}" aria-pressed="${i < 2}"><span>${esc(n)}</span><span class="amount">${v}</span><span class="badge" aria-hidden="true">${i < 2 ? i + 1 : ''}</span></button>`).join('')}</div>
<p class="total"><span>${esc(x.demoTotal)}</span><small aria-hidden="true">${x.demoItems.slice(0, 2).map((i) => i[1]).join(' + ')}</small><output aria-live="polite">${x.demoItems[0][1] + x.demoItems[1][1]}</output></p>
</div>
<figcaption><b class="js-only">${esc(x.demoHint)}</b>${esc(t.ui.demo)}</figcaption></figure>`,
};
function appPage(locale, app) {
  const t = content[locale.dir], x = app[locale.dir].page, base = `/${locale.dir}/${app.id}/`;
  const body = `<section class="wrap app-hero">
<div><img class="app-icon" src="${icon(app)}" alt="" width="256" height="256">
${logo(app, locale)}
<p class="tagline">${esc(x.tagline)}</p>
<p>${esc(x.summary)}</p>
<p class="row">${status(app, t)}<span class="requires">${esc(x.requires)}</span></p></div>
${demos[app.id]?.(x, t) ?? ''}
</section>
${x.assurance ? `<section class="wrap assurance"><div><h2>${x.assurance.title.split('\n').map((l) => `<span class="line">${l.split('|').map((w) => `<span>${esc(w.trim())}</span>${w.endsWith(' ') ? ' ' : '<wbr>'}`).join('')}</span>`).join('')}</h2><p>${esc(x.assurance.lead)}</p><a href="${base}privacy/">${esc(x.assurance.link)}</a></div><ul>${x.assurance.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></section>` : ''}
<div class="wrap detail${x.shots.length ? '' : ' text-only'}">
<div class="features">${x.sections.map(([h, p]) => `<section><h2>${esc(h)}</h2><p>${esc(p)}</p></section>`).join('')}
<section class="plan"><h2>${esc(x.planTitle)}</h2>${x.plan.map((p) => `<p>${esc(p)}</p>`).join('')}</section></div>
${x.shots.length ? `<div class="shots">${x.shots.map(([f, alt]) => `<img src="/assets/img/${f}.webp" alt="${esc(alt)}" width="598" height="1300" loading="lazy">`).join('')}</div>` : ''}
</div>
<p class="wrap links"><a href="${base}support/">${esc(t.ui.support)}</a><a href="${base}privacy/">${esc(t.ui.privacy)}</a></p>`;
  return { path: `${app.id}/`, title: x.title, description: x.summary, theme: app.id, app, body };
}

// ---- 文件頁 ----
const para = (p) => Array.isArray(p) ? `<ul>${p.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : `<p>${esc(p)}</p>`;
const crumb = (locale, app, t) => `<p class="crumb"><a href="/${locale.dir}/${app.id}/"><img src="${icon(app)}" alt="" width="256" height="256">${esc(app[locale.dir].page.name)}</a></p>`;

// 營運者說明：第二句說明「我們」指誰，只放在政策頁。
const operator = (locale, app, withWe) => {
  const o = app[locale.dir].operator;
  return o ? `<p>${esc(withWe ? o.join(locale.dir === 'en' ? ' ' : '') : o[0])}</p>` : '';
};
function privacy(locale, app) {
  const t = content[locale.dir], d = app[locale.dir].privacy;
  const sections = [...d.sections, ...t.policyCommon];
  const body = `<article class="wrap doc">${crumb(locale, app, t)}
<h1>${esc(d.title)}</h1>
<p class="meta">${app.policyDate ? `${esc(t.ui.updated)}: <time datetime="${app.policyDate}">${app.policyDate}</time>` : esc(t.ui.undated)}</p>
<p class="lead">${esc(d.lead)}</p>
${sections.map(([h, ps], i) => `<section><h2>${esc(h)}</h2>${ps.map(para).join('')}${i === 3 ? `<p><a href="${t.appleLink[1]}">${esc(t.appleLink[0])}</a></p>` : ''}</section>`).join('\n')}
<section><h2>${esc(t.policyContact[0])}</h2>${d.operator ? `<p>${esc(d.operator)}</p>` : ''}<p>${esc(t.policyContact[1])} <a href="${mail(app)}">${app.email}</a></p>${operator(locale, app, true)}</section>
</article>`;
  return { path: `${app.id}/privacy/`, title: d.title, description: d.lead, theme: app.id, app, body };
}
function support(locale, app) {
  const t = content[locale.dir], d = app[locale.dir].support;
  const body = `<article class="wrap doc">${crumb(locale, app, t)}
<h1>${esc(d.title)}</h1>
<p class="lead">${esc(t.support.lead)}</p>
<section><h2>${esc(t.support.faqTitle)}</h2><div class="faq">${d.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a).replace('reportaproblem.apple.com', '<a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>')}</p></details>`).join('')}</div></section>
<section><h2>${esc(t.support.contactTitle)}</h2><p>${esc(t.support.contact)}</p><p><a class="email" href="${mail(app, t.support.subject(app[locale.dir].page.name))}">${app.email}</a></p>${operator(locale, app)}</section>
</article>`;
  return { path: `${app.id}/support/`, title: d.title, description: t.support.lead, theme: app.id, app, body };
}
function sitePrivacy(locale) {
  const t = content[locale.dir], d = t.site;
  const body = `<article class="wrap doc"><h1>${esc(d.title)}</h1><p class="lead">${esc(d.lead)}</p>
${d.sections.map(([h, ps]) => `<section><h2>${esc(h)}</h2>${ps.map(para).join('')}</section>`).join('\n')}
<p><a href="${d.link[1]}">${esc(d.link[0])}</a></p></article>`;
  return { path: 'website-privacy/', title: `${d.title} | ${config.studio}`, description: d.lead, body };
}

// ---- 不含語言的固定網址：依使用者語言轉址 ----
function router(path, title) {
  const langs = localesFor(path).map((l) => ({ dir: l.dir, match: l.match }));
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
${csp}
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark light">
${robots}
<title>${esc(title)}</title>
${localesFor(path).map((l) => `<link rel="alternate" hreflang="${l.tag}" href="${config.origin}/${l.dir}/${path}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${config.origin}/${path}">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/site.css">
<script src="/assets/route.js" data-path="${path}" data-langs="${esc(JSON.stringify(langs))}"></script>
</head>
<body><main class="wrap choose"><h1>${esc(title)}</h1><ul>${localesFor(path).map((l) => `<li><a href="/${l.dir}/${path}" lang="${l.tag}">${esc(l.name)}</a></li>`).join('')}</ul></main></body>
</html>
`;
}

// ---- 輸出 ----
async function write(path, html) {
  const file = join(out, path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html.replace(/\n{2,}/g, '\n'));
}
await rm(out, { recursive: true, force: true });
await cp(join(root, 'src/static'), out, { recursive: true });
await write('.nojekyll', '');

const paths = new Map();
for (const locale of config.locales) {
  const pages = [home(locale), sitePrivacy(locale),
    ...appsIn(locale).flatMap((a) => [appPage(locale, a), privacy(locale, a), support(locale, a)])];
  for (const p of pages) {
    await write(`${locale.dir}/${p.path}index.html`, page({ locale, ...p }));
    if (!paths.has(p.path)) paths.set(p.path, p.title);
  }
}
for (const [path, title] of paths) await write(`${path}index.html`, router(path, path ? title : config.studio));

await write('404.html', `<!doctype html><html lang="en"><head><meta charset="utf-8">${csp}<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="dark light"><meta name="robots" content="noindex"><title>404 | ${config.studio}</title><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/site.css"></head><body><main class="wrap choose"><h1>Page not found</h1><p lang="zh-Hant">找不到這個頁面。</p><ul>${config.locales.map((l) => `<li><a href="/${l.dir}/" lang="${l.tag}">${config.studio} (${esc(l.name)})</a></li>`).join('')}</ul></main></body></html>`);
if (!config.draft) {
  await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${config.locales.flatMap((l) => [...paths.keys()].filter((p) => localesFor(p).includes(l)).map((p) => `<url><loc>${config.origin}/${l.dir}/${p}</loc></url>`)).join('')}</urlset>`);
}
console.log(`完成：${[...paths.keys()].reduce((n, p) => n + localesFor(p).length, 0)} 頁，${config.locales.length} 種語言${config.draft ? '（草稿）' : ''}`);
