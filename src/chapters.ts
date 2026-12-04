import { asset, section } from './ui';

const preparation = [
  ['Когда появились симптомы?', 'Вспомните, когда это произошло впервые, как долго продолжалось и что вы заметили.'],
  ['При каких обстоятельствах?', 'Где вы находились и что происходило в тот момент? Важны еда, лекарства, уборка, прогулка или контакт с животным.'],
  ['Как часто это повторяется?', 'Отметьте для себя, был ли это один случай или неприятные ощущения возвращаются.'],
  ['Есть ли сезонность?', 'Подумайте, связано ли это с определёнными месяцами, цветением растений или временем, проведённым дома.'],
  ['Были ли похожие заболевания в семье?', 'На приёме полезно рассказать об известных случаях аллергии, астмы или атопического дерматита у близких родственников.'],
];

const workRoles = [
  ['Консультирует', 'Собирает историю симптомов и сверяет её с результатами осмотра.'],
  ['Выбирает исследования', 'Назначает анализы и обследования, которые отвечают на конкретный клинический вопрос.'],
  ['Оценивает аллергообследование', 'Проводит или организует пробы и сопоставляет результат с реальными симптомами.'],
  ['Составляет план лечения', 'Обсуждает с пациентом способы уменьшить риск реакций, лечение и последующее наблюдение.'],
  ['Работает с коллегами', 'При необходимости подключает педиатра, дерматолога, пульмонолога или ЛОР-врача.'],
  ['Ведёт документацию', 'Фиксирует жалобы, результаты, решение и план, чтобы к ним можно было вернуться.'],
];

const qualities = [
  ['Аналитическое мышление', 'Сопоставлять обстоятельства, время реакции и результаты тестов.'],
  ['Хорошая память', 'Замечать повторяющиеся детали и уверенно ориентироваться в большом числе возможных причин.'],
  ['Работа с информацией', 'Разбирать историю болезни, заключения коллег и медицинские данные.'],
  ['Ответственность', 'Объяснять решения и учитывать риски конкретного обследования.'],
  ['Стремление учиться', 'Следить за исследованиями и обновлением клинических рекомендаций.'],
];

const appointments = [
  {
    label: 'Анамнез',
    title: 'Врач расспрашивает о симптомах',
    text: 'Как началась реакция, с чем она могла совпасть и повторялась ли в похожих условиях? Врач уточняет перенесённые заболевания, принимаемые лекарства и семейную историю. Ответы помогают выбрать, какую версию проверить первой.',
    photo: 'doctor-consult.webp',
    alt: 'Врач беседует с пациентом на приёме',
  },
  {
    label: 'Осмотр',
    title: 'Сопоставляет жалобы с осмотром',
    text: 'Врач осматривает кожу и слизистые, обращает внимание на покраснение, высыпания и отёк. При необходимости он оценивает лимфоузлы. При жалобах на дыхание может выслушать лёгкие, чтобы заметить свист или другие изменения.',
    photo: 'doctor-exam.webp',
    alt: 'Врач проводит осмотр пациента',
  },
  {
    label: 'Исследования',
    title: 'Решает, какие версии проверить',
    text: 'После беседы и осмотра врач при необходимости выбирает исследования. Например, кожная проба или анализ крови могут показать чувствительность к определённому веществу. Результат оценивают вместе с историей симптомов.',
    photo: 'lab.webp',
    alt: 'Медицинская работа в лаборатории',
  },
];

