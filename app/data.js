// "Japan by the Numbers" — every figure the site shows, in one place.
//
// Each value carries the office that published it and the year it refers
// to, so a reader can always trace a number back to its source. The
// sources are Japan's official statistics: the Statistics Bureau of the
// Ministry of Internal Affairs and Communications (MIC), the Ministry of
// Health, Labour and Welfare (MHLW), the Ministry of Finance (MOF), the
// Immigration Services Agency (ISA), the Cabinet Office, the Geospatial
// Information Authority (GSI), the IMF and JNTO. Headline published
// values are used as-is; anything rounded says so where it appears.

// ---- Overview headline cards ---------------------------------------------

export const HEADLINES = [
  { label: 'Total population', value: '123.80 M', sub: 'down 550,000 in one year', source: 'Statistics Bureau estimate', year: 2024 },
  { label: 'Share aged 65+', value: '29.3 %', sub: '36.24 million people — the highest share ever recorded', source: 'Statistics Bureau estimate', year: 2024 },
  { label: 'Births in a year', value: '720,988', sub: 'the fewest since counting began in 1899', source: 'MHLW vital statistics', year: 2024 },
  { label: 'Life expectancy', value: '87.14 yrs', sub: 'women at birth · men 81.09 years', source: 'MHLW abridged life table', year: 2023 },
  { label: 'Unemployment', value: '2.5 %', sub: 'annual average rate', source: 'Statistics Bureau, Labour Force Survey', year: 2024 },
  { label: 'Consumer prices', value: '+2.7 %', sub: 'all-items change on the year', source: 'Statistics Bureau, CPI', year: 2024 },
];

// ---- Population on 1 October, millions ------------------------------------
// Census counts for 1970–2020, official estimates around them. The 2008
// figure of 128.08 million is the all-time peak.

export const POPULATION_TREND = [
  { year: 1970, value: 104.67 }, { year: 1975, value: 111.94 },
  { year: 1980, value: 117.06 }, { year: 1985, value: 121.05 },
  { year: 1990, value: 123.61 }, { year: 1995, value: 125.57 },
  { year: 2000, value: 126.93 }, { year: 2005, value: 127.77 },
  { year: 2008, value: 128.08 }, { year: 2010, value: 128.06 },
  { year: 2015, value: 127.09 }, { year: 2020, value: 126.15 },
  { year: 2024, value: 123.80 },
];

// ---- Broad age groups, 1 October 2024 (thousands) -------------------------

export const AGE_BANDS = [
  { band: '0–14', value: 13903, note: '11.2 % of everyone' },
  { band: '15–64', value: 73725, note: '59.6 % of everyone' },
  { band: '65–74', value: 16339, note: 'the younger old' },
  { band: '75+', value: 19878, note: '16.1 % of everyone' },
];

// ---- Five-year age groups for the pyramid, thousands -----------------------
// Statistics Bureau estimate, 1 October 2024; the split by sex is rounded.

export const PYRAMID = [
  { band: '0–4', men: 2210, women: 2108 },
  { band: '5–9', men: 2497, women: 2380 },
  { band: '10–14', men: 2676, women: 2550 },
  { band: '15–19', men: 2846, women: 2702 },
  { band: '20–24', men: 3057, women: 2879 },
  { band: '25–29', men: 3096, women: 2967 },
  { band: '30–34', men: 3168, women: 3072 },
  { band: '35–39', men: 3520, women: 3470 },
  { band: '40–44', men: 3657, women: 3575 },
  { band: '45–49', men: 4260, women: 4190 },
  { band: '50–54', men: 4880, women: 4800 },
  { band: '55–59', men: 4190, women: 4160 },
  { band: '60–64', men: 3694, women: 3774 },
  { band: '65–69', men: 3683, women: 3963 },
  { band: '70–74', men: 4083, women: 4610 },
  { band: '75–79', men: 3396, women: 4080 },
  { band: '80–84', men: 2542, women: 3518 },
  { band: '85–89', men: 1495, women: 2572 },
  { band: '90+', men: 903, women: 1844 },
];

