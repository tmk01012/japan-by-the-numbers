// "Japan by the Numbers" — charts as hand-built inline SVG.
//
// No chart library: four small functions cover everything the site
// draws. lineChart walks a series through time, barChart compares a
// handful of values, hbarChart ranks long lists, and pyramidChart puts
// men and women back to back around a central age axis. Each returns an
// SVG string that a view inserts into the page. Colours are CSS custom
// properties, so charts inherit the page palette automatically.

const ACCENT = 'var(--accent)';
const ACCENT2 = 'var(--accent2)';
const GRID = 'var(--grid)';

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function svg(width, height, inner) {
  return `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">${inner}</svg>`;
}

function gridlines(w, padL, padR, ticks) {
  // ticks: [{y, label}] — faint rules with the value at the left edge.
  return ticks.map((t) =>
    `<line x1="${padL}" y1="${t.y}" x2="${w - padR}" y2="${t.y}" stroke="${GRID}"/>` +
    `<text x="${padL - 8}" y="${t.y + 4}" text-anchor="end" class="tick">${esc(t.label)}</text>`).join('');
}

// A line through {year, value} points. The last point is always labelled;
// opts.markPeak also calls out the highest point of the series.
export function lineChart(points, opts = {}) {
  const w = 720, h = 300, padL = 56, padR = 94, padT = 20, padB = 34;
  const years = points.map((p) => p.year), values = points.map((p) => p.value);
  const minX = Math.min(...years), maxX = Math.max(...years);
  const lo = Math.min(...values), hi = Math.max(...values);
  const span = (hi - lo) || 1;
  const minY = lo - span * 0.18, maxY = hi + span * 0.18;
  const X = (x) => padL + ((x - minX) / (maxX - minX)) * (w - padL - padR);
  const Y = (y) => padT + (1 - (y - minY) / (maxY - minY)) * (h - padT - padB);
  const fmt = opts.format ?? ((v) => v.toLocaleString('en-US'));

  const ticks = [0, 1, 2, 3].map((i) => {
    const v = minY + ((maxY - minY) * i) / 3;
    return { y: Y(v), label: fmt(v) };
  });
  const xlabels = points
    .filter((p, i) => points.length <= 8 || p.year % 10 === 0 || i === points.length - 1)
    .map((p) => `<text x="${X(p.year)}" y="${h - 10}" text-anchor="middle" class="tick">${p.year}</text>`).join('');

  const line = points.map((p, i) => `${i ? 'L' : 'M'}${X(p.year).toFixed(1)},${Y(p.value).toFixed(1)}`).join(' ');
  const area = `${line} L${X(maxX).toFixed(1)},${Y(minY).toFixed(1)} L${X(minX).toFixed(1)},${Y(minY).toFixed(1)} Z`;
  const last = points[points.length - 1];
  const peak = points.reduce((a, b) => (b.value > a.value ? b : a), points[0]);

  let marks = '';
  if (opts.markPeak && peak !== last) {
    marks = `<circle cx="${X(peak.year)}" cy="${Y(peak.value)}" r="4" fill="${ACCENT2}"/>` +
      `<text x="${X(peak.year)}" y="${Y(peak.value) - 10}" text-anchor="middle" class="mark">peak ${peak.year} · ${esc(fmt(peak.value))}</text>`;
  }
  return svg(w, h,
    gridlines(w, padL, padR, ticks) + xlabels +
    `<path d="${area}" fill="${ACCENT}" opacity="0.09"/>` +
    `<path d="${line}" fill="none" stroke="${ACCENT}" stroke-width="2.5"/>` +
    marks +
    `<circle cx="${X(last.year)}" cy="${Y(last.value)}" r="4.5" fill="${ACCENT}"/>` +
    `<text x="${X(last.year) + 10}" y="${Y(last.value) + 4}" class="mark">${esc(fmt(last.value))}</text>`);
}

