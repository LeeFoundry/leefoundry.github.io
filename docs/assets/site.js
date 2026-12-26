document.documentElement.classList.add('js');

// 語言選單：記住手動選擇，切換時留在同一段
const menu = document.querySelector('.lang');
menu.addEventListener('click', (e) => {
  const link = e.target.closest('[data-lang]');
  if (!link) return;
  try { localStorage.setItem('lang', link.dataset.lang); } catch {}
});
document.addEventListener('click', (e) => { if (!menu.contains(e.target)) menu.open = false; });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
});

// 浮映示意：拖曳小卡
const card = document.querySelector('[data-drag]');
if (card) {
  let x = 0, y = 0, from = null;
  card.addEventListener('pointerdown', (e) => {
    const s = card.parentElement.getBoundingClientRect(), c = card.getBoundingClientRect();
    from = { px: e.clientX, py: e.clientY, x, y, l: s.left - c.left, r: s.right - c.right, t: s.top - c.top, b: s.bottom - c.bottom };
    card.setPointerCapture(e.pointerId);
    card.classList.add('dragging');
  });
  card.addEventListener('pointermove', (e) => {
    if (!from) return;
    const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
    x = from.x + clamp(e.clientX - from.px, from.l + 10, from.r - 10);
    y = from.y + clamp(e.clientY - from.py, from.t + 10, from.b - 10);
    card.style.translate = `${x}px ${y}px`;
  });
  const end = () => { from = null; card.classList.remove('dragging'); };
  card.addEventListener('pointerup', end);
  card.addEventListener('pointercancel', end);
}

// 浮點示意：點金額加入或移除
const rows = [...document.querySelectorAll('[data-amount]')];
if (rows.length) {
  const picked = rows.filter((r) => r.getAttribute('aria-pressed') === 'true');
  const total = document.querySelector('.total');
  const draw = () => {
    for (const r of rows) {
      const i = picked.indexOf(r);
      r.setAttribute('aria-pressed', String(i >= 0));
      r.querySelector('.badge').textContent = i >= 0 ? i + 1 : '';
    }
    total.querySelector('small').textContent = picked.map((r) => r.dataset.amount).join(' + ');
    total.querySelector('output').textContent = picked.reduce((s, r) => s + Number(r.dataset.amount), 0);
  };
  for (const r of rows) {
    r.addEventListener('click', () => {
      const i = picked.indexOf(r);
      if (i >= 0) picked.splice(i, 1); else picked.push(r);
      draw();
    });
  }
}