// ---- The 47 prefectures, population in thousands, 1 October 2024 ----------
// Statistics Bureau population estimates, in the official JIS order.

export const PREFECTURES = [
  ['Hokkaido', 5093], ['Aomori', 1206], ['Iwate', 1163], ['Miyagi', 2264],
  ['Akita', 914], ['Yamagata', 1026], ['Fukushima', 1790], ['Ibaraki', 2828],
  ['Tochigi', 1913], ['Gunma', 1924], ['Saitama', 7331], ['Chiba', 6279],
  ['Tokyo', 14178], ['Kanagawa', 9229], ['Niigata', 2163], ['Toyama', 1008],
  ['Ishikawa', 1113], ['Fukui', 752], ['Yamanashi', 803], ['Nagano', 2007],
  ['Gifu', 1949], ['Shizuoka', 3555], ['Aichi', 7480], ['Mie', 1742],
  ['Shiga', 1409], ['Kyoto', 2547], ['Osaka', 8758], ['Hyogo', 5372],
  ['Nara', 1315], ['Wakayama', 901], ['Tottori', 540], ['Shimane', 657],
  ['Okayama', 1864], ['Hiroshima', 2738], ['Yamaguchi', 1298], ['Tokushima', 710],
  ['Kagawa', 940], ['Ehime', 1296], ['Kochi', 684], ['Fukuoka', 5098],
  ['Saga', 801], ['Nagasaki', 1252], ['Kumamoto', 1709], ['Oita', 1106],
  ['Miyazaki', 1055], ['Kagoshima', 1559], ['Okinawa', 1469],
];

// The eight traditional regions, as index ranges into PREFECTURES above
// (JIS order runs Hokkaido → Okinawa, so each region is one slice).
export const REGIONS = [
  { name: 'Hokkaido', from: 0, to: 1 },
  { name: 'Tohoku', from: 1, to: 7 },
  { name: 'Kanto', from: 7, to: 14 },
  { name: 'Chubu', from: 14, to: 23 },
  { name: 'Kansai', from: 23, to: 30 },
  { name: 'Chugoku', from: 30, to: 35 },
  { name: 'Shikoku', from: 35, to: 39 },
  { name: 'Kyushu & Okinawa', from: 39, to: 47 },
];

// ---- Economy ---------------------------------------------------------------

export const GDP_USD = [ // nominal GDP, trillion US dollars, IMF WEO
  { year: 2019, value: 5.12 }, { year: 2020, value: 5.05 },
  { year: 2021, value: 5.03 }, { year: 2022, value: 4.26 },
  { year: 2023, value: 4.21 }, { year: 2024, value: 4.03 },
];

export const UNEMPLOYMENT = [ // annual average, %, Labour Force Survey
  { year: 1995, value: 3.2 }, { year: 2000, value: 4.7 },
  { year: 2002, value: 5.4 }, { year: 2009, value: 5.1 },
  { year: 2015, value: 3.4 }, { year: 2019, value: 2.4 },
  { year: 2020, value: 2.8 }, { year: 2024, value: 2.5 },
];

export const CPI_CHANGE = [ // all items, annual % change, Statistics Bureau
  { year: 2019, value: 0.5 }, { year: 2020, value: 0.0 },
  { year: 2021, value: -0.2 }, { year: 2022, value: 2.5 },
  { year: 2023, value: 3.2 }, { year: 2024, value: 2.7 },
];

export const TRADE_2024 = {
  exports: 107.09, imports: 112.42, balance: -5.33, unit: 'trillion yen',
  source: 'Ministry of Finance, trade statistics',
};

export const VISITORS = [ // international visitors to Japan, millions, JNTO
  { year: 2019, value: 31.88 }, { year: 2020, value: 4.12 },
  { year: 2021, value: 0.25 }, { year: 2022, value: 3.83 },
  { year: 2023, value: 25.07 }, { year: 2024, value: 36.87 },
];

// ---- Society ---------------------------------------------------------------

