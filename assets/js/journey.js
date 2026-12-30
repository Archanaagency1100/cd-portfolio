// Match each illuminated arc to the curved edge, including rows that grow when text wraps.
(() => {
  const rows = Array.from(document.querySelectorAll('.journey .event'));
  if (!rows.length || matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.IntersectionObserver || !window.ResizeObserver) return;

  const geometry = new ResizeObserver(entries => {
    for (const {target:row} of entries) {
      const {width, height, left} = row.getBoundingClientRect();
      const disc = row.querySelector('.medallion').getBoundingClientRect();
      const mid = width / 2, x = disc.left - left + disc.width / 2;
      const edge = parseFloat(getComputedStyle(row, '::before')[x < mid ? 'left' : 'right']);
      const radius = Math.abs(x - (x < mid ? edge : width - edge));
      row.querySelector('path').setAttribute('d',
        'M'+mid+' 0 H'+x+' A'+radius+' '+height/2+' 0 0 '+(x < mid ? 0 : 1)+' '+x+' '+height+' H'+mid);
    }
  });
  const reveal = new IntersectionObserver(entries => {
    let position = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const row = entry.target;
      row.style.setProperty('--delay', (position++ * 125)+'ms');
      row.classList.add('enter');
      reveal.unobserve(row);
    }
  }, {threshold:.15});
  for (const row of rows) {
    geometry.observe(row);
    reveal.observe(row);
  }
})();
