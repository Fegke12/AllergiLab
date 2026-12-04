import { icon, section } from './ui';

interface QuizTopic {
  prompt: string;
  explanation: string;
  reference: readonly [id: string, label: string];
}

interface ChoiceQuestion extends QuizTopic {
  kind: 'choice' | 'category';
  choices: readonly string[];
  answer: number;
}

interface MatchingQuestion extends QuizTopic {
  kind: 'match';
  items: readonly string[];
  choices: readonly string[];
  answers: readonly number[];
}

type Question = ChoiceQuestion | MatchingQuestion;

const questions: readonly Question[] = [
  {
    kind: 'choice',
    prompt: 'Что может произойти при повторном контакте с аллергеном?',
    choices: ['Пыльца начинает вырабатывать антитела', 'Тучная клетка высвобождает медиаторы', 'Гистамин превращается в аллерген'],
    answer: 1,
    explanation: 'Аллерген может связать соседние IgE на тучной клетке. Получив сигнал, клетка выделяет гистамин и другие медиаторы.',
    reference: ['reaction', 'Механизм аллергии'],
  },
  {
    kind: 'choice',
    prompt: 'Кто ввёл термин «аллергия» в 1906 году?',
    choices: ['Гиппократ', 'Генри Дейл', 'Клеменс фон Пирке'],
    answer: 2,
    explanation: 'Клеменс фон Пирке назвал аллергией изменённую реакцию организма при повторном контакте с веществом.',
    reference: ['history', 'История аллергологии'],
  },
  {
    kind: 'category',
    prompt: 'К какой категории относятся белки в пыльце берёзы?',
    choices: ['Пыльцевые', 'Пищевые', 'Инсектные', 'Лекарственные'],
    answer: 0,
    explanation: 'Пыльца берёзы относится к пыльцевым источникам аллергенов. Сроки пыления зависят от региона и погоды.',
    reference: ['allergens', 'Виды аллергии'],
  },
  {
    kind: 'match',
    prompt: 'Где можно встретить эти домашние источники аллергенов?',
    items: ['Клещи домашней пыли', 'Плесень', 'Белки из слюны животного'],
    choices: ['Участок стены с длительной сыростью', 'Место, где спит кошка', 'Матрас и постельное бельё'],
    answers: [2, 0, 1],
    explanation: 'Постель может накапливать частицы клещей. Плесень развивается на сырых поверхностях. Белки животного попадают на его место отдыха и переносятся по дому.',
    reference: ['allergens', 'Виды аллергии'],
  },
  {
    kind: 'category',
    prompt: 'К какой категории относят аллергены в яде осы?',
    choices: ['Бытовые', 'Лекарственные', 'Пыльцевые', 'Инсектные'],
    answer: 3,
    explanation: 'Яд осы содержит белки, которые могут вызывать реакцию. Это один из источников инсектных аллергенов.',
    reference: ['allergens', 'Виды аллергии'],
  },
  {
    kind: 'match',
    prompt: 'Какие органы связаны с этими проявлениями?',
    items: ['Аллергический ринит', 'Аллергический конъюнктивит', 'Бронхиальная астма'],
    choices: ['Глаза', 'Бронхи', 'Слизистая носа'],
    answers: [2, 0, 1],
    explanation: 'Ринит затрагивает слизистую носа, конъюнктивит — оболочку глаза и внутреннюю поверхность век. При астме могут воспаляться и временно сужаться бронхи.',
    reference: ['anatomy', 'Проявления'],
  },
  {
    kind: 'choice',
    prompt: 'Что полезно вспомнить перед приёмом аллерголога?',
    choices: ['Названия всех анализов из справочника', 'Когда и при каких обстоятельствах возникали симптомы', 'Только то, как вы себя чувствуете сегодня'],
    answer: 1,
    explanation: 'Обстоятельства первого случая, повторяемость и сезонность помогают врачу выбрать, какую версию проверить.',
    reference: ['visit-prep', 'Подготовка к приёму'],
  },
  {
    kind: 'choice',
    prompt: 'Что помогает исследовать аппликационная проба?',
    choices: ['Замедленную контактную реакцию кожи', 'Объём воздуха в лёгких', 'Концентрацию гистамина в пыльце'],
    answer: 0,
    explanation: 'Аппликационную пробу применяют при подозрении на аллергический контактный дерматит. Специалист оценивает изменения кожи при последующих осмотрах.',
    reference: ['diagnosis', 'Диагностика'],
  },
  {
    kind: 'choice',
    prompt: 'С чем врач сопоставляет результат анализа на специфические IgE?',
    choices: ['Только с возрастом человека', 'С числом растений в календаре цветения', 'С историей симптомов и осмотром'],
    answer: 2,
    explanation: 'Специфические IgE могут обнаруживаться и у людей без симптомов при контакте с веществом. Врач оценивает результат вместе с другими данными.',
    reference: ['diagnosis', 'Диагностика'],
  },
  {
    kind: 'choice',
    prompt: 'Сколько лет занимает путь от начала специалитета до конца ординатуры по описанной траектории?',
    choices: ['Пять лет', 'Восемь лет', 'Одиннадцать лет'],
    answer: 1,
    explanation: 'Шесть лет специалитета и два года профильной ординатуры составляют восемь лет обучения.',
    reference: ['education', 'Образование'],
  },
];

