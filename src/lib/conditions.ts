export type ConditionGroup =
  | 'clear-day'
  | 'clear-night'
  | 'partly-day'
  | 'partly-night'
  | 'clouds'
  | 'drizzle'
  | 'rain'
  | 'thunder'
  | 'snow'
  | 'mist';

export function conditionGroup(icon: string): ConditionGroup {
  const night = icon.endsWith('n');

  switch (icon.slice(0, 2)) {
    case '01':
      return night ? 'clear-night' : 'clear-day';
    case '02':
      return night ? 'partly-night' : 'partly-day';
    case '03':
    case '04':
      return 'clouds';
    case '09':
      return 'drizzle';
    case '10':
      return 'rain';
    case '11':
      return 'thunder';
    case '13':
      return 'snow';
    case '50':
      return 'mist';
    default:
      return 'clouds';
  }
}
