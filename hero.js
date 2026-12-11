const scenes = [
  ['main', 14],
  ['hash-hedge', 24, 'HASH HEDGE | FINTECH | 2026', 'Торговая система|для проп-трейдинга', 'Как работа над одной маркетинговой воронкой переросла в редизайн торговой экосистемы: от терминала и вывода средств до системы трейдинговых турниров.', '4,8', 'оценка удобства по результатам опроса'],
  ['onlinesklad', 40, 'ONLINESKLAD | E-COMMERCE | 2022', 'Маркетплейс|стройматериалов', 'Более 600 рабочих фреймов за два месяца. Как одному дизайнеру спроектировать сложный B2B-продукт, грамотно выстроив рабочие процессы и коммуникацию.', '87', 'спроектированных сложных сценариев'],
  ['duckmaster', 27, 'DUCKMASTER | GAMEDEV | 2024', 'Игра в Telegram|по мотивам фильма', 'Что важнее для игрока: механика или визуальное исполнение? Разбираю, как дизайн и игровые сценарии влияют на поведение пользователей и метрики.', '3,2M', 'пиковое значение пользователей'],
  ['sober-driver', 25, 'SOBER DRIVER | MOBILITY | 2021', 'Сервис для|вызова водителя', 'Как масштабировать сервис перевозок в условиях высокой конкуренции и строгой модерации рекламы. Роль дизайна и маркетинга в развитии продукта.', '4,8', 'общая оценка приложения'],
  ['apple-bar', 22, 'APPLE BAR | ECOMMERCE | 2023', 'Маркетплейс|устройств Apple', 'Как выйти на переполненный рынок с командой без опыта и решить главную проблему бизнеса за счёт грамотного управления, маркетинга и дизайна.', '60M', 'доход с РК в 80к рублей'],
  ['dead-choices', 28, 'DEAD CHOICE | GAMEDEV | 2026', 'Игра про зомби, где|выбор меняет сюжет', '172 сюжетные сцены и тысяча зависимостей. Как спроектировать нелинейный сюжет, выстроить процесс генерации контента с помощью ИИ и избежать артефактов.', '172', 'сюжетных игровых сцен'],
  ['vezu-edu', 38, 'ВЕЗУ ЕДУ | FOODTECH | 2023', 'Приложение для|доставки продуктов', 'Как высокая конкуренция стала основой для создания качественного продукта. От проектирования MVP до запуска сервиса, окупившегося за семь недель.', '7k', 'заказов в приложении за 2 недели работы'],
  ['aicors', 38, 'AICOUR | EDTECH | 2026', 'ИИ-платформа|для образования', 'Всего 12 дней на дизайн, разработку и подготовку презентации продукта. Мои принципы организации работы над проектом в условиях жёстких сроков.', '12', 'дней от идеи до презентации'],
  ['bonape', 37, 'BONAPE | EDTECH | 2023', 'От обучения до|своего агентства', 'Как обучение четырёх человек основам frontend-разработки переросло в создание агентства. Полный цикл формирования команды без использования нейросетей.', '24', 'обученных специалиста с нуля до результата'],
  ['cta', 66, 'СЛЕДУЮЩИЙ ШАГ', 'Что мешает вашему продукту стать <img class="better-word" src="./art/better.svg" alt="лучше?" width="326" height="133">', 'Неважно, на каком этапе вы сейчас. Важно, куда хотите прийти и что мешает вам это сделать.'],
];

