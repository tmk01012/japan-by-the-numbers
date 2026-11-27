// "Japan by the Numbers" — hash router and per-view controls.
//
// Routes are the URL hash (#/population, #/economy, …). render() asks
// views.js for the section's HTML, drops it into <main>, marks the
// matching tab, then wires whatever controls that section carries —
// today that is the sortable prefecture table and the Explore filter.
// Everything runs locally; the site makes no network requests.

import { VIEWS } from './views.js';

const mainEl = document.getElementById('main');
const tabLinks = [...document.querySelectorAll('nav.tabs a')];

function currentPath() {
  const path = location.hash.replace(/^#/, '') || '/';
  return Object.hasOwn(VIEWS, path) ? path : '/';
}

function render() {
  const path = currentPath();
  const view = VIEWS[path];
  document.title = `Japan by the Numbers — ${view.title}`;
  mainEl.innerHTML = view.render();
  for (const a of tabLinks) {
    const active = a.getAttribute('href') === `#${path}`;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
  wirePrefectureTable();
  wireExplore();
  mainEl.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

// Prefecture table: activating a column heading sorts by that column,
// activating it again reverses the order. Headings are real <button>s
// inside the <th>s, so the sort works from the keyboard too, and
// aria-sort announces the state.
function wirePrefectureTable() {
  const table = document.getElementById('pref-table');
  if (!table) return;
  const body = table.tBodies[0];
  let lastKey = -1;
  let ascending = true;
  for (const th of table.querySelectorAll('th')) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'sort-btn';
    button.textContent = th.textContent;
    th.textContent = '';
    th.appendChild(button);
    button.addEventListener('click', () => {
      const key = Number(th.dataset.key);
      const numeric = th.dataset.type === 'num';
      ascending = key === lastKey ? !ascending : true;
      lastKey = key;
      const rows = [...body.rows];
      rows.sort((a, b) => {
        const av = a.cells[key].textContent.trim();
        const bv = b.cells[key].textContent.trim();
        const cmp = numeric
          ? parseFloat(av.replace(/[^0-9.\-]/g, '')) - parseFloat(bv.replace(/[^0-9.\-]/g, ''))
          : av.localeCompare(bv);
        return ascending ? cmp : -cmp;
      });
      for (const row of rows) body.appendChild(row);
      for (const cell of table.querySelectorAll('th')) cell.removeAttribute('aria-sort');
      th.setAttribute('aria-sort', ascending ? 'ascending' : 'descending');
      button.textContent = `${button.textContent.replace(/ [▲▼]$/, '')}${ascending ? ' ▲' : ' ▼'}`;
    });
  }
}

// Explore: the search text and the theme menu filter the indicator
// rows together; the counter line always says how many rows survive.
function wireExplore() {
  const query = document.getElementById('explore-q');
  const theme = document.getElementById('explore-theme');
  const table = document.getElementById('explore-table');
  if (!query || !theme || !table) return;
  const count = document.getElementById('explore-count');
  const rows = [...table.tBodies[0].rows];
  const apply = () => {
    const needle = query.value.trim().toLowerCase();
    let shown = 0;
    for (const row of rows) {
      const themeOk = theme.value === 'All' || row.dataset.theme === theme.value;
      const textOk = !needle || row.textContent.toLowerCase().includes(needle);
      row.hidden = !(themeOk && textOk);
      if (!row.hidden) shown += 1;
    }
    count.textContent = `${shown} of ${rows.length} indicators shown`;
  };
  query.addEventListener('input', apply);
  theme.addEventListener('change', apply);
  apply();
}

window.addEventListener('hashchange', render);
render();
