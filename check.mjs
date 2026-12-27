// 檢查產生結果：站內連結、各語言內容欄位一致、沒有外部資源。
import { readdir, readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import config from './src/config.mjs';

const errors = [];
const files = (await readdir('docs', { recursive: true })).filter((f) => f.endsWith('.html'));
for (const f of files) {
  const html = await readFile(join('docs', f), 'utf8');
  for (const [, u] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    const target = join('docs', u.endsWith('/') ? `${u}index.html` : u);
    if (!(await stat(target).catch(() => null))?.isFile()) errors.push(`${f}：連結失效 ${u}`);
  }
  for (const [, u] of html.matchAll(/(?:<img|<script)[^>]*src="(https?:[^"]*)/g)) errors.push(`${f}：外部資源 ${u}`);
  if (/undefined|\[object/.test(html)) errors.push(`${f}：有未填的內容`);
}

const shape = (v) => Array.isArray(v) ? v.map(shape) : v && typeof v === 'object'
  ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, shape(v[k])])) : typeof v;
const all = await Promise.all(config.locales.map(async (l) => [l.dir, JSON.stringify(shape((await import(`./src/content/${l.dir}.mjs`)).default))]));
for (const [dir, s] of all.slice(1)) if (s !== all[0][1]) errors.push(`${dir}：內容結構和 ${all[0][0]} 不同`);

// 某個語言還沒有截圖時，shots 可以是空的。
for (const a of config.apps) {
  const shapes = config.locales.filter((l) => a[l.dir]).map((l) => JSON.stringify(shape({ ...a[l.dir], page: { ...a[l.dir].page, shots: [] } })));
  if (new Set(shapes).size > 1) errors.push(`${a.id}：各語言的內容結構不同`);
}

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`檢查通過：${files.length} 個 HTML`);
