// Japan by the Numbers — charts drawn as inline SVG, no libraries.
//
// Three small builders cover the whole site: a line chart for series
// over time, a bar chart for categories and yearly values, and a
// two-sided pyramid for the age structure. Each returns an SVG string;
// views drop the string into the page. Colours come from CSS variables
// so the charts follow the site's palette.

const INK = 'var(--ink)';
const FAINT = 'var(--faint)';
const ACCENT = 'var(--accent)';
const ACCENT2 = 'var(--accent2)';
const GRID = 'var(--grid)';

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function frame(width, height, inner) {
  return `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">${inner}</svg>`;
}

// A line through {year, value} points, with end labels and a soft area.
export function lineChart(points, opts = {}) {
  const w = 720, h = 300, padL = 56, padR = 64, padT = 18, padB = 34;
  const xs = points.map((p) => p.year), ys = points.map((p) => p.value);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const rawMin = Math.min(...ys), rawMax = Math.max(...ys);
  const span = (rawMax - rawMin) || 1;
  const minY = rawMin - span * 0.15, maxY = rawMax + span * 0.15;
  const X = (x) => padL + ((x - minX) / (maxX - minX)) * (w - padL - padR);
  const Y = (y) => padT + (1 - (y - minY) / (maxY - minY)) * (h - padT - padB);
  const fmt = opts.format ?? ((v) => v.toLocaleString('en-US'));

  let grid = '';
  for (let i = 0; i <= 3; i++) {
    const v = minY + ((maxY - minY) * i) / 3, y = Y(v);
    grid += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="${GRID}"/>` +
      `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" class="tick">${esc(fmt(v))}</text>`;
  }
  let xlabels = '';
  for (const p of points) {
    if (points.length <= 8 || p.year % 10 === 0 || p === points[points.length - 1]) {
      xlabels += `<text x="${X(p.year)}" y="${h - 10}" text-anchor="middle" class="tick">${p.year}</text>`;
    }
  }
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${X(p.year).toFixed(1)},${Y(p.value).toFixed(1)}`).join(' ');
  const area = `${path} L${X(maxX).toFixed(1)},${Y(minY).toFixed(1)} L${X(minX).toFixed(1)},${Y(minY).toFixed(1)} Z`;
  const last = points[points.length - 1];
  const peak = points.reduce((a, b) => (b.value > a.value ? b : a), points[0]);
  let marks = '';
  if (opts.markPeak && peak !== last) {
    marks += `<circle cx="${X(peak.year)}" cy="${Y(peak.value)}" r="4" fill="${ACCENT2}"/>` +
      `<text x="${X(peak.year)}" y="${Y(peak.value) - 10}" text-anchor="middle" class="mark">peak ${peak.year} · ${esc(fmt(peak.value))}</text>`;
  }
  return frame(w, h,
    grid + xlabels +
    `<path d="${area}" fill="${ACCENT}" opacity="0.10"/>` +
    `<path d="${path}" fill="none" stroke="${ACCENT}" stroke-width="2.5"/>` +
    marks +
    `<circle cx="${X(last.year)}" cy="${Y(last.value)}" r="4.5" fill="${ACCENT}"/>` +
    `<text x="${X(last.year) + 10}" y="${Y(last.value) + 4}" class="mark">${esc(fmt(last.value))}</text>`);
}

// Vertical bars for {label, value} rows.
export function barChart(rows, opts = {}) {
  const w = 720, h = 300, padL = 56, padR = 16, padT = 26, padB = 34;
  const max = Math.max(...rows.map((r) => r.value)) * 1.08;
  const min = Math.min(0, ...rows.map((r) => r.value)) * 1.08;
  const Y = (v) => padT + (1 - (v - min) / (max - min)) * (h - padT - padB);
  const step = (w - padL - padR) / rows.length;
  const fmt = opts.format ?? ((v) => v.toLocaleString('en-US'));
  let out = '';
  for (let i = 0; i <= 3; i++) {
    const v = min + ((max - min) * i) / 3, y = Y(v);
    out += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="${GRID}"/>` +
      `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" class="tick">${esc(fmt(v))}</text>`;
  }
  rows.forEach((r, i) => {
    const x = padL + step * i + step * 0.18, bw = step * 0.64;
    const y0 = Y(Math.max(0, min)), y1 = Y(r.value);
    const top = Math.min(y0, y1), height = Math.abs(y1 - y0);
    out += `<rect x="${x}" y="${top}" width="${bw}" height="${height}" rx="3" fill="${r.value < 0 ? ACCENT2 : ACCENT}"/>` +
      `<text x="${x + bw / 2}" y="${top - 6}" text-anchor="middle" class="mark">${esc(fmt(r.value))}</text>` +
      `<text x="${x + bw / 2}" y="${h - 10}" text-anchor="middle" class="tick">${esc(r.label)}</text>`;
  });
  return frame(w, h, out);
}

// Horizontal bars, longest first — for rankings such as prefectures.
export function hbarChart(rows, opts = {}) {
  const rowH = 26, w = 720, padL = 110, padR = 70, padT = 6;
  const h = padT * 2 + rowH * rows.length;
  const max = Math.max(...rows.map((r) => r.value));
  const fmt = opts.format ?? ((v) => v.toLocaleString('en-US'));
  let out = '';
  rows.forEach((r, i) => {
    const y = padT + i * rowH;
    const bw = ((w - padL - padR) * r.value) / max;
    out += `<text x="${padL - 10}" y="${y + rowH / 2 + 4}" text-anchor="end" class="tick">${esc(r.label)}</text>` +
      `<rect x="${padL}" y="${y + 4}" width="${bw}" height="${rowH - 9}" rx="3" fill="${ACCENT}"/>` +
      `<text x="${padL + bw + 8}" y="${y + rowH / 2 + 4}" class="mark">${esc(fmt(r.value))}</text>`;
  });
  return frame(w, h, out);
}

// The population pyramid: men to the left, women to the right, the age
// band in a clear gutter down the middle.
export function pyramidChart(rows) {
  const rowH = 21, w = 720, mid = w / 2, gutter = 24, padT = 24;
  const max = Math.max(...rows.flatMap((r) => [r.men, r.women]));
  const unit = (mid - gutter - 58) / max;
  const h = padT + rowH * rows.length + 8;
  let out = `<text x="${mid - gutter}" y="14" text-anchor="end" class="mark">Men</text>` +
    `<text x="${mid + gutter}" y="14" class="mark">Women</text>`;
  rows.forEach((r, i) => {
    const y = padT + i * rowH, cy = y + rowH / 2 + 3;
    out += `<rect x="${mid - gutter - r.men * unit}" y="${y + 2}" width="${r.men * unit}" height="${rowH - 5}" fill="${ACCENT}"/>` +
      `<rect x="${mid + gutter}" y="${y + 2}" width="${r.women * unit}" height="${rowH - 5}" fill="${ACCENT2}"/>` +
      `<text x="${mid - gutter - r.men * unit - 6}" y="${cy}" text-anchor="end" class="tick">${r.men.toLocaleString('en-US')}</text>` +
      `<text x="${mid + gutter + r.women * unit + 6}" y="${cy}" class="tick">${r.women.toLocaleString('en-US')}</text>` +
      `<text x="${mid}" y="${cy}" text-anchor="middle" class="tick">${esc(r.band)}</text>`;
  });
  return frame(w, h, out);
}

export function legend(items) {
  return `<div class="legend">${items.map((i) => `<span><i style="background:${i.color}"></i>${esc(i.label)}</span>`).join('')}</div>`;
}
