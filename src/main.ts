import './styles.css';
import './exhibits.css';
import './chapters.css';
import './quiz.css';
import { bindExhibits, keySections } from './exhibits';
import { bindChapters, chapterSections } from './chapters';
import { bindNavigation, navigation } from './navigation';
import { bindQuiz, quizSection } from './quiz';

document.getElementById('app')!.innerHTML = keySections() + chapterSections() + quizSection();
document.getElementById('exhibit-navigation')!.innerHTML = navigation();

bindExhibits();
bindChapters();
bindQuiz();
bindNavigation();

const grain = document.querySelector<HTMLElement>('.hero-grain')!;
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const coarsePointer = matchMedia('(pointer: coarse)');
const params = new URLSearchParams(location.search);

if (!params.has('no-webgl')) {
  const gesture = { pointerId: null as number | null, x: 0, y: 0, offsetX: 0, offsetY: 0 };
  const input = new AbortController();
  let loading = false;
  let unavailable = false;
  let motionLoaded = false;

  function keepPoster() {
    unavailable = true;
    grain.dataset.renderer = 'unavailable';
    grain.removeAttribute('tabindex');
    grain.removeAttribute('role');
    grain.removeAttribute('aria-label');
  }

  function prepareGrain() {
    if (loading || (motionPreference.matches && !params.has('pollen-still'))) return;
    loading = true;
    void import('./pollen').then(({ mountPollen }) => {
      input.abort();
      if (!mountPollen(grain, gesture)) keepPoster();
    }).catch(keepPoster);
  }

  grain.addEventListener('pointerdown', (event) => {
    if (motionPreference.matches) return;
    gesture.pointerId = event.pointerId;
    gesture.x = event.clientX;
    gesture.y = event.clientY;
    grain.setPointerCapture(event.pointerId);
    prepareGrain();
  }, { signal: input.signal });
  grain.addEventListener('pointermove', (event) => {
    if (event.pointerId !== gesture.pointerId) return;
    gesture.offsetX += event.clientX - gesture.x;
    gesture.offsetY += event.clientY - gesture.y;
    gesture.x = event.clientX;
    gesture.y = event.clientY;
  }, { signal: input.signal });
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    grain.addEventListener(event, () => { gesture.pointerId = null; }, { signal: input.signal });
  }
  grain.addEventListener('focus', prepareGrain, { signal: input.signal });

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || motionPreference.matches) return;
    if (!unavailable) {
      grain.tabIndex = 0;
      grain.setAttribute('role', 'group');
      grain.setAttribute('aria-label', 'Модель пыльцевого зерна. Поворот стрелками или перетаскиванием.');
    }
    const poster = grain.querySelector('img')!;
    void poster.decode().catch(() => undefined).then(() => requestAnimationFrame(() => {
      if (grain.getBoundingClientRect().bottom < 0 || document.hidden) return;
      if (!motionLoaded) {
        motionLoaded = true;
        void import('./motion').then(({ mountMotion }) => mountMotion(grain)).catch(() => undefined);
      }
      if (params.has('pollen-still') || !coarsePointer.matches) {
        if ('requestIdleCallback' in window) window.requestIdleCallback(prepareGrain, { timeout: 850 });
        else setTimeout(prepareGrain, 80);
      }
    }));
  });
  observer.observe(grain);
  motionPreference.addEventListener('change', () => {
    if (motionPreference.matches) grain.removeAttribute('tabindex');
    else {
      observer.unobserve(grain);
      observer.observe(grain);
    }
  });
}
