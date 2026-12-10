const industryMotion = (() => {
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
  let origin = initial;
  let elapsed = 0;
  let lastFrame = null;
  let frame = 0;
  let visible = false;
  let suspended = false;
  const duration = 16000;
  render(position);
  new ResizeObserver(() => render(position)).observe(wheel);

  function pause() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastFrame = null;
  }

  function animate(now) {
    frame = 0;
    if (!visible || suspended || document.hidden || motion.matches) { lastFrame = null; return; }
    if (lastFrame !== null) elapsed = Math.min(duration, elapsed + Math.max(0, now - lastFrame));
    lastFrame = now;
    const t = elapsed / duration;
    position = origin + length * (t - .18 * Math.sin(2 * Math.PI * t) / (2 * Math.PI));
    render(position);
    if (t < 1) frame = requestAnimationFrame(animate);
    else lastFrame = null;
  }

  function start() {
    if (frame || !visible || suspended || document.hidden || motion.matches || elapsed >= duration) return;
    lastFrame = null;
    frame = requestAnimationFrame(animate);
  }

  function reset() {
    pause();
    origin = ((Math.round(position) % length) + length) % length;
    position = origin;
    elapsed = 0;
    render(position);
  }

  const observer = new IntersectionObserver(([entry]) => {
    const next = entry.isIntersecting && entry.intersectionRatio >= .45;
    if (next === visible) return;
    visible = next;
    if (visible) { if (elapsed >= duration) reset(); start(); }
    else pause();
  }, {root: section.closest('.workflow'), threshold: .45});
  observer.observe(section);
  motion.addEventListener('change', () => { if (motion.matches) pause(); else start(); });

  function suspend() { suspended = true; pause(); }
  function resume(replay = false) {
    suspended = false;
    if (replay && elapsed >= duration) reset();
    // Observer can be delayed after BFCache restoration: recheck geometry now.
    const viewport = section.closest('.workflow');
    const rect = section.getBoundingClientRect();
    const root = viewport.getBoundingClientRect();
    const overlap = Math.max(0, Math.min(rect.bottom, root.bottom) - Math.max(rect.top, root.top));
    visible = !viewport.hidden && rect.height > 0 && overlap / rect.height >= .45;
    render(position);
    start();
  }
  function snapshot() { return {position, origin, elapsed}; }
  function restore(state) {
    pause();
    origin = Number.isFinite(state.origin) ? state.origin : initial;
    elapsed = Math.max(0, Math.min(duration, Number(state.elapsed) || 0));
    position = Number.isFinite(state.position) ? state.position : origin;
    render(position);
  }
  return {suspend, resume, snapshot, restore};
})();
