export const asset = (file: string) => `${import.meta.env.BASE_URL}media/${file}`;

export const chapters = [
  ['start', 'Начало'], ['doctor', 'Аллерголог'], ['reaction', 'Механизм аллергии'],
  ['history', 'История аллергологии'], ['allergens', 'Виды аллергии'], ['anatomy', 'Проявления'],
  ['visit-prep', 'Подготовка к приёму'], ['work', 'Работа врача'], ['appointment', 'Приём'],
  ['diagnosis', 'Диагностика'], ['profession', 'Стороны профессии'], ['education', 'Образование'],
  ['sources', 'Литература'], ['glossary', 'Глоссарий'], ['quiz', 'Викторина'],
] as const;

const icons = {
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  left: '<path d="M20 12H5m6-6-6 6 6 6"/>',
  down: '<path d="M12 4v15m-6-6 6 6 6-6"/>',
  up: '<path d="M12 20V5m-6 6 6-6 6 6"/>',
  map: '<path d="M7 6h13M7 12h13M7 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  full: '<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  play: '<path d="m9 5 11 7-11 7V5Z"/>',
  pause: '<path d="M9 5v14m6-14v14"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
} as const;

export function icon(name: keyof typeof icons) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}

export function picture(file: string, alt: string, className = '') {
  return `<img class="${className}" src="${asset(file)}" alt="${alt}" loading="lazy" decoding="async">`;
}

export function section(id: string, label: string, title: string, lead: string, body: string, classes = '') {
  return `<section id="${id}" class="exhibit ${classes}" aria-labelledby="${id}-heading">
    <div class="section-inner">
      <header class="section-head">
        ${label ? `<p class="section-label">${label}</p>` : ''}
        <h2 tabindex="-1" id="${id}-heading">${title}</h2>
        ${lead ? `<p class="section-lead">${lead}</p>` : ''}
      </header>
      ${body}
    </div>
  </section>`;
}

export function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[char]!);
}
