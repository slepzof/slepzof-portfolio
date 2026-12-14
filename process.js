const workProcess = (() => {
  const section = document.querySelector('.workflow');
  const beyond = document.querySelector('.beyond');
  const list = section.querySelector('.workflow-steps');
  const cta = section.querySelector('.workflow-cta');
  const industries = section.querySelector('.industries');
  const experience = section.querySelector('.experience');
  const outcomes = section.querySelector('.outcomes');
  const snapSections = [
    {element:section.querySelector('.about'), duration:650, reached:false},
    {element:section.querySelector('.final-cta'), duration:1020, reached:false},
  ];
  const status = section.querySelector(':scope > .beyond-status');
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
      <img class="workflow-art" src="./art/process/${index + 1}.webp" width="912" height="912" alt="" loading="lazy" decoding="async">
    </li>`).join('');
  const rows = [...list.children];
  let position = 0;
  let busy = false;
  let industriesReached = false;
  let transitionVersion = 0;
  let pendingOpen = null;
  let pendingScroll = null;
  let frame = 0;
  let sectionAnimations = [];
  let previousScrollTop = 0;
  const ctaStart = () => Math.max(0, industries.offsetTop - section.clientHeight);

  function allowsNativeScroll(direction) {
    if (!section.hidden && !busy && outcomesDeck.isOpen()) {
      return direction >= 0 || section.scrollTop > outcomes.offsetTop + 2;
    }
    return !section.hidden && !busy && industriesReached && !experienceDeck.isOpen() &&
      (direction > 0 ? section.scrollTop < industries.offsetTop - 2 : section.scrollTop > ctaStart() + 2);
  }

  section.addEventListener('scroll', () => {
    const top = section.scrollTop;
    const previous = previousScrollTop;
    previousScrollTop = top;
    if (outcomesDeck.isOpen()) {
      if (busy) return;
      if (top < outcomes.offsetTop) {
        section.scrollTop = outcomes.offsetTop;
        return;
      }
      const approach = Math.min(140, section.clientHeight * .2);
      for (const snap of snapSections) {
        const target = snap.element.offsetTop;
        const threshold = target - approach;
        if (top < threshold - 4) snap.reached = false;
        if (!snap.reached && previous < threshold && top >= threshold) {
          snap.reached = true;
          scrollToPosition(target, snap.duration);
          break;
        }
      }
      return;
    }
    if (!busy && !experienceDeck.isOpen() && industriesReached && section.scrollTop > industries.offsetTop) section.scrollTop = industries.offsetTop;
    if (!busy && !experienceDeck.isOpen() && industriesReached && section.scrollTop <= ctaStart() + 1) {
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
      experienceDeck.open(false);
      outcomesDeck.open(false);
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
    pendingOpen = entering;
    const version = ++transitionVersion;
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
      sectionAnimations = animations;
      try { await Promise.all(animations.map(animation => animation.finished)); }
      catch (error) { if (version === transitionVersion) settle(); return; }
      if (version !== transitionVersion) return;
      animations.forEach(animation => animation.cancel());
    }
    section.hidden = !entering;
    beyond.inert = entering;
    busy = false;
    pendingOpen = null;
    sectionAnimations = [];
  }

  function scrollToPosition(end, duration, onFinish) {
    if (reduced.matches) {
      section.scrollTop = end;
      onFinish?.();
      return;
    }
    busy = true;
    const version = ++transitionVersion;
    pendingScroll = {end, onFinish};
    const start = section.scrollTop;
    const started = performance.now();
    const animate = now => {
      if (version !== transitionVersion) return;
      const progress = Math.min(1, (now - started) / duration);
      section.scrollTop = start + (end - start) * (1 - (1 - progress) ** 3);
      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      } else {
        frame = 0;
        pendingScroll = null;
        busy = false;
        onFinish?.();
      }
    };
    frame = requestAnimationFrame(animate);
  }

  function leaveExperience() {
    if (busy || !experienceDeck.isOpen()) return;
    experienceDeck.open(false);
    scrollToPosition(industries.offsetTop, 650, () => { section.classList.add('workflow-free'); });
  }
  function enterExperience() {
    if (busy || experienceDeck.isOpen()) return;
    scrollToPosition(experience.offsetTop, 650, () => { experienceDeck.open(true); });
  }
  function exitExperience(direction) {
    if (direction < 0) leaveExperience();
    if (direction <= 0 || busy || !experienceDeck.isOpen()) return;
    experienceDeck.open(false);
    outcomesDeck.open(true);
    scrollToPosition(outcomes.offsetTop, 650, () => { section.classList.add('workflow-free'); });
  }
  function step(direction) {
    if (busy) return;
    if (outcomesDeck.isOpen()) {
      if (direction < 0 && section.scrollTop <= outcomes.offsetTop + 2) {
        outcomesDeck.open(false);
        scrollToPosition(experience.offsetTop, 650, () => { experienceDeck.open(true); });
      }
      return;
    }
    if (experienceDeck.isOpen()) {
      exitExperience(experienceDeck.scroll(direction * 180));
      return;
    }
    if (industriesReached && direction > 0 && section.scrollTop >= industries.offsetTop - 2) { enterExperience(); return; }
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

  function settle() {
    if (!busy) return;
    ++transitionVersion;
    cancelAnimationFrame(frame);
    frame = 0;
    sectionAnimations.forEach(animation => animation.cancel());
    sectionAnimations = [];
    if (pendingOpen !== null) {
      section.hidden = !pendingOpen;
      beyond.inert = pendingOpen;
      pendingOpen = null;
    }
    const scroll = pendingScroll;
    pendingScroll = null;
    if (scroll) {
      section.scrollTop = scroll.end;
      scroll.onFinish?.();
    }
    busy = false;
  }

  function snapshot() { return {open: !section.hidden, position, industriesReached, scrollTop: section.scrollTop, experience:experienceDeck.snapshot(), outcomes:outcomesDeck.snapshot()}; }

  function restore(state) {
    settle();
    position = Math.max(0, Math.min(rows.length, Number(state.position) || 0));
    const opened = Boolean(state.open);
    section.hidden = !opened;
    beyond.inert = opened;
    industriesReached = opened && position === rows.length && Boolean(state.industriesReached);
    section.classList.toggle('workflow-free', industriesReached);
    outcomesDeck.restore(opened && industriesReached ? state.outcomes : null);
    experienceDeck.restore(opened && industriesReached ? state.experience : null);
    if (opened) {
      render();
      section.scrollTop = experienceDeck.isOpen() ? experience.offsetTop : Math.max(0, Number(state.scrollTop) || 0);
      previousScrollTop = section.scrollTop;
      const approach = Math.min(140, section.clientHeight * .2);
      snapSections.forEach(snap => { snap.reached = previousScrollTop >= snap.element.offsetTop - approach; });
    }
  }

  beyond.addEventListener('beyond:advance', () => moveSection(true));
  window.addEventListener('resize', () => { if (!section.hidden) render(); });
  return {isOpen: () => !section.hidden, step, allowsNativeScroll, snapshot, restore, settle, leaveExperience, exitExperience, experienceReady:()=>!busy && experienceDeck.isOpen()};
})();
