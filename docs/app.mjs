import { berlinInstants, calendarEvent, countdownLabel } from './reminder.mjs';

const get = id => document.getElementById(id);
const settings = get('settings'), status = get('status'), countdown = get('countdown');
const actions = get('actions'), occurrence = get('occurrence'), occurrenceLabel = get('occurrence-label');
let reminder;

function tick() {
  if (!reminder) return;
  const label = countdownLabel(reminder.reset, Date.now());
  if (!label) {
    status.textContent = 'Reset time reached. Check availability on the official site.';
    countdown.textContent = '';
    get('calendar').disabled = true;
    return;
  }
  countdown.textContent = label;
}

settings.addEventListener('input', event => {
  reminder = undefined;
  actions.hidden = true;
  countdown.textContent = '';
  status.textContent = '';
  if (event.target === get('reset')) {
    occurrenceLabel.hidden = true;
    occurrence.value = '';
  }
});

settings.addEventListener('submit', event => {
  event.preventDefault();
  const campaign = get('campaign').value.trim();
  let url;
  try { url = new URL(get('url').value); } catch {
    status.textContent = 'Enter a valid official HTTPS URL.';
    return;
  }
  if (!campaign || url.protocol !== 'https:' || url.username || url.password) {
    status.textContent = 'Enter a campaign name and an official HTTPS URL without credentials.';
    return;
  }
  const times = berlinInstants(get('reset').value);
  occurrenceLabel.hidden = times.length !== 2;
  if (!times.length) {
    status.textContent = 'This time does not exist in Berlin. Check the date and clock change.';
    return;
  }
  if (times.length === 2 && !occurrence.value) {
    status.textContent = 'This Berlin time occurs twice. Choose the intended occurrence.';
    occurrence.focus();
    return;
  }
  const reset = times[Number(occurrence.value)];
  if (+reset <= Date.now()) {
    status.textContent = 'Enter a reset time in the future.';
    return;
  }
  reminder = { campaign, url: url.href, reset, uid: `${crypto.randomUUID()}@cashback-reminder.local` };
  get('official').href = reminder.url;
  get('calendar').disabled = false;
  actions.hidden = false;
  status.textContent = `Counting down to ${get('reset').value.replace('T', ' ')} (Europe/Berlin).`;
  tick();
});

get('calendar').addEventListener('click', () => {
  if (!reminder || +reminder.reset <= Date.now()) return;
  const download = document.createElement('a');
  download.href = URL.createObjectURL(new Blob(
    [calendarEvent(reminder, new Date(), reminder.uid)], { type: 'text/calendar;charset=utf-8' },
  ));
  download.download = 'cashback-reminder.ics';
  download.click();
  setTimeout(() => URL.revokeObjectURL(download.href), 1000);
});

setInterval(tick, 250);
document.addEventListener('visibilitychange', tick);
