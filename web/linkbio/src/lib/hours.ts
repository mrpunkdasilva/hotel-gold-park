import type { BusinessHoursEntry } from '../config/site.config';

export interface OpenStatus {
  isOpen: boolean;
  label: string;
}

function toMinutes(hhmm: string): number {
  const [hours = 0, minutes = 0] = hhmm.split(':').map(Number);
  return hours * 60 + minutes;
}

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export function getOpenStatus(
  hours: readonly BusinessHoursEntry[],
  timezone: string,
  now: Date = new Date()
): OpenStatus {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

  const currentDay = WEEKDAY_MAP[weekday] ?? 1;
  const currentMinutes = (hour === 24 ? 0 : hour) * 60 + minute;

  for (const entry of hours) {
    if (!entry.days.includes(currentDay)) continue;
    const start = toMinutes(entry.opens);
    const end = toMinutes(entry.closes);
    if (currentMinutes >= start && currentMinutes < end) {
      return { isOpen: true, label: `Aberto agora · fecha às ${entry.closes}` };
    }
  }

  return { isOpen: false, label: 'Fechado no momento' };
}
