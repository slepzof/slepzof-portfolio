const experienceDeck = (() => {
  const section = document.querySelector('.experience');
  const viewport = section.querySelector('.experience-viewport');
  const track = section.querySelector('.experience-track');
  const cards = [
  [
    2026,
    16,
    "PRODUCT LEAD",
    "Автоматизация продаж в автомобильной тематике",
    "Automotive (NDA)",
    "397 продаж за 2 месяца",
    null,
    "#075e22"
  ],
  [
    2026,
    15,
    "LEAD PRODUCT DESIGNER",
    "От платёжных систем до игровых продуктов",
    "",
    "",
    null,
    "#10378f",
    5
  ],
  [
    2025,
    14,
    "LEAD PRODUCT DESIGNER",
    "Торговый терминал, ЛК, платежи и 465 состояний",
    "Hash Hedge",
    "",
    "hash-hedge",
    "#9e7608"
  ],
  [
    2025,
    13,
    "LEAD PRODUCT DESIGNER",
    "Как трейдинг стал новой спортивной дисциплиной",
    "WSCT",
    "",
    null,
    "#253248"
  ],
  [
    2025,
    17,
    "LEAD PRODUCT DESIGNER · PPC · SMM",
    "27 проектов с аудиторией до 841k пользователей",
    "",
    "",
    null,
    "#e65000",
    5
  ],
  [
    2025,
    0,
    "CEO · PRODUCT DESIGNER",
    "1 млн. рублей на создание своего продукта",
    "Your Time",
    "",
    null,
    "#067d81"
  ],
  [
    2025,
    12,
    "UX DESIGNER",
    "Четыре 18+ приложения, которые принесли $60k",
    "",
    "",
    null,
    "#731847",
    4
  ],
  [
    2024,
    11,
    "LEAD PRODUCT DESIGNER",
    "Как превратить идею в рабочую RPG за 6 дней?",
    "Game of Year",
    "",
    null,
    "#2c221b"
  ],
  [
    2024,
    1,
    "LEAD PRODUCT DESIGNER",
    "Игровая экономика в мире Волка с Wall Street",
    "Duck Master",
    "",
    "duckmaster",
    "#302015"
  ],
  [
    2023,
    2,
    "CEO · PROJECT MANAGER",
    "Как обучить 24 человека на разные сферы без ИИ",
    "Bonape",
    "",
    "bonape",
    "#78a405"
  ],
  [
    2023,
    5,
    "CEO · PROJECT MANAGER",
    "Создание агентства по разработке и дизайну",
    "Artsavur",
    "",
    null,
    "#303030"
  ],
  [
    2023,
    8,
    "CEO · PROJECT MANAGER",
    "Собственная рекламная сеть из 31 канала в Telegram",
    "Salute",
    "",
    null,
    "#a70922"
  ],
  [
    2022,
    3,
    "MIDDLE PRODUCT DESIGNER · QA",
    "Сложный маркетплейс. И всего один дизайнер",
    "Online Sklad",
    "",
    "onlinesklad",
    "#086c8b"
  ],
  [
    2021,
    6,
    "JUNIOR+ PRODUCT DESIGNER",
    "Одна экосистема для клиентов и водителей",
    "Трезвый Водитель",
    "",
    "sober-driver",
    "#6545b4"
  ],
  [
    2020,
    9,
    "JUNIOR PRODUCT DESIGNER",
    "От веб-дизайна к продуктовой работе",
    "",
    "",
    null,
    "#345887",
    5
  ],
  [
    2019,
    4,
    "WEB DESIGNER · MARKETING",
    "Создание и развитие первых продуктов",
    "",
    "",
    null,
    "#a85745",
    5
  ],
  [
    2018,
    7,
    "WEB DESIGNER · MARKETING",
    "Цифровой маркетинг для промышленного бизнеса",
    "RESTAR",
    "",
    null,
    "#ae411a"
  ],
  [
    2018,
    10,
    "CONTENT CREATOR",
    "Развитие собственных каналов и группы в ВК",
    "",
    "",
    null,
    "#394677",
    4
  ]
];
  const groups = [];
  let previous;
  let currentGroup;
  for (const [year, image, role, title, company, subtitle, link, color, slots] of cards) {
    if (year !== previous) {
      currentGroup = document.createElement('div');
      currentGroup.className = 'experience-group';
      currentGroup.dataset.year = year;
      const label = document.createElement('div');
      label.className = 'experience-year';
      label.innerHTML = '<span>' + year + '</span>';
      currentGroup.append(label);
      track.append(currentGroup);
      groups.push(currentGroup);
      previous = year;
    }
    const card = document.createElement('article');
    card.className = 'experience-card';
    card.style.setProperty('--card-color', color);
    const art = document.createElement('img');
    art.className = 'experience-card-art';
    art.alt = '';
    art.loading = 'lazy';
    art.decoding = 'async';
    art.addEventListener('error', () => art.classList.add('is-missing'));
    art.src = './art/experience/Cases-Card' + (image ? '-' + image : '') + '.webp';
    const copy = document.createElement('div');
    copy.className = 'experience-card-copy';
    const caption = document.createElement('p');
    caption.className = 'experience-role';
    caption.textContent = role;
    const heading = document.createElement('h3');
    heading.textContent = title;
    copy.append(caption, heading);
    const footer = document.createElement('div');
    footer.className = 'experience-card-footer';
    const logos = document.createElement('div');
    logos.className = 'experience-logos';
    logos.setAttribute('aria-hidden', 'true');
    for (let i=0; i<(slots || 1); i++) {
      const slot = document.createElement('span');
      slot.className = 'experience-logo-slot';
      logos.append(slot);
    }
    footer.append(logos);
    if (company) {
      const name = document.createElement('div');
      name.className = 'experience-company';
      name.textContent = company;
      if (subtitle) { const sub = document.createElement('small'); sub.textContent = subtitle; name.append(sub); }
      footer.append(name);
    }
    if (link) {
      const a = document.createElement('a');
      a.className = 'experience-card-link';
      a.href = './cases/' + link + '/';
      a.setAttribute('aria-label', 'Открыть кейс: ' + company);
      a.innerHTML = '<img src="./art/experience/arrow.svg" alt="">';
      footer.append(a);
    }
    card.append(art, copy, footer);
    currentGroup.append(card);
  }
  let opened = false;
  let enteredAt = 0;
  let edgeAt = 0;
  let touch = null;
  let year = null;
  function updateYear() {
    // Change the year when the following group's first card enters the leading half.
    const marker = viewport.getBoundingClientRect().left + viewport.clientWidth * .42;
    let active = groups[0];
    for (const group of groups) if (group.getBoundingClientRect().left <= marker) active = group;
    if (year === active.dataset.year) return;
    year = active.dataset.year;
    groups.forEach(group => {
      const label = group.querySelector('.experience-year');
      label.classList.toggle('is-current', group === active);
      if (group === active) label.setAttribute('aria-current', 'true');
      else label.removeAttribute('aria-current');
    });
  }
  viewport.addEventListener('scroll', updateYear, {passive:true});
  new ResizeObserver(updateYear).observe(viewport);
  function open(value) {
    opened = value;
    section.inert = !value;
    section.closest('.workflow').classList.toggle('experience-locked', value);
    enteredAt = performance.now();
    edgeAt = 0;
    touch = null;
    if (value) updateYear();
  }
  function scroll(delta, allowExit = true) {
    if (!opened || !delta || performance.now() - enteredAt < 200) return false;
    const atStart = viewport.scrollLeft <= 1;
    if (delta < 0 && atStart && allowExit) {
      const now = performance.now();
      if (edgeAt && now - edgeAt < 240) return false;
      edgeAt = now;
      return true;
    }
    edgeAt = 0;
    viewport.scrollLeft += delta;
    return false;
  }
  function startTouch(event) { if (opened && event.touches.length === 1) touch = {x:event.touches[0].clientX,y:event.touches[0].clientY,atStart:viewport.scrollLeft<=1,total:0}; }
  function moveTouch(event) {
    if (!opened || !touch || event.touches.length !== 1) return;
    const point = event.touches[0], dx = touch.x - point.clientX, dy = touch.y - point.clientY;
    const delta = Math.abs(dx) >= Math.abs(dy) ? dx : dy;
    touch.total += delta;
    touch.x = point.clientX; touch.y = point.clientY;
    if (event.cancelable) event.preventDefault();
    scroll(delta, false);
  }
  function endTouch() { const exit = !!touch && touch.atStart && touch.total < -70 && viewport.scrollLeft <= 1; touch = null; return exit; }
  function restore(state) { open(Boolean(state?.open)); viewport.scrollLeft = Math.max(0, Number(state?.scrollLeft) || 0); updateYear(); }
  updateYear();
  return {isOpen:()=>opened, open, scroll, startTouch, moveTouch, endTouch, restore, snapshot:()=>({open:opened,scrollLeft:viewport.scrollLeft})};
})();
