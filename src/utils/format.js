const dateFormat = new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
const moneyFormat = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  notation: 'compact',
  maximumFractionDigits: 1,
});
const numberFormat = new Intl.NumberFormat('en-US');

/** "2024-05-17" -> "May 17, 2024" (parsed as a local date to avoid timezone shifts). */
export function formatDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return '';
  return dateFormat.format(new Date(y, m - 1, d));
}

export const yearOf = (iso) => (iso && /^\d{4}/.test(iso) ? iso.slice(0, 4) : '');

/** 135 -> "2h 15m". Returns '' for missing/zero runtime. */
export function formatRuntime(minutes) {
  if (!minutes || minutes <= 0) return '';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return [h ? `${h}h` : '', m ? `${m}m` : ''].filter(Boolean).join(' ');
}

export const formatRating = (value) => (typeof value === 'number' && value > 0 ? value.toFixed(1) : '');
export const formatMoney = (value) => (value > 0 ? moneyFormat.format(value) : '');
export const formatCount = (value) => numberFormat.format(value ?? 0);

export const isFutureDate = (iso) => {
  if (!iso) return false;
  const today = new Date().toISOString().slice(0, 10);
  return iso > today;
};

export function initials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

/** Stable number 0-359 from a string, used for placeholder poster colours. */
export function hueFrom(value) {
  let h = 0;
  for (const ch of String(value)) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return h;
}