// Vertical bars for {label, value} rows; negative values drop below the
// zero line and take the second accent colour.
export function barChart(rows, opts = {}) {
  const w = 720, h = 300, padL = 56, padR = 16, padT = 28, padB = 34;
  const top = Math.max(...rows.map((r) => r.value)) * 1.1;
  const bottom = Math.min(0, ...rows.map((r) => r.value)) * 1.1;
  const Y = (v) => padT + (1 - (v - bottom) / (top - bottom)) * (h - padT - padB);
  const step = (w - padL - padR) / rows.length;
  const fmt = opts.format ?? ((v) => v.toLocaleString('en-US'));

  let out = gridlines(w, padL, padR, [0, 1, 2, 3].map((i) => {
    const v = bottom + ((top - bottom) * i) / 3;
    return { y: Y(v), label: fmt(v) };
  }));
  rows.forEach((r, i) => {
    const x = padL + step * i + step * 0.18, bw = step * 0.64;
    const zero = Y(Math.max(0, bottom)), tip = Y(r.value);
    const y = Math.min(zero, tip), height = Math.max(2, Math.abs(tip - zero));
    const labelY = r.value < 0 ? y + height + 16 : y - 6;
    out += `<rect x="${x}" y="${y}" width="${bw}" height="${height}" rx="3" fill="${r.value < 0 ? ACCENT2 : ACCENT}"/>` +
      `<text x="${x + bw / 2}" y="${labelY}" text-anchor="middle" class="mark">${esc(fmt(r.value))}</text>` +
      `<text x="${x + bw / 2}" y="${h - 10}" text-anchor="middle" class="tick">${esc(r.label)}</text>`;
  });
  return svg(w, h, out);
}

// Horizontal bars, in the order given — used for rankings and for the
// broad age groups, where the label column needs room.
export function hbarChart(rows, opts = {}) {
  const rowH = 27, w = 720, padL = 118, padR = 76, padT = 6;
  const h = padT * 2 + rowH * rows.length;
  const max = Math.max(...rows.map((r) => r.value));
  const fmt = opts.format ?? ((v) => v.toLocaleString('en-US'));
  let out = '';
  rows.forEach((r, i) => {
    const y = padT + i * rowH, cy = y + rowH / 2 + 4;
    const bw = Math.max(2, ((w - padL - padR) * r.value) / max);
    out += `<text x="${padL - 10}" y="${cy}" text-anchor="end" class="tick">${esc(r.label)}</text>` +
      `<rect x="${padL}" y="${y + 4}" width="${bw}" height="${rowH - 9}" rx="3" fill="${ACCENT}"/>` +
      `<text x="${padL + bw + 8}" y="${cy}" class="mark">${esc(fmt(r.value))}</text>`;
  });
  return svg(w, h, out);
}

// The population pyramid: one row per five-year band, men extending
// left from the centre gutter, women right, band labels in the gutter.
export function pyramidChart(rows) {
  const rowH = 21, w = 720, mid = w / 2, gutter = 26, padT = 26;
  const max = Math.max(...rows.flatMap((r) => [r.men, r.women]));
  const unit = (mid - gutter - 60) / max;
  const h = padT + rowH * rows.length + 8;
  let out = `<text x="${mid - gutter - 4}" y="15" text-anchor="end" class="mark">Men</text>` +
    `<text x="${mid + gutter + 4}" y="15" class="mark">Women</text>`;
  rows.forEach((r, i) => {
    const y = padT + i * rowH, cy = y + rowH / 2 + 3;
    const mw = r.men * unit, ww = r.women * unit;
    out += `<rect x="${mid - gutter - mw}" y="${y + 2}" width="${mw}" height="${rowH - 5}" fill="${ACCENT}"/>` +
      `<rect x="${mid + gutter}" y="${y + 2}" width="${ww}" height="${rowH - 5}" fill="${ACCENT2}"/>` +
      `<text x="${mid - gutter - mw - 6}" y="${cy}" text-anchor="end" class="tick">${r.men.toLocaleString('en-US')}</text>` +
      `<text x="${mid + gutter + ww + 6}" y="${cy}" class="tick">${r.women.toLocaleString('en-US')}</text>` +
      `<text x="${mid}" y="${cy}" text-anchor="middle" class="tick">${esc(r.band)}</text>`;
  });
  return svg(w, h, out);
}