export const BIRTHS = [ // live births, MHLW vital statistics
  { year: 1973, value: 2091983 }, { year: 1980, value: 1576889 },
  { year: 1990, value: 1221585 }, { year: 2000, value: 1190547 },
  { year: 2010, value: 1071304 }, { year: 2016, value: 976978 },
  { year: 2020, value: 840835 }, { year: 2022, value: 770759 },
  { year: 2023, value: 727277 }, { year: 2024, value: 720988 },
];

export const LIFE_EXPECTANCY = [ // years at birth, MHLW life tables
  { year: 1970, men: 69.31, women: 74.66 },
  { year: 1990, men: 75.92, women: 81.90 },
  { year: 2010, men: 79.55, women: 86.30 },
  { year: 2023, men: 81.09, women: 87.14 },
];

// ---- The Explore table: every indicator in one list -------------------------
// name, value, unit, theme, source, year

export const INDICATORS = [
  ['Total population', '123,802,000', 'people', 'Population', 'Statistics Bureau estimate', 2024],
  ['Japanese nationals', '120,296,000', 'people', 'Population', 'Statistics Bureau estimate', 2024],
  ['Foreign residents', '3,768,977', 'people', 'Population', 'Immigration Services Agency', 2024],
  ['Population density', '331.8', 'people per km²', 'Population', 'Statistics Bureau estimate', 2024],
  ['Share living in Tokyo', '11.5', '% of the total', 'Population', 'Statistics Bureau estimate', 2024],
  ['Capital region (greater Tokyo)', '36.9 M', 'people', 'Population', 'Statistics Bureau estimate', 2024],
  ['Aged 65 and over', '36,243,000', 'people', 'Population', 'Statistics Bureau estimate', 2024],
  ['Aged 75 and over', '20,756,000', 'people', 'Population', 'Statistics Bureau estimate', 2024],
  ['Centenarians', '95,119', 'people', 'Society', 'MHLW register count, September', 2024],
  ['Births', '720,988', 'babies', 'Society', 'MHLW vital statistics', 2024],
  ['Deaths', '1,618,684', 'people', 'Society', 'MHLW vital statistics', 2024],
  ['Total fertility rate', '1.15', 'children per woman', 'Society', 'MHLW vital statistics', 2024],
  ['Life expectancy, women', '87.14', 'years', 'Society', 'MHLW life table', 2023],
  ['Life expectancy, men', '81.09', 'years', 'Society', 'MHLW life table', 2023],
  ['Households', '55.83 M', 'households', 'Society', 'Population Census', 2020],
  ['One-person households', '38.0', '% of households', 'Society', 'Population Census', 2020],
  ['People per household', '2.21', 'people', 'Society', 'Population Census', 2020],
  ['Nominal GDP', '4.03', 'trillion US$', 'Economy', 'IMF World Economic Outlook', 2024],
  ['GDP world ranking', '4th', 'place', 'Economy', 'IMF World Economic Outlook', 2024],
  ['Exports of goods', '107.09', 'trillion yen', 'Economy', 'MOF trade statistics', 2024],
  ['Imports of goods', '112.42', 'trillion yen', 'Economy', 'MOF trade statistics', 2024],
  ['Trade balance', '−5.33', 'trillion yen', 'Economy', 'MOF trade statistics', 2024],
  ['Unemployment rate', '2.5', '%', 'Economy', 'Labour Force Survey', 2024],
  ['Consumer price change', '+2.7', '% year on year', 'Economy', 'Statistics Bureau CPI', 2024],
  ['Minimum wage (national weighted average)', '1,055', 'yen per hour', 'Economy', 'MHLW wage councils', 2024],
  ['International visitors', '36.87 M', 'people', 'Economy', 'JNTO', 2024],
  ['Land area', '377,975', 'km²', 'Land', 'Geospatial Information Authority', 2024],
  ['Forest cover', '66.2', '% of land area', 'Land', 'Forestry Agency', 2022],
  ['Highest point (Mt Fuji)', '3,776', 'm', 'Land', 'Geospatial Information Authority', 2024],
  ['Islands', '14,125', 'islands', 'Land', 'GSI digital recount', 2023],
  ['Municipalities', '1,718', 'cities, towns and villages', 'Land', 'MIC local government count', 2024],
];

export const THEMES = ['All', 'Population', 'Society', 'Economy', 'Land'];
