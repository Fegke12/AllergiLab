import { expect, test } from '@playwright/test';

test('засчитывает выбор и сопоставления, показывает результат и начинает заново', async ({ page }) => {
  await page.goto('./?no-webgl#quiz');
  const quiz = page.getByRole('region', { name: 'Проверьте себя' });
  const check = () => quiz.getByRole('button', { name: 'Проверить ответ' }).click();
  const next = () => quiz.getByRole('button', { name: 'Следующий вопрос' }).click();

  await expect(quiz.getByText('Вопрос 1 из 10')).toBeVisible();
  await check();
  await expect(quiz.getByRole('radio').first()).toBeFocused();
  await expect(quiz.getByRole('button', { name: 'Следующий вопрос' })).toHaveCount(0);

  await page.keyboard.press('ArrowDown');
  await expect(quiz.getByRole('radio', { name: 'Тучная клетка высвобождает медиаторы' })).toBeChecked();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(quiz.getByRole('heading', { name: 'Верно', exact: true })).toBeVisible();
  await expect(quiz.locator('[data-quiz-feedback-focus]')).toBeFocused();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(quiz.getByRole('heading', { name: 'Кто ввёл термин «аллергия» в 1906 году?' })).toBeFocused();

  const choose = (answer: string) => quiz.getByRole('radio', { name: answer, exact: true }).check();
  await choose('Генри Дейл');
  await check();
  await expect(quiz.getByRole('heading', { name: 'Есть что уточнить' })).toBeVisible();
  await expect(quiz.getByText('Клеменс фон Пирке.', { exact: false }).last()).toBeVisible();
  await next();

  await choose('Пыльцевые');
  await check();
  await next();

  await quiz.getByLabel('Клещи домашней пыли').selectOption({ label: 'Матрас и постельное бельё' });
  await quiz.getByLabel('Плесень').selectOption({ label: 'Участок стены с длительной сыростью' });
  await check();
  await expect(quiz.getByLabel('Белки из слюны животного')).toBeFocused();
  await quiz.getByLabel('Белки из слюны животного').selectOption({ label: 'Место, где спит кошка' });
  await check();
  await expect(quiz.getByRole('heading', { name: 'Верно', exact: true })).toBeVisible();
  await next();

  await choose('Инсектные');
  await check();
  await next();

  await quiz.getByLabel('Аллергический ринит').selectOption({ label: 'Слизистая носа' });
  await quiz.getByLabel('Аллергический конъюнктивит').selectOption({ label: 'Глаза' });
  await quiz.getByLabel('Бронхиальная астма').selectOption({ label: 'Бронхи' });
  await check();
  await next();

  for (const answer of ['Когда и при каких обстоятельствах возникали симптомы', 'Замедленную контактную реакцию кожи', 'С историей симптомов и осмотром', 'Восемь лет']) {
    await choose(answer);
    await check();
    if (answer !== 'Восемь лет') await next();
  }

  await quiz.getByRole('button', { name: 'Посмотреть результат' }).click();
  const result = quiz.getByRole('heading', { name: 'Результат викторины' });
  await expect(result).toBeFocused();
  await expect(result).toHaveAccessibleDescription('Верных ответов 9 из 10');
  await quiz.getByText('Разобрать ответы', { exact: true }).click();
  await expect(quiz.getByText('Ваш ответ. Генри Дейл.')).toBeVisible();
  await expect(quiz.getByRole('link', { name: 'История аллергологии' })).toHaveAttribute('href', '#history');

  await quiz.getByRole('button', { name: 'Пройти ещё раз' }).click();
  await expect(quiz.getByText('Вопрос 1 из 10')).toBeVisible();
  await expect(quiz.getByText('Верных ответов 0')).toBeVisible();
  await expect(quiz.getByRole('radio', { checked: true })).toHaveCount(0);
});

for (const viewport of [{ width: 320, height: 640 }, { width: 1024, height: 768 }]) {
  test(`викторина помещается по ширине при ${viewport.width}×${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('./?no-webgl#quiz');
    const quiz = page.getByRole('region', { name: 'Проверьте себя' });
    await expect(quiz.locator('.quiz-stage')).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const fits = await quiz.locator('.quiz-stage').evaluate((element) => element.scrollWidth <= element.clientWidth);
    expect(fits).toBe(true);
    await expect(quiz.getByRole('button', { name: 'Проверить ответ' })).toBeVisible();
  });
}
