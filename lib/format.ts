// Runtime formatting for values stored in content/. The words around them stay in the page files.
export const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;
export const WEEKDAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

/** Whole US dollars, e.g. 85 → "$85". */
export function price(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}

/** 24-hour "18:30" → "6:30pm", "10:00" → "10am". */
export function clock(value: string): string {
  const [h, m] = value.split(':').map(Number);
  const suffix = h < 12 ? 'am' : 'pm';
  const hour = h % 12 || 12;
  return m ? `${hour}:${String(m).padStart(2, '0')}${suffix}` : `${hour}${suffix}`;
}

/** "18:30", "21:00" → "6:30–9pm". */
export function timeRange(start: string, end: string): string {
  const a = clock(start), b = clock(end);
  const sameHalf = a.slice(-2) === b.slice(-2);
  return `${sameHalf ? a.slice(0, -2) : a}–${b}`;
}

/** Number part of a duration in half hours, e.g. 150 → "2½", 120 → "2". */
export function durationNumber(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  return minutes % 60 >= 30 ? `${hours}½` : String(hours);
}

/** Minutes → "2½ hours", "2 hours". */
export function duration(minutes: number): string {
  return `${durationNumber(minutes)} ${minutes === 60 ? 'hour' : 'hours'}`;
}

/** ISO date → "Tue, Jan 12". Parsed as a calendar date, independent of the visitor's zone. */
export function shortDate(iso: string): string {
  return new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', weekday: 'short', month: 'short', day: 'numeric' })
    .format(new Date(`${iso}T12:00:00Z`));
}

/** ISO date → "January 12, 2027". */
export function longDate(iso: string): string {
  return new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric', year: 'numeric' })
    .format(new Date(`${iso}T12:00:00Z`));
}

/** Add days to an ISO date. */
export function addDays(iso: string, days: number): string {
  const date = new Date(`${iso}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

/** Weekday (0 = Sunday) of an ISO date. */
export function weekdayOf(iso: string): number {
  return new Date(`${iso}T12:00:00Z`).getUTCDay();
}

/** "tel:" href from a displayed phone number. */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}