interface Attempt {
  correct: boolean;
  selected: number[];
}

function correctAnswer(question: Question) {
  return question.kind === 'match'
    ? question.items.map((item, index) => `${item} — ${question.choices[question.answers[index]]}`).join('. ')
    : question.choices[question.answer];
}

function questionLabel(kind: Question['kind']) {
  if (kind === 'match') return 'Сопоставление';
  if (kind === 'category') return 'Определение категории';
  return 'Выбор ответа';
}

function progress(attempts: readonly Attempt[], index: number) {
  return `<div class="quiz-progress-line">
    <p>Вопрос <b>${index + 1}</b> из ${questions.length}</p>
    <p>Верных ответов <b data-quiz-score>${attempts.filter(({ correct }) => correct).length}</b></p>
  </div>
  <div class="quiz-progress-rail" aria-hidden="true">${questions.map((_, step) => `<span data-progress="${step === index ? 'current' : step < index ? 'completed' : 'pending'}"></span>`).join('')}</div>`;
}

function controls(question: Question) {
  if (question.kind === 'match') {
    return `<div class="quiz-matches">${question.items.map((item, index) => `
      <label class="quiz-match">
        <span>${item}</span>
        <select name="match-${index}" required>
          <option value="" disabled selected>Выберите соответствие</option>
          ${question.choices.map((choice, choiceIndex) => `<option value="${choiceIndex}">${choice}</option>`).join('')}
        </select>
      </label>`).join('')}</div>`;
  }

  return `<div class="quiz-choices">${question.choices.map((choice, index) => `
    <label class="quiz-choice">
      <input type="radio" name="choice" value="${index}" required>
      <span>${choice}</span>
    </label>`).join('')}</div>`;
}

function questionMarkup(attempts: readonly Attempt[], index: number) {
  const question = questions[index];
  return `${progress(attempts, index)}
    <div class="quiz-round">
      <div class="quiz-prompt">
        <p class="quiz-mechanic">${questionLabel(question.kind)}</p>
        <h3 id="quiz-prompt" tabindex="-1">${question.prompt}</h3>
      </div>
      <form class="quiz-form" aria-labelledby="quiz-prompt" data-quiz-form>
        <fieldset aria-labelledby="quiz-prompt">${controls(question)}</fieldset>
        <button class="quiz-primary" type="submit">Проверить ответ ${icon('arrow')}</button>
        <div class="quiz-feedback" data-quiz-feedback hidden></div>
      </form>
    </div>`;
}

function feedbackMarkup(question: Question, attempt: Attempt, index: number) {
  const heading = attempt.correct ? 'Верно' : 'Есть что уточнить';
  const next = index === questions.length - 1 ? 'Посмотреть результат' : 'Следующий вопрос';
  return `<div class="quiz-feedback-text" tabindex="-1" role="group" aria-labelledby="quiz-feedback-heading" aria-describedby="${attempt.correct ? '' : 'quiz-feedback-answer '}quiz-feedback-explanation" data-quiz-feedback-focus>
      <h4 id="quiz-feedback-heading">${heading}</h4>
      ${attempt.correct ? '' : `<p id="quiz-feedback-answer"><strong>Верный ответ.</strong> ${correctAnswer(question)}.</p>`}
      <p id="quiz-feedback-explanation">${question.explanation}</p>
    </div>
    <button class="quiz-primary" type="button" data-quiz-next>${next} ${icon('arrow')}</button>`;
}

