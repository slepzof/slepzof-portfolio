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

const overview = [
  ['6', 'лет опыта работы над дизайном продуктов'], ['264', 'завершённых проектов'],
  ['24', 'обученных с нуля специалиста'], ['52', 'сотрудника было в прямом подчинении'],
  ['160k+', 'привлечённых лидов для разных тематик'], ['5', 'лет создаю рекламные воронки и посевы'],
];
const projectMetrics = scenes.slice(1, -1).map(scene => scene.slice(5));
// The wide originals include artwork beyond the resting viewport.
// These approximate distances align landmarks at each shared edge.
const cityDistances = [1300, 1060, 1160, 1110, 1250, 1230, 1120, 900, 1080, 860];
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
  let scale = Math.max(art.clientWidth / 1440, normalHeight / 600);
  let left = 0;
  if (isMobile) {
    const [offset, referenceWidth] = mobileFrames[index];
    const ratio = Math.max(art.clientWidth / 393, normalHeight / (referenceWidth * 600 / 1860));
    scale = referenceWidth * ratio / 1860;
    left = offset * ratio;
  }
  const subject = focalBounds[index];
  let verticalScale = scale;
  let top = 0;
  if (subject) {
    const [x0, y0, x1, y1] = subject;
    if (isMobile) {
      scale = Math.min(scale, (art.clientWidth - 12) / (x1 - x0));
      left = Math.max(art.clientWidth - 1860 * scale, 6 - x0 * scale,
        Math.min(left, 0, art.clientWidth - 6 - x1 * scale));
    }
    verticalScale = Math.max(normalHeight / 600, Math.min(scale, normalHeight / (y1 - y0 + 18)));
    const lower = Math.max(normalHeight - 600 * verticalScale, 8 - y0 * verticalScale);
    const upper = Math.min(0, normalHeight - 8 - y1 * verticalScale);
    top = Math.min(0, Math.max(lower, upper));
  }
  const width = 1860 * scale;
  Object.assign(image.style, {
    left: left + 'px',
    top: top + 'px',
    width: width + 'px',
    height: 600 * verticalScale + 'px',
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

function setRibbon() {
  marquee?.cancel();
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
    const start = Math.max(0, active - (mobile.matches ? 1 : 4));
    track.replaceChildren(createMetrics(projectMetrics.slice(start), active - 1 - start));
  }
}

function setContent() {
  const [, , label, heading, body] = scenes[active];
  const isFirst = active === 0;
  const isFinal = active === scenes.length - 1;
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
    ? (mobile.matches ? 'Соединяю дизайн, продукт, маркетинг и код, чтобы превращать идеи в рабочие продукты, решать реальные задачи бизнеса и создавать условия для его масштабирования.' : initial[2])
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
  const target = active + direction;
  if (switching || performance.now() < readyAt || !scenes[target]) return;
  switching = true;
  try {
    back.style.opacity = '0';
    front.style.zIndex = '0';
    back.style.zIndex = '1';
    frameImage(back, target);
    back.src = picture(target);
    await Promise.all([back.decode(), target === scenes.length - 1 ? prepareCtaDecor() : null]);
    const duration = reduced.matches ? 0 : 1050;
    const motion = { duration, easing: 'cubic-bezier(.43,.05,.22,.98)', fill: 'forwards' };
    const leftImage = direction > 0 ? front : back;
    const rightImage = direction > 0 ? back : front;
    const leftEdge = parseFloat(leftImage.style.left);
    const rightEdge = parseFloat(rightImage.style.left);
    const leftWidth = parseFloat(leftImage.style.width);
    const seam = Math.min(230, art.clientWidth * .32);
    const stride = cityDistances[Math.min(active, target)] * leftWidth / 1860;
    const distance = leftEdge + Math.min(stride, leftWidth - seam) - rightEdge;
    const offset = px => 'translateX(' + px + 'px)';
    leftImage.style.zIndex = '0';
    rightImage.style.zIndex = '1';
    leftImage.style.opacity = '1';
    rightImage.style.opacity = '1';
    rightImage.style.maskImage = 'linear-gradient(to right, transparent, rgba(0,0,0,.15) ' + seam * .25 + 'px, rgba(0,0,0,.85) ' + seam * .75 + 'px, black ' + seam + 'px)';
    rightImage.style.maskSize = 'calc(100% + ' + seam + 'px) 100%';
    rightImage.style.maskRepeat = 'no-repeat';
    const leftKeyframes = [{transform:offset(0)}, {transform:offset(-distance)}];
    const rightKeyframes = [
      {transform:offset(distance), maskPosition:'0px 0px'},
      {transform:offset(0), maskPosition:-seam + 'px 0px'},
    ];
    if (direction < 0) {
      leftKeyframes.reverse();
      rightKeyframes.reverse();
    }
    const panLeft = leftImage.animate(leftKeyframes, motion);
    const panRight = rightImage.animate(rightKeyframes, motion);
    const turnBlur = duration ? art.animate([
      {filter:'blur(0px)'},
      {filter:'blur(6px)', offset:.4},
      {filter:'blur(5px)', offset:.64},
      {filter:'blur(0px)'},
    ], {duration, easing:'ease-in-out'}) : null;
    const textOut = copy.animate([{opacity:1}, {opacity:1, offset:.2}, {opacity:0}], {...motion, duration:duration * .6});
    const layoutChanges = active === scenes.length - 1 || target === scenes.length - 1;
    await (layoutChanges ? panRight.finished : textOut.finished);
    active = target;
    setContent();
    textOut.cancel();
    copy.animate([{opacity:0}, {opacity:1}], {duration:duration * .4, easing:'ease-out'});
    await panRight.finished;
    back.style.opacity = '1';
    front.style.opacity = '0';
    panLeft.cancel();
    panRight.cancel();
    turnBlur?.cancel();
    rightImage.style.maskImage = 'none';
    [front, back] = [back, front];
    warmNext();
  } catch (error) {
    console.error('Не удалось загрузить сцену', error);
  } finally {
    readyAt = performance.now() + 450;
    switching = false;
  }
}

let wheelTime = -Infinity;
let wheelDelta = 0;
let wheelUsed = false;
hero.addEventListener('wheel', event => {
  event.preventDefault();
  const now = performance.now();
  if (now - wheelTime > 180) {
    wheelDelta = 0;
    wheelUsed = false;
  }
  wheelTime = now;
  if (wheelUsed) return;
  const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
  wheelDelta += delta * (event.deltaMode ? 16 : 1);
  if (Math.abs(wheelDelta) >= 55) {
    wheelUsed = true;
    step(Math.sign(wheelDelta));
  }
}, {passive:false});

let touchStart;
hero.addEventListener('touchstart', event => {
  touchStart = event.touches.length === 1 ? event.touches[0] : null;
}, {passive:true});
hero.addEventListener('touchend', event => {
  if (!touchStart) return;
  const touch = event.changedTouches[0];
  const x = touchStart.clientX - touch.clientX;
  const y = touchStart.clientY - touch.clientY;
  touchStart = null;
  const delta = Math.abs(x) > Math.abs(y) ? x : y;
  if (Math.abs(delta) > 48) step(Math.sign(delta));
});
document.addEventListener('keydown', event => {
  const directions = {ArrowDown:1, ArrowRight:1, PageDown:1, ArrowUp:-1, ArrowLeft:-1, PageUp:-1};
  if (!(event.key in directions) || event.altKey || event.metaKey || event.ctrlKey) return;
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
