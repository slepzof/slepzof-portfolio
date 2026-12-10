(() => {
  const section = document.querySelector('.industries');
  const wheel = section.querySelector('.industry-wheel');
  const count = section.querySelector('strong');
  const icon = section.querySelector('use');
  const link = section.querySelector('.industry-link');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const initial = industryCatalog.findIndex(([id]) => id === 'edtech');
  const length = industryCatalog.length;
  const rows = industryCatalog.map(([, title]) => {
    const row = document.createElement('span');
    row.textContent = title;
    wheel.append(row);
    return row;
  });
  let selected = -1;

  function render(position) {
    const radius = wheel.clientHeight / 2;
    const active = Math.round(position) % length;
    rows.forEach((row, index) => {
      const offset = ((index - position + length * 3 / 2) % length) - length / 2;
      const angle = offset * Math.PI / 10;
      const visible = Math.abs(offset) < 4.9;
      row.style.visibility = visible ? 'visible' : 'hidden';
      row.style.opacity = visible ? Math.max(.02, (1 - Math.abs(offset) / 5) ** 1.65) : 0;
      row.style.transform = `translate3d(0, ${Math.sin(angle) * radius}px, ${(Math.cos(angle) - 1) * radius}px) rotateX(${-offset * 18}deg)`;
      row.classList.toggle('is-current', index === active);
    });
    if (active === selected) return;
    selected = active;
    const [id, title, total, symbol] = industryCatalog[active];
    count.textContent = total;
    icon.setAttribute('href', './art/industries/lucide.svg?v=2#' + symbol);
    link.href = './projects/?industry=' + id;
    link.setAttribute('aria-label', 'Показать проекты: ' + title + ', ' + total + ' карточек в каталоге');
  }

  let position = initial;
  render(position);
  new ResizeObserver(() => render(position)).observe(wheel);
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || entry.intersectionRatio < .45) return;
    observer.disconnect();
    render(position);
    if (motion.matches) return;
    const start = performance.now();
    const animate = now => {
      const t = Math.min(1, (now - start) / 16000);
      position = initial + length * (t - .18 * Math.sin(2 * Math.PI * t) / (2 * Math.PI));
      render(position);
      if (t < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, {root: section.closest('.workflow'), threshold: .45});
  observer.observe(section);
})();
