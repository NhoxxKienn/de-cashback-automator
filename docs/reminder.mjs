const berlin = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Berlin', hourCycle: 'h23', year: 'numeric',
  month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
});

export function berlinInstants(local) {
  if (!/^20\d\d-\d\d-\d\dT\d\d:\d\d$/.test(local)) return [];
  // Berlin uses UTC+01:00 and UTC+02:00 within the supported year range.
  return ['+02:00', '+01:00'].map(offset => new Date(local + offset))
    .filter(date => {
      if (!Number.isFinite(+date)) return false;
      const p = Object.fromEntries(berlin.formatToParts(date).map(({ type, value }) => [type, value]));
      return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}` === local;
    });
}

export function countdownLabel(reset, now) {
  const seconds = Math.ceil((+reset - now) / 1000);
  if (seconds <= 0) return '';
  const parts = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60, seconds % 60];
  return `${parts[0]}d ${parts.slice(1).map(n => String(n).padStart(2, '0')).join(':')}`;
}

const utc = date => date.toISOString().replace(/[-:]|\.\d{3}/g, '');
const text = value => value.replaceAll('\\', '\\\\').replace(/\r\n|\r|\n/g, '\\n')
  .replaceAll(',', '\\,').replaceAll(';', '\\;');

function fold(line) {
  const encoder = new TextEncoder();
  let length = 0, result = '';
  for (const character of line) {
    const size = encoder.encode(character).length;
    if (length + size > 75) {
      result += '\r\n ';
      length = 1;
    }
    result += character;
    length += size;
  }
  return result;
}

export function calendarEvent({ campaign, url, reset }, now, uid) {
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Cashback Reset Reminder//EN',
    'BEGIN:VEVENT', `UID:${uid}`, `DTSTAMP:${utc(now)}`, `DTSTART:${utc(reset)}`,
    `SUMMARY:${text(`Cashback reset: ${campaign}`)}`, `URL:${url}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:-PT5M',
    'DESCRIPTION:Cashback reset in 5 minutes', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', '',
  ].map(fold).join('\r\n');
}
