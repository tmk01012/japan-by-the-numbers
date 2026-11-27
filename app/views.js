// "Japan by the Numbers" — the five sections, one function per route.
//
// A view returns the HTML for its hash route (#/, #/population, …).
// Figures come from data.js and charts from charts.js; every panel ends
// with the office and year behind its numbers. The interactive pieces —
// the sortable prefecture table and the Explore search — are wired up
// in main.js after each render.

import {
  HEADLINES, POPULATION_TREND, AGE_BANDS, PYRAMID, PREFECTURES, REGIONS,
  GDP_USD, UNEMPLOYMENT, CPI_CHANGE, TRADE_2024, VISITORS,
  BIRTHS, LIFE_EXPECTANCY, INDICATORS, THEMES,
} from './data.js';
import { lineChart, barChart, hbarChart, pyramidChart } from './charts.js';

const inMillions = (v) => `${(v / 1000).toFixed(2)} M`;

function panel(title, body, source) {
  return `<section class="panel"><h2>${title}</h2>${body}` +
    (source ? `<p class="source">Source: ${source}</p>` : '') + '</section>';
}

function factsPanel(title, items, source) {
  const lis = items.map((i) => `<li>${i}</li>`).join('');
  return `<section class="panel facts"><h2>${title}</h2><ul>${lis}</ul>` +
    (source ? `<p class="source">Source: ${source}</p>` : '') + '</section>';
}

export function overviewView() {
  const cards = HEADLINES.map((k) =>
    `<article class="card"><p class="card-label">${k.label}</p>` +
    `<p class="card-value">${k.value}</p><p class="card-sub">${k.sub}</p>` +
    `<p class="card-src">${k.source} · ${k.year}</p></article>`).join('');
  const ageRows = AGE_BANDS.map((a) => ({ label: `${a.band} · ${a.note}`, value: a.value }));
  return `<p class="lede">Japan in official figures: how many people live here, how old
    they are, how the economy is faring, and where all of it is heading. Every number
    on this site names the office that published it and the year it describes.</p>
    <div class="cards">${cards}</div>` +
    panel('Population: the long arc, 1970–2024',
      lineChart(POPULATION_TREND, { markPeak: true, format: (v) => v.toFixed(0) + ' M' }) +
      `<p>Half a century of growth ended in 2008. The fall since then is gentle in any
       single year — about half a million people — and relentless across a decade.</p>`,
      'Statistics Bureau, Population Census and population estimates, 1 October') +
    panel('The age structure at a glance',
      hbarChart(ageRows, { format: inMillions }) +
      `<p>Almost three in ten people are 65 or over, a share no country has reached
       before. The working-age group (15–64) was 69.8 % of the population in 1995;
       it is 59.6 % now.</p>`,
      'Statistics Bureau population estimate, 1 October 2024') +
    factsPanel('Three numbers worth remembering', [
      '<strong>128.08 million</strong> — the largest population Japan has ever had, in 2008.',
      '<strong>95,119</strong> — residents aged 100 or more in September 2024; there were 153 in 1963.',
      '<strong>14,125</strong> — islands, after a 2023 digital recount more than doubled the old official figure of 6,852.',
    ], 'Statistics Bureau; MHLW centenarian register; Geospatial Information Authority');
}

