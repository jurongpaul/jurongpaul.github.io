(() => {
  const menu = document.getElementById('menu');
  const links = document.getElementById(menu.getAttribute('aria-controls'));

  function setOpen(open) {
    links.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
  }

  menu.addEventListener('click', () => setOpen(!links.classList.contains('open')));
  document.addEventListener('click', event => {
    if (!links.classList.contains('open') || menu.contains(event.target)) return;
    if (!links.contains(event.target) || event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !links.classList.contains('open')) return;
    setOpen(false);
    menu.focus();
  });
  matchMedia('(max-width: 960px)').addEventListener('change', () => setOpen(false));
})();