const hero = document.querySelector('.hero');
const copy = hero.querySelector('.copy');
const description = copy.querySelector('.description');
const title = copy.querySelector('h1');
const eyebrow = copy.querySelector('.eyebrow');
const primary = copy.querySelector('.primary');
const secondary = copy.querySelector('.secondary');
const initial = [eyebrow.textContent, title.innerHTML, description.textContent];
const mobileIntro = 'Соединяю дизайн, продукт, маркетинг и код, чтобы превращать идеи в рабочие продукты, решать реальные задачи бизнеса и создавать условия для его масштабирования.';
const ribbon = hero.querySelector('.ribbon');
const track = ribbon.querySelector('.track');
const progress = hero.querySelector('.progress');
const mobile = matchMedia('(max-width: 760px)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let [front, back] = hero.querySelectorAll('.art img');
let active = 0;
let switching = false;
let readyAt = performance.now() + 1100;
let marquee;
let transitionVersion = 0;
let sceneAnimations = [];

const overview = [
  ['6', 'лет опыта работы над дизайном продуктов'], ['264', 'завершённых проектов'],
  ['24', 'обученных с нуля специалиста'], ['52', 'сотрудника было в прямом подчинении'],
  ['160k+', 'привлечённых лидов для разных тематик'], ['5', 'лет создаю рекламные воронки и посевы'],
];
const projectMetrics = scenes.slice(1, -1).map(scene => scene.slice(5));
// Shared landmark offset, feather width in source pixels, and peak blur.
const citySeams = [
  [1308, 152, 6], [1068, 114, 4], [1216, 164, 7],
  [1080, 116, 4], [1240, 190, 9], [1108, 146, 6],
  [1076, 135, 5], [1060, 138, 5], [760, 174, 8], [864, 110, 3],
];
const desktopFrames = scenes.map(() => [0, 1440]);
const mobileFrames = [
  [-149.46, 1342.92], [-80.64, 1303.27], [-120, 1302],
  [-116.46, 1342.92], [-73.64, 1303.27], [-22.57, 1359.75],
  [-63, 1302], [-148, 1302], [-.7, 1304.1], [-146, 1302], [-75, 1302],
];
// Protected objects in source pixels: left, top, right, bottom.
const focalBounds = [
  [112, 22, 385, 520], [350, 248, 611, 516], [494, 120, 675, 431],
  [270, 69, 543, 513], [267, 96, 508, 498], [192, 242, 555, 527],
  [141, 132, 568, 515], [302, 70, 663, 524], [354, 53, 668, 538],
  [249, 86, 788, 535],
];
const metricLines = [
  ['лет опыта работы над', 'дизайном продуктов'], ['завершённых', 'проектов'],
  ['обученных с нуля', 'специалиста'], ['сотрудника было', 'в прямом подчинении'],
  ['привлечённых лидов', 'для разных тематик'], ['лет создаю рекламные', 'воронки и посевы'],
  ['оценка удобства по', 'результатам опроса'], ['спроектированных', 'сложных сценариев'],
  ['пиковое значение', 'пользователей'], ['общая оценка', 'приложения'],
  ['доход с РК в', '80к рублей'], ['сюжетных', 'игровых сцен'],
  ['заказов в приложении', 'за 2 недели работы'], ['дней от идеи', 'до презентации'],
  ['обученных специалиста', 'с нуля до результата'],
];
const labels = new Map([...overview, ...projectMetrics].map(([, label], index) => [label, metricLines[index]]));
const art = hero.querySelector('.art');

function frameImage(image, index) {
  const isMobile = mobile.matches;
  const normalHeight = hero.classList.contains('final') ? hero.clientHeight * (isMobile ? .49 : .6) : art.clientHeight;
  const [desktopOrigin, desktopWidth] = desktopFrames[index];
  const scale = Math.max(art.clientWidth / (isMobile ? 1860 : desktopWidth), normalHeight / 600);
  let left = -desktopOrigin * scale;
  if (isMobile) {
    const [offset, referenceWidth] = mobileFrames[index];
    left = offset * scale * 1860 / referenceWidth;
    const subject = focalBounds[index];
    if (subject) {
      const [x0, , x1] = subject;
      left = Math.max(6 - x0 * scale, Math.min(left, art.clientWidth - 6 - x1 * scale));
    }
    left = Math.max(art.clientWidth - 1860 * scale, Math.min(0, left));
  }
  const width = 1860 * scale;
  Object.assign(image.style, {
    left: left + 'px',
    top: '0',
    width: width + 'px',
    height: 600 * scale + 'px',
  });
  image.dataset.frame = index;
}

function updateFraming() {
  for (const image of [front, back]) {
    if (image.dataset.frame !== undefined) frameImage(image, Number(image.dataset.frame));
  }
}
new ResizeObserver(updateFraming).observe(art);

function createMetrics(items, highlight, clone = false) {
  const group = document.createElement('div');
  group.className = 'track-group';
  if (clone) group.setAttribute('aria-hidden', 'true');
  items.forEach(([value, label], index) => {
    const item = document.createElement('div');
    item.className = index === highlight ? 'metric active' : 'metric';
    const number = document.createElement('strong');
    for (const side of ['left', 'right']) {
      const leaf = document.createElement('img');
      leaf.src = './art/laurel-' + side + '.svg';
      leaf.alt = '';
      number.append(leaf);
      if (side === 'left') number.append(value);
    }
    const text = document.createElement('span');
    const [first, second] = labels.get(label);
    text.append(first, document.createElement('br'), second);
    item.append(number, text);
    group.append(item);
  });
  return group;
}

function centerMobileMetric() {
  const metric = track.querySelector('.metric.active');
  if (!mobile.matches || !metric || hero.classList.contains('final')) return;
  const offset = (ribbon.clientWidth - metric.offsetWidth) / 2 - metric.offsetLeft;
  track.style.transform = 'translateX(' + offset + 'px)';
}
new ResizeObserver(centerMobileMetric).observe(ribbon);

function setRibbon() {
  marquee?.cancel();
  track.style.transform = '';
  ribbon.classList.toggle('focused', active > 0);
  if (active === 0) {
    const items = [...overview, ...projectMetrics];
    const group = createMetrics(items, -1);
    track.replaceChildren(group, createMetrics(items, -1, true));
    if (!reduced.matches) {
      const width = group.getBoundingClientRect().width;
      marquee = track.animate([{transform:'translateX(0)'}, {transform:'translateX(-' + width + 'px)'}], {delay: 1000, duration: width * 22, iterations: Infinity});
    }
  } else {
    const start = mobile.matches ? 0 : Math.max(0, active - 4);
    track.replaceChildren(createMetrics(projectMetrics.slice(start), active - 1 - start));
    centerMobileMetric();
  }
}

function setContent() {
  const [, , label, heading, body] = scenes[active];
  const isFirst = active === 0;
  const isFinal = active === scenes.length - 1;
  skillsDeck.setAvailable(isFinal);
  hero.dataset.scene = active;
  hero.classList.toggle('final', isFinal);
  eyebrow.replaceChildren();
  for (const [partIndex, part] of (isFirst ? [initial[0]] : label.split(' | ')).entries()) {
    if (partIndex > 0) {
      const divider = document.createElement('img');
      divider.src = './art/divider.svg';
      divider.alt = '';
      eyebrow.append(divider, ' ');
    }
    eyebrow.append(part + ' ');
  }
  title.innerHTML = isFirst ? initial[1] : heading.replace('|', '<br>');
  description.textContent = isFirst
    ? (mobile.matches ? mobileIntro : initial[2])
    : body;
  primary.textContent = isFinal ? 'Обсудить проект' : isFirst ? (mobile.matches ? 'Связаться' : 'Смотреть кейсы') : 'Открыть кейс';
  primary.href = isFinal || (isFirst && mobile.matches) ? './contact/' : isFirst ? './projects/' : './cases/' + scenes[active][0] + '/';
  secondary.innerHTML = isFirst || isFinal ? 'Скачать CV <img src="./art/download.svg" alt="">' : 'Связаться';
  secondary.toggleAttribute('download', isFirst || isFinal);
  secondary.href = isFirst || isFinal ? './resume.pdf' : './contact/';
  const percent = isFirst ? 2.5 : 100 * (active + 1) / scenes.length;
  progress.querySelector('i').style.width = percent + '%';
  progress.setAttribute('aria-valuenow', Math.round(percent));
  setRibbon();
}

function reserveCopyGeometry() {
  const headingSlot = copy.querySelector('.copy-heading');
  const descriptionSlot = copy.querySelector('.description-slot');
  function hiddenMeasure(tag) {
    const node = document.createElement(tag);
    node.className = 'copy-measure';
    node.setAttribute('aria-hidden', 'true');
    node.inert = true;
    return node;
  }
  function measureHeading(label, heading) {
    const node = hiddenMeasure('div');
    const subtitle = document.createElement('p');
    subtitle.className = 'eyebrow';
    label.split(' | ').forEach((part, index) => {
      if (index) {
        const divider = document.createElement('img');
        divider.src = './art/divider.svg';
        divider.alt = '';
        subtitle.append(divider, ' ');
      }
      subtitle.append(part + ' ');
    });
    const text = document.createElement('div');
    text.className = 'measure-heading';
    text.innerHTML = heading.replace('|', '<br>');
    node.append(subtitle, text);
    headingSlot.append(node);
  }
  function measureDescription(text, breakpoint) {
    const node = hiddenMeasure('p');
    node.classList.add('description');
    node.textContent = text;
    if (breakpoint) node.setAttribute('data-' + breakpoint + '-only', '');
    descriptionSlot.append(node);
  }
  measureHeading(initial[0], initial[1]);
  measureDescription(initial[2], 'desktop');
  measureDescription(mobileIntro, 'mobile');
  for (const [, , label, heading, body] of scenes.slice(1, -1)) {
    measureHeading(label, heading);
    measureDescription(body);
  }
}
reserveCopyGeometry();

const picture = index => './art/' + scenes[index][0] + '-full.webp';
const ctaDecor = [...hero.querySelectorAll('.cta-decor')];
let ctaDecorReady;
function prepareCtaDecor() {
  ctaDecorReady ??= Promise.allSettled(ctaDecor.map(image => {
    image.src = image.dataset.src;
    return image.decode();
  }));
  return ctaDecorReady;
}

function warmNext() {
  for (const index of [active - 1, active + 1]) {
    if (scenes[index]) new Image().src = picture(index);
  }
  if (active >= scenes.length - 2) prepareCtaDecor();
}

async function step(direction) {
  if (workProcess.isOpen()) {
    workProcess.step(direction);
    return;
  }
  if (skillsDeck.isOpen()) {
    skillsDeck.step(direction);
    return;
  }
  const target = active + direction;
  if (!switching && performance.now() >= readyAt && target === scenes.length) {
    skillsDeck.open();
    return;
  }
  if (switching || performance.now() < readyAt || !scenes[target]) return;
  switching = true;
  const version = ++transitionVersion;
  try {
    back.style.opacity = '0';
    front.style.zIndex = '0';
    back.style.zIndex = '1';
    frameImage(back, target);
    back.src = picture(target);
    await Promise.all([back.decode(), target === scenes.length - 1 ? prepareCtaDecor() : null]);
    if (version !== transitionVersion) return;
    const duration = reduced.matches ? 0 : 1050;
    const motion = { duration, fill: 'forwards' };
    const leftImage = direction > 0 ? front : back;
    const rightImage = direction > 0 ? back : front;
    const leftEdge = parseFloat(leftImage.style.left);
    const rightEdge = parseFloat(rightImage.style.left);
    const leftWidth = parseFloat(leftImage.style.width);
    const [sourceStride, sourceFeather, peakBlur] = citySeams[Math.min(active, target)];
    const seam = Math.min(sourceFeather * leftWidth / 1860, art.clientWidth * .34);
    const stride = sourceStride * leftWidth / 1860;
    const distance = leftEdge + Math.min(stride, leftWidth - seam) - rightEdge;
    const offset = px => 'translateX(' + px + 'px)';
    leftImage.style.zIndex = '0';
    rightImage.style.zIndex = '1';
    leftImage.style.opacity = '1';
    rightImage.style.opacity = '1';
    rightImage.style.maskImage = 'linear-gradient(to right, transparent, rgba(0,0,0,.15) ' + seam * .25 + 'px, rgba(0,0,0,.85) ' + seam * .75 + 'px, black ' + seam + 'px)';
    rightImage.style.maskSize = 'calc(100% + ' + seam + 'px) 100%';
    rightImage.style.maskRepeat = 'no-repeat';
    // Both panoramas move on the same timeline; the feather is fully clear
    // before the final part of the movement settles.
    const phases = [
      [0, 0, 0, 0], [.16, .055, 0, .24], [.37, .30, .12, .91],
      [.56, .64, .48, 1], [.76, .9, 1, .56], [1, 1, 1, 0],
    ];
    const timeline = direction > 0 ? phases : [...phases].reverse().map(([time, ...phase]) => [1 - time, ...phase]);
    const leftKeyframes = timeline.map(([time, position]) => ({offset:time, transform:offset(-distance * position)}));
    const rightKeyframes = timeline.map(([time, position, feather]) => ({
      offset:time, transform:offset(distance * (1 - position)), maskPosition:-seam * feather + 'px 0px',
    }));
    const panLeft = leftImage.animate(leftKeyframes, motion);
    const panRight = rightImage.animate(rightKeyframes, motion);
    const turnBlur = duration ? art.animate(timeline.map(([time, , , blur]) => ({
      offset:time, filter:'blur(' + peakBlur * blur + 'px)',
    })), motion) : null;
    const textOut = copy.animate([{opacity:1}, {opacity:1, offset:.34}, {opacity:0}], {...motion, duration:duration * .74, easing:'ease-in-out'});
    sceneAnimations = [panLeft, panRight, turnBlur, textOut].filter(Boolean);
    const layoutChanges = active === scenes.length - 1 || target === scenes.length - 1;
    await (layoutChanges ? panRight.finished : textOut.finished);
    if (version !== transitionVersion) return;
    active = target;
    setContent();
    textOut.cancel();
    sceneAnimations.push(copy.animate([{opacity:0}, {opacity:1}], {duration:duration * .26, easing:'ease-out'}));
    await panRight.finished;
    if (version !== transitionVersion) return;
    back.style.opacity = '1';
    front.style.opacity = '0';
    panLeft.cancel();
    panRight.cancel();
    turnBlur?.cancel();
    rightImage.style.maskImage = 'none';
    [front, back] = [back, front];
    warmNext();
  } catch (error) {
    if (version === transitionVersion) {
      console.error('Не удалось загрузить сцену', error);
      settleHero();
    }
  } finally {
    if (version === transitionVersion) {
      readyAt = performance.now() + 450;
      switching = false;
    }
  }
}

function resetHeroInput() {
  wheelTime = -Infinity;
  wheelDelta = 0;
  wheelUsed = false;
  touchStart = null;
  readyAt = performance.now();
}

function settleHero() {
  ++transitionVersion;
  sceneAnimations.forEach(animation => animation.cancel());
  sceneAnimations = [];
  switching = false;
  const correct = [front, back].find(image => Number(image.dataset.frame) === active && image.getAttribute('src') === picture(active));
  if (correct && correct !== front) [front, back] = [back, front];
  front.src = picture(active);
  for (const [image, visible] of [[front, true], [back, false]]) {
    image.style.opacity = visible ? '1' : '0';
    image.style.zIndex = visible ? '1' : '0';
    image.style.maskImage = 'none';
    image.style.maskSize = '';
    image.style.maskRepeat = '';
    image.style.maskPosition = '';
  }
  frameImage(front, active);
  resetHeroInput();
}

function restoreHero(scene) {
  active = Math.max(0, Math.min(scenes.length - 1, Number(scene) || 0));
  setContent();
  if (active === scenes.length - 1) prepareCtaDecor();
  settleHero();
  warmNext();
}

let wheelTime = -Infinity;
let wheelDelta = 0;
let wheelUsed = false;
hero.addEventListener('wheel', event => {
  const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
  if (workProcess.experienceReady()) {
    event.preventDefault();
    const now = performance.now();
    const fresh = now - wheelTime > 180;
    wheelTime = now;
    workProcess.exitExperience(experienceDeck.scroll(delta * (event.deltaMode ? 16 : 1), fresh));
    return;
  }
  if (workProcess.allowsNativeScroll(delta)) return;
  event.preventDefault();
  const now = performance.now();
  if (now - wheelTime > 180) {
    wheelDelta = 0;
    wheelUsed = false;
  }
  wheelTime = now;
  if (wheelUsed) return;
  wheelDelta += delta * (event.deltaMode ? 16 : 1);
  if (Math.abs(wheelDelta) >= 55) {
    wheelUsed = true;
    step(Math.sign(wheelDelta));
  }
}, {passive:false});

let touchStart;
hero.addEventListener('touchstart', event => {
  touchStart = event.touches.length === 1 ? event.touches[0] : null;
  if (workProcess.experienceReady()) experienceDeck.startTouch(event);
}, {passive:true});
hero.addEventListener('touchmove', event => {
  if (workProcess.experienceReady()) { experienceDeck.moveTouch(event); return; }
  if (touchStart && workProcess.allowsNativeScroll(0) &&
      !workProcess.allowsNativeScroll(-1) && event.touches[0].clientY > touchStart.clientY + 8 &&
      event.cancelable) event.preventDefault();
}, {passive:false});
hero.addEventListener('touchcancel', () => { touchStart = null; experienceDeck.endTouch(); });
hero.addEventListener('touchend', event => {
  if (workProcess.experienceReady()) { workProcess.exitExperience(experienceDeck.endTouch()); touchStart = null; return; }
  if (!touchStart) return;
  const touch = event.changedTouches[0];
  const x = touchStart.clientX - touch.clientX;
  const y = touchStart.clientY - touch.clientY;
  touchStart = null;
  const delta = Math.abs(x) > Math.abs(y) ? x : y;
  if (Math.abs(delta) > 48 && !workProcess.allowsNativeScroll(delta)) step(Math.sign(delta));
});
document.addEventListener('keydown', event => {
  const directions = {ArrowDown:1, ArrowRight:1, PageDown:1, ArrowUp:-1, ArrowLeft:-1, PageUp:-1};
  if (!(event.key in directions) || event.altKey || event.metaKey || event.ctrlKey) return;
  if (workProcess.experienceReady()) { event.preventDefault(); workProcess.exitExperience(experienceDeck.scroll(directions[event.key] * (event.key.startsWith('Page') ? innerWidth * .8 : 120))); return; }
  if (workProcess.allowsNativeScroll(directions[event.key])) {
    event.preventDefault();
    document.querySelector('.workflow').scrollBy({top: directions[event.key] * (event.key.startsWith('Page') ? innerHeight * .85 : 72)});
    return;
  }
  event.preventDefault();
  if (!event.repeat) step(directions[event.key]);
});
mobile.addEventListener('change', () => {
  setContent();
  updateFraming();
});
reduced.addEventListener('change', setRibbon);
setContent();
frameImage(front, 0);
warmNext();

/* Shared page lifecycle: BFCache, history navigation and visibility recovery. */
const pageStateKey = 'slepzof-home-position-v1';
function savePagePosition() {
  const snapshot = {scene: active, skills: skillsDeck.snapshot(), workflow: workProcess.snapshot(), industry: industryMotion.snapshot()};
  try {
    history.replaceState({...history.state, [pageStateKey]: snapshot}, '');
    sessionStorage.setItem(pageStateKey, JSON.stringify(snapshot));
  } catch (_) { /* BFCache still preserves the live document if storage is unavailable. */ }
}

function readPagePosition() {
  try {
    const nav = performance.getEntriesByType('navigation')[0];
    if (nav?.type === 'back_forward') return history.state?.[pageStateKey] ?? JSON.parse(sessionStorage.getItem(pageStateKey) || 'null');
    if (nav?.type === 'navigate' && document.referrer) {
      const ref = new URL(document.referrer);
      const base = new URL('./', location.href);
      if (ref.origin === base.origin && ref.pathname.startsWith(base.pathname) && ref.pathname !== base.pathname && ref.pathname !== base.pathname + 'index.html') {
        return JSON.parse(sessionStorage.getItem(pageStateKey) || 'null');
      }
    }
  } catch (_) {}
  return null;
}

function restorePagePosition(snapshot) {
  restoreHero(snapshot.scene);
  skillsDeck.restore(snapshot.skills || {open:false, position:0});
  workProcess.restore(snapshot.workflow || {open:false, position:0});
  if (snapshot.industry) industryMotion.restore(snapshot.industry);
}

function resumePage(replay = false) {
  resetHeroInput();
  updateFraming();
  if (active === 0 && !reduced.matches) {
    if (!marquee || marquee.playState === 'idle' || marquee.playState === 'finished') setRibbon();
    else if (marquee.playState === 'paused') marquee.play();
  }
  industryMotion.resume(replay);
}

const savedPagePosition = readPagePosition();
if (savedPagePosition) {
  restorePagePosition(savedPagePosition);
  requestAnimationFrame(() => { if (savedPagePosition.workflow?.open) workProcess.restore(savedPagePosition.workflow); resumePage(true); });
}

window.addEventListener('pagehide', () => {
  industryMotion.suspend();
  marquee?.pause();
  if (switching) settleHero();
  skillsDeck.settle();
  workProcess.settle();
  savePagePosition();
});

window.addEventListener('pageshow', event => {
  if (event.persisted) {
    if (switching) settleHero();
    skillsDeck.settle();
    workProcess.settle();
    resumePage(true);
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    industryMotion.suspend();
    marquee?.pause();
  } else {
    resumePage(false);
  }
});
