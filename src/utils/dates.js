// Job dates in content.js use 'YYYY-MM' (e.g. '2023-03'); end: null means "Present".

const monthFormat = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric' });

function parseMonth(value) {
  const [year, month] = value.split('-').map(Number);
  return { year, month };
}

export function formatMonth(value) {
  const { year, month } = parseMonth(value);
  return monthFormat.format(new Date(year, month - 1, 1));
}

/** Months from start to end, counting both months (Mar–May = 3). */
export function monthsBetween(start, end, now = new Date()) {
  const from = parseMonth(start);
  const to = end ? parseMonth(end) : { year: now.getFullYear(), month: now.getMonth() + 1 };
  return Math.max(1, (to.year - from.year) * 12 + (to.month - from.month) + 1);
}

/** 27 -> "2 yrs 3 mos", 12 -> "1 yr", 5 -> "5 mos" */
export function formatDuration(totalMonths) {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts = [];
  if (years) parts.push(`${years} ${years === 1 ? 'yr' : 'yrs'}`);
  if (months) parts.push(`${months} ${months === 1 ? 'mo' : 'mos'}`);
  return parts.join(' ');
}

export function formatPeriod(start, end, now = new Date()) {
  return {
    range: `${formatMonth(start)} – ${end ? formatMonth(end) : 'Present'}`,
    duration: formatDuration(monthsBetween(start, end, now)),
  };
}

export function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}
