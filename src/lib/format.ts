const COMPASS_POINTS = ['С', 'СВ', 'В', 'ЮВ', 'Ю', 'ЮЗ', 'З', 'СЗ'];

const timeFormatter = new Intl.DateTimeFormat('ru-RU', {
  weekday: 'long',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'UTC',
});

const regionNames = new Intl.DisplayNames(['ru'], { type: 'region' });

export function formatTemperature(value: number): string {
  const rounded = Math.round(value);
  if (rounded === 0) {
    return '0°';
  }
  return `${rounded > 0 ? '+' : '−'}${Math.abs(rounded)}°`;
}

export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function windDirection(deg: number): string {
  return COMPASS_POINTS[Math.round(deg / 45) % 8];
}

export function hpaToMmHg(hpa: number): number {
  return Math.round(hpa * 0.750062);
}

export function formatLocalTime(unixSeconds: number, timezoneOffsetSeconds: number): string {
  return timeFormatter.format(new Date((unixSeconds + timezoneOffsetSeconds) * 1000));
}

export function countryName(code: string): string {
  if (!code) {
    return '';
  }
  try {
    return regionNames.of(code) ?? code;
  } catch {
    return code;
  }
}
