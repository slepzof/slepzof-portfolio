const outcomesDeck = (() => {
  const section = document.querySelector('.outcomes');
  const review = section.querySelector('.outcomes-review');
  const image = review.querySelector('img');
  const quote = review.querySelector('blockquote');
  const author = review.querySelector('.outcomes-author');
  const role = review.querySelector('.outcomes-role');
  const link = review.querySelector('.outcomes-case');
  const progress = section.querySelector('.outcomes-progress');
  const previous = section.querySelector('.outcomes-previous');
  const next = section.querySelector('.outcomes-next');
  const reviews = [
    ['alexey', 'Времена года для меня как ребёнок. Богдан помог запуститься, и с ним всегда можно было решить любой вопрос.', 'Алексей Д.', 'CEO РСК & Времена года'],
    ['almira', 'Сначала думала, что Богдан слишком усложняет задачи. Потом поняла, что именно благодаря этому мы половину интерфейса не переделывали.', 'Альмира М.', 'CPO Onlinesklad', 'onlinesklad'],
    ['david', 'С Богданом реально было приятно работать. Можно было спокойно доверить ему задачу и не переживать за результат.', 'Давид Т.', 'CPO Hash Hedge', 'hash-hedge'],
    ['evgeny', 'Богдан помог найти подрядчиков и довести нашу идею до готового продукта. Добротно делает свою работу, ещё позовём.', 'Евгений Ю.', 'Founder Трезвый Водитель', 'sober-driver'],
    ['alex', "We paid Bogdan hourly. He'd actually cut his own billable hours if a task was too easy. Never had to question a single invoice.", 'Alex', 'CPO Filth Fruits'],
  ];
  let index = 0;
  let pointer = null;
  let animation;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  function show(position, animate = true) {
    index = Math.max(0, Math.min(reviews.length - 1, position));
    const [portrait, words, name, job, slug] = reviews[index];
    image.src = './art/outcomes/' + portrait + '.webp';
    quote.textContent = '“' + words + '”';
    quote.lang = portrait === 'alex' ? 'en' : 'ru';
    author.textContent = name;
    role.textContent = job;
    link.hidden = !slug;
    if (slug) link.href = './cases/' + slug + '/';
    else link.removeAttribute('href');
    previous.disabled = index === 0;
    next.disabled = index === reviews.length - 1;
    section.style.setProperty('--review-progress', (index + 1) / reviews.length);
    progress.setAttribute('aria-valuenow', index + 1);
    if (animate && !reduced.matches) {
      animation?.cancel();
      animation = review.animate([{opacity:.55}, {opacity:1}], {duration:280, easing:'ease-out'});
    }
  }

  previous.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  review.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch') pointer = {x:event.clientX, y:event.clientY};
  });
  review.addEventListener('pointerup', event => {
    if (!pointer) return;
    const x = pointer.x - event.clientX;
    const y = pointer.y - event.clientY;
    pointer = null;
    if (Math.abs(x) > 48 && Math.abs(x) > Math.abs(y)) show(index + Math.sign(x));
  });
  review.addEventListener('pointercancel', () => { pointer = null; });
  show(index, false);
  return {
    open(value) { section.inert = !value; },
    isOpen: () => !section.inert,
    snapshot: () => ({open: !section.inert, index}),
    restore(state) { section.inert = !state?.open; show(Number.isInteger(state?.index) ? state.index : 0, false); },
  };
})();
