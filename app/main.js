// Japan by the Numbers — the router and the controls.
//
// A hash router: each section is a route (#/population, #/economy, …),
// rendered by views.js into <main>. After each render, this file wires
// the controls that view carries — the sortable prefecture table and
// the Explore search — so every control on the site does its job.

import { VIEWS } from './views.js';

const main = document.getElementById('main');
const links = [...document.querySelectorAll('nav.tabs a')];

function route() {
  const path = location.hash.replace(/^#/, '') || '/';
  return VIEWS[path] ? path : '/';
}

function render() {
  const path = route();
  const view = VIEWS[path];
  document.title = `Japan by the Numbers — ${view.title}`;
  main.innerHTML = view.render();
  for (const a of links) a.classList.toggle('active', a.getAttribute('href') === '#' + path);
  wirePrefectureTable();
  wireExplore();
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

// Clicking a heading sorts the prefecture table by that column;
// clicking again reverses the order.
function wirePrefectureTable() {
  const table = document.getElementById('pref-table');
  if (!table) return;
  const body = table.tBodies[0];
  let lastKey = -1, ascending = true;
  for (const th of table.querySelectorAll('th')) {
    th.addEventListener('click', () => {
      const key = Number(th.dataset.key), numeric = th.dataset.type === 'num';
      ascending = key === lastKey ? !ascending : true;
      lastKey = key;
      const rows = [...body.rows];
      rows.sort((a, b) => {
        const av = a.cells[key].textContent.trim(), bv = b.cells[key].textContent.trim();
        const cmp = numeric
          ? parseFloat(av.replace(/[^0-9.\-]/g, '')) - parseFloat(bv.replace(/[^0-9.\-]/g, ''))
          : av.localeCompare(bv);
        return ascending ? cmp : -cmp;
      });
      for (const row of rows) body.appendChild(row);
      for (const cell of table.querySelectorAll('th')) cell.textContent = cell.textContent.replace(/ [▲▼]$/, '');
      th.textContent += ascending ? ' ▲' : ' ▼';
    });
  }
}

// The Explore table: the search box and the theme menu filter the rows
// together, and the line above the table counts what is left.
function wireExplore() {
  const q = document.getElementById('explore-q');
  const cat = document.getElementById('explore-cat');
  const table = document.getElementById('explore-table');
  if (!q || !cat || !table) return;
  const count = document.getElementById('explore-count');
  const rows = [...table.tBodies[0].rows];
  const apply = () => {
    const needle = q.value.trim().toLowerCase();
    let shown = 0;
    for (const row of rows) {
      const okCat = cat.value === 'All' || row.dataset.cat === cat.value;
      const okText = !needle || row.textContent.toLowerCase().includes(needle);
      row.hidden = !(okCat && okText);
      if (!row.hidden) shown++;
    }
    count.textContent = `${shown} of ${rows.length} indicators`;
  };
  q.addEventListener('input', apply);
  cat.addEventListener('change', apply);
  apply();
}

window.addEventListener('hashchange', render);
render();