const diagnosis = [
  {
    label: 'Кожные пробы',
    title: 'Быстрая местная реакция',
    question: 'Реагирует ли кожа на выбранный аллерген?',
    text: 'В клинике специалист наблюдает за местным ответом кожи и сравнивает его с контрольными пробами. Для быстрой реакции обычно используют прик-тест, в некоторых случаях — скарификационную пробу. Результаты помогают оценить сенсибилизацию.',
    photo: 'skin-test.webp',
    alt: 'Врач проводит прик-тест на предплечье',
  },
  {
    label: 'Кровь на IgE',
    title: 'Антитела к конкретному веществу',
    question: 'Есть ли специфические IgE к этому аллергену?',
    text: 'В лаборатории определяют антитела класса IgE, связанные с выбранным аллергеном. Врач использует результат вместе с описанием симптомов. Иногда специфические IgE обнаруживаются у человека, у которого контакт с веществом не вызывает симптомов.',
    photo: 'lab-equipment.webp',
    alt: 'Лабораторное оборудование для исследования образцов',
  },
  {
    label: 'Скарификационная',
    title: 'Кожная проба с поверхностной царапиной',
    question: 'Возникает ли быстрая реакция на коже?',
    text: 'Это вариант кожной пробы немедленного типа. От прик-теста её отличает способ контакта вещества с поверхностью кожи. Специалист оценивает местную реакцию и решает, связана ли она с жалобами.',
    photo: 'skin-test.webp',
    alt: 'Прик-тест как пример быстрой кожной пробы',
  },
  {
    label: 'Аппликационная',
    title: 'Замедленная контактная реакция',
    question: 'Связано ли воспаление кожи с веществом, которого она касалась?',
    text: 'Аппликационная проба помогает при подозрении на аллергический контактный дерматит. Специалист использует специальные наклейки с веществами и оценивает изменения кожи при последующих осмотрах. В качестве возможных причин проверяют, например, никель или компоненты косметики.',
    photo: 'patch-test.webp',
    alt: 'Наклейки с тестируемыми веществами для аппликационных проб',
  },
];

const education = [
  ['6', 'лет', 'Лечебное дело', 'Очный специалитет по направлению «Лечебное дело» даёт базовую подготовку будущего врача. Студенты изучают устройство организма, болезни и методы клинического обследования, проходят практику.'],
  ['2', 'года', 'Ординатура', 'В ординатуре по специальности «Аллергология и иммунология» врач углублённо изучает заболевания иммунной системы и осваивает ведение пациентов под руководством специалистов.'],
  ['8', 'лет', 'Сумма этапов', 'Шесть лет специалитета и два года ординатуры составляют восемь лет обучения по этому маршруту. После окончания ординатуры профессиональный допуск оформляется по правилам аккредитации.'],
  ['5', 'лет', 'Аккредитация', 'Периодическая аккредитация подтверждает право продолжать работу по специальности. Положение Минздрава России устанавливает прохождение аккредитации не реже одного раза в пять лет.'],
];

const library = [
  ['Принципы диагностики аллергических заболеваний', 'Л. А. Горячкина, Е. П. Терехова. Москва, РМАПО, 2012. 50 с.', 'https://irbis2.rmapo.ru/_UploadsFilesForIrbis/474d927007ddf723404d35939210974d.pdf'],
  ['Аллергические заболевания', 'В. Л. Мельников, Н. Н. Митрофанова, Л. В. Мельников. Пенза, Издательство ПГУ, 2015. 84, [4] с.', 'https://search.rsl.ru/ru/record/01008118621'],
];

const references = [
  ['Клинические рекомендации по бронхиальной астме', 'Минздрав России', 'https://cr.minzdrav.gov.ru/view-cr/359_3'],
  ['Аллергологическое тестирование', 'Американская академия аллергии, астмы и иммунологии', 'https://www.aaaai.org/tools-for-the-public/conditions-library/allergies/allergy-testing'],
  ['Диагностика пищевой аллергии', 'Европейская академия аллергологии и клинической иммунологии', 'https://eaaci.org/guidelines-position-papers/eaaci-guidelines-on-the-diagnosis-of-ige-mediated-food-allergy/'],
  ['Рекомендации по анафилаксии', 'Европейская академия аллергологии и клинической иммунологии', 'https://eaaci.org/guidelines-position-papers/eaaci-guidelines-anaphylaxis-2021-update/'],
  ['Описание ангиоотёка, 1882', 'Библиография работ Генриха Квинке, Deutsche Biographie', 'https://www.deutsche-biographie.de/downloadPDF?url=sfz103995.pdf'],
  ['Аппликационные пробы', 'Американская академия дерматологии', 'https://www.aad.org/public/diseases/eczema/types/contact-dermatitis/patch-testing-rash'],
  ['Пыльца берёзы повислой', 'Палинологическая база PalDat', 'https://www.paldat.org/en/pub/Betula_pendula/303759'],
  ['Сравнение сезонов пыления в Москве и Рязани', 'Бюллетень Московского общества испытателей природы', 'https://moip-bio.msu.ru/wp-content/uploads/posevina-bulletin-of-moscow-society-of-naturalists-122-4-2017.102-108.pdf'],
  ['Исследование гистамина, 1910', 'Генри Дейл и Патрик Лейдлоу', 'https://doi.org/10.1113/jphysiol.1910.sp001406'],
];

