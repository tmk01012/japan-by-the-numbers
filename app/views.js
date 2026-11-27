// Japan by the Numbers — the five sections of the site.
//
// Each view is a function returning the HTML for one hash route. Charts
// come from charts.js, figures from data.js; every panel names the
// office and year its figures come from. Interactive controls (the
// sortable prefecture table, the Explore search) are wired in main.js.

import {
  HEADLINES, POPULATION_TREND, AGE_BANDS, PYRAMID, PREFECTURES,
  GDP_USD, UNEMPLOYMENT, CPI_CHANGE, TRADE_2024,
  BIRTHS, LIFE_EXPECTANCY, INDICATORS, CATEGORIES,
} from './data.js';
import { lineChart, barChart, hbarChart, pyramidChart } from './charts.js';

const thousands = (v) => `${(v / 1000).toFixed(2)} M`;

function panel(title, body, source) {
  return `<section class="panel"><h2>${title}</h2>${body}` +
    (source ? `<p class="source">Source: ${source}</p>` : '') + `</section>`;
}

export function overviewView() {
  const cards = HEADLINES.map((k) =>
    `<article class="card"><p class="card-label">${k.label}</p>` +
    `<p class="card-value">${k.value}</p><p class="card-sub">${k.sub}</p>` +
    `<p class="card-src">${k.source} · ${k.year}</p></article>`).join('');
  const ages = AGE_BANDS.map((a) => ({ label: a.band, value: a.value }));
  return `<p class="lede">The essential figures of Japan, gathered from the official
    statistics — how many people, how old, how the economy is doing, and how all
    of it is changing. Every number names its source and year.</p>
    <div class="cards">${cards}</div>` +
    panel('Population: the long arc', lineChart(POPULATION_TREND, { markPeak: true, format: (v) => v.toFixed(0) + ' M' }),
      'Statistics Bureau, Population Census and population estimates, 1 October') +
    panel('Who Japan is, by age', hbarChart(ages, { format: thousands }) +
      `<p>Nearly three in ten people are 65 or over — the highest share ever recorded anywhere.
       The working-age band (15–64) has shrunk from 69.8 % of the population in 1995 to 59.6 %.</p>`,
      'Statistics Bureau population estimate, 1 October 2024') +
    `<section class="panel facts"><h2>Three numbers to remember</h2><ul>
      <li><strong>128.08 M</strong> — the peak population, reached in 2008. Japan has been shrinking since.</li>
      <li><strong>95,119</strong> — people aged 100 or over in September 2024, up from 153 in 1963.</li>
      <li><strong>14,125</strong> — islands, after the 2023 digital recount found more than double the old figure of 6,852.</li>
    </ul></section>`;
}

export function populationView() {
  const top = [...PREFECTURES].sort((a, b) => b[1] - a[1]).slice(0, 10)
    .map(([label, value]) => ({ label, value }));
  const prefTotal = PREFECTURES.reduce((sum, [, pop]) => sum + pop, 0);
  const rows = PREFECTURES.map(([name, pop], i) =>
    `<tr><td>${i + 1}</td><td>${name}</td><td class="num">${pop.toLocaleString('en-US')}</td>` +
    `<td class="num">${(pop / prefTotal * 100).toFixed(1)} %</td></tr>`).join('');
  return `<p class="lede">123.80 million people, unevenly spread: the capital region —
    Tokyo and its three neighbours — alone holds more people than the 30 smallest
    prefectures combined. Click a column heading to sort the table.</p>` +
    panel('The population pyramid, 2024', pyramidChart(PYRAMID) +
      `<p>The bulge at 50–54 is the second baby boom; the pinch below it is four decades of
       falling births. Women outnumber men from the mid-sixties up, and by more than two to
       one past ninety. Figures in thousands, rounded.</p>`,
      'Statistics Bureau population estimate, 1 October 2024') +
    panel('The ten largest prefectures', hbarChart(top, { format: (v) => v.toLocaleString('en-US') + ' k' }),
      'Statistics Bureau population estimates, 1 October 2024') +
    `<section class="panel"><h2>All 47 prefectures</h2>
      <table class="data sortable" id="pref-table"><thead><tr>
      <th data-key="0" data-type="num">No.</th><th data-key="1" data-type="text">Prefecture</th>
      <th data-key="2" data-type="num">Population (thousands)</th><th data-key="3" data-type="num">Share</th>
      </tr></thead><tbody>${rows}</tbody></table>
      <p class="source">Source: Statistics Bureau population estimates, 1 October 2024.
      Smallest: Tottori, 540 thousand — about one twenty-sixth of Tokyo.</p></section>`;
}

