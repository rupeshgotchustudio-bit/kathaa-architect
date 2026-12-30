/* General page behaviour. */
(() => {
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  // Drawing / built comparison
  document.querySelectorAll('.compare').forEach(box => {
    const range = box.querySelector('input');
    range.addEventListener('input', () => box.style.setProperty('--pos', range.value + '%'));
  });

  // Service preview image follows hover and keyboard focus
  const previews = document.querySelectorAll('.preview');
  document.querySelectorAll('[data-preview]').forEach(link => {
    const show = () => previews.forEach((p, i) => p.classList.toggle('on', i === +link.dataset.preview));
    link.addEventListener('pointerenter', show);
    link.addEventListener('focus', show);
  });

  // Article template: ?a=slug picks the sample title and image
  const article = document.querySelector('[data-article]');
  if (article) {
    const all = JSON.parse(article.dataset.article);
    const item = all[new URLSearchParams(location.search).get('a')];
    if (item) {
      article.querySelector('[data-a="title"]').textContent = item.title;
      article.querySelector('[data-a="topic"]').textContent = item.topic;
      const img = article.querySelector('[data-a="img"]');
      img.removeAttribute('srcset');
      img.src = `../assets/images/${item.img}.webp`;
      document.title = `${item.title} | Kathaa Architect`;
    }
  }
})();
