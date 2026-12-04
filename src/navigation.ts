import { chapters, icon } from './ui';

export function navigation() {
  return `<nav class="exhibit-nav" aria-label="Навигация по выставке" data-hidden="true">
    <button id="open-map" class="nav-map" type="button" aria-label="Оглавление" aria-haspopup="dialog">${icon('map')}<span>Оглавление</span></button>
    <button id="previous-section" type="button" aria-label="Предыдущий раздел">${icon('left')}</button>
    <div class="navigation-location"><span id="current-section">Начало</span><div class="navigation-progress" role="progressbar" aria-label="Текущий раздел" aria-valuemin="1" aria-valuemax="${chapters.length}" aria-valuenow="1"><i></i></div></div>
    <button id="next-section" type="button" aria-label="Следующий раздел">${icon('arrow')}</button>
    <button id="presentation-button" class="nav-defense" type="button" aria-pressed="false" aria-label="Режим защиты">${icon('full')}<span>Режим защиты</span></button>
    <a class="nav-start" href="#start" aria-label="К началу">${icon('up')}</a>
  </nav>
  <dialog class="site-map" aria-labelledby="map-title"><div class="map-head"><h2 id="map-title">Оглавление</h2><form method="dialog"><button type="submit" aria-label="Закрыть оглавление">${icon('close')}</button></form></div>
    <nav aria-label="Разделы"><ol>${chapters.map(([id, title]) => `<li><a href="#${id}">${title}${icon('arrow')}</a></li>`).join('')}</ol></nav></dialog>`;
}

export function bindNavigation() {
  const nav = document.querySelector<HTMLElement>('.exhibit-nav')!;
  const dialog = document.querySelector<HTMLDialogElement>('.site-map')!;
  const previous = document.querySelector<HTMLButtonElement>('#previous-section')!;
  const next = document.querySelector<HTMLButtonElement>('#next-section')!;
  const presentation = document.querySelector<HTMLButtonElement>('#presentation-button')!;
  const progress = nav.querySelector<HTMLElement>('[role="progressbar"]')!;
  const locations = chapters.map(([id, title]) => ({ id, title, element: document.getElementById(id) })).filter(({element}) => element !== null);
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const open = document.querySelector<HTMLButtonElement>('#open-map')!;
  let shown = 0;
  let passing = 0;
  let defense = false;
  let defenseTarget: number | null = null;
  let hasEnteredFullscreen = false;

  function update() {
    passing = 0;
    const readingEdge = Math.min(innerHeight * 0.41, 315);
    shown = defenseTarget ?? 0;
    if (defenseTarget === null) {
      for (let index = locations.length - 1; index > 0; index--) {
        if (locations[index].element!.getBoundingClientRect().top > readingEdge) continue;
        shown = index;
        break;
      }
    }
    nav.dataset.hidden = String(!defense && scrollY < Math.min(innerHeight * 0.61, 460));
    nav.inert = nav.dataset.hidden === 'true';
    const { id, title } = locations[shown];
    nav.querySelector('#current-section')!.textContent = title;
    progress.setAttribute('aria-valuenow', String(shown + 1));
    progress.setAttribute('aria-valuetext', `${title}, раздел ${shown + 1} из ${locations.length}`);
    progress.style.setProperty('--reading-progress', String((shown + 1) / locations.length));
    previous.disabled = shown === 0;
    next.disabled = shown >= locations.length - 1;
    for (const link of dialog.querySelectorAll<HTMLAnchorElement>('a')) {
      if (link.hash === `#${id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  function go(id: string, smooth = true, changeHash = true, focus = true) {
    const locationIndex = locations.findIndex((item) => item.id === id);
    if (locationIndex === -1) return;
    const element = locations[locationIndex].element!;
    if (defense) defenseTarget = locationIndex;
    if (changeHash && window.location.hash !== `#${id}`) window.history.pushState(null, '', `#${id}`);
    if (focus) element.querySelector<HTMLElement>('h1, h2')?.focus({ preventScroll: true });
    window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY, behavior: smooth && !defense && !reduceMotion.matches ? 'smooth' : 'instant' });
    if (defense) update();
  }

  function goStep(step: number) {
    const destination = locations[(defenseTarget ?? shown) + step];
    if (destination) go(destination.id);
  }

  function setDefense(active: boolean) {
    const destination = locations[defenseTarget ?? shown].id;
    defense = active;
    defenseTarget = null;
    document.documentElement.classList.toggle('defense', active);
    presentation.setAttribute('aria-pressed', String(active));
    presentation.setAttribute('aria-label', active ? 'Выйти из режима защиты' : 'Режим защиты');
    presentation.querySelector('span')!.textContent = active ? 'Выйти из режима' : 'Режим защиты';
    go(destination, false, false);
    update();
  }

  function exitDefense() {
    setDefense(false);
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
  }

  presentation.addEventListener('click', () => {
    if (defense) { exitDefense(); return; }
    setDefense(true);
    if (document.fullscreenEnabled && !document.fullscreenElement) {
      void document.documentElement.requestFullscreen().catch(() => undefined);
    }
  });
  document.addEventListener('fullscreenchange', () => {
    if (document.fullscreenElement) {
      hasEnteredFullscreen = defense;
      if (defense) go(locations[defenseTarget ?? shown].id, false, false, false);
    }
    else {
      if (defense && hasEnteredFullscreen) setDefense(false);
      hasEnteredFullscreen = false;
    }
  });
  document.addEventListener('keydown', (event) => {
    if (!defense || dialog.open || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Escape') { exitDefense(); return; }
    const target = event.target as HTMLElement;
    if (target.closest('input, button, a, textarea, select, summary, [contenteditable], [role="group"][tabindex]')) return;
    if (['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) {
      resumeScrollTracking();
      return;
    }
    if (['ArrowRight', 'PageDown', ' '].includes(event.key)) {
      event.preventDefault(); goStep(event.shiftKey && event.key === ' ' ? -1 : 1);
    } else if (['ArrowLeft', 'PageUp'].includes(event.key)) {
      event.preventDefault(); goStep(-1);
    }
  });
  document.addEventListener('click', (event) => {
    const anchor = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!anchor || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const id = anchor.hash.slice(1);
    if (!locations.some((item) => item.id === id)) return;
    event.preventDefault();
    if (dialog.open) dialog.close();
    go(id);
  });
  open.addEventListener('click', () => dialog.showModal());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  previous.addEventListener('click', () => goStep(-1));
  next.addEventListener('click', () => goStep(1));
  function resumeScrollTracking() { defenseTarget = null; }
  window.addEventListener('wheel', resumeScrollTracking, { passive: true });
  window.addEventListener('touchmove', resumeScrollTracking, { passive: true });
  document.addEventListener('pointerdown', (event) => {
    if (!(event.target as Element).closest('.exhibit-nav, .site-map')) resumeScrollTracking();
  });
  window.addEventListener('scroll', () => { if (!passing) passing = requestAnimationFrame(update); }, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('hashchange', () => go(window.location.hash.slice(1), false, false, false));
  if (window.location.hash) requestAnimationFrame(() => go(window.location.hash.slice(1), false, false, false));
  update();
}
