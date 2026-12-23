// Facts about the site itself, shared by several components.

// When the site was last updated. Change only the ISO date (YYYY-MM-DD);
// the readable label is made from it.
const LAST_UPDATED_ISO = '2026-12-22'

export const LAST_UPDATED = {
  iso: LAST_UPDATED_ISO, // for <time dateTime>
  // timeZone 'UTC' matters: new Date('2026-12-22') means midnight UTC,
  // which is still Dec 21 in Boston, so formatting it in local time
  // would show the day before.
  label: new Date(LAST_UPDATED_ISO).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }), // "Dec 22, 2026"
}