function resultMarkup(attempts: readonly Attempt[]) {
  const score = attempts.filter(({ correct }) => correct).length;
  const resultLead = score === questions.length
    ? 'Все ответы верны.'
    : 'В разборе можно посмотреть верные ответы и вернуться к темам, которые хочется повторить.';
  return `<div class="quiz-round quiz-result">
    <div class="quiz-prompt">
      <h3 id="quiz-result" tabindex="-1" aria-describedby="quiz-result-score">Результат викторины</h3>
      <p class="quiz-score" aria-hidden="true"><strong>${score}</strong> / ${questions.length}</p>
      <span class="quiz-visually-hidden" id="quiz-result-score">Верных ответов ${score} из ${questions.length}</span>
      <p class="quiz-result-lead">${resultLead}</p>
      <button class="quiz-primary" type="button" data-quiz-retry>Пройти ещё раз ${icon('arrow')}</button>
    </div>
    <details class="quiz-review">
      <summary>Разобрать ответы ${icon('plus')}</summary>
      <ol>${attempts.map((attempt, index) => {
        const question = questions[index];
        return `<li data-correct="${attempt.correct}">
          <h4>${question.prompt}</h4>
          <p class="quiz-review-status">${attempt.correct ? 'Верно' : 'Ошибка'}</p>
          ${attempt.correct ? '' : `<p><strong>Ваш ответ.</strong> ${attempt.selected.map((value, itemIndex) => question.kind === 'match' ? `${question.items[itemIndex]} — ${question.choices[value]}` : question.choices[value]).join('. ')}.</p><p><strong>Верный ответ.</strong> ${correctAnswer(question)}.</p>`}
          <p>${question.explanation}</p>
          <a href="#${question.reference[0]}">${question.reference[1]}</a>
        </li>`;
      }).join('')}</ol>
    </details>
  </div>`;
}

export function quizSection(): string {
  return section('quiz', '', 'Проверьте себя', 'Десять заданий по материалам выставки.',
    `<div class="quiz-stage" data-quiz-stage>${questionMarkup([], 0)}</div>`, 'quiz');
}

export function bindQuiz(): void {
  const stage = document.querySelector<HTMLElement>('[data-quiz-stage]');
  if (!stage) return;

  const attempts: Attempt[] = [];
  let index = 0;

  stage.addEventListener('submit', (event) => {
    const form = event.target as HTMLFormElement;
    if (!form.matches('[data-quiz-form]') || attempts.length !== index) return;
    event.preventDefault();
    const question = questions[index];
    const values = new FormData(form);
    const selected = question.kind === 'match'
      ? question.items.map((_, itemIndex) => Number(values.get(`match-${itemIndex}`)))
      : [Number(values.get('choice'))];
    const correct = question.kind === 'match'
      ? question.answers.every((answer, answerIndex) => answer === selected[answerIndex])
      : question.answer === selected[0];

    attempts.push({ correct, selected });
    const fieldset = form.querySelector('fieldset')!;
    fieldset.disabled = true;
    form.querySelector<HTMLButtonElement>('[type="submit"]')!.hidden = true;
    const feedback = form.querySelector<HTMLElement>('[data-quiz-feedback]')!;
    feedback.dataset.correct = String(correct);
    feedback.innerHTML = feedbackMarkup(question, attempts[index], index);
    feedback.hidden = false;
    stage.querySelector('[data-quiz-score]')!.textContent = String(attempts.filter(({ correct }) => correct).length);
    feedback.querySelector<HTMLElement>('[data-quiz-feedback-focus]')!.focus();
  });

  stage.addEventListener('click', (event) => {
    const target = event.target as Element;
    if (target.closest('[data-quiz-next]')) {
      index += 1;
      stage.innerHTML = index < questions.length ? questionMarkup(attempts, index) : resultMarkup(attempts);
      stage.querySelector<HTMLElement>('#quiz-prompt, #quiz-result')!.focus();
    }
    if (target.closest('[data-quiz-retry]')) {
      attempts.length = 0;
      index = 0;
      stage.innerHTML = questionMarkup(attempts, index);
      stage.querySelector<HTMLElement>('#quiz-prompt')!.focus();
    }
  });
}