export function populationView() {
  const total = PREFECTURES.reduce((sum, [, pop]) => sum + pop, 0);
  const top10 = [...PREFECTURES].sort((a, b) => b[1] - a[1]).slice(0, 10)
    .map(([label, value]) => ({ label, value }));
  const regionRows = REGIONS.map((r) => {
    const pop = PREFECTURES.slice(r.from, r.to).reduce((sum, [, p]) => sum + p, 0);
    return { label: r.name, value: pop };
  }).sort((a, b) => b.value - a.value);
  const tableRows = PREFECTURES.map(([name, pop], i) =>
    `<tr><td>${i + 1}</td><td>${name}</td><td class="num">${pop.toLocaleString('en-US')}</td>` +
    `<td class="num">${(pop / total * 100).toFixed(1)} %</td></tr>`).join('');
  return `<p class="lede">123.80 million people, spread very unevenly: Kanto — Tokyo and
    its three neighbouring prefectures — holds more people than the thirty smallest
    prefectures put together. The table at the foot of this page sorts by any column.</p>` +
    panel('The population pyramid, 2024',
      pyramidChart(PYRAMID) +
      `<p>The waist of the pyramid is the story: the wide band at 50–54 is the second
       baby boom, and every band below it is narrower than the one above. Women edge
       ahead of men from the late sixties and outnumber them two to one past ninety.
       Figures in thousands, rounded.</p>`,
      'Statistics Bureau population estimate, 1 October 2024') +
    panel('The ten largest prefectures',
      hbarChart(top10, { format: (v) => v.toLocaleString('en-US') + ' k' }),
      'Statistics Bureau population estimates, 1 October 2024') +
    panel('Population by region',
      hbarChart(regionRows, { format: inMillions }) +
      `<p>Kanto alone accounts for about 36 % of the country. Hokkaido, the largest
       prefecture by area, holds just over 4 %.</p>`,
      'Statistics Bureau population estimates, 1 October 2024, grouped by region') +
    `<section class="panel"><h2>All 47 prefectures</h2>
      <table class="data sortable" id="pref-table"><thead><tr>
      <th data-key="0" data-type="num">No.</th><th data-key="1" data-type="text">Prefecture</th>
      <th data-key="2" data-type="num">Population (thousands)</th><th data-key="3" data-type="num">Share</th>
      </tr></thead><tbody>${tableRows}</tbody></table>
      <p class="source">Source: Statistics Bureau population estimates, 1 October 2024.
      The smallest prefecture, Tottori (540 thousand), would fit into Tokyo about
      twenty-six times over.</p></section>`;
}

export function economyView() {
  const trade = `<div class="trade">
      <div><p class="card-label">Exports</p><p class="card-value">¥${TRADE_2024.exports} T</p></div>
      <div><p class="card-label">Imports</p><p class="card-value">¥${TRADE_2024.imports} T</p></div>
      <div><p class="card-label">Balance</p><p class="card-value neg">−¥${Math.abs(TRADE_2024.balance)} T</p></div>
    </div><p>2024 was the fourth year in a row in deficit, though a far smaller one than
    2022's ¥20.3 trillion, as energy import prices cooled. Motor vehicles and
    semiconductor-making equipment remain the leading exports.</p>`;
  return `<p class="lede">The world's fourth-largest economy: jobs are plentiful,
    inflation is back after decades of flat prices, and the weak yen is quietly
    rewriting the dollar league table.</p>` +
    panel('GDP in US dollars — mostly a currency story',
      barChart(GDP_USD.map((g) => ({ label: String(g.year), value: g.value })), { format: (v) => '$' + v.toFixed(2) + ' T' }) +
      `<p>Measured in yen, GDP grew over these years; measured in dollars it shrank,
       because the yen fell faster than the economy expanded. In 2023 Germany moved
       ahead of Japan in this ranking for the first time.</p>`,
      'IMF, World Economic Outlook, nominal GDP') +
    panel('Unemployment: low, and staying low',
      lineChart(UNEMPLOYMENT, { format: (v) => v.toFixed(1) + ' %' }),
      'Statistics Bureau, Labour Force Survey, annual averages') +
    panel('Consumer prices: inflation returns',
      barChart(CPI_CHANGE.map((c) => ({ label: String(c.year), value: c.value })), { format: (v) => (v > 0 ? '+' : '') + v.toFixed(1) + ' %' }) +
      `<p>After a quarter-century in which a flat year was normal, prices rose 3.2 % in
       2023 and 2.7 % in 2024 — the fastest sustained increase since the early 1990s.</p>`,
      'Statistics Bureau, Consumer Price Index, all items') +
    panel('Trade in goods, 2024', trade, `${TRADE_2024.source}, calendar year 2024`) +
    panel('Visitors: from near zero to a record',
      barChart(VISITORS.map((v) => ({ label: String(v.year), value: v.value })), { format: (v) => v.toFixed(1) + ' M' }) +
      `<p>Border closures cut arrivals to 250,000 in 2021. By 2024 they had reached
       36.87 million — past the pre-pandemic record — helped by the same weak yen.</p>`,
      'Japan National Tourism Organization (JNTO), visitor arrivals');
}