const glossary = [
  ['Аллерген', 'Вещество, которое может вызвать аллергическую реакцию у чувствительного к нему человека. Примеры — белки пыльцы, пищи или яда насекомых.'],
  ['Аллергия', 'Повышенная чувствительность, при которой иммунная система отвечает на определённое вещество и может вызывать симптомы. Реакции различаются по механизму, времени появления и тяжести.'],
  ['Аллергология', 'Область медицины, изучающая причины, механизмы, диагностику, лечение и профилактику аллергических заболеваний.'],
  ['Анамнез', 'Сведения об истории симптомов, перенесённых заболеваниях, контактах с возможными причинами и других обстоятельствах, которые врач уточняет на приёме.'],
  ['Анафилаксия', 'Быстро развивающаяся системная реакция, при которой могут серьёзно нарушаться дыхание или кровообращение. При подозрении на анафилаксию нужна экстренная помощь.'],
  ['Ангиоотёк', 'Внезапный отёк глубоких слоёв кожи или слизистых. Может проявляться, например, отёком губ или век. Другое название — отёк Квинке.'],
  ['Аппликационная проба', 'Кожное исследование с тестовыми наклейками, которое помогает выявить причину замедленной контактной аллергической реакции.'],
  ['Гистамин', 'Один из медиаторов, который выделяется при некоторых аллергических реакциях и способствует зуду, отёку, покраснению и выделениям из носа.'],
  ['Медиатор', 'Сигнальное вещество, через которое клетки изменяют работу тканей. Гистамин — пример медиатора аллергической реакции.'],
  ['Сенсибилизация', 'Иммунная система приобрела повышенную чувствительность к определённому веществу. Такая чувствительность может существовать без заметных симптомов.'],
  ['Скарификационная проба', 'Вариант кожной пробы, при котором специалист наблюдает за быстрой местной реакцией на выбранный аллерген. Название связано с поверхностной царапиной кожи.'],
  ['Тучная клетка', 'Иммунная клетка в тканях. При некоторых реакциях она освобождает гистамин и другие медиаторы.'],
  ['IgE', 'Антитела класса иммуноглобулин E. Специфические IgE распознают определённый аллерген и участвуют в одном из механизмов аллергической реакции.'],
];

function chapterPhoto(file: string, alt: string, className = ''): string {
  return `<img class="chapter-photo ${className}" src="${asset(file)}" alt="${alt}" loading="lazy" decoding="async" width="900" height="650">`;
}

function externalLinks(items: string[][]): string {
  return items.map(([name, origin, href]) => `<li><a href="${href}">${name}<span aria-hidden="true">↗</span></a><p>${origin}</p></li>`).join('');
}

function choices(items: string[], family: string, label: string): string {
  return `<div class="${family}-choices" role="group" aria-label="${label}">${items.map((item, index) => `<button type="button" aria-pressed="${index === 0}" aria-controls="${family}-panel">${item}${family === 'diagnosis' ? '<span aria-hidden="true">›</span>' : ''}</button>`).join('')}</div>`;
}

function appointmentPanel(index: number): string {
  const step = appointments[index];
  return `<div class="appointment-scene chapter-change" data-chapter-index="${index}">
    <figure>${chapterPhoto(step.photo, step.alt)}</figure>
    <div class="appointment-copy"><p class="chapter-note">Этап ${index + 1} из ${appointments.length}</p><h3>${step.title}</h3><p>${step.text}</p></div>
  </div>`;
}

function diagnosisPanel(index: number): string {
  const method = diagnosis[index];
  return `<div class="diagnosis-scene chapter-change">
    <div class="diagnosis-copy"><p class="chapter-note">${method.question}</p><h3>${method.title}</h3><p>${method.text}</p></div>
    <figure>${chapterPhoto(method.photo, method.alt)}${index === 2 ? '<figcaption>На фотографии — прик-тест, родственная быстрая кожная проба.</figcaption>' : ''}</figure>
  </div>`;
}

function educationPanel(index: number): string {
  const [length, unit, label, description] = education[index];
  return `<div class="education-detail chapter-change">
    <div class="education-value" aria-label="${length} ${unit}"><b>${length}</b><span>${unit}</span></div>
    <div class="education-copy"><h3>${label}</h3><p>${description}</p></div>
  </div>`;
}

