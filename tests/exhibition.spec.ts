import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('opens the local fallback, skips to content and navigates to the first exhibit', async ({ page }) => {
  await page.goto('./?no-webgl');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', {name:'К содержанию'})).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await expect(page.locator('.hero-grain img')).toBeVisible();
  await expect.poll(() => page.locator('.hero-grain img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(300);
  await expect(page.locator('.hero-grain canvas')).toHaveCount(0);
  await page.getByRole('link', {name:'Начать исследование'}).click();
  await expect(page).toHaveURL(/\/AllergiLab\/.*#doctor/);
  await expect(page.getByRole('heading', {name:'Кто такой аллерголог?'})).toBeFocused();
});

test('runs each reaction stage and starts and stops playback', async ({ page }) => {
  await page.goto('./#reaction');
  const module = page.locator('.reaction-workbench');
  for (const [index, title] of ['Контакт с аллергеном', 'Сенсибилизация', 'Повторный контакт', 'Появление симптомов'].entries()) {
    await module.getByRole('button', {name:new RegExp(title)}).click();
    await expect(module).toHaveAttribute('data-stage', String(index));
    await expect(module.getByRole('heading', {name:title})).toBeVisible();
  }
  await page.getByRole('button', {name:'Воспроизвести этапы'}).click();
  await expect(module).toHaveAttribute('data-stage', '0');
  await expect(module).toHaveAttribute('data-stage', '1', { timeout: 8000 });
  await page.getByRole('button', {name:'Остановить'}).click();
  await expect(page.getByRole('button', {name:'Воспроизвести этапы'})).toBeVisible();
});

test('archive couples all timeline choices with their scene, source and image', async ({ page }) => {
  await page.goto('./#history');
  const panel = page.locator('.archive-stage');
  for (const [label, heading] of [
    ['Древность', 'Предание о Менесе'], ['V–IV вв. до н. э.', 'Гиппократ и пища'], ['X–XI века', 'Авиценна и сезонные наблюдения'],
    ['1906', 'Клеменс фон Пирке'], ['1910', 'Генри Дейл и Патрик Лэйдлоу'],
  ]) {
    await page.getByRole('button', {name:label, exact:true}).click();
    await expect(panel.getByRole('heading', {name:heading})).toBeVisible();
    await expect(panel.getByRole('link')).toHaveAttribute('href', /^https:/);
    await panel.locator('img').scrollIntoViewIfNeeded();
    await expect.poll(() => panel.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
});

test('allergen catalogue retains found objects and supports keyboard calendar access', async ({ page }) => {
  await page.goto('./#allergens');
  await page.getByRole('button', {name:'Молоко', exact:true}).click();
  await expect(page.locator('.food-note')).toContainText('лактозы');
  await page.locator('.display-details summary').click();
  await expect(page.locator('.display-details p')).toContainText('абрикосы');
  await page.getByRole('tab', {name:'Пищевая'}).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', {name:'Бытовая'})).toBeFocused();
  const room = page.locator('.room-view');
  for (const location of await room.getByRole('button').all()) await location.click();
  await expect(page.locator('.room-progress')).toHaveText('Изучено 5 из 5 объектов');
  await page.getByRole('tab', {name:'Пыльцевая'}).click();
  await page.getByRole('button', {name:'Июль', exact:true}).click();
  await expect(page.locator('.month-stage')).toContainText('тимофеевки');
  await page.getByRole('button', {name:'Январь', exact:true}).click();
  await expect(page.locator('.month-stage')).toContainText('Вне типичного сезона');
  await page.getByRole('tab', {name:'Лекарственная'}).click();
  await expect(page.locator('.medicine-layout')).toContainText('пенициллины');
  await page.getByRole('tab', {name:'Инсектная'}).click();
  await expect(page.locator('.insect-plates img')).toHaveCount(3);
  await page.getByRole('tab', {name:'Бытовая'}).click();
  await expect(page.locator('.room-progress')).toHaveText('Изучено 5 из 5 объектов');
});

test('anatomy exposes seven explanations and updates visual highlights', async ({ page }) => {
  await page.goto('./#anatomy');
  const elements = page.locator('.atlas-options button');
  await expect(elements).toHaveCount(7);
  for (const item of await elements.all()) {
    const name = (await item.textContent())!.trim();
    await item.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('.anatomy-note h3')).toHaveText(name);
    await expect(page.locator('.atlas-highlights span').first()).toBeVisible();
  }
  await expect(page.locator('.anatomy-urgent')).toContainText('112 или 103');
  await page.getByRole('button', {name:'Область на модели: Бронхи'}).click();
  await expect(page.locator('.anatomy-note h3')).toHaveText('Бронхиальная астма');
  await expect(page.locator('.anatomy-urgent')).toHaveCount(0);
});

test('opens the table of contents, uses section keys in defense and exits', async ({ page }) => {
  await page.goto('./#doctor');
  await page.getByRole('button', { name:'Оглавление' }).click();
  const map = page.getByRole('dialog', { name:'Оглавление' });
  await expect(map).toBeVisible();
  await expect(map.getByRole('link')).toHaveCount(15);
  await map.getByRole('link', {name:'Механизм аллергии'}).click();
  await expect(map).not.toBeVisible();
  await expect(page).toHaveURL(/#reaction$/);
  await page.getByRole('button', {name:'Режим защиты', exact:true}).click();
  await expect(page.locator('html')).toHaveClass('defense');
  const sectionStart = await page.evaluate(() => window.scrollY);
  await page.keyboard.press('ArrowDown');
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(sectionStart);
  await expect(page).toHaveURL(/#reaction$/);
  await page.keyboard.press('PageDown');
  await expect(page).toHaveURL(/#history$/);
  await expect(page.getByRole('heading', {name:'История аллергологии'})).toBeFocused();
  await page.keyboard.press('PageUp');
  await expect(page).toHaveURL(/#reaction$/);
  await page.keyboard.press('Space');
  await expect(page).toHaveURL(/#history$/);
  await page.keyboard.press('ArrowRight');
  await expect(page).toHaveURL(/#allergens$/);
  await page.keyboard.press('Escape');
  await expect(page.locator('html')).not.toHaveClass('defense');
  await page.getByRole('button', {name:'Предыдущий раздел'}).click();
  await expect(page).toHaveURL(/#history$/);
  await page.getByRole('link', {name:'К началу'}).click();
  await expect(page).toHaveURL(/#start$/);
});

test('passes axe on the default page and expanded educational states', async ({ page }) => {
  await page.goto('./#allergens');
  await page.getByRole('tab', {name:'Бытовая'}).click();
  await page.getByRole('button', {name:'Исследовать объект: Кровать'}).click();
  const result = await new AxeBuilder({page}).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(result.violations.map(({id,nodes}) => ({id,targets:nodes.map(({target}) => target)}))).toEqual([]);
});

test('mobile navigation stays within the viewport and has accessible names', async ({ page }) => {
  await page.setViewportSize({width:320,height:568});
  await page.goto('./#allergens');
  const nav = page.getByRole('navigation', {name:'Навигация по выставке'});
  await expect(nav.getByRole('button', {name:'Оглавление'})).toBeVisible();
  const last = nav.getByRole('link', {name:'К началу'});
  await expect(last).toBeInViewport({ratio:1});
  await nav.getByRole('button', {name:'Оглавление'}).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', {name:'Закрыть оглавление'}).click();
  const result = await new AxeBuilder({page}).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(result.violations.map(({id,nodes}) => ({id,targets:nodes.map(({target}) => target)}))).toEqual([]);
});

test('interactive WebGL uses keyboard rotation and follows scroll', async ({ browser, browserName, baseURL }) => {
  test.skip(browserName !== 'chromium', 'The headless WebGL check uses Chromium software rendering.');
  const gpuBrowser = await browser.browserType().launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const page = await gpuBrowser.newPage({viewport:{width:1280,height:720},reducedMotion:'no-preference'});
  try {
    await page.goto(baseURL!);
    const grain = page.locator('.hero-grain');
    await expect(grain).toHaveAttribute('data-renderer', 'ready', {timeout:16000});
    await grain.focus();
    const before = await grain.screenshot();
    await page.keyboard.press('ArrowRight');
    await expect.poll(async () => !(await grain.screenshot()).equals(before)).toBe(true);
    await page.mouse.wheel(0, 340);
    await expect.poll(() => page.locator('.hero').evaluate((el: HTMLElement) => Number(el.style.getPropertyValue('--hero-progress')))).toBeGreaterThan(0.1);
  } finally {
    await gpuBrowser.close();
  }
});

test('preserves the cover when the browser cannot create a WebGL context', async ({ page }) => {
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (...args) {
      if (args[0] === 'webgl2') return null;
      return Reflect.apply(getContext, this, args);
    };
  });
  await page.goto('./');
  await expect(page.locator('.hero-grain')).toHaveAttribute('data-renderer', 'unavailable', {timeout:14000});
  await expect(page.locator('.hero-grain img')).toBeVisible();
  await expect(page.locator('.hero-grain canvas')).toHaveCount(0);
  await page.getByRole('link',{name:'Начать исследование'}).click();
  await expect(page).toHaveURL(/#doctor$/);
});
