const grid = document.querySelector('#projects');
const search = document.querySelector('#search');
const count = document.querySelector('#count');
let products = [];
let filter = 'all';

function addText(parent, tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.textContent = text;
  parent.append(node);
  return node;
}

function render() {
  const q = search.value.trim().toLowerCase();
  const visible = products.filter((p) => {
    const typeMatches = filter === 'all' || p.type === filter || (filter === 'web' && p.category === 'web');
    const searchable = `${p.name} ${p.type} ${p.category} ${p.description} ${p.tags.join(' ')}`.toLowerCase();
    return typeMatches && searchable.includes(q);
  });
  count.textContent = `${visible.length} of ${products.length} public projects`;
  grid.replaceChildren();
  for (const p of visible) {
    const card = document.createElement('article');
    card.className = 'card';
    const top = document.createElement('div'); top.className = 'topline';
    addText(top, 'span', 'tag', `${p.type} · ${p.category}`);
    addText(top, 'span', 'status', p.status);
    card.append(top);
    addText(card, 'h3', '', p.name);
    addText(card, 'p', '', p.description);
    const chips = document.createElement('div'); chips.className = 'chips';
    for (const t of p.tags.slice(0, 5)) addText(chips, 'span', '', t);
    card.append(chips);
    const actions = document.createElement('div'); actions.className = 'actions';
    const repo = addText(actions, 'a', '', 'Repository ↗'); repo.href = p.repo; repo.target = '_blank'; repo.rel = 'noreferrer';
    if (p.release) {
      const release = addText(actions, 'a', '', 'Release ↗'); release.href = p.release; release.target = '_blank'; release.rel = 'noreferrer';
    }
    if (p.install) {
      const button = addText(actions, 'button', 'install', 'Copy install command');
      button.type = 'button';
      button.addEventListener('click', async () => {
        await navigator.clipboard.writeText(p.install);
        button.textContent = 'Copied';
        setTimeout(() => { button.textContent = 'Copy install command'; }, 1400);
      });
    }
    card.append(actions);
    grid.append(card);
  }
  if (!visible.length) addText(grid, 'p', '', 'No projects match this search.');
}

for (const button of document.querySelectorAll('[data-filter]')) {
  button.addEventListener('click', () => {
    filter = button.dataset.filter;
    for (const item of document.querySelectorAll('[data-filter]')) item.classList.toggle('active', item === button);
    render();
  });
}
search.addEventListener('input', render);
fetch('catalog.json').then((r) => {
  if (!r.ok) throw new Error(`Catalog request failed: ${r.status}`);
  return r.json();
}).then((data) => {
  if (!Array.isArray(data)) throw new Error('Catalog must be a JSON array');
  products = data;
  render();
}).catch(() => {
  count.textContent = 'Catalog unavailable';
  addText(grid, 'p', '', 'The project list could not be loaded. Please try again later.');
});
