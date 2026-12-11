const outcomesDeck = (() => {
  const section = document.querySelector('.outcomes');
  const review = section.querySelector('.outcomes-review');
  const progress = section.querySelector('.outcomes-progress');
  const reviews = [
    ['alexey', 'Времена года для меня как ребёнок. Богдан помог запуститься, и с ним всегда можно было решить любой вопрос.', 'Алексей Д.', 'CEO РСК & Времена года'],
    ['almira', 'Сначала думала, что Богдан слишком усложняет задачи. Потом поняла, что именно благодаря этому мы половину интерфейса не переделывали.', 'Альмира М.', 'CPO Onlinesklad', 'onlinesklad'],
    ['david', 'С Богданом реально было приятно работать. Можно было спокойно доверить ему задачу и не переживать за результат.', 'Давид Т.', 'CPO Hash Hedge', 'hash-hedge'],
    ['evgeny', 'Богдан помог найти подрядчиков и довести нашу идею до готового продукта. Добротно делает свою работу, ещё позовём.', 'Евгений Ю.', 'Founder Трезвый Водитель', 'sober-driver'],
    ['alex', "We paid Bogdan hourly. He'd actually cut his own billable hours if a task was too easy. Never had to question a single invoice.", 'Alex', 'CPO Filth Fruits'],
  ];
  let index = 0;
  let visible = false;
  let frame = 0;
  let elapsed = 0;
  let previousTime;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const scroller = section.closest('.workflow');
  const template = review.firstElementChild;
  const slides = reviews.map(([portrait, words, name, job, slug]) => {
    const slide = template.cloneNode(true);
    slide.querySelector('img').src = './art/outcomes/' + portrait + '.webp';
    const quote = slide.querySelector('blockquote');
    quote.textContent = '“' + words + '”';
    quote.lang = portrait === 'alex' ? 'en' : 'ru';
    slide.querySelector('.outcomes-author').textContent = name;
    slide.querySelector('.outcomes-role').textContent = job;
    const link = slide.querySelector('.outcomes-case');
    link.hidden = !slug;
    if (slug) link.href = './cases/' + slug + '/';
    return slide;
  });
  review.replaceChildren(...slides);

  const segments = reviews.map(([, , name], position) => {
    const segment = document.createElement('button');
    segment.type = 'button';
    segment.setAttribute('aria-label', 'Отзыв ' + (position + 1) + '. ' + name);
    segment.addEventListener('click', () => show(position));
    progress.append(segment);
    return segment;
  });

  function tick(now) {
    frame = 0;
    if (!visible || section.inert || document.hidden) { previousTime = undefined; return; }
    if (previousTime !== undefined) elapsed += now - previousTime;
    previousTime = now;
    if (elapsed >= 3000) {
      show((index + 1) % reviews.length);
      return;
    }
    segments[index].style.setProperty('--review-fill', elapsed / 3000);
    frame = requestAnimationFrame(tick);
  }

  function resume() {
    if (visible && !section.inert && !document.hidden && !frame) frame = requestAnimationFrame(tick);
  }

  function show(position, animate = true) {
    const previous = index;
    index = Math.max(0, Math.min(reviews.length - 1, position));
    slides.forEach((slide, position) => {
      const active = position === index;
      slide.inert = !active;
      slide.setAttribute('aria-hidden', String(!active));
      slide.classList.toggle('is-outgoing', position === previous && !active && animate);
      slide.classList.toggle('is-active', active);
    });
    elapsed = 0;
    previousTime = undefined;
    segments.forEach((segment, position) => {
      if (position === index) segment.setAttribute('aria-current', 'true');
      else segment.removeAttribute('aria-current');
      segment.style.setProperty('--review-fill', position < index ? 1 : 0);
    });
    resume();
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .25;
    if (!visible) previousTime = undefined;
    resume();
  }, {root:scroller, threshold:.25}).observe(progress.parentElement);
  document.addEventListener('visibilitychange', () => { previousTime = undefined; resume(); });

  const numberFormat = new Intl.NumberFormat('ru-RU');
  const results = [...section.querySelectorAll('.outcomes-list li')];
  const countObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || section.inert) return;
      const row = entry.target;
      countObserver.unobserve(row);
      row.classList.add('is-visible');
      const number = row.querySelector('.outcomes-value strong');
      const final = number.textContent;
      if (reduced.matches) return;
      const [, prefix, digits, suffix] = final.match(/^(.*?)(\d[\d ]*)(\D*)$/);
      const target = Number(digits.replaceAll(' ', ''));
      const start = prefix.includes('→') ? 4 : 0;
      const visibleNumber = document.createElement('span');
      visibleNumber.setAttribute('aria-hidden', 'true');
      const accessibleNumber = document.createElement('span');
      accessibleNumber.className = 'beyond-status';
      accessibleNumber.textContent = final;
      number.replaceChildren(visibleNumber, accessibleNumber);
      const begins = performance.now() + 210;
      const animate = now => {
        const progress = Math.max(0, Math.min(1, (now - begins) / 850));
        const value = Math.round(start + (target - start) * (1 - (1 - progress) ** 3));
        visibleNumber.textContent = progress === 1 ? final : prefix + numberFormat.format(value) + suffix;
        if (progress < 1) requestAnimationFrame(animate);
      };
      animate(performance.now());
    });
  }, {root:scroller, threshold:.18});
  results.forEach(row => countObserver.observe(row));
  show(index, false);
  return {
    open(value) { section.inert = !value; if (value) resume(); },
    isOpen: () => !section.inert,
    snapshot: () => ({open: !section.inert, index}),
    restore(state) { section.inert = !state?.open; show(Number.isInteger(state?.index) ? state.index : 0, false); },
  };
})();
