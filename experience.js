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
  const cardAssets = {
  "0": {
    "icons": [
      4395
    ],
    "sub": "Грантовый проект"
  },
  "1": {
    "icons": [
      4401
    ],
    "sub": "3,5M MAU"
  },
  "2": {
    "icons": [
      4402
    ],
    "sub": "6 проектов"
  },
  "3": {
    "icons": [
      4405
    ],
    "sub": "87 сложных сценариев"
  },
  "4": {
    "icons": [
      4349,
      4410,
      4411,
      4350
    ],
    "more": 5
  },
  "5": {
    "icons": [
      4403
    ],
    "sub": "17 проектов"
  },
  "6": {
    "icons": [
      4406
    ],
    "sub": "4,8 рейтинг приложения"
  },
  "7": {
    "icons": [
      4412
    ],
    "sub": "С 2 до 9 заказов в год"
  },
  "8": {
    "icons": [
      4404
    ],
    "sub": "1,6 млн подписчиков"
  },
  "9": {
    "icons": [
      4407,
      4408,
      4346,
      4409
    ],
    "more": 11
  },
  "10": {
    "icons": [
      4343,
      4344,
      4345
    ]
  },
  "11": {
    "icons": [
      4400
    ],
    "sub": "MVP для инвестора"
  },
  "12": {
    "icons": [
      4396,
      4397,
      4398,
      4399,
      4347
    ]
  },
  "13": {
    "icons": [
      4390
    ],
    "sub": "6 маркетинговых воронок"
  },
  "14": {
    "icons": [
      4389
    ],
    "sub": "4,7 отзывы на Trustpilot"
  },
  "15": {
    "icons": [
      4385,
      4386,
      4387,
      4388
    ],
    "more": 3
  },
  "16": {
    "icons": [
      4384
    ]
  },
  "17": {
    "icons": [
      4391,
      4392,
      4393,
      4394
    ],
    "more": 22
  }
};
  const word = section.querySelector('.experience-word');
  const wordArt = new Image();
  wordArt.alt = '';
  wordArt.width = 263;
  wordArt.height = 64;
  wordArt.addEventListener('load', () => { word.replaceChildren(wordArt); });
  wordArt.src = './art/experience/teams.svg';
  const titleLines = {"0":["1 млн. рублей на создание","своего продукта"],"1":["Игровая экономика в","мире Волка с Wall Street"],"2":["Как обучить 24 человека","на разные сферы без ИИ"],"3":["Сложный маркетплейс.","И всего один дизайнер"],"4":["Создание и развитие","первых продуктов"],"5":["Создание агентства по","разработке и дизайну"],"6":["Одна экосистема для","клиентов и водителей"],"7":["Цифровой маркетинг для","промышленного бизнеса"],"8":["Собственная рекламная сеть","из 31 канала в Telegram"],"9":["От веб-дизайна к","продуктовой работе"],"10":["Развитие собственных","каналов и группы в ВК"],"11":["Как превратить идею в","рабочую RPG за 6 дней?"],"12":["Четыре 18+ приложения,","которые принесли $60k"],"13":["Как трейдинг стал новой","спортивной дисциплиной"],"14":["Торговый терминал, ЛК,","платежи и 465 состояний"],"15":["От платёжных систем","до игровых продуктов"],"16":["Автоматизация продаж в","автомобильной тематике"],"17":["27 проектов с аудиторией","до 841k пользователей"]};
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
    const blurLayers = Array.from({length:3}, () => {
      const layer = art.cloneNode();
      layer.classList.add('experience-card-art-blur');
      layer.setAttribute('aria-hidden', 'true');
      layer.addEventListener('error', () => layer.classList.add('is-missing'));
      return layer;
    });
    const copy = document.createElement('div');
    copy.className = 'experience-card-copy';
    const caption = document.createElement('p');
    caption.className = 'experience-role';
    caption.textContent = role;
    const heading = document.createElement('h3');
    heading.setAttribute('aria-label', title);
    for (const line of titleLines[image]) {
      const row = document.createElement('span');
      row.className = 'experience-title-line';
      row.textContent = line;
      heading.append(row);
    }
    copy.append(caption, heading);
    const footer = document.createElement('div');
    footer.className = 'experience-card-footer';
    const logos = document.createElement('div');
    logos.className = 'experience-logos';
    logos.setAttribute('aria-hidden', 'true');
    const asset = cardAssets[image];
    for (const id of asset.icons) {
      const slot = document.createElement('span');
      slot.className = 'experience-logo-slot';
      if (image === 10) slot.classList.add('experience-social-logo');
      const logo = document.createElement('img');
      logo.alt = '';
      logo.loading = 'lazy';
      logo.decoding = 'async';
      logo.addEventListener('error', () => logo.remove());
      logo.src = './art/experience/icons/' + id + '.webp';
      slot.append(logo);
      logos.append(slot);
    }
    if (asset.more) {
      const more = document.createElement('span');
      more.className = 'experience-logo-slot experience-more';
      more.textContent = '+' + asset.more;
      logos.append(more);
    }
    if (!company) footer.classList.add('experience-footer-multiple');
    footer.append(logos);
    if (company) {
      const name = document.createElement('div');
      name.className = 'experience-company';
      name.textContent = company;
      if (asset.sub || subtitle) { const sub = document.createElement('small'); sub.textContent = asset.sub || subtitle; name.append(sub); }
      footer.append(name);
    }
    if (company) {
      // The reference shows a subdued arrow for companies without a published case.
      const a = document.createElement(link ? 'a' : 'span');
      a.className = 'experience-card-link';
      if (link) {
        a.href = './cases/' + link + '/';
        a.setAttribute('aria-label', 'Открыть кейс: ' + company);
      } else {
        a.setAttribute('role', 'link');
        a.setAttribute('aria-disabled', 'true');
        a.setAttribute('aria-label', 'Кейс пока недоступен: ' + company);
      }
      a.innerHTML = '<img src="./art/experience/arrow.svg" alt="">';
      footer.append(a);
    }
    card.append(art, ...blurLayers, copy, footer);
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
  // Match the exact two-line breaks in the reference. If a platform font
  // is wider than SF Pro, fit all headings to one shared size, not per-card.
  function fitTitles() {
    const headings = [...track.querySelectorAll('.experience-card h3')];
    if (!headings[0]?.clientWidth) return;
    section.style.removeProperty('--experience-title-size');
    const base = parseFloat(getComputedStyle(headings[0]).fontSize);
    let factor = 1;
    for (const heading of headings) {
      for (const line of heading.children) {
        const width = line.getBoundingClientRect().width;
        if (width > heading.clientWidth) factor = Math.min(factor, heading.clientWidth / width);
      }
    }
    if (factor < 1) section.style.setProperty('--experience-title-size', (base * factor * .99).toFixed(2) + 'px');
  }
  new ResizeObserver(() => { updateYear(); fitTitles(); }).observe(viewport);
  document.fonts?.ready.then(fitTitles);
  function open(value) {
    opened = value;
    section.inert = !value;
    section.closest('.workflow').classList.toggle('experience-locked', value);
    enteredAt = performance.now();
    edgeAt = 0;
    touch = null;
    if (value) { updateYear(); fitTitles(); }
  }
  const atStart = () => viewport.scrollLeft <= 1;
  const atEnd = () => viewport.scrollLeft >= viewport.scrollWidth - viewport.clientWidth - 2;
  function scroll(delta, allowExit = true) {
    if (!opened || !delta || performance.now() - enteredAt < 200) return 0;
    const direction = Math.sign(delta);
    if (allowExit && (direction < 0 ? atStart() : atEnd())) {
      const now = performance.now();
      if (edgeAt && now - edgeAt < 240) return 0;
      edgeAt = now;
      return direction;
    }
    edgeAt = 0;
    viewport.scrollLeft += delta;
    return 0;
  }
  function startTouch(event) {
    if (opened && event.touches.length === 1) {
      touch = {x:event.touches[0].clientX, y:event.touches[0].clientY, atStart:atStart(), atEnd:atEnd(), total:0};
    }
  }
  function moveTouch(event) {
    if (!opened || !touch || event.touches.length !== 1) return;
    const point = event.touches[0], dx = touch.x - point.clientX, dy = touch.y - point.clientY;
    const delta = Math.abs(dx) >= Math.abs(dy) ? dx : dy;
    touch.total += delta;
    touch.x = point.clientX; touch.y = point.clientY;
    if (event.cancelable) event.preventDefault();
    scroll(delta, false);
  }
  function endTouch() {
    const direction = touch?.atStart && touch.total < -70 && atStart() ? -1 :
      touch?.atEnd && touch.total > 70 && atEnd() ? 1 : 0;
    touch = null;
    return direction;
  }
  function restore(state) { open(Boolean(state?.open)); viewport.scrollLeft = Math.max(0, Number(state?.scrollLeft) || 0); updateYear(); }
  updateYear();
  return {isOpen:()=>opened, open, scroll, startTouch, moveTouch, endTouch, restore, snapshot:()=>({open:opened,scrollLeft:viewport.scrollLeft})};
})();
