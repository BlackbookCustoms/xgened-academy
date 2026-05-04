// Browser-native relative time formatter (no dep). Returns strings like
// "2 hours ago", "yesterday", "in 3 days", or "just now" for sub-minute.
const FMT = typeof Intl !== 'undefined' && Intl.RelativeTimeFormat
  ? new Intl.RelativeTimeFormat('en', { numeric: 'auto' })
  : null;

const RANGES = [
  ['year',   60 * 60 * 24 * 365],
  ['month',  60 * 60 * 24 * 30],
  ['week',   60 * 60 * 24 * 7],
  ['day',    60 * 60 * 24],
  ['hour',   60 * 60],
  ['minute', 60],
];

export const relativeTime = (input) => {
  if (!input) return '';
  const d = typeof input === 'string' || typeof input === 'number' ? new Date(input) : input;
  if (Number.isNaN(d?.getTime?.())) return '';
  const seconds = Math.floor((d.getTime() - Date.now()) / 1000);
  if (Math.abs(seconds) < 60) return 'just now';
  if (!FMT) return d.toLocaleDateString();
  for (const [unit, secInUnit] of RANGES) {
    if (Math.abs(seconds) >= secInUnit) {
      return FMT.format(Math.round(seconds / secInUnit), unit);
    }
  }
  return 'just now';
};

// "Mar 5, 2026 at 3:42 PM" — used on hover for the precise stamp.
export const fullTimestamp = (input) => {
  if (!input) return '';
  const d = typeof input === 'string' || typeof input === 'number' ? new Date(input) : input;
  if (Number.isNaN(d?.getTime?.())) return '';
  return d.toLocaleString(undefined, {
    month: 'short', day: 'numeric', year: 'numeric',
    hour: 'numeric', minute: '2-digit',
  });
};
