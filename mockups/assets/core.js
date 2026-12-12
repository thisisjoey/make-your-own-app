/* shared brand, icons + logo */

/* ---------- the brand: change the name here and it changes everywhere ---------- */
const BRAND = {
  name: 'Slate',                 // in sentences: "Made with Slate"
  word: 'slate',                 // the wordmark next to the logo
  cloud: 'Slate Cloud',          // the services we run for app makers
  tag: 'Every app starts on a clean slate.',
  version: '1.0',
};
function brandify(root = document) {
  root.querySelectorAll('[data-brand]').forEach(el => { el.textContent = BRAND[el.dataset.brand || 'name']; });
  root.querySelectorAll('.js-logo').forEach(el => { el.innerHTML = LOGO(+el.dataset.s || 34, { theme: el.dataset.theme, anim: 'anim' in el.dataset }); });
  if (root === document) document.title = document.title.replace(/\{brand\}/g, BRAND.name);
}
if (typeof document !== 'undefined') { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => brandify()); else setTimeout(() => brandify()); }
/* ---------- icons (24px, 2px stroke) ---------- */
const ICON = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  play: '<path d="M7 4.8v14.4a1 1 0 0 0 1.5.86l11.6-7.2a1 1 0 0 0 0-1.72L8.5 3.94A1 1 0 0 0 7 4.8z" fill="currentColor" stroke="none"/>',
  back: '<path d="M15 18l-6-6 6-6"/>',
  chev: '<path d="M9 18l6-6-6-6"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  more: '<circle cx="12" cy="5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="19" r="1.3" fill="currentColor"/>',
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
  blocks: '<path d="M4 7a2 2 0 0 1 2-2h3v1.5a1.5 1.5 0 0 0 3 0V5h6a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-6v1.5a1.5 1.5 0 0 1-3 0V12H6a2 2 0 0 1-2-2z"/><path d="M4 17a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/>',
  brush: '<path d="M12 3a9 9 0 1 0 0 18c1 0 1.6-.7 1.6-1.5 0-1.2-1-1.6-1-2.7 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5C21 6.4 17 3 12 3z"/><circle cx="7.5" cy="11" r="1" fill="currentColor"/><circle cx="10" cy="7" r="1" fill="currentColor"/><circle cx="15" cy="7.5" r="1" fill="currentColor"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  share: '<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
  pin: '<path d="M12 17v5M8.5 3h7l-1 6 3 3v2.5h-11V12l3-3z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.8 1.2V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-2.8-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3.2 14H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.2-2.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 10 3.2V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.8 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.6 1.6 0 0 0 20.8 10H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  vibrate: '<rect x="8" y="4" width="8" height="16" rx="2"/><path d="M4.5 8v8M19.5 8v8M2 10.5v3M22 10.5v3"/>',
  torch: '<path d="M8 2.5h8v3.5l-2 4v10.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V10L8 6z"/><path d="M12 13.5v2"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  bell: '<path d="M6 9a6 6 0 1 1 12 0c0 6 2.5 8 2.5 8h-17S6 15 6 9z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  msg: '<path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4V6a1 1 0 0 1 1-1z"/>',
  phone: '<path d="M5 3h3.5l2 5-2.5 1.5a11 11 0 0 0 6 6l1.5-2.5 5 2v3.5a2 2 0 0 1-2 2A16.5 16.5 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  sound: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
  speak: '<path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  battery: '<rect x="2" y="7" width="17" height="10" rx="2.5"/><path d="M22 11v2M6 10.5v3M9.5 10.5v3"/>',
  shake: '<rect x="7.5" y="3" width="9" height="18" rx="2.5"/><path d="M3.5 8 2 10l1.5 2M20.5 12l1.5 2-1.5 2"/>',
  flip: '<rect x="6" y="3" width="12" height="18" rx="2.5"/><path d="M10 7.5h4"/><path d="M3 14l2 2 2-2M5 16V9"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M5.5 7l1 12a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>',
  grip: '<circle cx="9" cy="6" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="6" r="1.2" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="9" cy="18" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="18" r="1.2" fill="currentColor" stroke="none"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
  repeat: '<path d="M17 2.5l3 3-3 3M4 11V9.5a4 4 0 0 1 4-4h12M7 21.5l-3-3 3-3M20 13v1.5a4 4 0 0 1-4 4H4"/>',
  wait: '<path d="M6.5 2.5h11M6.5 21.5h11M7.5 2.5v3.5l4.5 6-4.5 6v3.5M16.5 2.5v3.5L12 12l4.5 6v3.5"/>',
  branch: '<path d="M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9a9 9 0 0 1-9 9"/>',
  variable: '<path d="M7 4c-2 2-3 5-3 8s1 6 3 8M17 4c2 2 3 5 3 8s-1 6-3 8M9.5 9l5 6M14.5 9l-5 6"/>',
  dice: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
  tap: '<path d="M9 11V5.5a2 2 0 0 1 4 0V10M13 9.5a2 2 0 0 1 4 0V11M17 10.5a2 2 0 0 1 4 0V14a7 7 0 0 1-7 7h-1a7 7 0 0 1-6-3.5L4.5 14a2 2 0 0 1 3.4-2.1L9 13.5"/>',
  location: '<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  text: '<path d="M5 7V5h14v2M12 5v14M9 19h6"/>',
  button: '<rect x="3" y="7" width="18" height="10" rx="5"/><path d="M9 12h6"/>',
  toggle: '<rect x="2.5" y="7" width="19" height="10" rx="5"/><circle cx="16.5" cy="12" r="3" fill="currentColor"/>',
  slider: '<path d="M3 12h18"/><circle cx="9" cy="12" r="3" fill="currentColor"/>',
  gauge: '<path d="M3.5 17a8.5 8.5 0 1 1 17 0"/><path d="M12 17l4.5-5"/>',
  level: '<rect x="2.5" y="8" width="19" height="8" rx="4"/><circle cx="12" cy="12" r="2"/><path d="M8.5 8v8M15.5 8v8"/>',
  counter: '<path d="M4 9h3v8M10 9h4l-4 8h4M17 9h3l-2 4a2 2 0 1 1-1.5 3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  lang: '<path d="M4 5h9M8.5 3v2M6 5c.8 3.8 3.6 6.6 7 7.6M11 5c-.8 3.8-3.6 6.6-7 7.6M13 21l4-9 4 9M14.4 18h5.2"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
  wave: '<path d="M2 12h3l2-6 4 12 3-9 2 3h6"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  layout: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M3.5 9.5h17M9.5 9.5v11"/>',
  send: '<path d="M4 12l16-8-6 16-2.5-6.5z"/>',
  hand: '<path d="M7 11V6a1.5 1.5 0 0 1 3 0v4M10 10V4.5a1.5 1.5 0 0 1 3 0V10M13 10V5.5a1.5 1.5 0 0 1 3 0V12M16 9a1.5 1.5 0 0 1 3 0v5a7 7 0 0 1-7 7h-.5a7 7 0 0 1-5.6-2.8L3.5 14a1.5 1.5 0 0 1 2.3-2L7 13.5"/>',
  water: '<path d="M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3z"/>',
};
const ic = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICON[n] || ''}</svg>`;

/* ---------- brand mark: one chalk line on a slate, ending in a dot ----------
   theme: dark (default) · light (on dark backgrounds) · mono (on the accent colour) */
const LOGO_THEMES = {
  dark: { tile: '#1C2541', ink: '#FFFFFF', dot: '#5BC0BE' },
  light: { tile: '#FFFFFF', ink: '#111114', dot: '#3366FF' },
  mono: { tile: '#FFFFFF', ink: '#3366FF', dot: '#3366FF' },
};
function LOGO(size = 34, { theme = 'dark', anim = false } = {}) {
  const t = LOGO_THEMES[theme] || LOGO_THEMES.dark;
  return `<svg class="mark ${anim ? 'logo-anim' : ''}" width="${size}" height="${size}" viewBox="0 0 48 48" role="img" aria-label="${BRAND.name}">
    <rect width="48" height="48" rx="13.5" fill="${t.tile}"/>
    <path class="ln" pathLength="1" d="M12 33C17 33 19.5 29 22 24.5S28 16 33 15.5" fill="none" stroke="${t.ink}" stroke-width="4.2" stroke-linecap="round"/>
    <circle class="dt" cx="34.5" cy="15.3" r="4" fill="${t.dot}"/>
  </svg>`;
}

Object.assign(ICON, {
  smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"/><circle cx="9" cy="9.5" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="9.5" r="1" fill="currentColor" stroke="none"/>',
  square: '<rect x="4" y="4" width="16" height="16" rx="4"/>',
  undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
  redo: '<path d="M15 14l5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/>',
  font: '<path d="M4 20l6-16h1.5l6 16M6.6 14h8.3"/><path d="M18 20h3"/>',
  size: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
  zap: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  upload: '<path d="M12 15V3M7 8l5-5 5 5M4 21h16"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
  bold: '<path d="M7 4h6a4 4 0 0 1 0 8H7zM7 12h7a4 4 0 0 1 0 8H7z"/>',
  alignL: '<path d="M4 6h16M4 12h10M4 18h14"/>',
  alignC: '<path d="M4 6h16M7 12h10M5 18h14"/>',
  alignR: '<path d="M4 6h16M10 12h10M6 18h14"/>',
  corners: '<path d="M4 13V9a5 5 0 0 1 5-5h4M20 11v4a5 5 0 0 1-5 5h-4"/>',
  pages: '<rect x="7" y="3" width="13" height="16" rx="2.5"/><path d="M4 7v12a2 2 0 0 0 2 2h10"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9.5 2h5"/>',
  swap: '<path d="M4 7h13l-3-3M20 17H7l3 3"/>',
  highlight: '<path d="M9 11l-5 5v4h4l5-5M14 6l4 4M12 8l5-5 4 4-5 5z"/>',
  minus: '<path d="M5 12h14"/>',
  wand: '<path d="M4 20L16 8M14 4v2M19 9h2M18 5l1.5-1.5M14 10l-2-2"/><path d="M20 14v2M21 15h-2M8 3v2M9 4H7"/>',
  home2: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>',
  front: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>',
});

/* ---------- data + logic parts ---------- */
Object.assign(ICON, {
  box: '<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.2" fill="currentColor" stroke="none"/><circle cx="4.5" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="4.5" cy="18" r="1.2" fill="currentColor" stroke="none"/>',
  chart: '<path d="M4 20h16"/><rect x="6" y="11" width="3" height="6" rx="1"/><rect x="11" y="6" width="3" height="11" rx="1"/><rect x="16" y="13" width="3" height="4" rx="1"/>',
  star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  checkbox: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 12.5l2.5 2.5 5-6"/>',
  input: '<rect x="3" y="6" width="18" height="12" rx="3"/><path d="M8 9.5v5M6.5 9.5h3M6.5 14.5h3"/>',
  hash: '<rect x="3" y="6" width="18" height="12" rx="3"/><path d="M9 9.5v5M13 9.5v5M7.5 11h7M7.5 13h7"/>',
  choice: '<circle cx="6" cy="7" r="2.2"/><circle cx="6" cy="17" r="2.2"/><circle cx="6" cy="17" r=".8" fill="currentColor"/><path d="M11 7h9M11 17h9"/>',
  map: '<path d="M9 4L3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  progress: '<rect x="3" y="9" width="18" height="6" rx="3"/><path d="M6 12h7" stroke-width="3"/>',
  notebook: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M9 3v18M12 8h4M12 12h4"/>',
  table: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M3 14.5h18M9 5v14"/>',
});
Object.assign(ICON, {
  fingerprint: '<path d="M12 11v3a8 8 0 0 1-1.5 4.7"/><path d="M8.5 9.6A3.5 3.5 0 0 1 15.5 11v2a12 12 0 0 1-.8 4.3"/><path d="M5.3 15.5A10 10 0 0 0 6 11a6 6 0 0 1 10.6-3.8"/><path d="M18 10.5c.2 1.3.2 3.2-.3 5"/><path d="M3.5 9A9 9 0 0 1 19 5.6"/>',
  qr: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2"/>',
  cloud: '<path d="M7 18a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.5 2 3.5 3.5 0 0 1 0 7z"/>',
  rupee: '<path d="M7 5h10M7 9h10M7 5h3a4 4 0 0 1 0 8H7l7 6"/>',
  film: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/>',
  tabs: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 15h18M9 15v5M15 15v5"/>',
});
