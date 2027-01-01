// 換行：讓詞語留在同一行。App 設定 keepPhrases 才套用；文字本身不變，只加上 span。
const words = (s, lang) => [...new Intl.Segmenter(lang, { granularity: 'word' }).segment(s)].map((x) => x.segment);
const nb = (s) => `<span class="nb">${s}</span>`;

// 繁中：否定詞與後面的動詞不拆，引號內的名稱不拆。
const adverbs = new Set(['自行', '自動', '另外', '額外', '反覆', '一併', '再', '包含', '主動', '直接', '完全']);
function zh(text, short) {
  const re = /「[^「」]{1,10}」|保險箱|(?:[也都均並仍還且已但]|尚)?(?:不會|不得|不須|不用|不|無法|無須|沒有|未|勿)(?=\p{Script=Han})/gu;
  let out = '', i = 0;
  const plain = (s) => short ? words(s, 'zh-Hant').map((w) => /^\p{Script=Han}{2,}$/u.test(w) ? nb(w) : w).join('') : s;
  for (let m; (m = re.exec(text));) {
    let end = m.index + m[0].length;
    if (!/^[「保]/.test(m[0])) {
      const next = words(text.slice(end, end + 12), 'zh-Hant');
      end += next[0].length;
      if (next[1] && (adverbs.has(next[0]) || next[0].length === 1) && /^\p{Script=Han}/u.test(next[1])) end += next[1].length;
    }
    out += plain(text.slice(i, m.index)) + nb(text.slice(m.index, end));
    i = re.lastIndex = end;
  }
  return out + plain(text.slice(i));
}

// 日文：短句在文節之間換行；內文只保護「〜ません」。
const compounds = /買い替え|読み取|切り替え|問い合わせ|巻き戻し|受け取|取り扱|組み合わせ/;
function ja(text, short) {
  if (!short) return text.replace(/[一-龠々ァ-ヺー]{0,8}[ぁ-ん]{0,4}ません(?:でした)?/g, nb);
  const parts = [''];
  const c = [...text];
  c.forEach((ch, k) => {
    const prev = c[k - 1];
    const around = text.slice(Math.max(0, k - 2), k + 3);
    const cut = prev && (prev === ' ' || (/[、。]/.test(prev)) ||
      (/[ぁ-ん」]/.test(prev) && /[一-龠々ァ-ヺーA-Za-z0-9「]/.test(ch) && !/[おご]/.test(prev) && !compounds.test(around)));
    if (cut) parts.push('');
    parts[parts.length - 1] += ch;
  });
  return parts.map((p) => `<span class="ph">${p.trimEnd()}</span>${p.endsWith(' ') ? ' ' : ''}`).join('');
}

export function keepPhrases(html, lang) {
  const rule = { 'zh-hant': zh, ja }[lang];
  const mail = (h) => h.replace(/>([\w.+-]+)@([\w.-]+)<\/a>/g, '>$1<wbr>@$2</a>');
  if (!rule) return mail(html);
  let inStage = false;
  const stack = [];
  return mail(html.replace(/<(\/?)(\w+)([^>]*)>([^<]*)/g, (all, close, tag, attrs, text) => {
    if (/class="stage"/.test(attrs)) inStage = true;
    if (tag === 'figcaption') inStage = false;
    if (close) { while (stack.length && stack.pop() !== tag); } else if (!/^(img|br|wbr|meta|link|source|input)$/.test(tag)) stack.push(tag);
    if (inStage || !/[一-龠ぁ-んァ-ヺ]/.test(text) || stack.includes('time')) return all;
    const parent = stack.at(-1);
    const short = /^(h1|h2|summary|figcaption|b)$/.test(parent) || (parent === 'a' && stack.includes('footer'));
    // 已由 .line 指定換行的標題不再處理。
    if (stack.includes('span')) return all;
    const body = rule(text, short);
    return `<${close}${tag}${attrs}>${body !== text && /^(summary|a)$/.test(parent) ? `<span>${body}</span>` : body}`;
  }));
}
