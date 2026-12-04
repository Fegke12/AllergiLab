import { anatomyAreas, roomPositions } from './atlas-layout';
import { events, foods, illnesses, monthNames, reactionStages, roomNotes, seasons } from './exhibit-data';
import { asset, icon, picture, section } from './ui';

const doctor = () => section('doctor', '', 'Кто такой аллерголог?', '', `
  <div class="doctor-layout">
    <figure class="doctor-photo">${picture('doctor-consult.webp', 'Врач беседует с пациентом на консультации')}
      <figcaption>Консультация начинается с рассказа пациента</figcaption>
    </figure>
    <div class="doctor-text">
      <p class="editorial-lead">Аллерголог-иммунолог выясняет, на что и при каких условиях реагирует организм. Аллергология изучает причины, механизмы и проявления таких реакций.</p>
      <dl class="doctor-roles">
        <div><dt>Диагностика</dt><dd>Врач сопоставляет историю симптомов, обследование и результаты исследований. Проверяет, объясняет ли предполагаемый аллерген то, что происходит с пациентом.</dd></div>
        <div><dt>Лечение</dt><dd>Врач составляет план вместе с пациентом, обсуждает цели лечения и оценивает, помогает ли оно контролировать симптомы.</dd></div>
        <div><dt>Профилактика</dt><dd>Помогает понять, в каких ситуациях может возникнуть реакция и как снизить риск повторного контакта с её причиной.</dd></div>
      </dl>
    </div>
  </div>`, 'doctor');

const antibody = '<path d="M0 10V-4m0 1-13-15M0-3l13-15" fill="none" stroke="#e3f58b" stroke-width="5" stroke-linecap="round"/><path d="m-15-16-3-4m33 4 3-4" stroke="#f3ffbd" stroke-width="3" stroke-linecap="round"/>';
const antigen = '<path d="M-16-4-10-16 0-13 9-17 17-8 12 0 17 10 5 15-1 9-10 14-17 8-12 0Z" fill="#d5caf5" stroke="#f2eaff" stroke-width="1.7"/><path d="m-8-4 7-5 9 5-2 10H-5Z" fill="#9c88d1"/>';

