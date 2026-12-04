import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function mountMotion(grain: HTMLElement) {
  const hero = document.querySelector<HTMLElement>('.hero')!;
  if (new URLSearchParams(location.search).has('pollen-still')) return;
  const motion = gsap.matchMedia();
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    const trigger = ScrollTrigger.create({
      trigger: hero,
      start: 'top top',
      end: 'bottom top',
      onUpdate: ({ progress }) => {
        hero.style.setProperty('--hero-progress', String(progress));
        grain.dispatchEvent(new CustomEvent('pollen-zoom', { detail: progress }));
      },
    });
    return () => { trigger.kill(); hero.style.removeProperty('--hero-progress'); };
  });
}