export function societyView() {
  const lifeRows = LIFE_EXPECTANCY.map((l) =>
    `<tr><td>${l.year}</td><td class="num">${l.men.toFixed(2)}</td><td class="num">${l.women.toFixed(2)}</td>` +
    `<td class="num">${(l.women - l.men).toFixed(2)}</td></tr>`).join('');
  return `<p class="lede">Long lives, very few babies, and households that keep getting
    smaller: the social arithmetic of the world's oldest large country.</p>` +
    panel('Births: a fifty-year slide',
      lineChart(BIRTHS, { format: (v) => (v / 1e6).toFixed(2) + ' M' }) +
      `<p>Births peaked in 1973 at just over two million. The 2024 figure — 720,988 —
       is the lowest since national records began in 1899, and deaths (1,618,684)
       now outnumber births by more than two to one.</p>`,
      'MHLW, vital statistics') +
    `<section class="panel"><h2>Life expectancy at birth, in years</h2>
      <table class="data"><thead><tr><th>Year</th><th>Men</th><th>Women</th><th>Gap</th></tr></thead>
      <tbody>${lifeRows}</tbody></table>
      <p>Japanese women have had the world's longest life expectancy for roughly four
      decades. A girl born in 2023 can expect 87.14 years — and her chance of reaching
      90 is better than even.</p>
      <p class="source">Source: MHLW, abridged life tables</p></section>` +
    factsPanel('Households, from the 2020 census', [
      '<strong>55.83 million</strong> households — a record high, even as the population falls.',
      '<strong>38.0 %</strong> of them are one person living alone, the largest single type.',
      '<strong>2.21 people</strong> per household on average, down from 3.41 in 1970.',
      '<strong>1.15</strong> children per woman — the total fertility rate in 2024, a record low.',
    ], 'Population Census 2020; MHLW vital statistics 2024');
}

export function exploreView() {
  const options = THEMES.map((t) => `<option value="${t}">${t}</option>`).join('');
  const rows = INDICATORS.map(([name, value, unit, theme, source, year]) =>
    `<tr data-theme="${theme}"><td>${name}</td><td class="num">${value}</td><td>${unit}</td>` +
    `<td>${theme}</td><td>${source}</td><td class="num">${year}</td></tr>`).join('');
  return `<p class="lede">All ${INDICATORS.length} indicators used across this site, in a
    single table. Search by name or source, or narrow the list by theme — the counter
    above the table tracks what remains.</p>
    <section class="panel"><div class="controls">
      <label>Search <input type="search" id="explore-q" placeholder="try “births”, “yen”, “islands”…" autocomplete="off"></label>
      <label>Theme <select id="explore-theme">${options}</select></label>
      <p class="count" id="explore-count" role="status"></p>
    </div>
    <table class="data" id="explore-table"><thead><tr><th>Indicator</th><th>Value</th><th>Unit</th>
    <th>Theme</th><th>Source</th><th>Year</th></tr></thead><tbody>${rows}</tbody></table>
    </section>`;
}

export const VIEWS = {
  '/': { title: 'Overview', render: overviewView },
  '/population': { title: 'Population', render: populationView },
  '/economy': { title: 'Economy', render: economyView },
  '/society': { title: 'Society', render: societyView },
  '/explore': { title: 'Explore', render: exploreView },
};
