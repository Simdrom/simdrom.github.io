// Keeps the career strip and the footer year current. The page reads fine without it.
(() => {
  const now = new Date();
  const months = s => { const [y, m] = s.split('-').map(Number); return y * 12 + m - 1; };
  const today = now.getFullYear() * 12 + now.getMonth();

  document.getElementById('year').textContent = now.getFullYear();

  // The current job's bar grows with the date.
  const current = document.querySelector('.seg[data-since]');
  if (current) current.style.setProperty('--m', String(today - months(current.dataset.since)));

  // Year ticks placed against the same span.
  const years = document.querySelector('.career-years');
  if (years && years.dataset.start) {
    const start = months(years.dataset.start);
    const total = today - start;
    years.textContent = '';
    for (let y = 2015; y <= now.getFullYear(); y += 2) {
      const x = ((y * 12 - start) / total) * 100;
      if (x > 96) break;
      const s = document.createElement('span');
      s.style.setProperty('--x', x.toFixed(2) + '%');
      s.textContent = y;
      years.appendChild(s);
    }
  }
})();
