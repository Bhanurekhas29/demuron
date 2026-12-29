// The server already sends times in the site's time zone, so no conversion here.
export function formatDateTime(value, timeFormat) {
  const [date, time] = value.split(' ');
  const [year, month, day] = date.split('-');
  const [hours, minutes] = time.split(':');
  const clock = timeFormat === '24'
    ? `${hours}:${minutes}`
    : `${Number(hours) % 12 || 12}:${minutes} ${Number(hours) < 12 ? 'AM' : 'PM'}`;
  return `${day}/${month}/${year} ${clock}`;
}
