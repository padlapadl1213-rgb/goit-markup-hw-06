const menu = document.querySelector('#mobile-menu');
const opener = document.querySelector('[data-open-menu]');
const closer = menu.querySelector('[data-close-menu]');
const menuItems = [...menu.querySelectorAll('button, a[href]')];
const content = document.querySelectorAll('body > header, body > main, body > footer');
const desktop = matchMedia('(min-width: 768px)');

function showMenu(open) {
  menu.hidden = !open;
  menu.classList.toggle('is-open', open);
  opener.setAttribute('aria-expanded', String(open));
  content.forEach((section) => { section.inert = open; });
  if (open) closer.focus();
  else if (!desktop.matches) opener.focus();
}

opener.addEventListener('click', () => showMenu(true));
closer.addEventListener('click', () => showMenu(false));
menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) showMenu(false);
});
desktop.addEventListener('change', () => {
  if (desktop.matches && !menu.hidden) showMenu(false);
});
menu.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') showMenu(false);
  if (event.key !== 'Tab') return;
  const first = menuItems[0];
  const last = menuItems.at(-1);
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});