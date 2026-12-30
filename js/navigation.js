/* Sticky header and mobile menu. */
(() => {
  const header = document.querySelector('.site-header');
  const button = document.querySelector('.menu-btn');
  const menu = document.getElementById('menu');
  const outside = [document.getElementById('main'), document.querySelector('.site-footer'), document.querySelector('.skip')];

  const onScroll = () => header.classList.toggle('stuck', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    button.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    document.documentElement.classList.toggle('menu-open', open);
    document.body.classList.toggle('menu-open', open);
    outside.forEach(el => { if (el) el.inert = open; });
    if (window.dsLenis) open ? window.dsLenis.stop() : window.dsLenis.start();
  }
  button.addEventListener('click', () => setMenu(menu.hidden));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !menu.hidden) { setMenu(false); button.focus(); }
  });
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  window.matchMedia('(min-width:1181px)').addEventListener('change', e => { if (e.matches) setMenu(false); });
})();