export function economyView() {
  const trade = `<div class="trade">
      <div><p class="card-label">Exports</p><p class="card-value">¥${TRADE_2024.exports} T</p></div>
      <div><p class="card-label">Imports</p><p class="card-value">¥${TRADE_2024.imports} T</p></div>
      <div><p class="card-label">Balance</p><p class="card-value neg">−¥${Math.abs(TRADE_2024.balance)} T</p></div>
    </div><p>A third straight year of deficit in 2024, narrowed from ¥20.3 trillion in 2022
    as energy import prices eased. Cars and semiconductor machinery lead exports.</p>`;
  return `<p class="lede">The world's fourth-largest economy: low unemployment, prices rising
    after decades of stillness, and a currency whose slide shows up in the dollar figures.</p>` +
    panel('GDP in dollars — the yen effect', barChart(GDP_USD.map((g) => ({ label: String(g.year), value: g.value })), { format: (v) => '$' + v.toFixed(2) + ' T' }),
      'IMF, World Economic Outlook (nominal GDP)') +
    panel('Unemployment stays low', lineChart(UNEMPLOYMENT, { format: (v) => v.toFixed(1) + ' %' }),
      'Statistics Bureau, Labour Force Survey, annual averages') +
    panel('Prices: the return of inflation', barChart(CPI_CHANGE.map((c) => ({ label: String(c.year), value: c.value })), { format: (v) => (v > 0 ? '+' : '') + v.toFixed(1) + ' %' }),
      'Statistics Bureau, Consumer Price Index, all items') +
    panel('Trade in goods, 2024', trade, `${TRADE_2024.source}, calendar 2024`);
}

export function societyView() {
  const life = LIFE_EXPECTANCY.map((l) =>
    `<tr><td>${l.year}</td><td class="num">${l.men.toFixed(2)}</td><td class="num">${l.women.toFixed(2)}</td>` +
    `<td class="num">${(l.women - l.men).toFixed(2)}</td></tr>`).join('');
  return `<p class="lede">Long lives, few babies, smaller households: the social shape of a
    country that aged faster than any other.</p>` +
    panel('Births: half a century of decline', lineChart(BIRTHS, { format: (v) => (v / 1e6).toFixed(2) + ' M' }),
      'MHLW, vital statistics (2024: 720,988 — the lowest since records began in 1899)') +
    `<section class="panel"><h2>Life expectancy at birth (years)</h2>
      <table class="data"><thead><tr><th>Year</th><th>Men</th><th>Women</th><th>Gap</th></tr></thead>
      <tbody>${life}</tbody></table>
      <p>Japanese women have held the world's longest life expectancy for four decades;
      a girl born in 2023 can expect 87.14 years, and has a better-than-even chance of
      passing 90.</p><p class="source">Source: MHLW, abridged life tables</p></section>` +
    `<section class="panel facts"><h2>Households, 2020 census</h2><ul>
      <li><strong>55.83 million</strong> households — more than ever, even as population falls.</li>
      <li><strong>38.0 %</strong> are one person living alone, the largest single kind.</li>
      <li><strong>2.21 people</strong> per household on average, down from 3.41 in 1970.</li>
      <li><strong>1.15</strong> — the total fertility rate in 2024, a record low.</li>
    </ul><p class="source">Sources: Population Census 2020; MHLW vital statistics 2024</p></section>`;
}

export function exploreView() {
  const options = CATEGORIES.map((c) => `<option value="${c}">${c}</option>`).join('');
  const rows = INDICATORS.map(([name, value, unit, cat, source, year]) =>
    `<tr data-cat="${cat}"><td>${name}</td><td class="num">${value}</td><td>${unit}</td>` +
    `<td>${cat}</td><td>${source}</td><td class="num">${year}</td></tr>`).join('');
  return `<p class="lede">Every indicator on the site in one table. Type to search, or
    narrow by theme — the count below keeps up.</p>
    <section class="panel"><div class="controls">
      <label>Search <input type="search" id="explore-q" placeholder="e.g. births, yen, islands…" autocomplete="off"></label>
      <label>Theme <select id="explore-cat">${options}</select></label>
      <p class="count" id="explore-count"></p>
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
