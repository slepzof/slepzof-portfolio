const skillsDeck = (() => {
  const skills = [
    [8, 'Стратегия продукта', 'Определяю, что создавать, для кого и за счёт чего продукт будет расти.', ['Позиционирование продукта', 'Формирование бизнес-модели', 'Проверка гипотез', 'Roadmap · Bitrix24 · Jira']],
    [5, 'UX-архитектура', 'Превращаю сложную бизнес-логику в понятную систему для пользователей.', ['Информационная архитектура', 'Многоролевые системы', 'User Flow и CJM', 'Интерактивные прототипы']],
    [6, 'Дизайн-системы', 'Создаю единые правила интерфейса, чтобы продукт развивался без хаоса.', ['Компонентная архитектура', 'Дизайн-токены и переменные', 'Адаптивность и масштабирование', 'Figma · Adobe · Affinity']],
    [7, 'Механики продукта', 'Проектирую поведение продукта и последствия действий пользователя.', ['Игровые механики', 'Прогрессия и мотивация', 'Монетизация и удержание', 'Микровзаимодействия']],
    [1, 'Аналитика', 'Нахожу причины потерь в продукте и проверяю решения на реальных данных.', ['A/B-тестирование', 'Продуктовые метрики', 'Анализ конверсий', 'Amplitude · Maze · Similarweb']],
    [2, 'Автоматизация', 'Сокращаю ручную работу бизнеса, объединяя сервисы и процессы.', ['Чат-боты и парсеры', 'API и CRM-интеграции', 'Frontend · HTML · CSS · JS', 'Webflow · Framer · Tilda']],
    [3, 'Маркетинг и рост', 'Выстраиваю путь клиента от первого контакта с продуктом до покупки.', ['Рекламные воронки', 'Лидогенерация и оптимизация', 'Яндекс Директ · VK Ads', 'Meta Ads · Marquiz']],
    [4, 'Управление', 'Организую работу команды, обучаю специалистов и отвечаю за качество.', ['Найм и формирование команд', 'Организация рабочих процессов', 'Обучение специалистов', 'Confluence · Miro · Asana']],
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
  const slot = value => ((value % slots) + slots) % slots;
  let position = 0;
  let nextInputAt = 0;

  const cards = [...skills, ...skills].map(([asset, title, description, points], index) => {
    const card = document.createElement('article');
    card.className = 'beyond-card';
    card.style.setProperty('--angle', index * angle + 'deg');
    card.innerHTML = '<img src="./art/beyond/' + asset + '.webp" width="824" height="1076" alt="" decoding="async">' +
      '<span class="beyond-number">' + number(cycle(index) + 1) + '/' + number(skills.length) + '</span>' +
      '<div class="beyond-copy"><h3>' + title + '</h3><p>' + description + '</p><ul>' +
      points.map(point => '<li><img src="./art/beyond/plus.svg" alt="">' + point + '</li>').join('') + '</ul></div>';
    card.addEventListener('click', () => {
      let offset = slot(index - position);
      if (offset > slots / 2) offset -= slots;
      if (offset) step(offset);
    });
    ring.append(card);
    return card;
  });

  function render() {
    const active = slot(position);
    ring.style.setProperty('--turn', -position * angle + 'deg');
    cards.forEach((card, index) => {
      card.setAttribute('aria-hidden', String(index !== active));
      card.dataset.active = String(index === active);
    });
    status.textContent = number(cycle(active) + 1) + '/' + number(skills.length) + ' · ' + skills[cycle(active)][1];
  }

  function step(direction) {
    if (performance.now() < nextInputAt) return;
    nextInputAt = performance.now() + 620;
    position += direction;
    render();
  }

  async function open() {
    if (!section.hidden) return;
    section.hidden = false;
    hiddenLayers.forEach(node => { node.inert = true; });
    render();
    const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1000;
    nextInputAt = performance.now() + duration;
    if (duration) {
      const options = {duration, easing:'cubic-bezier(.68,.02,.22,1)', fill:'both'};
      const outgoing = [...hiddenLayers].map(node => node.animate(
        [{translate:'0 0'}, {translate:'0 -100dvh'}], options));
      const incoming = section.animate([{translate:'0 100dvh'}, {translate:'0 0'}], options);
      await incoming.finished;
      hero.classList.add('skills-open');
      outgoing.forEach(animation => animation.cancel());
      incoming.cancel();
    } else {
      hero.classList.add('skills-open');
    }
    section.querySelector('h2').focus({preventScroll:true});
  }
  entry.addEventListener('click', open);
  return {
    open, step,
    isOpen: () => !section.hidden,
    setAvailable: available => { entry.hidden = !available; },
  };
})();