export function chapterSections(): string {
  return [
    section('visit-prep', '', 'Что вспомнить перед приёмом', 'Подготовиться помогает короткий список вопросов, которые врач обычно задаёт в начале беседы.', `
      <div class="prep-sheet">
        <div class="prep-stub"><strong class="prep-fraction" aria-hidden="true">0 / ${preparation.length}</strong><p id="prep-status" role="status">Пока ничего не отмечено</p><p>Отметьте вопросы, которые уже обдумали. Записывать ответы здесь не нужно.</p><progress value="0" max="${preparation.length}" aria-label="Отмеченные вопросы"></progress><button type="button" data-prep-reset disabled>Сбросить отметки</button></div>
        <ol class="prep-list">${preparation.map(([title, detail], index) => `<li><label><input type="checkbox"><span class="prep-number" aria-hidden="true">${index + 1}</span><span class="prep-item"><strong>${title}</strong><span>${detail}</span></span></label></li>`).join('')}</ol>
      </div>
      <p class="prep-reminder">Если назначены аллергопробы, условия подготовки уточняют у врача. Лекарства самостоятельно не отменяют.</p>`, 'chapter-prep'),
    section('work', '', 'Что стоит за диагнозом', 'Задача аллерголога-иммунолога — связать наблюдения с причинами и объяснить человеку, что делать дальше.', `
      <div class="work-layout">
        <figure class="work-photo">${chapterPhoto('doctor-team.webp', 'Медицинские специалисты обсуждают работу')}<figcaption>Коллеги помогают взглянуть на сложный случай с разных сторон.</figcaption></figure>
        <dl class="work-roles">${workRoles.map(([name, detail]) => `<div><dt>${name}</dt><dd>${detail}</dd></div>`).join('')}</dl>
      </div>
      <div class="work-qualities"><h3>Качества врача</h3><dl>${qualities.map(([name, detail]) => `<div><dt>${name}</dt><dd>${detail}</dd></div>`).join('')}</dl></div>
      <p class="work-date"><time datetime="10-16">16 октября</time><a href="https://kidsfmba.ru/16-oktyabrya-vsemirnyj-den-allergologa/">День аллерголога-иммунолога</a></p>`, 'chapter-work'),
    section('appointment', '', 'Как проходит приём', 'Три этапа помогают врачу понять, что изменилось, заметить признаки при осмотре и решить, нужны ли дополнительные данные.', `
      ${choices(appointments.map(step => step.label), 'appointment', 'Этапы приёма')}
      <div id="appointment-panel" class="appointment-panel" aria-live="polite">${appointmentPanel(0)}</div>`, 'chapter-appointment'),
    section('diagnosis', '', 'Диагностика аллергии', 'Разные исследования отвечают на разные вопросы. Врач выбирает метод с учётом симптомов и предполагаемого механизма реакции.', `
      <div class="diagnosis-layout">
        ${choices(diagnosis.map(method => method.label), 'diagnosis', 'Методы диагностики')}
        <div id="diagnosis-panel" class="diagnosis-panel" aria-live="polite">${diagnosisPanel(0)}</div>
      </div>
      <p class="diagnosis-caption">Результаты кожных проб и анализа крови оценивают вместе с историей симптомов. Аллергологические пробы проводят под медицинским наблюдением.</p>`, 'chapter-diagnosis'),
    section('profession', '', 'Интерес и ответственность', 'Аллергология объединяет клинический поиск, иммунологию и внимательное общение с людьми.', `
      <div class="profession-spread">
        <article class="profession-gain"><h3>Помогать разобраться</h3><p>Назвать вероятную причину симптомов и подобрать выполнимый план — значит помочь человеку вернуться к привычным занятиям. Это работа, в которой заметна польза для конкретного пациента.</p><p>Аллерголог изучает разные системы организма и часто работает вместе с врачами других специальностей. Новые исследования постоянно дают возможность учиться.</p></article>
        <article class="profession-effort"><h3>Принимать сложные решения</h3><ul><li>Похожие симптомы возникают по разным причинам. Ответ приходится искать по нескольким источникам данных.</li><li>Врач отвечает за интерпретацию тестов, безопасность процедур и контроль рисков.</li><li>Эмоциональная нагрузка и необходимость обсуждать длительные изменения привычек требуют терпения и внимания к собственному ресурсу.</li></ul></article>
      </div>`, 'chapter-profession'),
    section('education', '', 'Аллерголог в цифрах', 'Один из образовательных маршрутов в России начинается с лечебного дела и продолжается в профильной ординатуре.', `
      ${choices(education.map(([length, unit, label]) => `<span>${length} ${unit}</span> <span>${label}</span>`), 'education', 'Этапы профессионального маршрута')}
      <div id="education-panel" class="education-panel" aria-live="polite">${educationPanel(0)}</div>
      <p class="education-sources"><a href="https://www.rudn.ru/sveden/education/programs/lechebnoe-delo-31.05.01.html">Специалитет</a><a href="https://www.rudn.ru/sveden/education/programs/allergologiya-i-immunologiya-31.08.26.html">Ординатура</a><a href="https://fca-rosminzdrav.ru/upload/iblock/e76/ato6vszm5hme50nzhkk344fhrbffh6bl.pdf">Положение об аккредитации</a></p>`, 'chapter-education'),
    section('sources', '', 'Литература и источники', 'Материалы для тех, кто хочет подробнее изучить аллергию, диагностику и работу врача.', `
      <div class="sources-layout"><div><h3>Учебные пособия</h3><ul class="sources-books">${externalLinks(library)}</ul><a href="./image-credits.html" class="sources-image-credits">Авторы и источники изображений <span aria-hidden="true">↗</span></a></div><div><h3>Научные и клинические материалы</h3><ul class="sources-links">${externalLinks(references)}</ul></div></div>`, 'chapter-sources'),
    section('glossary', '', 'Глоссарий', 'Найдите понятие по названию или слову из определения.', `
      <div class="glossary-layout">
        <div class="glossary-search"><label for="glossary-query">Поиск по терминам</label><input id="glossary-query" type="search" placeholder="Например, гистамин" autocomplete="off"><span class="glossary-count" role="status">${glossary.length} терминов в справочнике</span></div>
        <div class="glossary-results">${glossary.map(([name, definition]) => `<details><summary>${name}<span aria-hidden="true"></span></summary><p>${definition}</p></details>`).join('')}<p class="glossary-empty" hidden>По этому запросу ничего не нашлось. Попробуйте другое слово.</p></div>
      </div>`, 'chapter-glossary'),
  ].join('');
}

