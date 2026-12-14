const skillsDeck = (() => {
  const skills = [
    ['Стратегия продукта', 'Определяю, что создавать, для кого и за счёт чего продукт будет расти.', ['Позиционирование продукта', 'Формирование бизнес-модели', 'Проверка гипотез', 'Roadmap · Bitrix24 · Jira']],
    ['UX-архитектура', 'Превращаю сложную бизнес-логику в понятную систему для пользователей.', ['Информационная архитектура', 'Многоролевые системы', 'User Flow и CJM', 'Интерактивные прототипы']],
    ['Дизайн-системы', 'Создаю единые правила интерфейса, чтобы продукт развивался без хаоса.', ['Компонентная архитектура', 'Дизайн-токены и переменные', 'Адаптивность и масштабирование', 'Figma · Adobe · Affinity']],
    ['Механики продукта', 'Проектирую поведение продукта и последствия действий пользователя.', ['Игровые механики', 'Прогрессия и мотивация', 'Монетизация и удержание', 'Микровзаимодействия']],
    ['Аналитика', 'Нахожу причины потерь в продукте и проверяю решения на реальных данных.', ['A/B-тестирование', 'Продуктовые метрики', 'Анализ конверсий', 'Amplitude · Maze · Similarweb']],
    ['Автоматизация', 'Сокращаю ручную работу бизнеса, объединяя сервисы и процессы.', ['Чат-боты и парсеры', 'API и CRM-интеграции', 'Frontend · HTML · CSS · JS', 'Webflow · Framer · Tilda']],
    ['Маркетинг и рост', 'Выстраиваю путь клиента от первого контакта с продуктом до покупки.', ['Рекламные воронки', 'Лидогенерация и оптимизация', 'Яндекс Директ · VK Ads', 'Meta Ads · Marquiz']],
    ['Управление', 'Организую работу команды, обучаю специалистов и отвечаю за качество.', ['Найм и формирование команд', 'Организация рабочих процессов', 'Обучение специалистов', 'Confluence · Miro · Asana']],
  ];
  const hero = document.querySelector('.hero');
  const section = hero.querySelector('.beyond');
  const ring = section.querySelector('.beyond-ring');
  const status = section.querySelector('.beyond-status');
  const entry = hero.querySelector('.skills-entry');
  const hiddenLayers = hero.querySelectorAll('.art, .copy, .ribbon, .progress, .cta-decor, .skills-entry');
  const number = value => String(value).padStart(2, '0');
  const cycle = value => ((value % skills.length) + skills.length) % skills.length;
  const slots = skills.length * 2;
  const angle = 360 / slots;
  let position = 0;
  let nextInputAt = 0;
  let movingBetweenSections = false;
  let transitionVersion = 0;
  let pendingOpen = null;
  let sectionAnimations = [];

  const cards = [...skills, ...skills].map(([title, description, points], index) => {
    const card = document.createElement('article');
    card.className = 'beyond-card';
    card.style.setProperty('--angle', index * angle + 'deg');
    card.innerHTML = '<img src="./art/beyond/card-' + (cycle(index) + 1) + '.webp" width="824" height="1076" alt="" loading="lazy" decoding="async">' +
      '<span class="beyond-number">' + number(cycle(index) + 1) + '/' + number(skills.length) + '</span>' +
      '<div class="beyond-copy"><h3>' + title + '</h3><p>' + description + '</p><ul>' +
      points.map(point => '<li><img src="./art/beyond/plus.svg" alt="">' + point + '</li>').join('') + '</ul></div>';
    ring.append(card);
    return card;
  });

  function render() {
    const active = position;
    ring.style.setProperty('--turn', -position * angle + 'deg');
    cards.forEach((card, index) => {
      card.setAttribute('aria-hidden', String(index !== active));
      card.dataset.active = String(index === active);
    });
    status.textContent = number(active + 1) + '/' + number(skills.length) + ' · ' + skills[active][0];
  }

  function step(direction) {
    if (movingBetweenSections || performance.now() < nextInputAt) return;
    if (position === 0 && direction < 0) {
      moveSection(false);
      return;
    }
    nextInputAt = performance.now() + 620;
    if (position === skills.length - 1 && direction > 0) {
      section.dispatchEvent(new CustomEvent('beyond:advance', {bubbles:true}));
      return;
    }
    position += Math.sign(direction);
    render();
  }

  async function moveSection(entering) {
    if (movingBetweenSections || entering === !section.hidden) return;
    movingBetweenSections = true;
    pendingOpen = entering;
    const version = ++transitionVersion;
    if (entering) {
      section.hidden = false;
      hiddenLayers.forEach(node => { node.inert = true; });
      render();
    } else {
      hero.classList.remove('skills-open');
    }
    const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1000;
    if (duration) {
      const options = {duration, easing:'cubic-bezier(.68,.02,.22,1)', fill:'both'};
      const vertical = (from, to) => (entering ? [from, to] : [to, from]).map(translate => ({translate}));
      const animations = [
        ...[...hiddenLayers].map(node => node.animate(vertical('0 0', '0 -100dvh'), options)),
        section.animate(vertical('0 100dvh', '0 0'), options),
      ];
      sectionAnimations = animations;
      try { await Promise.all(animations.map(animation => animation.finished)); }
      catch (error) { if (version === transitionVersion) settle(); return; }
      if (version !== transitionVersion) return;
      hero.classList.toggle('skills-open', entering);
      section.hidden = !entering;
      animations.forEach(animation => animation.cancel());
    }
    hero.classList.toggle('skills-open', entering);
    section.hidden = !entering;
    if (entering) {
      section.focus({preventScroll:true});
    } else {
      hiddenLayers.forEach(node => { node.inert = false; });
      entry.dataset.returnFocus = '';
      entry.addEventListener('blur', () => delete entry.dataset.returnFocus, {once:true});
      entry.focus({preventScroll:true});
    }
    nextInputAt = performance.now() + 180;
    movingBetweenSections = false;
    pendingOpen = null;
    sectionAnimations = [];
  }
  function restore(state) {
    ++transitionVersion;
    sectionAnimations.forEach(animation => animation.cancel());
    sectionAnimations = [];
    pendingOpen = null;
    movingBetweenSections = false;
    nextInputAt = 0;
    position = Math.max(0, Math.min(skills.length - 1, Number(state.position) || 0));
    const opened = Boolean(state.open);
    section.hidden = !opened;
    section.inert = false;
    hero.classList.toggle('skills-open', opened);
    hiddenLayers.forEach(node => { node.inert = opened; });
    render();
  }
  function snapshot() { return {open: pendingOpen ?? !section.hidden, position}; }
  function settle() { if (movingBetweenSections) restore(snapshot()); else nextInputAt = 0; }
  const open = () => moveSection(true);
  entry.addEventListener('click', open);
  return {
    open, step, snapshot, restore, settle,
    isOpen: () => !section.hidden,
    setAvailable: available => { entry.hidden = !available; },
  };
})();