function reactionGraphic() {
  const antibodies = [[171, 188, -36], [233, 152, -20], [303, 140, -8], [364, 148, 14], [428, 168, 27], [483, 205, 48]];
  const granules = [[193, 252, 8], [218, 228, 5], [257, 227, 11], [283, 276, 7], [316, 223, 9], [343, 261, 5], [370, 208, 8], [404, 228, 9], [448, 254, 5], [473, 275, 10], [226, 304, 8], [252, 350, 6], [310, 366, 10], [374, 342, 7], [433, 333, 6], [436, 299, 4], [354, 191, 6], [326, 311, 7], [178, 290, 5], [276, 188, 6], [399, 282, 7]];
  return `<svg class="reaction-art" viewBox="0 0 660 415" role="img" aria-labelledby="reaction-art-title">
    <title id="reaction-art-title">Учебная модель тучной клетки. Изменения отмечены в описании этапов</title>
    <defs>
      <radialGradient id="cell-skin" cx="45%" cy="32%" r="72%"><stop stop-color="#6d6a80"/><stop offset=".56" stop-color="#4b485d"/><stop offset="1" stop-color="#292a37"/></radialGradient>
      <radialGradient id="cell-core"><stop stop-color="#756287"/><stop offset="1" stop-color="#393544"/></radialGradient>
      <pattern id="cell-grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#e9defd" opacity=".1"/></pattern>
      <linearGradient id="cell-edge"><stop stop-color="#9f9cad"/><stop offset=".65" stop-color="#c6b5d8"/><stop offset="1" stop-color="#6d687e"/></linearGradient>
    </defs>
    <rect width="660" height="415" fill="url(#cell-grid)"/>
    <path d="M12 47V12h35m566 0h35v35M12 368v35h35m566 0h35v-35" fill="none" stroke="#9692a6" opacity=".55"/>
    <g class="cell-body">
      <path d="M141 234c17-41 64-77 108-89 84-22 146-8 204 27 52 32 88 78 66 137-19 52-84 81-162 85-97 5-173-14-213-66-21-26-16-65-3-94Z" fill="url(#cell-skin)" stroke="url(#cell-edge)" stroke-width="2.5"/>
      <path d="M152 243c31-58 101-96 182-93 72 3 133 26 170 77 19 28 22 54 8 81M147 318c33 54 116 76 202 70 76-5 135-29 157-65" fill="none" stroke="#a992bd" stroke-width="1.2" opacity=".6"/>
      <path d="M260 294c-7-32 19-64 61-64s69 29 62 60c-9 37-54 57-95 39-12-5-23-20-28-35Z" fill="url(#cell-core)" stroke="#9b84aa" stroke-width="1.3"/>
      <path d="M275 301c25 14 67 15 89-11m-78-14c10-21 56-27 75 0" fill="none" stroke="#a488ae" opacity=".56"/>
      ${granules.map(([x, y, r]) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#817095" stroke="#b59dc8" opacity=".75"/><circle cx="-1.6" cy="-1.5" r="${r * 0.41}" fill="#dbc5ec" opacity=".58"/></g>`).join('')}
    </g>
    <g class="cell-ige">${antibodies.map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})">${antibody}</g>`).join('')}</g>
    <g class="cell-antigens">
      <g class="cell-antigen cell-antigen-main"><g transform="translate(319 85) rotate(-17)">${antigen}</g></g>
      <g class="cell-antigen cell-antigen-faint"><g transform="translate(215 63) scale(.64) rotate(25)">${antigen}</g></g>
      <g class="cell-antigen cell-antigen-faint"><g transform="translate(464 82) scale(.70) rotate(47)">${antigen}</g></g>
    </g>
    <g class="cell-mediators">
      ${[[318,98],[348,99],[377,120],[389,82],[289,92],[335,59],[405,115],[270,76],[375,53],[416,65],[304,55],[455,126],[490,149],[267,130],[237,108]].map(([x,y],i) => `<path style="--i:${i}" d="M${x} ${y-4}l4 4-4 4-4-4Z" fill="#f1a886" stroke="#fff0c6" stroke-width=".65"/>`).join('')}
      <path d="M324 129c6-23 27-48 59-65m-83 72c-9-24-19-39-45-51" fill="none" stroke="#edb6a4" opacity=".6" stroke-dasharray="3 6"/>
    </g>
    <g class="cell-response"><path d="M97 305c12 33 49 67 96 76m280-7c50-13 92-47 104-89m-492 27c10 38 43 75 89 87m327-10c49-16 91-50 103-101" fill="none" stroke="#eda48e" opacity=".75" stroke-width="2" stroke-dasharray="3 7"/></g>
  </svg>`;
}

const reaction = () => section('reaction', '', 'Как начинается аллергия',
  'Разберите один из механизмов аллергии — реакцию с участием антител IgE.', `
  <div class="reaction-workbench" data-stage="0">
    <div class="reaction-plate">${reactionGraphic()}
      <ul class="reaction-legend" aria-label="Условные обозначения"><li><span class="legend-allergen"></span>Аллерген</li><li><span class="legend-ige"></span>IgE</li><li><span class="legend-mediator"></span>Медиаторы</li></ul>
    </div>
    <div class="reaction-controls">
      <ol class="reaction-steps" aria-label="Этапы реакции">${reactionStages.map((step, index) => `<li><button type="button" data-stage-button="${index}" aria-pressed="${index === 0}"><span>${index + 1}</span>${step.title}</button></li>`).join('')}</ol>
      <div class="reaction-copy" aria-live="polite"><h3>${reactionStages[0].title}</h3><p>${reactionStages[0].detail}</p></div>
      <button type="button" class="rounded-button" id="play-reaction">${icon('play')}<span>Воспроизвести этапы</span></button>
    </div>
  </div>`, 'reaction');

function historyEntry(index: number) {
  const event = events[index];
  return `<figure class="archive-image" data-archive="${index}">${picture(event.image, event.alt)}<figcaption>${event.caption}</figcaption></figure>
  <div class="archive-note" data-archive="${index}"><p class="archive-date">${event.date}</p><h3>${event.name}</h3><p>${event.detail}</p><a class="text-link" href="${event.source}" target="_blank" rel="noreferrer">Об историческом источнике ${icon('arrow')}</a></div>`;
}

const history = () => section('history', '', 'История аллергологии', 'От ранних наблюдений — к эксперименту.', `
  <div class="archive">
    <div class="archive-track" role="group" aria-label="Исторические события">${events.map((event, index) => `<button type="button" aria-pressed="${index === 0}" aria-controls="archive-stage" data-history="${index}"><span></span>${event.short}</button>`).join('')}</div>
    <div id="archive-stage" class="archive-stage" aria-live="polite">${historyEntry(0)}</div>
  </div>`, 'history');

const foodPanel = () => `<div class="food-panel"><div class="food-panel-intro"><h3>Пищевая аллергия</h3><p>В продуктах могут быть белки, на которые иммунная система отвечает аллергической реакцией. При похожих симптомах причины бывают разными. Врач учитывает состав блюда и повторяемость реакции.</p></div>
  <div class="food-samples" aria-label="Примеры продуктов">${foods.map((food, index) => `<button type="button" data-food="${index}" aria-pressed="${index === 0}">${picture(food.image, '')}<span>${food.title}</span></button>`).join('')}</div>
  <div class="food-note" aria-live="polite"><h4>${foods[0].title}</h4><p>${foods[0].text}</p></div>
  <details class="display-details"><summary>Другие примеры продуктов</summary><p>Примеры для обсуждения с аллергологом включают цитрусовые, ягоды, абрикосы, персики, гранаты, томаты, свёклу, бобовые, морковь, приправы, грибы, мёд, сыры, гречку, сливы, кабачки, тыкву и картофель. Один и тот же продукт переносится людьми по-разному.</p></details>
  </div>`;

const roomPanel = () => `<div class="room-layout"><div class="room-view">
    ${picture('room.webp', 'Разрез комнаты с кроватью, ковром, кошкой на диване, пятном под окном и кормом у открытой тумбы')}
    ${Object.entries(roomPositions).map(([id, point]) => `<button class="hotspot" type="button" data-room="${id}" style="--x:${point.x}%;--y:${point.y}%" aria-label="Исследовать объект: ${roomNotes[id].name}" aria-pressed="false">${icon('plus')}</button>`).join('')}
    </div><div class="room-info"><h3>Аллергены дома</h3><p>Рассмотрите комнату и выберите участок. Находки сохраняются, пока открыта страница.</p>
    <p class="room-progress" aria-live="polite">Изучено 0 из 5 объектов</p>
    <div class="room-options" role="group" aria-label="Предметы комнаты">${Object.entries(roomNotes).map(([id, item]) => `<button type="button" data-room="${id}" aria-pressed="false">${item.name}</button>`).join('')}</div>
    <div class="room-note" aria-live="polite"><h4>Выберите объект</h4><p>Метки на иллюстрации и список показывают одни и те же места.</p></div>
  </div></div>`;

function monthEntry(index: number) {
  const item = seasons[index];
  if (!item) return `<div class="month-content month-idle"><p class="month-phase">${monthNames[index]}</p><h4>Вне типичного сезона</h4><p>В умеренной части России в это время обычно мало пыльцы перечисленных растений. Фактический уровень зависит от места и погоды.</p></div>`;
  const views: [string, string][] = [[item.image, item.plant]];
  if (item.companion) views.push(item.companion);
  return `<div class="month-photos">${views.map(([file, plant]) => `<figure class="month-image">${picture(file, plant)}<figcaption>${plant}</figcaption></figure>`).join('')}</div>
    <div class="month-content"><p class="month-phase">${item.phase} · ${monthNames[index]}</p><h4>${item.name}</h4><p>${item.detail}</p></div>`;
}

const seasonPanel = () => `<div class="season-panel"><div class="season-intro"><h3>Календарь цветения</h3><p>Примерные волны пыления для умеренной части России. Погода, широта и местные растения сдвигают их начало и конец.</p></div>
  <div class="month-grid" role="group" aria-label="Выбрать месяц">${monthNames.map((name, index) => `<button type="button" aria-label="${name}" aria-pressed="${index === 4}" data-month="${index}" data-period="${index >= 2 && index <= 4 ? 'trees' : index >= 5 && index <= 6 ? 'grass' : index >= 7 && index <= 9 ? 'weed' : 'off'}">${name.slice(0, 3)}</button>`).join('')}</div>
  <div class="month-key"><span>Деревья</span><span>Злаки</span><span>Сорные травы</span></div>
  <div class="month-stage" aria-live="polite">${monthEntry(4)}</div></div>`;

const medicinePanel = () => `<div class="medicine-layout"><figure>${picture('medicine.webp', 'Таблетки разных форм в упаковках')}</figure><div><h3>Реакции на лекарства</h3>
  <p>Побочное действие, непереносимость и лекарственная аллергия могут выглядеть похоже. При аллергии иммунная система реагирует на лекарство или вещества, которые образуются при его переработке в организме. Важно, когда возникли симптомы, какие ещё средства принимались и чем закончилась реакция.</p>
  <dl><div><dt>Антибактериальные средства</dt><dd>Например, пенициллины и другие бета-лактамы, некоторые сульфаниламиды и ванкомицин. Нежелательные реакции на эти группы могут иметь разные механизмы.</dd></div><div><dt>Обезболивающие и НПВС</dt><dd>Аспирин, диклофенак, ибупрофен и пиразолоны, например метамизол. Некоторые реакции на НПВС возникают без участия IgE.</dd></div><div><dt>Местные анестетики</dt><dd>Прокаин и лидокаин — примеры местных анестетиков. Похожие жалобы в момент обезболивания могут иметь разные причины.</dd></div></dl>
  </div></div>`;

const insectPanel = () => `<div class="insect-panel"><h3>Инсектная аллергия</h3><div class="insect-plates"><figure>${picture('honeybee.webp', 'Медоносная пчела крупным планом')}<figcaption>Пчела</figcaption></figure><figure>${picture('wasp.webp', 'Оса крупным планом')}<figcaption>Оса</figcaption></figure><figure>${picture('mosquito.webp', 'Комар крупным планом')}<figcaption>Комар</figcaption></figure></div>
  <div class="insect-text"><div><h4>Яд</h4><p>Белки яда пчёл и ос попадают в организм при ужалении. Обычная местная реакция ограничивается областью ужаления, а системная может затронуть несколько частей тела.</p></div><div><h4>Слюна и частицы</h4><p>У кровососущих насекомых реакцию могут вызывать компоненты слюны. Другой путь — вдыхание частиц насекомых, например с домашней пылью. При попадании частиц в пищу обстоятельства контакта тоже имеют значение.</p></div></div></div>`;

const groups = [
  ['food', 'Пищевая', foodPanel], ['room', 'Бытовая', roomPanel], ['season', 'Пыльцевая', seasonPanel],
  ['medicine', 'Лекарственная', medicinePanel], ['insect', 'Инсектная', insectPanel],
] as const;

const allergens = () => section('allergens', '', 'Где встречаются аллергены', 'Выберите среду и рассмотрите возможные источники.', `
  <div class="allergen-tabs" role="tablist" aria-label="Виды аллергии">${groups.map(([id, title], index) => `<button type="button" id="tab-${id}" data-allergen="${id}" role="tab" aria-controls="allergen-${id}" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}">${title}</button>`).join('')}</div>
  ${groups.map(([id, , panel], index) => `<div role="tabpanel" id="allergen-${id}" aria-labelledby="tab-${id}" class="allergen-panel" ${index > 0 ? 'hidden' : ''}>${panel()}</div>`).join('')}`, 'allergens');

function anatomyEntry(index: number) {
  const item = illnesses[index];
  return `<p class="anatomy-system">${item.system}</p><h3>${item.name}</h3><p>${item.detail}</p>
    ${item.id === 'anaphylaxis' ? '<p class="anatomy-urgent"><strong>При подозрении на анафилаксию нужна экстренная помощь.</strong> В России вызовите 112 или 103.</p>' : ''}`;
}

function anatomyHighlights(index: number) {
  return anatomyAreas[illnesses[index].id].map(({x,y,w,h}) => `<span style="--x:${x}%;--y:${y}%;--w:${w}%;--h:${h}%"></span>`).join('');
}

const atlasPoints = [
  { index: 0, label: 'Кожа', x: 24, y: 55 }, { index: 2, label: 'Глаза', x: 36.5, y: 9.5 },
  { index: 1, label: 'Нос', x: 64, y: 14 }, { index: 5, label: 'Горло', x: 50, y: 24 },
  { index: 4, label: 'Бронхи', x: 42, y: 41 }, { index: 6, label: 'Несколько систем', x: 55, y: 50 },
  { index: 3, label: 'Кожа и волдыри', x: 82, y: 65 },
];

const anatomy = () => section('anatomy', '', 'Проявления аллергии', 'Изучите, какие ткани и системы могут быть затронуты.', `
  <div class="atlas-layout"><figure class="atlas-figure"><div class="atlas-body">
    ${picture('anatomy.webp', 'Учебная модель человеческого тела с видимыми дыхательными путями, лёгкими, сердцем и органами пищеварения')}
    <div class="atlas-highlights" aria-hidden="true">${anatomyHighlights(0)}</div>
    <svg class="atlas-leaders" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M37 9.5 46 10.1M64 14 50 12.5" /></svg>
    ${atlasPoints.map(({index,label,x,y}) => `<button class="hotspot atlas-point" type="button" style="--x:${x}%;--y:${y}%" data-illness="${index}" aria-label="Область на модели: ${label}" aria-pressed="${index === 0}">${icon('plus')}</button>`).join('')}
    </div><figcaption>Учебная иллюстрация · выбор места меняет описание</figcaption></figure>
    <div class="atlas-info"><div class="atlas-options" role="group" aria-label="Проявления аллергии">${illnesses.map((item, index) => `<button type="button" data-illness="${index}" aria-pressed="${index === 0}">${item.name}${icon('arrow')}</button>`).join('')}</div>
    <div class="anatomy-note" aria-live="polite">${anatomyEntry(0)}</div></div>
  </div>`, 'anatomy');

export const keySections = () => doctor() + reaction() + history() + allergens() + anatomy();

function pressed(root: HTMLElement, selector: string, value: string) {
  for (const button of root.querySelectorAll<HTMLButtonElement>(`button[${selector}]`)) {
    button.setAttribute('aria-pressed', String(button.getAttribute(selector) === value));
  }
}

function buttonClick(root: HTMLElement, selector: string, action: (value: string) => void) {
  root.addEventListener('click', (event) => {
    const button = (event.target as Element).closest(`button[${selector}]`);
    if (button && root.contains(button)) action(button.getAttribute(selector)!);
  });
}

export function bindExhibits() {
  const workbench = document.querySelector<HTMLElement>('.reaction-workbench')!;
  const copy = workbench.querySelector<HTMLElement>('.reaction-copy')!;
  const play = workbench.querySelector<HTMLButtonElement>('#play-reaction')!;
  let stage = 0;
  let timer: number | undefined;
  function chooseStage(index: number) {
    stage = index;
    workbench.dataset.stage = String(index);
    pressed(workbench, 'data-stage-button', String(index));
    copy.querySelector('h3')!.textContent = reactionStages[index].title;
    copy.querySelector('p')!.textContent = reactionStages[index].detail;
  }
  function stopStages() {
    clearInterval(timer);
    timer = undefined;
    play.innerHTML = `${icon('play')}<span>Воспроизвести этапы</span>`;
  }
  buttonClick(workbench, 'data-stage-button', (index) => { stopStages(); chooseStage(Number(index)); });
  play.addEventListener('click', () => {
    if (timer !== undefined) { stopStages(); return; }
    chooseStage(0);
    play.innerHTML = `${icon('pause')}<span>Остановить</span>`;
    timer = window.setInterval(() => { if (stage === reactionStages.length - 1) stopStages(); else chooseStage(stage + 1); }, 4600);
  });
  const playbackVisibility = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting && timer !== undefined) stopStages(); });
  playbackVisibility.observe(workbench);
  document.addEventListener('visibilitychange', () => { if (document.hidden && timer !== undefined) stopStages(); });

  const archive = document.querySelector<HTMLElement>('.archive')!;
  buttonClick(archive, 'data-history', (value) => {
    if (archive.querySelector(`[aria-pressed="true"][data-history="${value}"]`)) return;
    archive.querySelector('.archive-stage')!.innerHTML = historyEntry(Number(value));
    pressed(archive, 'data-history', value);
  });

  const gallery = document.getElementById('allergens')!;
  const tabs = Array.from(gallery.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  function selectTab(button: HTMLButtonElement, moveFocus = false) {
    for (const tab of tabs) {
      const active = tab === button;
      tab.tabIndex = active ? 0 : -1;
      tab.setAttribute('aria-selected', String(active));
      document.getElementById(tab.getAttribute('aria-controls')!)!.hidden = !active;
    }
    if (moveFocus) button.focus();
  }
  for (const [index, tab] of tabs.entries()) {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (event) => {
      const next = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      selectTab(tabs[next], true);
    });
  }
  buttonClick(gallery, 'data-food', (value) => {
    const item = foods[Number(value)];
    pressed(gallery, 'data-food', value);
    gallery.querySelector('.food-note h4')!.textContent = item.title;
    gallery.querySelector('.food-note p')!.textContent = item.text;
  });
  const found = new Set<string>();
  buttonClick(gallery, 'data-room', (id) => {
    found.add(id);
    for (const visited of gallery.querySelectorAll<HTMLButtonElement>(`button[data-room="${id}"]`)) visited.classList.add('found');
    pressed(gallery, 'data-room', id);
    gallery.querySelector('.room-progress')!.textContent = `Изучено ${found.size} из ${Object.keys(roomNotes).length} объектов`;
    const detail = gallery.querySelector('.room-note')!;
    const photo = id === 'bed' ? picture('dust-mite.webp', 'Микрофотография клеща домашней пыли')
      : id === 'cabinet' ? picture('cockroach.webp', 'Таракан крупным планом') : '';
    detail.innerHTML = `<h4>${roomNotes[id].tag}</h4><p>${roomNotes[id].text}</p>${photo}`;
  });
  buttonClick(gallery, 'data-month', (value) => {
    pressed(gallery, 'data-month', value);
    gallery.querySelector('.month-stage')!.innerHTML = monthEntry(Number(value));
  });

  const atlas = document.getElementById('anatomy')!;
  buttonClick(atlas, 'data-illness', (value) => {
    pressed(atlas, 'data-illness', value);
    atlas.querySelector('.atlas-highlights')!.innerHTML = anatomyHighlights(Number(value));
    atlas.querySelector('.anatomy-note')!.innerHTML = anatomyEntry(Number(value));
  });
}