function bindChoices(family: string, render: (index: number) => string): void {
  const panel = document.querySelector<HTMLElement>(`#${family}-panel`);
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>(`.${family}-choices button`));
  if (!panel) return;

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      buttons.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
      panel.innerHTML = render(index);
    });
  });
}

const normalize = (text: string): string => text.toLocaleLowerCase('ru').replaceAll('ё', 'е').trim();

export function bindChapters(): void {
  const checklist = document.querySelector<HTMLElement>('.prep-sheet');
  if (checklist) {
    const boxes = Array.from(checklist.querySelectorAll<HTMLInputElement>('input[type="checkbox"]'));
    const status = checklist.querySelector<HTMLElement>('#prep-status')!;
    const fraction = checklist.querySelector<HTMLElement>('.prep-fraction')!;
    const progress = checklist.querySelector<HTMLProgressElement>('progress')!;
    const reset = checklist.querySelector<HTMLButtonElement>('[data-prep-reset]')!;

    const update = () => {
      const count = boxes.filter(box => box.checked).length;
      fraction.textContent = `${count} / ${boxes.length}`;
      status.textContent = count === 0 ? 'Пока ничего не отмечено' : `Отмечено ${count} из ${boxes.length}`;
      progress.value = count;
      reset.disabled = count === 0;
    };

    checklist.addEventListener('change', update);
    reset.addEventListener('click', () => {
      boxes.forEach(box => { box.checked = false; });
      update();
      boxes[0]?.focus();
    });
    update();
  }

  bindChoices('appointment', appointmentPanel);
  bindChoices('diagnosis', diagnosisPanel);
  bindChoices('education', educationPanel);

  const search = document.querySelector<HTMLInputElement>('#glossary-query');
  if (search) {
    const entries = Array.from(document.querySelectorAll<HTMLDetailsElement>('.glossary-results details'));
    const entryText = entries.map(entry => normalize(entry.textContent ?? ''));
    const count = document.querySelector<HTMLElement>('.glossary-count')!;
    const empty = document.querySelector<HTMLElement>('.glossary-empty')!;

    search.addEventListener('input', () => {
      const query = normalize(search.value).split(/\s+/).filter(Boolean);
      let found = 0;
      entries.forEach((entry, index) => {
        const match = query.every(term => entryText[index].includes(term));
        entry.hidden = !match;
        if (match) found++;
      });
      count.textContent = query.length ? `Найдено ${found}` : `${entries.length} терминов в справочнике`;
      empty.hidden = found > 0;
    });
  }
}
