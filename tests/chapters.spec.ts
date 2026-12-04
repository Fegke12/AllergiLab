import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Locator, type Page } from '@playwright/test';

const chapterIds = [
  'visit-prep', 'work', 'appointment', 'diagnosis', 'profession', 'education', 'sources', 'glossary',
];

test.use({ reducedMotion: 'reduce' });

async function openChapter(page: Page, id: string): Promise<Locator> {
  await page.goto(`./#${id}`);
  const chapter = page.locator(`#${id}`);
  await expect(chapter.getByRole('heading', { level: 2 })).toBeVisible();
  return chapter;
}

async function expectPhoto(region: Locator, name: string | RegExp) {
  const photo = region.getByRole('img', { name });
  await photo.scrollIntoViewIfNeeded();
  await expect.poll(() => photo.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
}

test('preparation checklist works with the keyboard and resets in memory', async ({ page }) => {
  const chapter = await openChapter(page, 'visit-prep');
  const boxes = chapter.getByRole('checkbox');
  const status = chapter.getByRole('status');
  const reset = chapter.getByRole('button', { name: 'Сбросить отметки' });
  await expect(boxes).toHaveCount(5);
  await expect(reset).toBeDisabled();
  await expect(status).toHaveText('Пока ничего не отмечено');
  await expect(chapter.locator('input:not([type="checkbox"]), textarea')).toHaveCount(0);

  await boxes.first().focus();
  await page.keyboard.press('Space');
  await expect(boxes.first()).toBeChecked();
  await boxes.last().check();
  await expect(status).toHaveText('Отмечено 2 из 5');
  await expect(chapter.getByRole('progressbar')).toHaveJSProperty('value', 2);

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(boxes.first()).toBeFocused();
  await expect(chapter.locator('input:checked')).toHaveCount(0);
  await expect(reset).toBeDisabled();

  await boxes.first().check();
  await page.reload();
  await expect(boxes.first()).not.toBeChecked();
  await expect(status).toHaveText('Пока ничего не отмечено');
});

test('work and profession describe the practical responsibilities and trade-offs', async ({ page }) => {
  const work = await openChapter(page, 'work');
  await expect(work.getByText('Ведёт документацию')).toBeVisible();
  await expect(work.getByText('Работает с коллегами')).toBeVisible();
  await expect(work.getByRole('heading', { name: 'Качества врача' })).toBeVisible();
  await expect(work.getByText('Стремление учиться')).toBeVisible();
  await expect(work.getByRole('link', { name: 'День аллерголога-иммунолога' })).toHaveAttribute('href', /^https:\/\/kidsfmba\.ru\//);
  await expectPhoto(work, 'Медицинские специалисты обсуждают работу');

  const profession = await openChapter(page, 'profession');
  await expect(profession.getByRole('heading', { name: 'Помогать разобраться' })).toBeVisible();
  await expect(profession.getByRole('heading', { name: 'Принимать сложные решения' })).toBeVisible();
});

test('appointment scenes change their content and documentary photos', async ({ page }) => {
  const chapter = await openChapter(page, 'appointment');
  const choices = chapter.getByRole('group', { name: 'Этапы приёма' });
  const panel = chapter.locator('#appointment-panel');
  await expect(choices.getByRole('button', { name: 'Анамнез' })).toHaveAttribute('aria-pressed', 'true');
  await expect(panel.getByRole('heading')).toHaveText('Врач расспрашивает о симптомах');
  await expectPhoto(panel, 'Врач беседует с пациентом на приёме');

  const exam = choices.getByRole('button', { name: 'Осмотр' });
  await exam.focus();
  await page.keyboard.press('Enter');
  await expect(exam).toBeFocused();
  await expect(exam).toHaveAttribute('aria-pressed', 'true');
  await expect(panel.getByRole('heading')).toHaveText('Сопоставляет жалобы с осмотром');
  await expectPhoto(panel, 'Врач проводит осмотр пациента');

  await choices.getByRole('button', { name: 'Исследования' }).click();
  await expect(panel.getByRole('heading')).toHaveText('Решает, какие версии проверить');
  await expect(choices.locator('[aria-pressed="true"]')).toHaveCount(1);
  await expectPhoto(panel, 'Медицинская работа в лаборатории');
});

test('diagnosis separates four methods and labels their images accurately', async ({ page }) => {
  const chapter = await openChapter(page, 'diagnosis');
  const choices = chapter.getByRole('group', { name: 'Методы диагностики' });
  const panel = chapter.locator('#diagnosis-panel');
  await expect(panel.getByRole('heading')).toHaveText('Быстрая местная реакция');
  await expectPhoto(panel, /прик-тест/);

  await choices.getByRole('button', { name: 'Кровь на IgE', exact: true }).click();
  await expect(panel.getByRole('heading')).toHaveText('Антитела к конкретному веществу');
  await expect(panel).toContainText('не вызывает симптомов');
  await expectPhoto(panel, /Лабораторное оборудование/);

  await choices.getByRole('button', { name: 'Скарификационная', exact: true }).click();
  await expect(panel.getByRole('heading')).toHaveText('Кожная проба с поверхностной царапиной');
  await expect(panel.locator('figcaption')).toContainText('На фотографии — прик-тест');

  const patch = choices.getByRole('button', { name: 'Аппликационная', exact: true });
  await patch.press('Space');
  await expect(patch).toHaveAttribute('aria-pressed', 'true');
  await expect(panel.getByRole('heading')).toHaveText('Замедленная контактная реакция');
  await expect(panel).toContainText('контактный дерматит');
  await expect(chapter).toContainText('под медицинским наблюдением');
  await expectPhoto(panel, /Наклейки с тестируемыми веществами/);
});

test('education timeline accounts for each duration and the distinction from accreditation', async ({ page }) => {
  const chapter = await openChapter(page, 'education');
  const controls = chapter.getByRole('group', { name: 'Этапы профессионального маршрута' });
  const heading = chapter.locator('#education-panel').getByRole('heading');
  for (const [label, expectedHeading] of [
    [/^6 лет/, 'Лечебное дело'], [/^2 года/, 'Ординатура'], [/^8 лет/, 'Сумма этапов'], [/^5 лет/, 'Аккредитация'],
  ] as const) {
    const option = controls.getByRole('button', { name: label });
    await option.click();
    await expect(option).toHaveAttribute('aria-pressed', 'true');
    await expect(heading).toHaveText(expectedHeading);
  }
  await expect(chapter.locator('#education-panel')).toContainText('не реже одного раза в пять лет');
  await expect(chapter.getByRole('link', { name: 'Положение об аккредитации' })).toHaveAttribute('href', /^https:\/\/fca-rosminzdrav\.ru\//);
});

test('sources link to the bibliographic records and the locally published image credits', async ({ page }) => {
  const chapter = await openChapter(page, 'sources');
  await expect(chapter.getByRole('link', { name: 'Принципы диагностики аллергических заболеваний' })).toHaveAttribute('href', /^https:\/\/irbis2\.rmapo\.ru\//);
  await expect(chapter.getByRole('link', { name: 'Аллергические заболевания', exact: true })).toHaveAttribute('href', /^https:\/\/search\.rsl\.ru\//);
  await expect(chapter.getByRole('link', { name: 'Описание ангиоотёка, 1882' })).toHaveAttribute('href', /^https:\/\/www\.deutsche-biographie\.de\//);
  const pagePath = new URL(page.url()).pathname;
  await chapter.getByRole('link', { name: 'Авторы и источники изображений' }).click();
  await expect(page).toHaveURL(url => url.pathname === `${pagePath}image-credits.html`);
  await expect(page.getByRole('heading', { level: 1, name: /источник.*изображен/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /вернуться/i }).first()).toHaveAttribute('href', './#sources');
});

test('glossary finds definitions and terms, exposes expanded state, and recovers from an empty search', async ({ page }) => {
  const chapter = await openChapter(page, 'glossary');
  const search = chapter.getByRole('searchbox', { name: 'Поиск по терминам' });
  const status = chapter.getByRole('status');
  await expect(status).toContainText('13 терминов');

  await search.fill('  АНГИООТЕК ');
  await expect(status).toHaveText('Найдено 1');
  const result = chapter.locator('details').filter({ hasText: 'Ангиоотёк' });
  await result.locator('summary').press('Enter');
  await expect(result).toHaveJSProperty('open', true);
  await expect(result.getByText(/Внезапный отёк/)).toBeVisible();
  await result.locator('summary').press('Space');
  await expect(result).toHaveJSProperty('open', false);

  await search.fill('глубоких слизистых');
  await expect(status).toHaveText('Найдено 1');
  await expect(result).toBeVisible();
  await search.fill('приобрела повышенную');
  await expect(status).toHaveText('Найдено 1');
  await expect(chapter.locator('details').filter({ hasText: 'Сенсибилизация' })).toBeVisible();
  await search.fill('несуществующий термин');
  await expect(status).toHaveText('Найдено 0');
  await expect(chapter.getByText(/ничего не нашлось/)).toBeVisible();
  await search.clear();
  await expect(chapter.getByText(/ничего не нашлось/)).toBeHidden();
  await expect(status).toContainText('13 терминов');
});

test('chapter controls fit a small screen and pass the scoped automated accessibility audit', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await openChapter(page, 'visit-prep');
  await page.evaluate(() => document.fonts.ready);
  for (const id of chapterIds) {
    const chapter = page.locator(`#${id}`);
    await expect(chapter).toBeVisible();
    await expect.poll(() => chapter.evaluate(element => element.scrollWidth - element.clientWidth)).toBeLessThanOrEqual(1);
  }

  await page.locator('#diagnosis').getByRole('button', { name: 'Аппликационная', exact: true }).click();
  await page.locator('#education').getByRole('button', { name: /^5 лет/ }).click();
  await page.locator('#glossary details').first().locator('summary').click();
  const audit = await new AxeBuilder({ page })
    .include(chapterIds.map(id => `#${id}`).join(', '))
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(audit.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) }))).toEqual([]);
});
