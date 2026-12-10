const backdrop = document.querySelector('#modal');
const dialog = backdrop.querySelector('[role="dialog"]');
const openButton = document.querySelector('[data-open-modal]');
const closeButton = backdrop.querySelector('[data-close-modal]');
const pageContent = document.querySelectorAll('body > header, body > main, body > footer');

function setModalOpen(open) {
  backdrop.hidden = !open;
  backdrop.classList.toggle('is-open', open);
  pageContent.forEach((element) => { element.inert = open; });
  if (open) {
    dialog.focus();
  } else {
    openButton.focus();
  }
}

openButton.addEventListener('click', () => setModalOpen(true));
closeButton.addEventListener('click', () => setModalOpen(false));
backdrop.addEventListener('click', (event) => {
  if (event.target === backdrop) setModalOpen(false);
});
document.addEventListener('keydown', (event) => {
  if (backdrop.hidden) return;
  if (event.key === 'Escape') setModalOpen(false);
  if (event.key !== 'Tab') return;
  const items = Array.from(dialog.querySelectorAll('button, input, textarea, a[href]'));
  const first = items[0];
  const last = items.at(-1);
  if (event.shiftKey && [first, dialog].includes(document.activeElement)) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

document.querySelectorAll('[data-demo-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    form.querySelector('[role="status"]').textContent = 'Demo form. Your details were not sent.';
  });
});