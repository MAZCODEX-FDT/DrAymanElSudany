// Scheduled articles: an article whose published_on date is still ahead stays off the
// public site until that day (Cairo time). The API applies the same rule.

/** Today's date in Cairo as YYYY-MM-DD */
export function cairoToday(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo' }).format(now);
}

/** True when a published_on date is set and still in the future */
export const isScheduled = (date, today = cairoToday()) => Boolean(date) && date > today;
