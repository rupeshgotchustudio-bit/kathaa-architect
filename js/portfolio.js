/* Renders the portfolio from content.js: grid, filters, detail page, gallery viewer. */
(() => {
  const data = window.DS_CONTENT;
  if (!data) return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const label = id => (data.categories.find(c => c.id === id) || { label: id }).label;
  const image = (root, name, alt, lazy = true) => {
    const [w, h] = data.images[name] || [1600, 1200, 800];
    const base = `${root}assets/images/${encodeURIComponent(name)}`;
    return `<img src="${base}.webp" width="${w}" height="${h}" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ''} decoding="async">`;
  };
  const alt = p => p.sample ? `Concept visual for a sample ${label(p.category).toLowerCase()} project` : p.name;
  const card = (root, p) => `<article class="work" data-category="${esc(p.category)}">
    <a href="${root}projects/project-template.html?p=${encodeURIComponent(p.slug)}">
      <div class="work-img">${image(root, p.cover, alt(p))}</div>
      <h3>${esc(p.name)}</h3>
      <p class="meta">${esc(label(p.category))}${p.sample ? '<span class="tag">Sample placeholder</span>' : ''}</p>
    </a></article>`;

  const featured = document.querySelector('[data-featured]');
  if (featured) {
    featured.innerHTML = data.projects.filter(p => p.featured).slice(0, 3).map(p => card(featured.dataset.root, p)).join('');
  }

  const grid = document.querySelector('[data-portfolio]');
  if (grid) {
    const bar = document.querySelector('[data-filters]');
    const count = document.querySelector('[data-count]');
    const filters = [{ id: 'all', label: 'All projects' }, ...data.categories];
    bar.innerHTML = filters.map(f => `<button type="button" data-filter="${esc(f.id)}">${esc(f.label)}</button>`).join('');
    const apply = (id, push) => {
      if (!filters.some(f => f.id === id)) id = 'all';
      bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === id)));
      const list = data.projects.filter(p => id === 'all' || p.category === id);
      grid.innerHTML = list.length ? list.map(p => card(grid.dataset.root, p)).join('')
        : '<p class="empty">No projects in this category yet. <a href="contact.html#enquiry">Start a Project</a> with us.</p>';
      grid.querySelectorAll('.work').forEach((w, i) => { w.classList.add('enter'); w.style.animationDelay = `${i * 70}ms`; });
      count.textContent = `${list.length} ${list.length === 1 ? 'entry' : 'entries'}${list.some(p => p.sample) ? ' (sample placeholders)' : ''}`;
      if (push) history.replaceState(null, '', id === 'all' ? location.pathname : `?c=${id}`);
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    };
    bar.addEventListener('click', e => { const b = e.target.closest('button'); if (b) apply(b.dataset.filter, true); });
    apply(new URLSearchParams(location.search).get('c') || 'all');
  }

  const detail = document.querySelector('[data-project]');
  if (!detail) return;
  const root = detail.dataset.root;
  const slug = new URLSearchParams(location.search).get('p');
  const project = data.projects.find(p => p.slug === slug) || data.projects[0];
  if (!project) return;
  const el = key => detail.querySelector(`[data-p="${key}"]`);
  const value = (v, name) => v ? esc(v) : `<span class="ph">[${name}]</span>`;
  document.title = `${project.name} | Kathaa Architect`;
  el('name').textContent = project.name;
  el('note').hidden = !project.sample;
  el('category').textContent = label(project.category);
  el('location').innerHTML = value(project.location, 'Project location');
  el('year').innerHTML = value(project.year, 'Year');
  el('scope').innerHTML = value(project.scope, 'Scope of work');
  el('description').innerHTML = value(project.description, 'Project description: the brief, the site, the main decisions and the result');
  el('cover').innerHTML = image(root, project.cover, alt(project), false);
  el('gallery').innerHTML = project.gallery.map((n, i) =>
    `<button type="button" data-index="${i}" aria-label="Open image ${i + 1} of ${project.gallery.length}">${image(root, n, `${alt(project)}, view ${i + 1}`)}</button>`).join('');
  const related = [...data.projects.filter(p => p !== project && p.category === project.category),
    ...data.projects.filter(p => p.category !== project.category)].slice(0, 2);
  el('related').innerHTML = related.map(p => card(root, p)).join('');

  const box = document.querySelector('.lightbox');
  const view = box.querySelector('img');
  let current = 0;
  const show = i => {
    current = (i + project.gallery.length) % project.gallery.length;
    view.src = `${root}assets/images/${project.gallery[current]}.webp`;
    view.alt = `${alt(project)}, view ${current + 1} of ${project.gallery.length}`;
  };
  el('gallery').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    show(+b.dataset.index);
    box.showModal();
    if (window.dsLenis) window.dsLenis.stop();
  });
  box.addEventListener('close', () => { if (window.dsLenis) window.dsLenis.start(); });
  box.querySelector('.lb-close').addEventListener('click', () => box.close());
  box.querySelector('.lb-prev').addEventListener('click', () => show(current - 1));
  box.querySelector('.lb-next').addEventListener('click', () => show(current + 1));
  box.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
})();
