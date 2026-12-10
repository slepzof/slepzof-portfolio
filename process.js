const workProcess = (() => {
  const section = document.querySelector('.workflow');
  const beyond = document.querySelector('.beyond');
  const list = section.querySelector('.workflow-steps');
  const cta = section.querySelector('.workflow-cta');
  const industries = section.querySelector('.industries');
  const status = section.querySelector('[aria-live]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const skills = {
    strategy:'Стратегия продукта', analytics:'Аналитика', ux:'UX-архитектура',
    growth:'Маркетинг и рост', management:'Управление', design:'Дизайн-системы',
    mechanics:'Механики продукта', automation:'Автоматизация',
  };
  const stages = [
    ['Погружаюсь в бизнес', 'Изучаю цели, экономику, аудиторию и существующие процессы. Определяю, какую проблему действительно необходимо решить.', ['strategy','analytics']],
    ['Формирую концепцию', 'Определяю потребности аудитории, исследую альтернативные решения и формирую концепцию, которая создаёт ценность для пользователя и бизнеса.', ['strategy','ux','analytics']],
    ['Выстраиваю стратегию', 'Разделяю функциональность по версиям, определяю приоритеты, необходимые ресурсы и стратегию роста. Формирую план реализации с учётом экономики бизнеса.', ['strategy','growth','management']],
    ['Проектирую систему', 'Выстраиваю архитектуру, пользовательские сценарии, бизнес-логику и механики взаимодействия. Объединяю их в целостную визуальную и функциональную систему.', ['ux','design','mechanics']],
    ['Организую реализацию', 'Формирую команду под конкретные задачи, распределяю зоны ответственности и выстраиваю рабочие процессы. Контролирую качество реализации и оптимизирую затраты.', ['management','automation']],
    ['Проверяю результат', 'Анализирую реальные показатели, собираю обратную связь от пользователей и команды. Проверяю гипотезы и выявляю причины, ограничивающие эффективность системы.', ['analytics','ux']],
    ['Развиваю и масштабирую', 'Устраняю узкие места, автоматизирую рутинные процессы и определяю новые возможности для роста. Масштабирую работающие решения, опираясь на данные и экономику.', ['strategy','growth','automation']],
  ];
  list.innerHTML = stages.map(([title, description, tags], index) => `
    <li class="workflow-step" inert>
      <div class="workflow-copy">
        <p class="workflow-label">Этап ${index + 1}</p>
        <div class="workflow-detail">
          <h3>${title}</h3>
          <p>${description}</p>
          <ul>${tags.map(tag => `<li><img src="./art/process/${tag}.svg" alt="">${skills[tag]}</li>`).join('')}</ul>
        </div>
      </div>
      <img class="workflow-art" src="./art/process/${index + 1}.webp" width="912" height="912" alt="">
    </li>`).join('');
  const rows = [...list.children];
  let position = 0;
  let busy = false;
  let industriesReached = false;
  const ctaStart = () => Math.max(0, industries.offsetTop - section.clientHeight);

  function allowsNativeScroll(direction) {
    return !section.hidden && !busy && industriesReached &&
      (direction >= 0 || section.scrollTop > ctaStart() + 2);
  }

  section.addEventListener('scroll', () => {
    if (!busy && industriesReached && section.scrollTop <= ctaStart() + 1) {
      industriesReached = false;
      section.classList.remove('workflow-free');
      section.scrollTop = ctaStart();
    }
  }, {passive:true});

  function render() {
    const finished = position === rows.length;
    rows.forEach((row, index) => {
      row.inert = index > position;
      row.classList.toggle('is-reached', index <= position);
      if (index === position) row.setAttribute('aria-current', 'step');
      else row.removeAttribute('aria-current');
    });
    cta.inert = !finished;
    industries.inert = !finished;
    if (!finished) {
      industriesReached = false;
      section.classList.remove('workflow-free');
    }
    const listTop = list.getBoundingClientRect().top;
    const marker = row => {
      const label = row.querySelector('.workflow-label');
      return label.getBoundingClientRect().top - listTop + parseFloat(getComputedStyle(label).fontSize) * .61;
    };
    list.style.setProperty('--rail-start', marker(rows[0]) + 'px');
    list.style.setProperty('--reached', (finished ? list.offsetHeight :
      marker(rows[position]) + (position === 0 ? 110 : 0)) + 'px');
    status.textContent = finished ? 'Обсудить проект' : 'Этап ' + (position + 1) + '. ' + stages[position][0];
  }

  async function moveSection(entering) {
    busy = true;
    if (entering) {
      section.hidden = false;
      beyond.inert = true;
      section.scrollTop = 0;
      render();
    }
    if (!reduced.matches) {
      const options = {duration:850, easing:'cubic-bezier(.68,.02,.22,1)', fill:'both'};
      const keyframes = (from, to) => (entering ? [from, to] : [to, from]).map(translate => ({translate}));
      const animations = [
        beyond.animate(keyframes('0 0', '0 -100%'), options),
        section.animate(keyframes('0 100%', '0 0'), options),
      ];
      await Promise.all(animations.map(animation => animation.finished));
      animations.forEach(animation => animation.cancel());
    }
    section.hidden = !entering;
    beyond.inert = entering;
    busy = false;
  }

  function scrollToPosition(end, duration, onFinish) {
    if (reduced.matches) {
      section.scrollTop = end;
      onFinish?.();
      return;
    }
    busy = true;
    const start = section.scrollTop;
    const started = performance.now();
    const animate = now => {
      const progress = Math.min(1, (now - started) / duration);
      section.scrollTop = start + (end - start) * (1 - (1 - progress) ** 3);
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        busy = false;
        onFinish?.();
      }
    };
    requestAnimationFrame(animate);
  }

  function step(direction) {
    if (busy) return;
    const target = position + direction;
    if (target < 0) {
      moveSection(false);
      return;
    }
    if (target > rows.length) {
      if (!industriesReached) {
        scrollToPosition(industries.offsetTop, 650, () => {
          industriesReached = true;
          section.classList.add('workflow-free');
        });
      }
      return;
    }
    position = target;
    render();
    const node = rows[position] || cta;
    const start = section.scrollTop;
    const top = node.getBoundingClientRect().top - section.getBoundingClientRect().top + start;
    const inset = position === rows.length ? 0 : (section.clientWidth <= 700 ? 86 : 100);
    const end = position === 0 ? 0 : position === rows.length ? ctaStart() : top - inset;
    scrollToPosition(end, 650);
  }

  beyond.addEventListener('beyond:advance', () => moveSection(true));
  window.addEventListener('resize', () => { if (!section.hidden) render(); });
  return {isOpen: () => !section.hidden, step, allowsNativeScroll};
})();
